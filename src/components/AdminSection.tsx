import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarCheck2,
  CalendarDays,
  Check,
  CheckCircle2,
  Columns2,
  Copy,
  Eye,
  FileCode2,
  Inbox,
  Lock,
  LogOut,
  Mail,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  XCircle,
} from 'lucide-react';
import type { PageId } from '../App';
import type {
  AdminStatusResponse,
  ProblemSetDifficulty,
  ProblemSetDiscipline,
  ProblemSetEntry,
  ProblemSetPayload,
  ProblemSetStatus,
} from '../types/problemSets';
import type { BookingStatus, ConsultationBookingRequest } from '../types/schedule';
import { notifyScheduleChanged } from '../lib/scheduleSync';
import { ConsultationScheduleSection } from './ConsultationScheduleSection';
import { LatexDocument, LatexInlineText } from './LatexDocument';

interface AdminSectionProps {
  adminToken: string | null;
  onAdminTokenChange: (token: string | null) => void;
  onNavigate: (page: PageId) => void;
}

const DISCIPLINES: ProblemSetDiscipline[] = [
  'Chemistry Olympiad',
  'Mathematics Olympiad',
  'Physical & Quantum',
  'Organic & Inorganic',
  'Physics',
];

const DIFFICULTIES: ProblemSetDifficulty[] = [
  'Introductory',
  'Intermediate',
  'Olympiad',
  'Research',
];

const DEFAULT_MANUSCRIPT = `\\section{Overview}

State the system parameters and equilibrium assumptions here with inline math $E = h\\nu$ or chemical notation \\ce{2 H2O -> 2 H2 + O2}.

\\begin{problem}[Problem Title]
Prove or compute the exact value of the expression below:
\\begin{equation}
\\Delta G^\\circ = -R T \\ln K
\\end{equation}
\\end{problem}

\\begin{hint}
Combine the thermodynamic identity with the standard boundary conditions.
\\end{hint}

\\begin{solution}
Starting from the chemical potential expansion:
\\begin{align}
\\mu_i &= \\mu_i^\\circ + R T \\ln a_i \\\\
\\sum_i \\nu_i \\mu_i &= 0 \\implies K = \\exp\\left(-\\dfrac{\\Delta G^\\circ}{R T}\\right)
\\end{align}
\\end{solution}`;

function createBlankDraft(nextCount: number): ProblemSetPayload {
  const codeNum = String(nextCount + 1).padStart(3, '0');
  const today = new Date().toISOString().slice(0, 10);
  return {
    setCode: `PS-${codeNum}`,
    title: '',
    date: today,
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: '',
    summary: '',
    bodyTex: DEFAULT_MANUSCRIPT,
    tags: [],
    status: 'draft',
  };
}

const LATEX_SNIPPETS: Array<{ label: string; snippet: string }> = [
  {
    label: '+ Problem',
    snippet: `\n\\begin{problem}[Title]\nState the problem here.\n\\end{problem}\n`,
  },
  {
    label: '+ Solution',
    snippet: `\n\\begin{solution}\nWrite the complete step-by-step derivation here.\n\\end{solution}\n`,
  },
  {
    label: '+ Hint',
    snippet: `\n\\begin{hint}\nKey identity or substitution hint.\n\\end{hint}\n`,
  },
  {
    label: '+ Equation',
    snippet: `\n\\begin{equation}\nx = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\n\\end{equation}\n`,
  },
  {
    label: '+ Align',
    snippet: `\n\\begin{align}\na &= b + c \\\\\n  &= d\n\\end{align}\n`,
  },
  {
    label: '+ Theorem',
    snippet: `\n\\begin{theorem}[Title]\nTheorem statement.\n\\end{theorem}\n`,
  },
  {
    label: '+ Proof',
    snippet: `\n\\begin{proof}\nProof argument.\n\\end{proof}\n`,
  },
  {
    label: '+ \\ce{}',
    snippet: `\\ce{A + B <=> C}`,
  },
];

export function AdminSection({
  adminToken,
  onAdminTokenChange,
  onNavigate,
}: AdminSectionProps) {
  const [status, setStatus] = useState<AdminStatusResponse | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);
  const [apiUnavailable, setApiUnavailable] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [passwordInput, setPasswordInput] = useState('');

  const [entries, setEntries] = useState<ProblemSetEntry[]>([]);
  const [entriesLoading, setEntriesLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | ProblemSetStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [adminTab, setAdminTab] = useState<'problem-sets' | 'schedule' | 'bookings'>('problem-sets');
  const [bookings, setBookings] = useState<ConsultationBookingRequest[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [bookingFilter, setBookingFilter] = useState<'all' | BookingStatus>('all');
  const [bookingActionId, setBookingActionId] = useState<string | null>(null);
  const [confirmDeleteBookingId, setConfirmDeleteBookingId] = useState<string | null>(null);
  const [bookingsError, setBookingsError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ProblemSetPayload>(() => createBlankDraft(0));
  const [tagsText, setTagsText] = useState('');
  const [editorMode, setEditorMode] = useState<'split' | 'write' | 'preview'>('split');

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const fetchStatus = useCallback(async () => {
    setStatusLoading(true);
    setApiUnavailable(false);
    try {
      const headers: Record<string, string> = {};
      if (adminToken) {
        headers.Authorization = `Bearer ${adminToken}`;
      }
      const res = await fetch('/api/admin/status', { headers, cache: 'no-store' });
      const contentType = res.headers.get('content-type') ?? '';
      if (!res.ok || !contentType.includes('application/json')) {
        setApiUnavailable(true);
        setStatus(null);
        return;
      }
      const data = (await res.json()) as AdminStatusResponse;
      setStatus(data);
      if (!data.authenticated && adminToken) {
        onAdminTokenChange(null);
      }
    } catch {
      setApiUnavailable(true);
      setAuthError('Unable to reach server authentication endpoint.');
    } finally {
      setStatusLoading(false);
    }
  }, [adminToken, onAdminTokenChange]);

  const loadAdminEntries = useCallback(
    async (tokenOverride?: string) => {
      const tok = tokenOverride ?? adminToken;
      if (!tok) return;
      setEntriesLoading(true);
      setEditorError(null);
      try {
        const res = await fetch('/api/admin/problem-sets', {
          headers: { Authorization: `Bearer ${tok}` },
          cache: 'no-store',
        });
        if (res.status === 401) {
          onAdminTokenChange(null);
          return;
        }
        const data = (await res.json()) as { problemSets?: ProblemSetEntry[] };
        const list = Array.isArray(data.problemSets) ? data.problemSets : [];
        setEntries(list);
        if (list.length > 0 && !editingId) {
          const first = list[0];
          setEditingId(first.id);
          setDraft({
            setCode: first.setCode,
            title: first.title,
            date: first.date,
            discipline: first.discipline,
            difficulty: first.difficulty,
            sourceNote: first.sourceNote,
            summary: first.summary,
            bodyTex: first.bodyTex,
            tags: first.tags,
            status: first.status,
          });
          setTagsText(first.tags.join(', '));
        }
      } catch {
        setEditorError('Failed to load problem sets from server.');
      } finally {
        setEntriesLoading(false);
      }
    },
    [adminToken, editingId, onAdminTokenChange]
  );

  const loadBookings = useCallback(
    async (tokenOverride?: string) => {
      const tok = tokenOverride ?? adminToken;
      if (!tok) return;
      setBookingsLoading(true);
      setBookingsError(null);
      try {
        const res = await fetch('/api/admin/consultations', {
          headers: { Authorization: `Bearer ${tok}` },
          cache: 'no-store',
        });
        if (res.status === 401) {
          onAdminTokenChange(null);
          return;
        }
        const data = (await res.json()) as { requests?: ConsultationBookingRequest[] };
        setBookings(Array.isArray(data.requests) ? data.requests : []);
      } catch {
        setBookingsError('Failed to load consultation booking requests.');
      } finally {
        setBookingsLoading(false);
      }
    },
    [adminToken, onAdminTokenChange]
  );

  useEffect(() => {
    void fetchStatus();
  }, [fetchStatus]);

  useEffect(() => {
    if (status?.authenticated && adminToken) {
      void loadAdminEntries();
      void loadBookings();
    }
  }, [status?.authenticated, adminToken, loadAdminEntries, loadBookings]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passwordInput) {
      setAuthError('Enter your admin passcode.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error ?? 'Invalid admin password.');
        return;
      }
      setPasswordInput('');
      onAdminTokenChange(data.token);
      setStatus((prev) => (prev ? { ...prev, authenticated: true } : prev));
      await Promise.all([loadAdminEntries(data.token), loadBookings(data.token)]);
    } catch {
      setAuthError('Network error during login.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {
      // Ignore network error on stateless token clear
    }
    onAdminTokenChange(null);
    setEntries([]);
    setBookings([]);
    setEditingId(null);
  };

  const selectEntryForEdit = (entry: ProblemSetEntry) => {
    setEditingId(entry.id);
    setDraft({
      setCode: entry.setCode,
      title: entry.title,
      date: entry.date,
      discipline: entry.discipline,
      difficulty: entry.difficulty,
      sourceNote: entry.sourceNote,
      summary: entry.summary,
      bodyTex: entry.bodyTex,
      tags: entry.tags,
      status: entry.status,
    });
    setTagsText(entry.tags.join(', '));
    setSaveMessage(null);
    setEditorError(null);
    setConfirmDeleteId(null);
  };

  const handleNewEntry = () => {
    setEditingId(null);
    const blank = createBlankDraft(entries.length);
    setDraft(blank);
    setTagsText('');
    setSaveMessage(null);
    setEditorError(null);
    setConfirmDeleteId(null);
  };

  const handleDuplicateEntry = (entry: ProblemSetEntry) => {
    setEditingId(null);
    const codeNum = String(entries.length + 1).padStart(3, '0');
    setDraft({
      setCode: `PS-${codeNum}`,
      title: `${entry.title} (Copy)`,
      date: new Date().toISOString().slice(0, 10),
      discipline: entry.discipline,
      difficulty: entry.difficulty,
      sourceNote: entry.sourceNote,
      summary: entry.summary,
      bodyTex: entry.bodyTex,
      tags: entry.tags,
      status: 'draft',
    });
    setTagsText(entry.tags.join(', '));
    setSaveMessage(null);
    setEditorError(null);
  };

  const handleSave = useCallback(
    async (statusOverride?: ProblemSetStatus) => {
      if (!adminToken) return;
      setSaving(true);
      setEditorError(null);
      setSaveMessage(null);

      const parsedTags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0)
        .slice(0, 8);

      const payload: ProblemSetPayload = {
        ...draft,
        tags: parsedTags,
        status: statusOverride ?? draft.status,
      };

      try {
        const url = editingId
          ? `/api/admin/problem-sets/${encodeURIComponent(editingId)}`
          : '/api/admin/problem-sets';
        const method = editingId ? 'PUT' : 'POST';
        const res = await fetch(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(payload),
        });
        const data = (await res.json()) as { problemSet?: ProblemSetEntry; error?: string };
        if (res.status === 401) {
          onAdminTokenChange(null);
          return;
        }
        if (!res.ok || !data.problemSet) {
          setEditorError(data.error ?? 'Failed to save problem set.');
          return;
        }

        const saved = data.problemSet;
        setDraft((prev) => ({ ...prev, status: saved.status }));
        setEditingId(saved.id);
        setEntries((prev) => {
          const exists = prev.some((p) => p.id === saved.id);
          const updated = exists
            ? prev.map((p) => (p.id === saved.id ? saved : p))
            : [saved, ...prev];
          return [...updated].sort((a, b) => b.date.localeCompare(a.date));
        });
        const timeStr = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setSaveMessage(
          saved.status === 'published'
            ? `Published and synced at ${timeStr}`
            : `Draft saved at ${timeStr}`
        );
      } catch {
        setEditorError('Network error while saving problem set.');
      } finally {
        setSaving(false);
      }
    },
    [adminToken, draft, editingId, onAdminTokenChange, tagsText]
  );

  // Ctrl+S / Cmd+S shortcut in editor
  useEffect(() => {
    if (!status?.authenticated) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        void handleSave();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [status?.authenticated, handleSave]);

  const handleDelete = async (id: string) => {
    if (!adminToken) return;
    try {
      const res = await fetch(`/api/admin/problem-sets/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        onAdminTokenChange(null);
        return;
      }
      if (!res.ok) {
        setEditorError('Failed to delete problem set.');
        return;
      }
      const remaining = entries.filter((item) => item.id !== id);
      setEntries(remaining);
      setConfirmDeleteId(null);
      if (editingId === id) {
        if (remaining.length > 0) {
          selectEntryForEdit(remaining[0]);
        } else {
          handleNewEntry();
        }
      }
    } catch {
      setEditorError('Network error while deleting entry.');
    }
  };

  const insertLatexSnippet = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setDraft((prev) => ({ ...prev, bodyTex: prev.bodyTex + snippet }));
      return;
    }
    const start = el.selectionStart ?? draft.bodyTex.length;
    const end = el.selectionEnd ?? draft.bodyTex.length;
    const nextTex =
      draft.bodyTex.slice(0, start) + snippet + draft.bodyTex.slice(end);
    setDraft((prev) => ({ ...prev, bodyTex: nextTex }));
    window.requestAnimationFrame(() => {
      el.focus();
      const caret = start + snippet.length;
      el.setSelectionRange(caret, caret);
    });
  };

  const handleUpdateBookingStatus = async (
    id: string,
    nextStatus: BookingStatus,
    blockCalendar = false
  ) => {
    if (!adminToken) return;
    setBookingActionId(id);
    setBookingsError(null);
    try {
      const res = await fetch(`/api/admin/consultations/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: nextStatus, blockCalendar }),
      });
      if (res.status === 401) {
        onAdminTokenChange(null);
        return;
      }
      const data = (await res.json()) as {
        request?: ConsultationBookingRequest;
        calendarEvent?: unknown;
        error?: string;
      };
      if (!res.ok || !data.request) {
        setBookingsError(data.error ?? 'Failed to update booking request.');
        return;
      }
      setBookings((prev) => prev.map((r) => (r.id === id ? data.request! : r)));
      if (blockCalendar && data.calendarEvent) {
        notifyScheduleChanged();
      }
    } catch {
      setBookingsError('Network error while updating booking request.');
    } finally {
      setBookingActionId(null);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!adminToken) return;
    setBookingActionId(id);
    setBookingsError(null);
    try {
      const res = await fetch(`/api/admin/consultations/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        onAdminTokenChange(null);
        return;
      }
      if (!res.ok) {
        setBookingsError('Failed to delete booking request.');
        return;
      }
      setBookings((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteBookingId(null);
    } catch {
      setBookingsError('Network error while deleting booking request.');
    } finally {
      setBookingActionId(null);
    }
  };

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return `${item.setCode} ${item.title} ${item.discipline} ${item.tags.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [entries, statusFilter, searchQuery]);

  const filteredBookings = useMemo(() => {
    if (bookingFilter === 'all') return bookings;
    return bookings.filter((b) => b.status === bookingFilter);
  }, [bookings, bookingFilter]);

  const pendingBookingCount = useMemo(
    () => bookings.filter((b) => b.status === 'pending').length,
    [bookings]
  );

  const publishedCount = useMemo(
    () => entries.filter((e) => e.status === 'published').length,
    [entries]
  );
  const draftCount = entries.length - publishedCount;

  if (statusLoading) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white" />
      </section>
    );
  }

  // Locked or Sign-In Gate
  if (!status?.authenticated || !adminToken) {
    const isConfigured = Boolean(status?.configured);
    return (
      <section className="mx-auto max-w-lg px-4 py-14 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-8">
          <div className="flex items-center gap-2.5 text-xs font-medium text-blue-700">
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>Private Admin Access</span>
          </div>

          {apiUnavailable ? (
            <>
              <h1 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Admin API Unavailable
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                The <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">/api/admin/status</code>{' '}
                endpoint did not respond. Redeploy with serverless API routes enabled and set{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                  ADMIN_PASSCODE
                </code>{' '}
                in your host environment variables.
              </p>
            </>
          ) : !isConfigured ? (
            <>
              <h1 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Admin Access Locked
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                No server passcode is configured on this deployment. Add{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                  ADMIN_PASSCODE
                </code>{' '}
                in Vercel Project Settings → Environment Variables (or AI Studio Settings → Secrets)
                and redeploy to unlock private sign-in.
              </p>
            </>
          ) : (
            <>
              <h1 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Sign In to Admin Studio
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Enter your private admin passcode to write, edit, preview, and publish daily
                LaTeX/KaTeX problem sets.
              </p>

              <form onSubmit={(e) => void handleLogin(e)} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Admin Passcode
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    required
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                {authError && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="inline-flex w-full min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  {authBusy ? 'Verifying...' : 'Sign In'}
                </button>
              </form>
            </>
          )}

          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <a
              href="#problem-sets"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('problem-sets');
              }}
              className="text-xs font-medium text-slate-600 hover:text-blue-700 hover:underline underline-offset-4"
            >
              Return to Public Problem Sets
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Studio Top Bar */}
      <div className="border-b border-slate-200 pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium text-blue-700 tabular-nums">
              Admin Studio · {publishedCount} Published · {draftCount} Drafts
            </p>
            <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl sm:leading-tight">
              {adminTab === 'problem-sets'
                ? 'Problem Set Manager'
                : adminTab === 'schedule'
                ? 'Schedule & Availability'
                : 'Booking Requests'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={adminTab === 'problem-sets' ? '#problem-sets' : '#competitions'}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(adminTab === 'problem-sets' ? 'problem-sets' : 'competitions');
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              View Public Page
            </a>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setAdminTab('problem-sets')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                adminTab === 'problem-sets'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Problem Sets
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('schedule')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                adminTab === 'schedule'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Schedule Calendar
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('bookings')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                adminTab === 'bookings'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
              Bookings{pendingBookingCount > 0 ? ` (${pendingBookingCount})` : ''}
            </button>
          </div>

          <div className="flex h-10 items-center">
            {adminTab === 'problem-sets' && (
              <button
                type="button"
                onClick={handleNewEntry}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 text-xs font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                New Problem Set
              </button>
            )}
          </div>
        </div>
      </div>

      {status?.persistentStorage === false && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <p className="leading-relaxed">
            <span className="font-semibold">Temporary Vercel storage active:</span> edits are
            currently stored only in ephemeral <code className="font-mono">/tmp</code> storage, so
            other browsers or serverless cold starts may revert to defaults. Set{' '}
            <code className="font-mono">DATABASE_URL</code> to your{' '}
            <span className="font-semibold">Neon PostgreSQL</span> connection string in Vercel
            Project Settings → Environment Variables and redeploy so all changes persist globally.
          </p>
        </div>
      )}

      {adminTab === 'schedule' ? (
        <div className="mt-6">
          <ConsultationScheduleSection
            adminToken={adminToken}
            onAdminTokenChange={onAdminTokenChange}
            embeddedInAdmin={true}
            persistentStorage={status?.persistentStorage ?? null}
          />
        </div>
      ) : adminTab === 'bookings' ? (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(['all', 'pending', 'approved', 'declined'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setBookingFilter(tab)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    bookingFilter === tab
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => void loadBookings()}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Refresh
            </button>
          </div>

          {bookingsError && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
              {bookingsError}
            </p>
          )}

          {bookingsLoading ? (
            <div className="space-y-3">
              <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
              <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
              <Inbox className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-lg font-semibold text-slate-900">
                No consultation requests
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Incoming requests submitted from the Consultation Calendar form appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredBookings.map((req) => {
                const isBusy = bookingActionId === req.id;
                const hasDatedSlot =
                  /^\d{4}-\d{2}-\d{2}$/.test(req.preferredDate) &&
                  req.preferredStartTime &&
                  req.preferredEndTime;
                return (
                  <article
                    key={req.id}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                          <span
                            className={`font-semibold capitalize ${
                              req.status === 'approved'
                                ? 'text-emerald-700'
                                : req.status === 'declined'
                                ? 'text-rose-700'
                                : 'text-amber-700'
                            }`}
                          >
                            {req.status}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{req.topic}</span>
                          <span aria-hidden="true">·</span>
                          <span>{new Date(req.createdAt).toLocaleDateString()}</span>
                        </div>

                        <h2 className="font-serif text-lg font-semibold text-slate-900">
                          {req.studentName}
                        </h2>

                        <p className="text-xs text-slate-700 tabular-nums">
                          <span className="font-medium text-slate-900">Slot:</span>{' '}
                          {req.displaySummary}
                          {hasDatedSlot
                            ? ` (${req.preferredDate} · ${req.preferredStartTime}–${req.preferredEndTime} WIB)`
                            : ''}
                          {' · '}
                          {req.format}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                          <a
                            href={`mailto:${req.contactEmail}`}
                            className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline underline-offset-4"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            {req.contactEmail}
                          </a>
                          {req.contactPhone && <span>Phone/WA: {req.contactPhone}</span>}
                          {req.calendarEventId && (
                            <span className="font-medium text-emerald-700">
                              Calendar slot blocked
                            </span>
                          )}
                        </div>

                        {req.notes && (
                          <p className="mt-2 text-xs leading-relaxed text-slate-600">
                            {req.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {req.status !== 'approved' && hasDatedSlot && !req.calendarEventId && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleUpdateBookingStatus(req.id, 'approved', true)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Approve &amp; Block Slot
                          </button>
                        )}
                        {req.status !== 'approved' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void handleUpdateBookingStatus(req.id, 'approved', false)
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Approve
                          </button>
                        )}
                        {req.status !== 'declined' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void handleUpdateBookingStatus(req.id, 'declined', false)
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            <XCircle className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                            Decline
                          </button>
                        )}

                        {confirmDeleteBookingId === req.id ? (
                          <span className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleDeleteBooking(req.id)}
                              className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteBookingId(null)}
                              className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteBookingId(req.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Entry Manager */}
        <aside className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 lg:col-span-4">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['all', 'published', 'draft'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === tab
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter entries..."
            aria-label="Filter problem sets"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
          />

          {entriesLoading ? (
            <div className="space-y-2 py-4">
              <div className="h-16 animate-pulse rounded-lg bg-slate-100" />
              <div className="h-16 animate-pulse rounded-lg bg-slate-100" />
            </div>
          ) : filteredEntries.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">No entries match this filter.</p>
          ) : (
            <div className="max-h-[620px] divide-y divide-slate-100 overflow-y-auto">
              {filteredEntries.map((item) => {
                const isSelected = editingId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`py-3 px-2 rounded-lg transition-colors ${
                      isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectEntryForEdit(item)}
                      className="block w-full text-left cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] tabular-nums">
                        <span className="font-semibold text-blue-700">
                          {item.setCode} · {item.date}
                        </span>
                        <span
                          className={
                            item.status === 'published'
                              ? 'font-medium text-emerald-700'
                              : 'font-medium text-amber-700'
                          }
                        >
                          {item.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <p className="mt-1 font-serif text-sm font-semibold text-slate-900">
                        <LatexInlineText text={item.title} />
                      </p>
                    </button>

                    <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-500">
                      <button
                        type="button"
                        onClick={() => handleDuplicateEntry(item)}
                        className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                      >
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Duplicate
                      </button>

                      {confirmDeleteId === item.id ? (
                        <span className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleDelete(item.id)}
                            className="font-semibold text-rose-700 hover:underline cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-slate-500 hover:text-slate-800 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex items-center gap-1 text-rose-700 hover:text-rose-800 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right LaTeX Manuscript Studio */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-8">
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <label htmlFor="ps-code" className="block text-xs font-semibold text-slate-700">
                Set Code
              </label>
              <input
                id="ps-code"
                type="text"
                value={draft.setCode}
                onChange={(e) => setDraft((p) => ({ ...p, setCode: e.target.value }))}
                placeholder="PS-015"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="ps-title" className="block text-xs font-semibold text-slate-700">
                Title
              </label>
              <input
                id="ps-title"
                type="text"
                value={draft.title}
                onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g., Partition Functions & Statistical Entropy"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="ps-date" className="block text-xs font-semibold text-slate-700">
                Date
              </label>
              <input
                id="ps-date"
                type="date"
                value={draft.date}
                onChange={(e) => setDraft((p) => ({ ...p, date: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="ps-discipline" className="block text-xs font-semibold text-slate-700">
                Discipline
              </label>
              <select
                id="ps-discipline"
                value={draft.discipline}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, discipline: e.target.value as ProblemSetDiscipline }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                {DISCIPLINES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="ps-difficulty" className="block text-xs font-semibold text-slate-700">
                Difficulty
              </label>
              <select
                id="ps-difficulty"
                value={draft.difficulty}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, difficulty: e.target.value as ProblemSetDifficulty }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                {DIFFICULTIES.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="ps-status" className="block text-xs font-semibold text-slate-700">
                Visibility
              </label>
              <select
                id="ps-status"
                value={draft.status}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, status: e.target.value as ProblemSetStatus }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none cursor-pointer"
              >
                <option value="draft">Draft (Admin Only)</option>
                <option value="published">Published (Public)</option>
              </select>
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="ps-source" className="block text-xs font-semibold text-slate-700">
                Course / Competition Note
              </label>
              <input
                id="ps-source"
                type="text"
                value={draft.sourceNote}
                onChange={(e) => setDraft((p) => ({ ...p, sourceNote: e.target.value }))}
                placeholder="e.g., IChO Preparatory Set · Physical Chemistry"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="ps-tags" className="block text-xs font-semibold text-slate-700">
                Tags (comma-separated)
              </label>
              <input
                id="ps-tags"
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="Thermodynamics, Kinetics, IChO"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-12">
              <label htmlFor="ps-summary" className="block text-xs font-semibold text-slate-700">
                Summary (supports inline <code className="font-mono">$...$</code> LaTeX)
              </label>
              <input
                id="ps-summary"
                type="text"
                value={draft.summary}
                onChange={(e) => setDraft((p) => ({ ...p, summary: e.target.value }))}
                placeholder="Short synopsis shown in the archive list..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {/* LaTeX Environment Insertion & Mode Toolbar */}
          <div className="space-y-2.5 border-t border-slate-200 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                LaTeX / KaTeX Manuscript
              </span>

              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setEditorMode('split')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer whitespace-nowrap ${
                    editorMode === 'split'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Columns2 className="h-3 w-3" aria-hidden="true" />
                  Split
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode('write')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer whitespace-nowrap ${
                    editorMode === 'write'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileCode2 className="h-3 w-3" aria-hidden="true" />
                  TeX
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode('preview')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer whitespace-nowrap ${
                    editorMode === 'preview'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  Preview
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {LATEX_SNIPPETS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => insertLatexSnippet(item.snippet)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Split / Single Editor + Live KaTeX Preview */}
          <div
            className={`grid grid-cols-1 gap-4 ${
              editorMode === 'split' ? 'xl:grid-cols-2' : ''
            }`}
          >
            {editorMode !== 'preview' && (
              <div className="flex flex-col">
                <textarea
                  ref={textareaRef}
                  value={draft.bodyTex}
                  onChange={(e) => setDraft((p) => ({ ...p, bodyTex: e.target.value }))}
                  aria-label="LaTeX problem set source"
                  rows={20}
                  spellCheck={false}
                  className="min-h-[460px] w-full flex-1 rounded-xl border border-slate-300 bg-slate-50/50 p-4 font-mono text-xs leading-relaxed text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
              </div>
            )}

            {editorMode !== 'write' && (
              <div className="min-h-[460px] max-h-[620px] overflow-y-auto rounded-xl border border-slate-200 bg-white p-5">
                <p className="mb-3 border-b border-slate-100 pb-2 text-[11px] font-medium text-slate-400">
                  Live KaTeX Preview
                </p>
                {(draft.title.trim() || draft.summary.trim()) && (
                  <div className="mb-4 border-b border-slate-100 pb-3">
                    {draft.title.trim() && (
                      <h2 className="font-serif text-lg font-semibold text-slate-900">
                        <LatexInlineText text={draft.title} />
                      </h2>
                    )}
                    {draft.summary.trim() && (
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        <LatexInlineText text={draft.summary} />
                      </p>
                    )}
                  </div>
                )}
                <LatexDocument source={draft.bodyTex} defaultRevealSolutions={true} />
              </div>
            )}
          </div>

          {/* Save & Publish Footer */}
          <div className="flex flex-col justify-between gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center">
            <div className="text-xs">
              {editorError && <span className="font-medium text-rose-700">{editorError}</span>}
              {!editorError && saveMessage && (
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {saveMessage}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('draft')}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                Save Draft
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('published')}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {saving ? 'Saving...' : 'Save & Publish'}
              </button>
            </div>
          </div>
        </div>
      </div>
      )}
    </section>
  );
}
