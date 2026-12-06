import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { SEED_PROBLEM_SETS } from './src/data/seedProblemSets.ts';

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

const DATA_DIR = path.resolve(process.cwd(), 'data');
const PROBLEM_SETS_FILE = resolveDataPath('problem-sets.json');
const ADMIN_AUTH_FILE = resolveDataPath('admin-auth.json');

// Session signing secret held in env or ephemeral cryptographic memory
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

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

// Seed data imported from ./src/data/seedProblemSets.ts (PS-001 through PS-015)

function loadProblemSets(): ProblemSetRecord[] {
  ensureDataDir();
  if (!fs.existsSync(PROBLEM_SETS_FILE)) {
    atomicWriteJson(PROBLEM_SETS_FILE, SEED_PROBLEM_SETS);
    return [...SEED_PROBLEM_SETS];
  }
  try {
    const raw = fs.readFileSync(PROBLEM_SETS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ProblemSetRecord[]) : [...SEED_PROBLEM_SETS];
  } catch {
    return [...SEED_PROBLEM_SETS];
  }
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
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // Ensure initial seed file exists on boot
  loadProblemSets();

  // Public read route: published problem sets only
  app.get('/api/problem-sets', (_req: Request, res: Response) => {
    const all = loadProblemSets();
    const published = sortProblemSets(all.filter((p) => p.status === 'published'));
    res.json({ problemSets: published });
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

  const distDir = path.resolve(process.cwd(), 'dist');
  const distIndex = path.resolve(distDir, 'index.html');
  const isProd =
    process.env.NODE_ENV === 'production' ||
    (process.env.NODE_ENV !== 'development' && fs.existsSync(distIndex));

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
