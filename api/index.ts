import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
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
  | 'Organic & Inorganic';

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

function loadProblemSets(): ProblemSetRecord[] {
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

function loadScheduleEvents(): CalendarEvent[] {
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

function loadConsultationRequests(): ConsultationBookingRequest[] {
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

function loadAdminCredential(): StoredAdminCredential | null {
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

function verifyPasscodeAttempt(attempt: string): boolean {
  const envPass = getEnvPasscode();
  if (envPass.length > 0) {
    const aDigest = crypto.createHash('sha256').update(attempt).digest();
    const bDigest = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(aDigest, bDigest);
  }
  const stored = loadAdminCredential();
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

export function createApiApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // Ensure initial seed files exist on boot
  loadProblemSets();
  loadScheduleEvents();

  // Public read route: published problem sets only
  app.get('/api/problem-sets', (_req: Request, res: Response) => {
    const all = loadProblemSets();
    const published = sortProblemSets(all.filter((p) => p.status === 'published'));
    res.json({ problemSets: published });
  });

  // Public read route: consultation & busy schedule calendar events
  app.get('/api/schedule', (_req: Request, res: Response) => {
    const events = loadScheduleEvents();
    res.json({ events });
  });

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
  app.post('/api/consultations', (req: Request, res: Response) => {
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

    const existing = loadConsultationRequests();
    const next = [record, ...existing].slice(0, 500);
    atomicWriteJson(BOOKINGS_FILE, next);
    res.status(201).json({ request: record });
  });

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
  app.get('/api/admin/status', (req: Request, res: Response) => {
    const configured = getEnvPasscode().length > 0 || loadAdminCredential() !== null;
    res.json({
      configured,
      authenticated: isRequestAuthenticated(req),
    });
  });

  // Admin login (server-side passcode verification with brute-force rate limiting)
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const configured = getEnvPasscode().length > 0 || loadAdminCredential() !== null;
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
    if (!password || password.length > 128 || !verifyPasscodeAttempt(password)) {
      recordLoginFailure(clientKey);
      res.status(401).json({ error: 'Invalid admin passcode.' });
      return;
    }
    loginFailures.delete(clientKey);
    const session = signSessionToken();
    res.json(session);
  });

  app.post('/api/admin/logout', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Protected admin CRUD routes
  app.get('/api/admin/problem-sets', requireAdmin, (_req: Request, res: Response) => {
    const all = sortProblemSets(loadProblemSets());
    res.json({ problemSets: all });
  });

  app.post('/api/admin/problem-sets', requireAdmin, (req: Request, res: Response) => {
    const check = validateProblemPayload(req.body);
    if (!check.ok) {
      res.status(400).json({ error: check.error });
      return;
    }
    const all = loadProblemSets();
    const baseSlug = sanitizeId(`${check.data.setCode}-${check.data.title}`) || 'problem-set';
    const uniqueId = `${baseSlug}-${crypto.randomBytes(3).toString('hex')}`;
    const now = new Date().toISOString();
    const record: ProblemSetRecord = {
      id: uniqueId,
      ...check.data,
      createdAt: now,
      updatedAt: now,
    };
    atomicWriteJson(PROBLEM_SETS_FILE, [record, ...all]);
    res.status(201).json({ problemSet: record });
  });

  app.put('/api/admin/problem-sets/:id', requireAdmin, (req: Request, res: Response) => {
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
    const all = loadProblemSets();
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
    const next = [...all];
    next[idx] = updated;
    atomicWriteJson(PROBLEM_SETS_FILE, next);
    res.json({ problemSet: updated });
  });

  app.delete('/api/admin/problem-sets/:id', requireAdmin, (req: Request, res: Response) => {
    const rawId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
      res.status(400).json({ error: 'Invalid problem set ID.' });
      return;
    }
    const all = loadProblemSets();
    const next = all.filter((item) => item.id !== rawId);
    if (next.length === all.length) {
      res.status(404).json({ error: 'Problem set not found.' });
      return;
    }
    atomicWriteJson(PROBLEM_SETS_FILE, next);
    res.json({ ok: true });
  });

  // Protected admin schedule CRUD routes
  app.get('/api/admin/schedule', requireAdmin, (_req: Request, res: Response) => {
    const events = loadScheduleEvents();
    res.json({ events });
  });

  app.post('/api/admin/schedule', requireAdmin, (req: Request, res: Response) => {
    const check = validateSchedulePayload(req.body);
    if (!check.ok) {
      res.status(400).json({ error: check.error });
      return;
    }
    const all = loadScheduleEvents();
    const baseSlug = sanitizeId(`${check.data.type}-${check.data.title}`) || 'cal-event';
    const uniqueId = `${baseSlug}-${crypto.randomBytes(3).toString('hex')}`;
    const now = new Date().toISOString();
    const record: CalendarEvent = {
      id: uniqueId,
      ...check.data,
      createdAt: now,
      updatedAt: now,
    };
    atomicWriteJson(SCHEDULE_FILE, [...all, record]);
    res.status(201).json({ event: record });
  });

  app.put('/api/admin/schedule/:id', requireAdmin, (req: Request, res: Response) => {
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
    const all = loadScheduleEvents();
    const idx = all.findIndex((item) => item.id === rawId);
    if (idx === -1) {
      res.status(404).json({ error: 'Calendar event not found.' });
      return;
    }

    const existing = all[idx];
    const now = new Date().toISOString();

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
      const next = [...all];
      next[idx] = updatedSeries;
      next.push(overrideEvent);
      atomicWriteJson(SCHEDULE_FILE, next);
      res.json({ event: overrideEvent, updatedSeries });
      return;
    }

    const updated: CalendarEvent = {
      ...existing,
      ...check.data,
      excludedDates:
        check.data.recurrence === 'weekly'
          ? check.data.excludedDates ?? existing.excludedDates
          : undefined,
      updatedAt: now,
    };
    const next = [...all];
    next[idx] = updated;
    atomicWriteJson(SCHEDULE_FILE, next);
    res.json({ event: updated });
  });

  app.delete('/api/admin/schedule/:id', requireAdmin, (req: Request, res: Response) => {
    const rawId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
      res.status(400).json({ error: 'Invalid calendar event ID.' });
      return;
    }
    const scope = req.query.scope === 'single' ? 'single' : 'series';
    const occDate = typeof req.query.date === 'string' ? req.query.date.trim() : '';

    const all = loadScheduleEvents();
    const idx = all.findIndex((item) => item.id === rawId);
    if (idx === -1) {
      res.status(404).json({ error: 'Calendar event not found.' });
      return;
    }

    const existing = all[idx];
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
      const next = [...all];
      next[idx] = updatedSeries;
      atomicWriteJson(SCHEDULE_FILE, next);
      res.json({ ok: true, updatedSeries });
      return;
    }

    const next = all.filter((item) => item.id !== rawId);
    atomicWriteJson(SCHEDULE_FILE, next);
    res.json({ ok: true, deletedId: rawId });
  });

  // Protected admin consultation booking management routes
  app.get('/api/admin/consultations', requireAdmin, (_req: Request, res: Response) => {
    const requests = loadConsultationRequests().sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
    res.json({ requests });
  });

  app.patch('/api/admin/consultations/:id', requireAdmin, (req: Request, res: Response) => {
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

    const all = loadConsultationRequests();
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
      const calEvents = loadScheduleEvents();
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
      atomicWriteJson(SCHEDULE_FILE, [...calEvents, calendarEvent]);
      linkedCalendarId = newEventId;
    }

    const updated: ConsultationBookingRequest = {
      ...existing,
      status: nextStatus,
      ...(linkedCalendarId ? { calendarEventId: linkedCalendarId } : {}),
      updatedAt: now,
    };
    const nextRequests = [...all];
    nextRequests[idx] = updated;
    atomicWriteJson(BOOKINGS_FILE, nextRequests);
    res.json({ request: updated, ...(calendarEvent ? { calendarEvent } : {}) });
  });

  app.delete('/api/admin/consultations/:id', requireAdmin, (req: Request, res: Response) => {
    const rawId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[a-zA-Z0-9_-]{1,96}$/.test(rawId)) {
      res.status(400).json({ error: 'Invalid booking request ID.' });
      return;
    }
    const all = loadConsultationRequests();
    const next = all.filter((item) => item.id !== rawId);
    if (next.length === all.length) {
      res.status(404).json({ error: 'Booking request not found.' });
      return;
    }
    atomicWriteJson(BOOKINGS_FILE, next);
    res.json({ ok: true, deletedId: rawId });
  });

  return app;
}

const vercelApp = createApiApp();
export default vercelApp;
