import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { neon, type NeonQueryFunction } from '@neondatabase/serverless';
import express, { type NextFunction, type Request, type Response } from 'express';
import { SEED_CALENDAR_EVENTS } from '../src/data/consultationSchedule.js';
import { SEED_PROBLEM_SETS } from '../src/data/seedProblemSets.js';
import type {
  BookingStatus,
  CalendarBlockType,
  CalendarEvent,
  CalendarEventPayload,
  CalendarRecurrence,
  ConsultationBookingPayload,
  ConsultationBookingRequest,
} from '../src/types/schedule.js';

type ProblemSetDiscipline =
  | 'Chemistry Olympiad'
  | 'Mathematics Olympiad'
  | 'Physical & Quantum'
  | 'Organic & Inorganic'
  | 'Physics';

type ProblemSetDifficulty = 'Introductory' | 'Intermediate' | 'Olympiad' | 'Research';
type ProblemSetStatus = 'draft' | 'published';

interface ProblemSetRecord {
  id: string;
  setCode: string;
  title: string;
  date: string;
  discipline: ProblemSetDiscipline;
  difficulty: ProblemSetDifficulty;
  sourceNote: string;
  summary: string;
  bodyTex: string;
  tags: string[];
  status: ProblemSetStatus;
  createdAt: string;
  updatedAt: string;
}

interface StoredAdminCredential {
  saltHex: string;
  hashHex: string;
  updatedAt: string;
}

const VALID_DISCIPLINES = new Set<ProblemSetDiscipline>([
  'Chemistry Olympiad',
  'Mathematics Olympiad',
  'Physical & Quantum',
  'Organic & Inorganic',
  'Physics',
]);

const VALID_DIFFICULTIES = new Set<ProblemSetDifficulty>([
  'Introductory',
  'Intermediate',
  'Olympiad',
  'Research',
]);

const VALID_STATUSES = new Set<ProblemSetStatus>(['draft', 'published']);
const VALID_CAL_TYPES = new Set<CalendarBlockType>(['available', 'busy']);
const VALID_RECURRENCES = new Set<CalendarRecurrence>(['weekly', 'once']);
const VALID_BOOKING_STATUSES = new Set<BookingStatus>(['pending', 'approved', 'declined']);

const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'imanuel-website-data')
  : path.resolve(process.cwd(), 'data');
const PROBLEM_SETS_FILE = resolveDataPath('problem-sets.json');
const SCHEDULE_FILE = resolveDataPath('schedule-events.json');
const BOOKINGS_FILE = resolveDataPath('consultation-requests.json');
const ADMIN_AUTH_FILE = resolveDataPath('admin-auth.json');

type StorageMode = 'postgres' | 'local-file' | 'ephemeral-tmp';

function getDatabaseUrl(): string {
  return (process.env.DATABASE_URL || process.env.POSTGRES_URL || '').trim();
}

function getStorageInfo(): { persistentStorage: boolean; storageMode: StorageMode } {
  if (getDatabaseUrl()) {
    return { persistentStorage: true, storageMode: 'postgres' };
  }
  if (process.env.VERCEL) {
    return { persistentStorage: false, storageMode: 'ephemeral-tmp' };
  }
  return { persistentStorage: true, storageMode: 'local-file' };
}

let cachedDbUrl = '';
let cachedSql: NeonQueryFunction<false, false> | null = null;
let schemaInitPromise: Promise<void> | null = null;

function getSql(): NeonQueryFunction<false, false> | null {
  const url = getDatabaseUrl();
  if (!url) return null;
  if (!cachedSql || cachedDbUrl !== url) {
    cachedDbUrl = url;
    cachedSql = neon(url, { fetchOptions: { cache: 'no-store' } });
    schemaInitPromise = null;
  }
  return cachedSql;
}

async function ensureSchema(sql: NeonQueryFunction<false, false>): Promise<void> {
  if (!schemaInitPromise) {
    schemaInitPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS schedule_events (
          id TEXT PRIMARY KEY,
          type TEXT NOT NULL CHECK (type IN ('available', 'busy')),
          title TEXT NOT NULL,
          recurrence TEXT NOT NULL CHECK (recurrence IN ('weekly', 'once')),
          day_of_week INTEGER,
          event_date TEXT,
          excluded_dates JSONB,
          start_time TEXT NOT NULL,
          end_time TEXT NOT NULL,
          format TEXT NOT NULL DEFAULT '',
          note TEXT NOT NULL DEFAULT '',
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS consultation_requests (
          id TEXT PRIMARY KEY,
          student_name TEXT NOT NULL,
          contact_email TEXT NOT NULL,
          contact_phone TEXT NOT NULL DEFAULT '',
          topic TEXT NOT NULL,
          preferred_date TEXT NOT NULL,
          preferred_start_time TEXT NOT NULL DEFAULT '',
          preferred_end_time TEXT NOT NULL DEFAULT '',
          display_summary TEXT NOT NULL,
          format TEXT NOT NULL DEFAULT 'Online',
          notes TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'declined')),
          calendar_event_id TEXT,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS problem_sets (
          id TEXT PRIMARY KEY,
          set_code TEXT NOT NULL,
          title TEXT NOT NULL,
          set_date TEXT NOT NULL,
          discipline TEXT NOT NULL,
          difficulty TEXT NOT NULL,
          source_note TEXT NOT NULL DEFAULT '',
          summary TEXT NOT NULL,
          body_tex TEXT NOT NULL,
          tags JSONB NOT NULL DEFAULT '[]'::jsonb,
          status TEXT NOT NULL CHECK (status IN ('draft', 'published')),
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS app_settings (
          key TEXT PRIMARY KEY,
          value JSONB NOT NULL,
          updated_at TEXT NOT NULL
        )
      `;
    })().catch((err) => {
      schemaInitPromise = null;
      throw err;
    });
  }
  await schemaInitPromise;
}

const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  const explicit = (process.env.SESSION_SECRET ?? '').trim();
  if (explicit.length >= 16) {
    return explicit;
  }
  const envPass = getEnvPasscode();
  if (envPass.length > 0) {
    return crypto
      .createHmac('sha256', 'problem-sets-session-signing-v1')
      .update(envPass)
      .digest('hex');
  }
  return EPHEMERAL_FALLBACK_SECRET;
}

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

function resolveDataPath(filename: string): string {
  const safeName = path.basename(filename);
  const resolved = path.resolve(DATA_DIR, safeName);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid data file path');
  }
  return resolved;
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function atomicWriteJson(filePath: string, data: unknown) {
  ensureDataDir();
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function rowToProblemSet(row: Record<string, unknown>): ProblemSetRecord {
  const rawTags = row.tags;
  const tags = Array.isArray(rawTags)
    ? rawTags.filter((t): t is string => typeof t === 'string')
    : [];
  return {
    id: String(row.id),
    setCode: String(row.set_code),
    title: String(row.title),
    date: String(row.set_date),
    discipline: String(row.discipline) as ProblemSetDiscipline,
    difficulty: String(row.difficulty) as ProblemSetDifficulty,
    sourceNote: String(row.source_note ?? ''),
    summary: String(row.summary),
    bodyTex: String(row.body_tex),
    tags,
    status: String(row.status) as ProblemSetStatus,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function rowToCalendarEvent(row: Record<string, unknown>): CalendarEvent {
  const rawExcluded = row.excluded_dates;
  const excludedDates = Array.isArray(rawExcluded)
    ? rawExcluded.filter((d): d is string => typeof d === 'string')
    : undefined;
  const dayOfWeek = typeof row.day_of_week === 'number' ? row.day_of_week : undefined;
  const date = typeof row.event_date === 'string' && row.event_date ? row.event_date : undefined;
  return {
    id: String(row.id),
    type: String(row.type) as CalendarBlockType,
    title: String(row.title),
    recurrence: String(row.recurrence) as CalendarRecurrence,
    ...(dayOfWeek !== undefined ? { dayOfWeek } : {}),
    ...(date !== undefined ? { date } : {}),
    ...(excludedDates && excludedDates.length > 0 ? { excludedDates } : {}),
    startTime: String(row.start_time),
    endTime: String(row.end_time),
    format: String(row.format ?? ''),
    note: String(row.note ?? ''),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function rowToBooking(row: Record<string, unknown>): ConsultationBookingRequest {
  const calendarEventId =
    typeof row.calendar_event_id === 'string' && row.calendar_event_id
      ? row.calendar_event_id
      : undefined;
  return {
    id: String(row.id),
    studentName: String(row.student_name),
    contactEmail: String(row.contact_email),
    contactPhone: String(row.contact_phone ?? ''),
    topic: String(row.topic),
    preferredDate: String(row.preferred_date),
    preferredStartTime: String(row.preferred_start_time ?? ''),
    preferredEndTime: String(row.preferred_end_time ?? ''),
    displaySummary: String(row.display_summary),
    format: String(row.format ?? 'Online'),
    notes: String(row.notes ?? ''),
    status: String(row.status) as BookingStatus,
    ...(calendarEventId ? { calendarEventId } : {}),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

async function ensureProblemSetsSeeded(sql: NeonQueryFunction<false, false>): Promise<void> {
  const metaV1 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v1'`;
  if (metaV1.length === 0) {
    const countRows = await sql`SELECT COUNT(*)::int AS cnt FROM problem_sets`;
    const existingCount = Number(countRows[0]?.cnt ?? 0);
    if (existingCount === 0) {
      for (const item of SEED_PROBLEM_SETS) {
        await sql`
          INSERT INTO problem_sets (
            id, set_code, title, set_date, discipline, difficulty,
            source_note, summary, body_tex, tags, status, created_at, updated_at
          ) VALUES (
            ${item.id}, ${item.setCode}, ${item.title}, ${item.date},
            ${item.discipline}, ${item.difficulty}, ${item.sourceNote},
            ${item.summary}, ${item.bodyTex}, CAST(${JSON.stringify(item.tags)} AS jsonb),
            ${item.status}, ${item.createdAt}, ${item.updatedAt}
          )
          ON CONFLICT (id) DO NOTHING
        `;
      }
    }
    await sql`
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('problem_sets_seeded_v1', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV2 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v2'`;
  if (metaV2.length === 0) {
    for (const item of SEED_PROBLEM_SETS) {
      await sql`
        INSERT INTO problem_sets (
          id, set_code, title, set_date, discipline, difficulty,
          source_note, summary, body_tex, tags, status, created_at, updated_at
        ) VALUES (
          ${item.id}, ${item.setCode}, ${item.title}, ${item.date},
          ${item.discipline}, ${item.difficulty}, ${item.sourceNote},
          ${item.summary}, ${item.bodyTex}, CAST(${JSON.stringify(item.tags)} AS jsonb),
          ${item.status}, ${item.createdAt}, ${item.updatedAt}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
    await sql`
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('problem_sets_seeded_v2', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV3 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v3'`;
  if (metaV3.length === 0) {
    const correctedIds = new Set([
      'ps-002-functional-rigidity-cauchy-inequality',
      'ps-005-debye-huckel-polyprotic-equilibria',
      'ps-009-asymmetric-synthesis-zimmerman-traxler',
      'ps-022-sharpless-felkin-anh-stereocontrol',
      'ps-029-nonadiabatic-conical-intersection-berry',
      'ps-030-sabatier-volcano-degree-rate-control',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => correctedIds.has(entry.id))) {
      await sql`
        INSERT INTO problem_sets (
          id, set_code, title, set_date, discipline, difficulty,
          source_note, summary, body_tex, tags, status, created_at, updated_at
        ) VALUES (
          ${item.id}, ${item.setCode}, ${item.title}, ${item.date},
          ${item.discipline}, ${item.difficulty}, ${item.sourceNote},
          ${item.summary}, ${item.bodyTex}, CAST(${JSON.stringify(item.tags)} AS jsonb),
          ${item.status}, ${item.createdAt}, ${item.updatedAt}
        )
        ON CONFLICT (id) DO UPDATE SET
          summary = EXCLUDED.summary,
          body_tex = EXCLUDED.body_tex,
          updated_at = EXCLUDED.updated_at
      `;
    }
    await sql`
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('problem_sets_seeded_v3', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV4 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v4'`;
  if (metaV4.length === 0) {
    const diagramUpdatedIds = new Set([
      'ps-007-woodward-hoffmann-isotope-kinetics',
      'ps-009-asymmetric-synthesis-zimmerman-traxler',
      'ps-022-sharpless-felkin-anh-stereocontrol',
      'ps-023-huckel-secular-frost-aromaticity',
      'ps-026-conceptual-dft-fukui-hsab',
      'ps-027-nickel-co-activation-organometallic',
      'ps-028-hammett-lfer-isokinetic',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => diagramUpdatedIds.has(entry.id))) {
      await sql`
        INSERT INTO problem_sets (
          id, set_code, title, set_date, discipline, difficulty,
          source_note, summary, body_tex, tags, status, created_at, updated_at
        ) VALUES (
          ${item.id}, ${item.setCode}, ${item.title}, ${item.date},
          ${item.discipline}, ${item.difficulty}, ${item.sourceNote},
          ${item.summary}, ${item.bodyTex}, CAST(${JSON.stringify(item.tags)} AS jsonb),
          ${item.status}, ${item.createdAt}, ${item.updatedAt}
        )
        ON CONFLICT (id) DO UPDATE SET
          summary = EXCLUDED.summary,
          body_tex = EXCLUDED.body_tex,
          updated_at = EXCLUDED.updated_at
      `;
    }
    await sql`
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('problem_sets_seeded_v4', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV5 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v6'`;
  if (metaV5.length === 0) {
    const newProblemSetIds = new Set([
      'ps-031-mobius-aromaticity-heilbronner-topology',
      'ps-032-dirac-weyl-majorana-fermions',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => newProblemSetIds.has(entry.id))) {
      await sql`
        INSERT INTO problem_sets (
          id, set_code, title, set_date, discipline, difficulty,
          source_note, summary, body_tex, tags, status, created_at, updated_at
        ) VALUES (
          ${item.id}, ${item.setCode}, ${item.title}, ${item.date},
          ${item.discipline}, ${item.difficulty}, ${item.sourceNote},
          ${item.summary}, ${item.bodyTex}, CAST(${JSON.stringify(item.tags)} AS jsonb),
          ${item.status}, ${item.createdAt}, ${item.updatedAt}
        )
        ON CONFLICT (id) DO UPDATE SET
          set_code = EXCLUDED.set_code,
          title = EXCLUDED.title,
          set_date = EXCLUDED.set_date,
          discipline = EXCLUDED.discipline,
          difficulty = EXCLUDED.difficulty,
          source_note = EXCLUDED.source_note,
          summary = EXCLUDED.summary,
          body_tex = EXCLUDED.body_tex,
          tags = EXCLUDED.tags,
          status = EXCLUDED.status,
          updated_at = EXCLUDED.updated_at
      `;
    }
    await sql`
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('problem_sets_seeded_v6', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }
}

async function ensureScheduleSeeded(sql: NeonQueryFunction<false, false>): Promise<void> {
  const meta = await sql`SELECT value FROM app_settings WHERE key = 'schedule_seeded_v1'`;
  if (meta.length > 0) return;

  const countRows = await sql`SELECT COUNT(*)::int AS cnt FROM schedule_events`;
  const existingCount = Number(countRows[0]?.cnt ?? 0);
  if (existingCount === 0) {
    for (const ev of SEED_CALENDAR_EVENTS) {
      const excludedJson =
        ev.excludedDates && ev.excludedDates.length > 0 ? JSON.stringify(ev.excludedDates) : null;
      await sql`
        INSERT INTO schedule_events (
          id, type, title, recurrence, day_of_week, event_date, excluded_dates,
          start_time, end_time, format, note, created_at, updated_at
        ) VALUES (
          ${ev.id}, ${ev.type}, ${ev.title}, ${ev.recurrence},
          ${ev.dayOfWeek ?? null}, ${ev.date ?? null}, CAST(${excludedJson} AS jsonb),
          ${ev.startTime}, ${ev.endTime}, ${ev.format}, ${ev.note},
          ${ev.createdAt}, ${ev.updatedAt}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }
  await sql`
    INSERT INTO app_settings (key, value, updated_at)
    VALUES ('schedule_seeded_v1', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
    ON CONFLICT (key) DO NOTHING
  `;
}

async function loadProblemSets(): Promise<ProblemSetRecord[]> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    await ensureProblemSetsSeeded(sql);
    const rows = await sql`
      SELECT id, set_code, title, set_date, discipline, difficulty,
             source_note, summary, body_tex, tags, status, created_at, updated_at
      FROM problem_sets
      ORDER BY set_date DESC, updated_at DESC
    `;
    return rows.map((row) => rowToProblemSet(row));
  }

  try {
    ensureDataDir();
    if (!fs.existsSync(PROBLEM_SETS_FILE)) {
      atomicWriteJson(PROBLEM_SETS_FILE, SEED_PROBLEM_SETS);
      return [...SEED_PROBLEM_SETS];
    }
    const raw = fs.readFileSync(PROBLEM_SETS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ProblemSetRecord[]) : [...SEED_PROBLEM_SETS];
  } catch {
    return [...SEED_PROBLEM_SETS];
  }
}

async function insertProblemSet(record: ProblemSetRecord): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    await ensureProblemSetsSeeded(sql);
    await sql`
      INSERT INTO problem_sets (
        id, set_code, title, set_date, discipline, difficulty,
        source_note, summary, body_tex, tags, status, created_at, updated_at
      ) VALUES (
        ${record.id}, ${record.setCode}, ${record.title}, ${record.date},
        ${record.discipline}, ${record.difficulty}, ${record.sourceNote},
        ${record.summary}, ${record.bodyTex}, CAST(${JSON.stringify(record.tags)} AS jsonb),
        ${record.status}, ${record.createdAt}, ${record.updatedAt}
      )
    `;
    return;
  }
  const all = await loadProblemSets();
  atomicWriteJson(PROBLEM_SETS_FILE, [record, ...all]);
}

async function updateProblemSetRecord(record: ProblemSetRecord): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    await sql`
      UPDATE problem_sets
      SET set_code = ${record.setCode},
          title = ${record.title},
          set_date = ${record.date},
          discipline = ${record.discipline},
          difficulty = ${record.difficulty},
          source_note = ${record.sourceNote},
          summary = ${record.summary},
          body_tex = ${record.bodyTex},
          tags = CAST(${JSON.stringify(record.tags)} AS jsonb),
          status = ${record.status},
          updated_at = ${record.updatedAt}
      WHERE id = ${record.id}
    `;
    return;
  }
  const all = await loadProblemSets();
  atomicWriteJson(
    PROBLEM_SETS_FILE,
    all.map((item) => (item.id === record.id ? record : item))
  );
}

async function removeProblemSetRecord(id: string): Promise<boolean> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    const deleted = await sql`DELETE FROM problem_sets WHERE id = ${id} RETURNING id`;
    return deleted.length > 0;
  }
  const all = await loadProblemSets();
  const next = all.filter((item) => item.id !== id);
  if (next.length === all.length) return false;
  atomicWriteJson(PROBLEM_SETS_FILE, next);
  return true;
}

async function loadScheduleEvents(): Promise<CalendarEvent[]> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    await ensureScheduleSeeded(sql);
    const rows = await sql`
      SELECT id, type, title, recurrence, day_of_week, event_date, excluded_dates,
             start_time, end_time, format, note, created_at, updated_at
      FROM schedule_events
      ORDER BY created_at ASC, id ASC
    `;
    return rows.map((row) => rowToCalendarEvent(row));
  }

  try {
    ensureDataDir();
    if (!fs.existsSync(SCHEDULE_FILE)) {
      atomicWriteJson(SCHEDULE_FILE, SEED_CALENDAR_EVENTS);
      return [...SEED_CALENDAR_EVENTS];
    }
    const raw = fs.readFileSync(SCHEDULE_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CalendarEvent[]) : [...SEED_CALENDAR_EVENTS];
  } catch {
    return [...SEED_CALENDAR_EVENTS];
  }
}

async function insertScheduleEvent(record: CalendarEvent): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    await ensureScheduleSeeded(sql);
    const excludedJson =
      record.excludedDates && record.excludedDates.length > 0
        ? JSON.stringify(record.excludedDates)
        : null;
    await sql`
      INSERT INTO schedule_events (
        id, type, title, recurrence, day_of_week, event_date, excluded_dates,
        start_time, end_time, format, note, created_at, updated_at
      ) VALUES (
        ${record.id}, ${record.type}, ${record.title}, ${record.recurrence},
        ${record.dayOfWeek ?? null}, ${record.date ?? null}, CAST(${excludedJson} AS jsonb),
        ${record.startTime}, ${record.endTime}, ${record.format}, ${record.note},
        ${record.createdAt}, ${record.updatedAt}
      )
    `;
    return;
  }
  const all = await loadScheduleEvents();
  atomicWriteJson(SCHEDULE_FILE, [...all, record]);
}

async function updateScheduleEventRecord(record: CalendarEvent): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    const excludedJson =
      record.excludedDates && record.excludedDates.length > 0
        ? JSON.stringify(record.excludedDates)
        : null;
    await sql`
      UPDATE schedule_events
      SET type = ${record.type},
          title = ${record.title},
          recurrence = ${record.recurrence},
          day_of_week = ${record.dayOfWeek ?? null},
          event_date = ${record.date ?? null},
          excluded_dates = CAST(${excludedJson} AS jsonb),
          start_time = ${record.startTime},
          end_time = ${record.endTime},
          format = ${record.format},
          note = ${record.note},
          updated_at = ${record.updatedAt}
      WHERE id = ${record.id}
    `;
    return;
  }
  const all = await loadScheduleEvents();
  atomicWriteJson(
    SCHEDULE_FILE,
    all.map((item) => (item.id === record.id ? record : item))
  );
}

async function applyScheduleSingleOverride(
  updatedSeries: CalendarEvent,
  overrideEvent: CalendarEvent
): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    const seriesExcludedJson =
      updatedSeries.excludedDates && updatedSeries.excludedDates.length > 0
        ? JSON.stringify(updatedSeries.excludedDates)
        : null;
    const overrideExcludedJson =
      overrideEvent.excludedDates && overrideEvent.excludedDates.length > 0
        ? JSON.stringify(overrideEvent.excludedDates)
        : null;
    await sql.transaction([
      sql`
        UPDATE schedule_events
        SET excluded_dates = CAST(${seriesExcludedJson} AS jsonb),
            updated_at = ${updatedSeries.updatedAt}
        WHERE id = ${updatedSeries.id}
      `,
      sql`
        INSERT INTO schedule_events (
          id, type, title, recurrence, day_of_week, event_date, excluded_dates,
          start_time, end_time, format, note, created_at, updated_at
        ) VALUES (
          ${overrideEvent.id}, ${overrideEvent.type}, ${overrideEvent.title},
          ${overrideEvent.recurrence}, ${overrideEvent.dayOfWeek ?? null},
          ${overrideEvent.date ?? null}, CAST(${overrideExcludedJson} AS jsonb),
          ${overrideEvent.startTime}, ${overrideEvent.endTime},
          ${overrideEvent.format}, ${overrideEvent.note},
          ${overrideEvent.createdAt}, ${overrideEvent.updatedAt}
        )
      `,
    ]);
    return;
  }
  const all = await loadScheduleEvents();
  const next = all.map((item) => (item.id === updatedSeries.id ? updatedSeries : item));
  next.push(overrideEvent);
  atomicWriteJson(SCHEDULE_FILE, next);
}

async function removeScheduleEventRecord(id: string): Promise<boolean> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    const deleted = await sql`DELETE FROM schedule_events WHERE id = ${id} RETURNING id`;
    return deleted.length > 0;
  }
  const all = await loadScheduleEvents();
  const next = all.filter((item) => item.id !== id);
  if (next.length === all.length) return false;
  atomicWriteJson(SCHEDULE_FILE, next);
  return true;
}

async function loadConsultationRequests(): Promise<ConsultationBookingRequest[]> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    const rows = await sql`
      SELECT id, student_name, contact_email, contact_phone, topic,
             preferred_date, preferred_start_time, preferred_end_time,
             display_summary, format, notes, status, calendar_event_id,
             created_at, updated_at
      FROM consultation_requests
      ORDER BY created_at DESC
      LIMIT 500
    `;
    return rows.map((row) => rowToBooking(row));
  }

  try {
    ensureDataDir();
    if (!fs.existsSync(BOOKINGS_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(BOOKINGS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ConsultationBookingRequest[]) : [];
  } catch {
    return [];
  }
}

async function insertConsultationRequest(record: ConsultationBookingRequest): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    await sql`
      INSERT INTO consultation_requests (
        id, student_name, contact_email, contact_phone, topic,
        preferred_date, preferred_start_time, preferred_end_time,
        display_summary, format, notes, status, calendar_event_id,
        created_at, updated_at
      ) VALUES (
        ${record.id}, ${record.studentName}, ${record.contactEmail},
        ${record.contactPhone}, ${record.topic}, ${record.preferredDate},
        ${record.preferredStartTime}, ${record.preferredEndTime},
        ${record.displaySummary}, ${record.format}, ${record.notes},
        ${record.status}, ${record.calendarEventId ?? null},
        ${record.createdAt}, ${record.updatedAt}
      )
    `;
    return;
  }
  const existing = await loadConsultationRequests();
  atomicWriteJson(BOOKINGS_FILE, [record, ...existing].slice(0, 500));
}

async function updateConsultationRequestRecord(
  updated: ConsultationBookingRequest,
  calendarEvent?: CalendarEvent
): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    if (calendarEvent) {
      await ensureScheduleSeeded(sql);
      const excludedJson =
        calendarEvent.excludedDates && calendarEvent.excludedDates.length > 0
          ? JSON.stringify(calendarEvent.excludedDates)
          : null;
      await sql.transaction([
        sql`
          INSERT INTO schedule_events (
            id, type, title, recurrence, day_of_week, event_date, excluded_dates,
            start_time, end_time, format, note, created_at, updated_at
          ) VALUES (
            ${calendarEvent.id}, ${calendarEvent.type}, ${calendarEvent.title},
            ${calendarEvent.recurrence}, ${calendarEvent.dayOfWeek ?? null},
            ${calendarEvent.date ?? null}, CAST(${excludedJson} AS jsonb),
            ${calendarEvent.startTime}, ${calendarEvent.endTime},
            ${calendarEvent.format}, ${calendarEvent.note},
            ${calendarEvent.createdAt}, ${calendarEvent.updatedAt}
          )
        `,
        sql`
          UPDATE consultation_requests
          SET status = ${updated.status},
              calendar_event_id = ${updated.calendarEventId ?? null},
              updated_at = ${updated.updatedAt}
          WHERE id = ${updated.id}
        `,
      ]);
      return;
    }
    await sql`
      UPDATE consultation_requests
      SET status = ${updated.status},
          calendar_event_id = ${updated.calendarEventId ?? null},
          updated_at = ${updated.updatedAt}
      WHERE id = ${updated.id}
    `;
    return;
  }

  if (calendarEvent) {
    const calEvents = await loadScheduleEvents();
    atomicWriteJson(SCHEDULE_FILE, [...calEvents, calendarEvent]);
  }
  const all = await loadConsultationRequests();
  atomicWriteJson(
    BOOKINGS_FILE,
    all.map((item) => (item.id === updated.id ? updated : item))
  );
}

async function removeConsultationRequestRecord(id: string): Promise<boolean> {
  const sql = getSql();
  if (sql) {
    await ensureSchema(sql);
    const deleted = await sql`DELETE FROM consultation_requests WHERE id = ${id} RETURNING id`;
    return deleted.length > 0;
  }
  const all = await loadConsultationRequests();
  const next = all.filter((item) => item.id !== id);
  if (next.length === all.length) return false;
  atomicWriteJson(BOOKINGS_FILE, next);
  return true;
}

function validateBookingPayload(
  body: unknown
): { ok: true; data: ConsultationBookingPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }
  const b = body as Record<string, unknown>;
  const studentName = typeof b.studentName === 'string' ? b.studentName.trim() : '';
  const contactEmail = typeof b.contactEmail === 'string' ? b.contactEmail.trim() : '';
  const contactPhone = typeof b.contactPhone === 'string' ? b.contactPhone.trim() : '';
  const topic = typeof b.topic === 'string' ? b.topic.trim() : '';
  const preferredDate = typeof b.preferredDate === 'string' ? b.preferredDate.trim() : '';
  const preferredStartTime =
    typeof b.preferredStartTime === 'string' ? b.preferredStartTime.trim() : '';
  const preferredEndTime =
    typeof b.preferredEndTime === 'string' ? b.preferredEndTime.trim() : '';
  const displaySummary = typeof b.displaySummary === 'string' ? b.displaySummary.trim() : '';
  const format = typeof b.format === 'string' ? b.format.trim() : '';
  const notes = typeof b.notes === 'string' ? b.notes.trim() : '';

  if (studentName.length < 2 || studentName.length > 80) {
    return { ok: false, error: 'Please enter your name (2–80 characters).' };
  }
  if (
    contactEmail.length < 5 ||
    contactEmail.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)
  ) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (contactPhone.length > 40) {
    return { ok: false, error: 'Phone or WhatsApp number must be 40 characters or fewer.' };
  }
  if (topic.length < 2 || topic.length > 100) {
    return { ok: false, error: 'Please choose a consultation topic.' };
  }
  const isFlexible = preferredDate === '' || preferredDate === 'Flexible';
  if (!isFlexible && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    return { ok: false, error: 'Preferred date must be YYYY-MM-DD or Flexible.' };
  }
  if (!isFlexible && (!isValidTimeHHMM(preferredStartTime) || !isValidTimeHHMM(preferredEndTime))) {
    return { ok: false, error: 'Preferred times must use HH:MM format.' };
  }
  if (displaySummary.length > 160) {
    return { ok: false, error: 'Slot summary is too long.' };
  }
  if (format.length > 60) {
    return { ok: false, error: 'Format must be 60 characters or fewer.' };
  }
  if (notes.length > 600) {
    return { ok: false, error: 'Notes must be 600 characters or fewer.' };
  }

  return {
    ok: true,
    data: {
      studentName,
      contactEmail,
      contactPhone,
      topic,
      preferredDate: isFlexible ? 'Flexible' : preferredDate,
      preferredStartTime: isFlexible ? '' : preferredStartTime,
      preferredEndTime: isFlexible ? '' : preferredEndTime,
      displaySummary: displaySummary || (isFlexible ? 'Flexible / By Arrangement' : preferredDate),
      format: format || 'Online',
      notes,
    },
  };
}

function isValidTimeHHMM(val: string): boolean {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(val);
}

function validateSchedulePayload(
  body: unknown
): { ok: true; data: CalendarEventPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }
  const b = body as Record<string, unknown>;
  const type = typeof b.type === 'string' ? (b.type as CalendarBlockType) : null;
  const title = typeof b.title === 'string' ? b.title.trim() : '';
  const recurrence = typeof b.recurrence === 'string' ? (b.recurrence as CalendarRecurrence) : null;
  const startTime = typeof b.startTime === 'string' ? b.startTime.trim() : '';
  const endTime = typeof b.endTime === 'string' ? b.endTime.trim() : '';
  const format = typeof b.format === 'string' ? b.format.trim() : '';
  const note = typeof b.note === 'string' ? b.note.trim() : '';

  if (!type || !VALID_CAL_TYPES.has(type)) {
    return { ok: false, error: 'Event type must be "available" or "busy".' };
  }
  if (title.length < 1 || title.length > 80) {
    return { ok: false, error: 'Title must be between 1 and 80 characters.' };
  }
  if (!recurrence || !VALID_RECURRENCES.has(recurrence)) {
    return { ok: false, error: 'Recurrence must be "weekly" or "once".' };
  }
  if (!isValidTimeHHMM(startTime) || !isValidTimeHHMM(endTime)) {
    return { ok: false, error: 'Times must use 24-hour HH:MM format.' };
  }
  if (endTime <= startTime) {
    return { ok: false, error: 'End time must be after start time.' };
  }
  if (format.length > 48) {
    return { ok: false, error: 'Format must be 48 characters or fewer.' };
  }
  if (note.length > 240) {
    return { ok: false, error: 'Note must be 240 characters or fewer.' };
  }

  let dayOfWeek: number | undefined;
  let date: string | undefined;

  if (recurrence === 'weekly') {
    if (typeof b.dayOfWeek !== 'number' || !Number.isInteger(b.dayOfWeek) || b.dayOfWeek < 0 || b.dayOfWeek > 6) {
      return { ok: false, error: 'Weekly events require a valid dayOfWeek (0–6).' };
    }
    dayOfWeek = b.dayOfWeek;
  } else {
    const rawDate = typeof b.date === 'string' ? b.date.trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
      return { ok: false, error: 'Single-date events require a YYYY-MM-DD date.' };
    }
    date = rawDate;
  }

  let excludedDates: string[] | undefined;
  if (Array.isArray(b.excludedDates)) {
    const clean = Array.from(
      new Set(
        b.excludedDates
          .filter((d): d is string => typeof d === 'string')
          .map((d) => d.trim())
          .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
      )
    ).slice(0, 365);
    if (clean.length > 0) {
      excludedDates = clean;
    }
  }

  return {
    ok: true,
    data: {
      type,
      title,
      recurrence,
      dayOfWeek,
      date,
      excludedDates,
      startTime,
      endTime,
      format,
      note,
    },
  };
}

async function loadAdminCredential(): Promise<StoredAdminCredential | null> {
  const sql = getSql();
  if (sql) {
    try {
      await ensureSchema(sql);
      const rows = await sql`SELECT value FROM app_settings WHERE key = 'admin_auth_v1'`;
      const parsed = (rows[0]?.value ?? null) as Partial<StoredAdminCredential> | null;
      if (
        parsed &&
        typeof parsed.saltHex === 'string' &&
        typeof parsed.hashHex === 'string' &&
        parsed.saltHex.length === 32 &&
        parsed.hashHex.length === 128
      ) {
        return parsed as StoredAdminCredential;
      }
    } catch {
      // Fall through to local check
    }
  }
  if (!fs.existsSync(ADMIN_AUTH_FILE)) return null;
  try {
    const raw = fs.readFileSync(ADMIN_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredAdminCredential>;
    if (
      typeof parsed.saltHex === 'string' &&
      typeof parsed.hashHex === 'string' &&
      parsed.saltHex.length === 32 &&
      parsed.hashHex.length === 128
    ) {
      return parsed as StoredAdminCredential;
    }
    return null;
  } catch {
    return null;
  }
}

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE ?? '').trim();
}

function signSessionToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: expiresAt,
      nonce: crypto.randomBytes(12).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: unknown;
      exp?: unknown;
    };
    return (
      decoded.role === 'admin' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function extractBearerToken(req: Request): string {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return '';
  return header.slice('Bearer '.length).trim();
}

function isRequestAuthenticated(req: Request): boolean {
  const token = extractBearerToken(req);
  return token.length > 0 && verifySessionToken(token);
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!isRequestAuthenticated(req)) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  next();
}

async function verifyPasscodeAttempt(attempt: string): Promise<boolean> {
  const envPass = getEnvPasscode();
  if (envPass.length > 0) {
    const aDigest = crypto.createHash('sha256').update(attempt).digest();
    const bDigest = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(aDigest, bDigest);
  }
  const stored = await loadAdminCredential();
  if (!stored) return false;
  const derived = crypto.scryptSync(attempt, Buffer.from(stored.saltHex, 'hex'), 64);
  const target = Buffer.from(stored.hashHex, 'hex');
  return derived.length === target.length && crypto.timingSafeEqual(derived, target);
}

function sanitizeId(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function validateProblemPayload(
  body: unknown
): { ok: true; data: Omit<ProblemSetRecord, 'id' | 'createdAt' | 'updatedAt'> } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }
  const b = body as Record<string, unknown>;

  const title = typeof b.title === 'string' ? b.title.trim() : '';
  const setCode = typeof b.setCode === 'string' ? b.setCode.trim() : '';
  const date = typeof b.date === 'string' ? b.date.trim() : '';
  const discipline = typeof b.discipline === 'string' ? (b.discipline as ProblemSetDiscipline) : null;
  const difficulty = typeof b.difficulty === 'string' ? (b.difficulty as ProblemSetDifficulty) : null;
  const sourceNote = typeof b.sourceNote === 'string' ? b.sourceNote.trim() : '';
  const summary = typeof b.summary === 'string' ? b.summary.trim() : '';
  const bodyTex = typeof b.bodyTex === 'string' ? b.bodyTex.trim() : '';
  const status = typeof b.status === 'string' ? (b.status as ProblemSetStatus) : null;

  if (title.length < 3 || title.length > 180) {
    return { ok: false, error: 'Title must be between 3 and 180 characters.' };
  }
  if (setCode.length < 1 || setCode.length > 32) {
    return { ok: false, error: 'Set code must be between 1 and 32 characters.' };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { ok: false, error: 'Date must use YYYY-MM-DD format.' };
  }
  if (!discipline || !VALID_DISCIPLINES.has(discipline)) {
    return { ok: false, error: 'Invalid discipline selected.' };
  }
  if (!difficulty || !VALID_DIFFICULTIES.has(difficulty)) {
    return { ok: false, error: 'Invalid difficulty level.' };
  }
  if (!status || !VALID_STATUSES.has(status)) {
    return { ok: false, error: 'Invalid publication status.' };
  }
  if (sourceNote.length > 160) {
    return { ok: false, error: 'Source note must be 160 characters or fewer.' };
  }
  if (summary.length < 5 || summary.length > 480) {
    return { ok: false, error: 'Summary must be between 5 and 480 characters.' };
  }
  if (bodyTex.length < 10 || bodyTex.length > 120_000) {
    return { ok: false, error: 'LaTeX manuscript must be between 10 and 120,000 characters.' };
  }

  let tags: string[] = [];
  if (Array.isArray(b.tags)) {
    tags = b.tags
      .filter((t): t is string => typeof t === 'string')
      .map((t) => t.trim())
      .filter((t) => t.length > 0 && t.length <= 32)
      .slice(0, 8);
  }

  return {
    ok: true,
    data: {
      setCode,
      title,
      date,
      discipline,
      difficulty,
      sourceNote,
      summary,
      bodyTex,
      tags,
      status,
    },
  };
}

function sortProblemSets(items: ProblemSetRecord[]): ProblemSetRecord[] {
  return [...items].sort((a, b) => {
    const dCmp = b.date.localeCompare(a.date);
    if (dCmp !== 0) return dCmp;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

function asyncRoute(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    void fn(req, res, next).catch(next);
  };
}

export function createApiApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // Never cache dynamic API reads or mutations across browser or edge CDN
  app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    next();
  });

  // Ensure initial seed files exist locally on boot when running without Postgres
  if (!getSql()) {
    void loadProblemSets();
    void loadScheduleEvents();
  }

  // Public read route: published problem sets only
  app.get(
    '/api/problem-sets',
    asyncRoute(async (_req: Request, res: Response) => {
      const all = await loadProblemSets();
      const published = sortProblemSets(all.filter((p) => p.status === 'published'));
      res.json({ problemSets: published });
    })
  );

  // Public read route: consultation & busy schedule calendar events
  app.get(
    '/api/schedule',
    asyncRoute(async (_req: Request, res: Response) => {
      const events = await loadScheduleEvents();
      res.json({ events });
    })
  );

  const bookingSubmissions = new Map<string, { count: number; resetAt: number }>();
  const BOOKING_WINDOW_MS = 15 * 60 * 1000;
  const MAX_BOOKING_SUBMISSIONS = 8;

  function isBookingRateLimited(clientKey: string): { limited: boolean; retryAfterSec: number } {
    const now = Date.now();
    const record = bookingSubmissions.get(clientKey);
    if (!record) return { limited: false, retryAfterSec: 0 };
    if (now >= record.resetAt) {
      bookingSubmissions.delete(clientKey);
      return { limited: false, retryAfterSec: 0 };
    }
    if (record.count >= MAX_BOOKING_SUBMISSIONS) {
      return {
        limited: true,
        retryAfterSec: Math.max(1, Math.ceil((record.resetAt - now) / 1000)),
      };
    }
    return { limited: false, retryAfterSec: 0 };
  }

  function recordBookingSubmission(clientKey: string) {
    const now = Date.now();
    const existing = bookingSubmissions.get(clientKey);
    if (!existing || now >= existing.resetAt) {
      bookingSubmissions.set(clientKey, { count: 1, resetAt: now + BOOKING_WINDOW_MS });
    } else {
      existing.count += 1;
    }
  }

  // Public write route: submit an in-page consultation booking request
  app.post(
    '/api/consultations',
    asyncRoute(async (req: Request, res: Response) => {
      const clientKey = getClientKey(req);
      const rateCheck = isBookingRateLimited(clientKey);
      if (rateCheck.limited) {
        res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
        res.status(429).json({
          error: `Too many requests submitted recently. Please try again in ${Math.ceil(
            rateCheck.retryAfterSec / 60
          )} minute(s).`,
        });
        return;
      }

      const check = validateBookingPayload(req.body);
      if (!check.ok) {
        res.status(400).json({ error: check.error });
        return;
      }

      recordBookingSubmission(clientKey);
      const now = new Date().toISOString();
      const id = `req-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
      const record: ConsultationBookingRequest = {
        id,
        ...check.data,
        status: 'pending',
        createdAt: now,
        updatedAt: now,
      };

      await insertConsultationRequest(record);
      res.status(201).json({ request: record });
    })
  );

  const loginFailures = new Map<string, { count: number; resetAt: number }>();
  const LOGIN_WINDOW_MS = 15 * 60 * 1000;
  const MAX_LOGIN_ATTEMPTS = 5;

  function getClientKey(req: Request): string {
    return req.ip || req.socket.remoteAddress || 'unknown';
  }

  function isLoginRateLimited(clientKey: string): { limited: boolean; retryAfterSec: number } {
    const now = Date.now();
    const record = loginFailures.get(clientKey);
    if (!record) return { limited: false, retryAfterSec: 0 };
    if (now >= record.resetAt) {
      loginFailures.delete(clientKey);
      return { limited: false, retryAfterSec: 0 };
    }
    if (record.count >= MAX_LOGIN_ATTEMPTS) {
      return {
        limited: true,
        retryAfterSec: Math.max(1, Math.ceil((record.resetAt - now) / 1000)),
      };
    }
    return { limited: false, retryAfterSec: 0 };
  }

  function recordLoginFailure(clientKey: string) {
    const now = Date.now();
    const existing = loginFailures.get(clientKey);
    if (!existing || now >= existing.resetAt) {
      loginFailures.set(clientKey, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    } else {
      existing.count += 1;
    }
  }

  app.use('/api/admin', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  // Admin auth status
  app.get(
    '/api/admin/status',
    asyncRoute(async (req: Request, res: Response) => {
      const configured = getEnvPasscode().length > 0 || (await loadAdminCredential()) !== null;
      const storage = getStorageInfo();
      res.json({
        configured,
        authenticated: isRequestAuthenticated(req),
        persistentStorage: storage.persistentStorage,
        storageMode: storage.storageMode,
      });
    })
  );

  // Admin login (server-side passcode verification with brute-force rate limiting)
  app.post(
    '/api/admin/login',
    asyncRoute(async (req: Request, res: Response) => {
      const configured = getEnvPasscode().length > 0 || (await loadAdminCredential()) !== null;
      if (!configured) {
        res.status(403).json({
          error: 'Admin access is locked because ADMIN_PASSCODE is not configured on this server.',
        });
        return;
      }
      const clientKey = getClientKey(req);
      const rateCheck = isLoginRateLimited(clientKey);
      if (rateCheck.limited) {
        res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
        res.status(429).json({
          error: `Too many failed attempts. Try again in ${Math.ceil(rateCheck.retryAfterSec / 60)} minute(s).`,
        });
        return;
      }
      const password =
        req.body && typeof req.body.password === 'string' ? req.body.password : '';
      if (!password || password.length > 128 || !(await verifyPasscodeAttempt(password))) {
        recordLoginFailure(clientKey);
        res.status(401).json({ error: 'Invalid admin passcode.' });
        return;
      }
      loginFailures.delete(clientKey);
      const session = signSessionToken();
      res.json(session);
    })
  );

  app.post('/api/admin/logout', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Protected admin CRUD routes
  app.get(
    '/api/admin/problem-sets',
    requireAdmin,
    asyncRoute(async (_req: Request, res: Response) => {
      const all = sortProblemSets(await loadProblemSets());
      res.json({ problemSets: all });
    })
  );

  app.post(
    '/api/admin/problem-sets',
    requireAdmin,
    asyncRoute(async (req: Request, res: Response) => {
      const check = validateProblemPayload(req.body);
      if (!check.ok) {
        res.status(400).json({ error: check.error });
        return;
      }
      const baseSlug = sanitizeId(`${check.data.setCode}-${check.data.title}`) || 'problem-set';
      const uniqueId = `${baseSlug}-${crypto.randomBytes(3).toString('hex')}`;
      const now = new Date().toISOString();
      const record: ProblemSetRecord = {
        id: uniqueId,
        ...check.data,
        createdAt: now,
        updatedAt: now,
      };
      await insertProblemSet(record);
      res.status(201).json({ problemSet: record });
    })
  );

  app.put(
    '/api/admin/problem-sets/:id',
    requireAdmin,
    asyncRoute(async (req: Request, res: Response) => {
      const rawId = typeof req.params.id === 'string' ? req.params.id : '';
      if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
        res.status(400).json({ error: 'Invalid problem set ID.' });
        return;
      }
      const check = validateProblemPayload(req.body);
      if (!check.ok) {
        res.status(400).json({ error: check.error });
        return;
      }
      const all = await loadProblemSets();
      const idx = all.findIndex((item) => item.id === rawId);
      if (idx === -1) {
        res.status(404).json({ error: 'Problem set not found.' });
        return;
      }
      const updated: ProblemSetRecord = {
        ...all[idx],
        ...check.data,
        updatedAt: new Date().toISOString(),
      };
      await updateProblemSetRecord(updated);
      res.json({ problemSet: updated });
    })
  );

  app.delete(
    '/api/admin/problem-sets/:id',
    requireAdmin,
    asyncRoute(async (req: Request, res: Response) => {
      const rawId = typeof req.params.id === 'string' ? req.params.id : '';
      if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
        res.status(400).json({ error: 'Invalid problem set ID.' });
        return;
      }
      const removed = await removeProblemSetRecord(rawId);
      if (!removed) {
        res.status(404).json({ error: 'Problem set not found.' });
        return;
      }
      res.json({ ok: true });
    })
  );

  // Protected admin schedule CRUD routes
  app.get(
    '/api/admin/schedule',
    requireAdmin,
    asyncRoute(async (_req: Request, res: Response) => {
      const events = await loadScheduleEvents();
      const storage = getStorageInfo();
      res.json({ events, persistentStorage: storage.persistentStorage });
    })
  );

  app.post(
    '/api/admin/schedule',
    requireAdmin,
    asyncRoute(async (req: Request, res: Response) => {
      const check = validateSchedulePayload(req.body);
      if (!check.ok) {
        res.status(400).json({ error: check.error });
        return;
      }
      const baseSlug = sanitizeId(`${check.data.type}-${check.data.title}`) || 'cal-event';
      const uniqueId = `${baseSlug}-${crypto.randomBytes(3).toString('hex')}`;
      const now = new Date().toISOString();
      const record: CalendarEvent = {
        id: uniqueId,
        ...check.data,
        createdAt: now,
        updatedAt: now,
      };
      await insertScheduleEvent(record);
      const storage = getStorageInfo();
      res.status(201).json({ event: record, persistentStorage: storage.persistentStorage });
    })
  );

  app.put(
    '/api/admin/schedule/:id',
    requireAdmin,
    asyncRoute(async (req: Request, res: Response) => {
      const rawId = typeof req.params.id === 'string' ? req.params.id : '';
      if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
        res.status(400).json({ error: 'Invalid calendar event ID.' });
        return;
      }
      const rawBody = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
        string,
        unknown
      >;
      const editScope = rawBody.editScope === 'single' ? 'single' : 'series';
      const occurrenceDate =
        typeof rawBody.occurrenceDate === 'string' ? rawBody.occurrenceDate.trim() : '';

      const check = validateSchedulePayload(req.body);
      if (!check.ok) {
        res.status(400).json({ error: check.error });
        return;
      }
      const all = await loadScheduleEvents();
      const idx = all.findIndex((item) => item.id === rawId);
      if (idx === -1) {
        res.status(404).json({ error: 'Calendar event not found.' });
        return;
      }

      const existing = all[idx];
      const now = new Date().toISOString();
      const storage = getStorageInfo();

      if (
        existing.recurrence === 'weekly' &&
        editScope === 'single' &&
        /^\d{4}-\d{2}-\d{2}$/.test(occurrenceDate)
      ) {
        const nextExcluded = Array.from(
          new Set([...(existing.excludedDates ?? []), occurrenceDate])
        ).slice(0, 365);
        const updatedSeries: CalendarEvent = {
          ...existing,
          excludedDates: nextExcluded,
          updatedAt: now,
        };
        const baseSlug = sanitizeId(`${check.data.type}-${check.data.title}`) || 'cal-event';
        const overrideId = `${baseSlug}-${crypto.randomBytes(3).toString('hex')}`;
        const overrideEvent: CalendarEvent = {
          id: overrideId,
          type: check.data.type,
          title: check.data.title,
          recurrence: 'once',
          date: check.data.date ?? occurrenceDate,
          startTime: check.data.startTime,
          endTime: check.data.endTime,
          format: check.data.format,
          note: check.data.note,
          createdAt: now,
          updatedAt: now,
        };
        await applyScheduleSingleOverride(updatedSeries, overrideEvent);
        res.json({
          event: overrideEvent,
          updatedSeries,
          persistentStorage: storage.persistentStorage,
        });
        return;
      }

      const updated: CalendarEvent = {
        ...existing,
        ...check.data,
        dayOfWeek: check.data.recurrence === 'weekly' ? check.data.dayOfWeek : undefined,
        date: check.data.recurrence === 'once' ? check.data.date : undefined,
        excludedDates:
          check.data.recurrence === 'weekly'
            ? check.data.excludedDates ?? existing.excludedDates
            : undefined,
        updatedAt: now,
      };
      await updateScheduleEventRecord(updated);
      res.json({ event: updated, persistentStorage: storage.persistentStorage });
    })
  );

  app.delete(
    '/api/admin/schedule/:id',
    requireAdmin,
    asyncRoute(async (req: Request, res: Response) => {
      const rawId = typeof req.params.id === 'string' ? req.params.id : '';
      if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
        res.status(400).json({ error: 'Invalid calendar event ID.' });
        return;
      }
      const scope = req.query.scope === 'single' ? 'single' : 'series';
      const occDate = typeof req.query.date === 'string' ? req.query.date.trim() : '';

      const all = await loadScheduleEvents();
      const idx = all.findIndex((item) => item.id === rawId);
      if (idx === -1) {
        res.status(404).json({ error: 'Calendar event not found.' });
        return;
      }

      const existing = all[idx];
      const storage = getStorageInfo();
      if (
        existing.recurrence === 'weekly' &&
        scope === 'single' &&
        /^\d{4}-\d{2}-\d{2}$/.test(occDate)
      ) {
        const nextExcluded = Array.from(
          new Set([...(existing.excludedDates ?? []), occDate])
        ).slice(0, 365);
        const updatedSeries: CalendarEvent = {
          ...existing,
          excludedDates: nextExcluded,
          updatedAt: new Date().toISOString(),
        };
        await updateScheduleEventRecord(updatedSeries);
        res.json({ ok: true, updatedSeries, persistentStorage: storage.persistentStorage });
        return;
      }

      await removeScheduleEventRecord(rawId);
      res.json({ ok: true, deletedId: rawId, persistentStorage: storage.persistentStorage });
    })
  );

  // Protected admin consultation booking management routes
  app.get(
    '/api/admin/consultations',
    requireAdmin,
    asyncRoute(async (_req: Request, res: Response) => {
      const requests = (await loadConsultationRequests()).sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      );
      res.json({ requests });
    })
  );

  app.patch(
    '/api/admin/consultations/:id',
    requireAdmin,
    asyncRoute(async (req: Request, res: Response) => {
      const rawId = typeof req.params.id === 'string' ? req.params.id : '';
      if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
        res.status(400).json({ error: 'Invalid booking request ID.' });
        return;
      }
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
        string,
        unknown
      >;
      const nextStatus = typeof body.status === 'string' ? (body.status as BookingStatus) : null;
      if (!nextStatus || !VALID_BOOKING_STATUSES.has(nextStatus)) {
        res.status(400).json({ error: 'Invalid status. Must be pending, approved, or declined.' });
        return;
      }
      const blockCalendar = body.blockCalendar === true;

      const all = await loadConsultationRequests();
      const idx = all.findIndex((r) => r.id === rawId);
      if (idx === -1) {
        res.status(404).json({ error: 'Booking request not found.' });
        return;
      }

      const existing = all[idx];
      const now = new Date().toISOString();
      let calendarEvent: CalendarEvent | undefined;
      let linkedCalendarId = existing.calendarEventId;

      if (
        nextStatus === 'approved' &&
        blockCalendar &&
        !linkedCalendarId &&
        /^\d{4}-\d{2}-\d{2}$/.test(existing.preferredDate) &&
        isValidTimeHHMM(existing.preferredStartTime) &&
        isValidTimeHHMM(existing.preferredEndTime) &&
        existing.preferredEndTime > existing.preferredStartTime
      ) {
        const baseSlug = sanitizeId(`busy-${existing.studentName}`) || 'cal-booked';
        const newEventId = `${baseSlug}-${crypto.randomBytes(3).toString('hex')}`;
        calendarEvent = {
          id: newEventId,
          type: 'busy',
          title: `Consultation · ${existing.studentName}`.slice(0, 80),
          recurrence: 'once',
          date: existing.preferredDate,
          startTime: existing.preferredStartTime,
          endTime: existing.preferredEndTime,
          format: (existing.format || 'Booked').slice(0, 48),
          note: existing.topic.slice(0, 240),
          createdAt: now,
          updatedAt: now,
        };
        linkedCalendarId = newEventId;
      }

      const updated: ConsultationBookingRequest = {
        ...existing,
        status: nextStatus,
        ...(linkedCalendarId ? { calendarEventId: linkedCalendarId } : {}),
        updatedAt: now,
      };
      await updateConsultationRequestRecord(updated, calendarEvent);
      res.json({ request: updated, ...(calendarEvent ? { calendarEvent } : {}) });
    })
  );

  app.delete(
    '/api/admin/consultations/:id',
    requireAdmin,
    asyncRoute(async (req: Request, res: Response) => {
      const rawId = typeof req.params.id === 'string' ? req.params.id : '';
      if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
        res.status(400).json({ error: 'Invalid booking request ID.' });
        return;
      }
      const removed = await removeConsultationRequestRecord(rawId);
      if (!removed) {
        res.status(404).json({ error: 'Booking request not found.' });
        return;
      }
      res.json({ ok: true, deletedId: rawId });
    })
  );

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = err instanceof Error ? err.message : 'Unexpected server error.';
    if (!res.headersSent) {
      res.status(500).json({ error: message });
    }
  });

  return app;
}

const vercelApp = createApiApp();
export default vercelApp;
