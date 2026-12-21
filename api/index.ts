import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { neon, type NeonQueryFunction } from '@neondatabase/serverless';
import express, { type NextFunction, type Request, type Response } from 'express';
import { SEED_PROBLEM_SETS } from '../src/data/seedProblemSets.js';

type ProblemSetDiscipline =
  | 'Advanced Chemistry'
  | 'Advanced Physics'
  | 'Advanced Mathematics';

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
  'Advanced Chemistry',
  'Advanced Physics',
  'Advanced Mathematics',
]);

function normalizeDiscipline(raw: unknown): ProblemSetDiscipline {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (value === 'Advanced Chemistry' || value === 'Advanced Physics' || value === 'Advanced Mathematics') {
    return value;
  }
  if (value === 'Theoretical Physics' || value === 'Physics') {
    return 'Advanced Physics';
  }
  if (value === 'Mathematics Olympiad' || value === 'Mathematics') {
    return 'Advanced Mathematics';
  }
  return 'Advanced Chemistry';
}

const VALID_DIFFICULTIES = new Set<ProblemSetDifficulty>([
  'Introductory',
  'Intermediate',
  'Olympiad',
  'Research',
]);

const VALID_STATUSES = new Set<ProblemSetStatus>(['draft', 'published']);

const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'imanuel-website-data')
  : path.resolve(process.cwd(), 'data');
const PROBLEM_SETS_FILE = resolveDataPath('problem-sets.json');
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
    discipline: normalizeDiscipline(row.discipline),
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

  const metaV6 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v6'`;
  if (metaV6.length === 0) {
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

  const metaV7 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v7'`;
  if (metaV7.length === 0) {
    await sql`
      UPDATE problem_sets
      SET discipline = 'Theoretical Physics',
          updated_at = ${new Date().toISOString()}
      WHERE discipline = 'Physics' OR id = 'ps-032-dirac-weyl-majorana-fermions'
    `;
    await sql`
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('problem_sets_seeded_v7', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV8 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v8'`;
  if (metaV8.length === 0) {
    const qftProblemSetIds = new Set([
      'ps-033-noether-belinfante-canonical-quantization',
      'ps-034-feynman-propagator-wicks-theorem',
      'ps-035-lsz-reduction-scattering-cross-section',
      'ps-036-path-integrals-grassmann-schwinger-dyson',
      'ps-037-qed-traces-casimir-ward-identity',
      'ps-038-dim-reg-msbar-renormalization-group',
      'ps-039-qed-vacuum-polarization-uehling',
      'ps-040-yang-mills-faddeev-popov-asymptotic-freedom',
      'ps-041-goldstone-higgs-chiral-anomaly',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => qftProblemSetIds.has(entry.id))) {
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
      VALUES ('problem_sets_seeded_v8', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV9 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v9'`;
  if (metaV9.length === 0) {
    const auditedIds = new Set([
      'ps-001-ramanujan-nagell-vieta-descent',
      'ps-017-inversion-miquel-geometry',
      'ps-030-sabatier-volcano-degree-rate-control',
      'ps-035-lsz-reduction-scattering-cross-section',
      'ps-036-path-integrals-grassmann-schwinger-dyson',
      'ps-040-yang-mills-faddeev-popov-asymptotic-freedom',
      'ps-041-goldstone-higgs-chiral-anomaly',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => auditedIds.has(entry.id))) {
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
      VALUES ('problem_sets_seeded_v9', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV10 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v10'`;
  if (metaV10.length === 0) {
    const cdftIds = new Set([
      'ps-042-hohenberg-kohn-levy-lieb-derivative-discontinuity',
      'ps-043-electronegativity-equalization-eem-charge-transfer',
      'ps-044-functional-hierarchy-linear-response-berkowitz-parr',
      'ps-045-fukui-dual-descriptor-spin-polarized',
      'ps-046-maximum-hardness-minimum-electrophilicity-gazquez-mendez-hsab',
      'ps-047-grand-canonical-softness-kernel-electrodonating-accepting',
      'ps-048-nci-reduced-density-gradient-elf-qtaim',
      'ps-049-reaction-force-electronic-flux-polar-diels-alder',
      'ps-050-information-theoretic-dft-fisher-shannon-steric-potential',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => cdftIds.has(entry.id))) {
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
      VALUES ('problem_sets_seeded_v10', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV11 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v11'`;
  if (metaV11.length === 0) {
    const cdftAuditedIds = new Set([
      'ps-043-electronegativity-equalization-eem-charge-transfer',
      'ps-044-functional-hierarchy-linear-response-berkowitz-parr',
      'ps-045-fukui-dual-descriptor-spin-polarized',
      'ps-046-maximum-hardness-minimum-electrophilicity-gazquez-mendez-hsab',
      'ps-047-grand-canonical-softness-kernel-electrodonating-accepting',
      'ps-049-reaction-force-electronic-flux-polar-diels-alder',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => cdftAuditedIds.has(entry.id))) {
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
      VALUES ('problem_sets_seeded_v11', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV12 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v12'`;
  if (metaV12.length === 0) {
    const chemOlympiadIds = new Set([
      'ps-051-colligative-virial-donnan-thermodynamics',
      'ps-052-xrd-structure-factors-wustite-defects',
      'ps-053-complexometric-edta-masking-titrations',
      'ps-054-favorskii-luche-baeyer-villiger-beckmann',
      'ps-055-carbohydrate-anomeric-mutarotation-periodate',
      'ps-056-bioinorganic-hemoglobin-bohr-oxygen-carriers',
      'ps-057-radiochemistry-batemann-isochron-dating',
      'ps-058-polymer-carothers-flory-stockmayer-mayo-lewis',
      'ps-059-photochemistry-stern-volmer-fret',
      'ps-060-surface-bet-isotherm-ellingham-metallurgy',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => chemOlympiadIds.has(entry.id))) {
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
      VALUES ('problem_sets_seeded_v12', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV13 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v13'`;
  if (metaV13.length === 0) {
    const sanityAuditedIds = new Set([
      'ps-003-lte-cyclotomic-divisors',
      'ps-022-sharpless-felkin-anh-stereocontrol',
      'ps-033-noether-belinfante-canonical-quantization',
      'ps-034-feynman-propagator-wicks-theorem',
      'ps-037-qed-traces-casimir-ward-identity',
      'ps-038-dim-reg-msbar-renormalization-group',
      'ps-039-qed-vacuum-polarization-uehling',
      'ps-040-yang-mills-faddeev-popov-asymptotic-freedom',
      'ps-041-goldstone-higgs-chiral-anomaly',
      'ps-044-functional-hierarchy-linear-response-berkowitz-parr',
      'ps-045-fukui-dual-descriptor-spin-polarized',
      'ps-047-grand-canonical-softness-kernel-electrodonating-accepting',
      'ps-048-nci-reduced-density-gradient-elf-qtaim',
      'ps-050-information-theoretic-dft-fisher-shannon-steric-potential',
      'ps-051-colligative-virial-donnan-thermodynamics',
      'ps-052-xrd-structure-factors-wustite-defects',
      'ps-053-complexometric-edta-masking-titrations',
      'ps-054-favorskii-luche-baeyer-villiger-beckmann',
      'ps-055-carbohydrate-anomeric-mutarotation-periodate',
      'ps-056-bioinorganic-hemoglobin-bohr-oxygen-carriers',
      'ps-057-radiochemistry-batemann-isochron-dating',
      'ps-058-polymer-carothers-flory-stockmayer-mayo-lewis',
      'ps-059-photochemistry-stern-volmer-fret',
      'ps-060-surface-bet-isotherm-ellingham-metallurgy',
    ]);
    for (const item of SEED_PROBLEM_SETS.filter((entry) => sanityAuditedIds.has(entry.id))) {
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
          title = EXCLUDED.title,
          summary = EXCLUDED.summary,
          body_tex = EXCLUDED.body_tex,
          updated_at = EXCLUDED.updated_at
      `;
    }
    await sql`
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('problem_sets_seeded_v13', '{"seeded":true}'::jsonb, ${new Date().toISOString()})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  const metaV14 = await sql`SELECT value FROM app_settings WHERE key = 'problem_sets_seeded_v14'`;
  if (metaV14.length === 0) {
    const nowIso = new Date().toISOString();
    await sql`
      UPDATE problem_sets
      SET discipline = 'Advanced Chemistry',
          updated_at = ${nowIso}
      WHERE discipline IN ('Chemistry Olympiad', 'Physical & Quantum', 'Organic & Inorganic')
    `;
    await sql`
      UPDATE problem_sets
      SET discipline = 'Advanced Physics',
          updated_at = ${nowIso}
      WHERE discipline IN ('Theoretical Physics', 'Physics')
    `;
    await sql`
      UPDATE problem_sets
      SET discipline = 'Advanced Mathematics',
          updated_at = ${nowIso}
      WHERE discipline IN ('Mathematics Olympiad', 'Mathematics')
    `;
    await sql`
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('problem_sets_seeded_v14', '{"seeded":true}'::jsonb, ${nowIso})
      ON CONFLICT (key) DO NOTHING
    `;
  }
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
    if (!Array.isArray(parsed)) return [...SEED_PROBLEM_SETS];
    return (parsed as ProblemSetRecord[]).map((item) => ({
      ...item,
      discipline: normalizeDiscipline(item.discipline),
    }));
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

  app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    next();
  });

  if (!getSql()) {
    void loadProblemSets();
  }

  app.get(
    '/api/problem-sets',
    asyncRoute(async (_req: Request, res: Response) => {
      const all = await loadProblemSets();
      const published = sortProblemSets(all.filter((p) => p.status === 'published'));
      res.json({ problemSets: published });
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
