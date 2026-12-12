import { useState, type FormEvent } from 'react';
import { Lock, ShieldCheck, Trash2, X } from 'lucide-react';
import { DAY_NAMES_FULL, getDayOfWeekFromYmd } from '../data/consultationSchedule';
import type {
  CalendarBlockType,
  CalendarEditScope,
  CalendarEvent,
  CalendarEventPayload,
  CalendarRecurrence,
} from '../types/schedule';

export interface CalendarSaveResult {
  event: CalendarEvent;
  updatedSeries?: CalendarEvent;
  isNew: boolean;
  persistentStorage?: boolean;
}

export interface CalendarDeleteResult {
  deletedId?: string;
  updatedSeries?: CalendarEvent;
  persistentStorage?: boolean;
}

interface CalendarEventModalProps {
  initialEvent: CalendarEvent | null;
  occurrenceDate: string;
  prefillDate: string;
  prefillDayOfWeek: number;
  prefillStartTime: string;
  prefillEndTime: string;
  adminToken: string;
  onClose: () => void;
  onSaved: (result: CalendarSaveResult) => void;
  onDeleted: (result: CalendarDeleteResult) => void;
  onAuthExpired: () => void;
}

export function CalendarEventModal({
  initialEvent,
  occurrenceDate,
  prefillDate,
  prefillDayOfWeek,
  prefillStartTime,
  prefillEndTime,
  adminToken,
  onClose,
  onSaved,
  onDeleted,
  onAuthExpired,
}: CalendarEventModalProps) {
  const isEditing = initialEvent !== null;
  const isWeeklySeries = isEditing && initialEvent.recurrence === 'weekly';

  const [editScope, setEditScope] = useState<CalendarEditScope>('single');
  const [type, setType] = useState<CalendarBlockType>(initialEvent?.type ?? 'available');
  const [title, setTitle] = useState(
    initialEvent?.title ?? (type === 'available' ? 'Consultation & Tutoring' : 'Busy')
  );
  const [recurrence, setRecurrence] = useState<CalendarRecurrence>(
    initialEvent?.recurrence ?? 'once'
  );
  const [dayOfWeek, setDayOfWeek] = useState<number>(
    initialEvent?.dayOfWeek ?? prefillDayOfWeek
  );
  const [date, setDate] = useState(initialEvent?.date ?? (occurrenceDate || prefillDate));
  const [startTime, setStartTime] = useState(initialEvent?.startTime ?? prefillStartTime);
  const [endTime, setEndTime] = useState(initialEvent?.endTime ?? prefillEndTime);
  const [format, setFormat] = useState(
    initialEvent?.format ?? (type === 'available' ? 'Online' : '')
  );
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSingleOccurrenceOverride = isWeeklySeries && editScope === 'single';

  const handleTypeChange = (nextType: CalendarBlockType) => {
    setType(nextType);
    if (!isEditing) {
      if (nextType === 'busy' && title === 'Consultation & Tutoring') {
        setTitle('Busy');
        if (format === 'Online') setFormat('');
      } else if (nextType === 'available' && title === 'Busy') {
        setTitle('Consultation & Tutoring');
        if (!format) setFormat('Online');
      }
    }
  };

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    if (/^\d{4}-\d{2}-\d{2}$/.test(nextDate) && !isEditing) {
      setDayOfWeek(getDayOfWeekFromYmd(nextDate));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim()) {
      setError('Enter a title for this calendar block.');
      return;
    }
    if (endTime <= startTime) {
      setError('End time must be later than start time.');
      return;
    }

    const effectiveRecurrence: CalendarRecurrence = isSingleOccurrenceOverride
      ? 'once'
      : recurrence;

    const payload: CalendarEventPayload & {
      editScope?: CalendarEditScope;
      occurrenceDate?: string;
    } = {
      type,
      title: title.trim(),
      recurrence: effectiveRecurrence,
      dayOfWeek: effectiveRecurrence === 'weekly' ? dayOfWeek : undefined,
      date: effectiveRecurrence === 'once' ? date : undefined,
      startTime,
      endTime,
      format: format.trim(),
      note: initialEvent?.note ?? '',
      ...(isEditing
        ? {
            editScope: isWeeklySeries ? editScope : 'series',
            occurrenceDate,
          }
        : {}),
    };

    setSaving(true);
    try {
      const url = isEditing
        ? `/api/admin/schedule/${encodeURIComponent(initialEvent.id)}`
        : '/api/admin/schedule';
      const res = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        onAuthExpired();
        onClose();
        return;
      }
      const data = (await res.json()) as {
        event?: CalendarEvent;
        updatedSeries?: CalendarEvent;
        persistentStorage?: boolean;
        error?: string;
      };
      if (!res.ok || !data.event) {
        setError(data.error ?? 'Failed to save calendar event.');
        return;
      }
      onSaved({
        event: data.event,
        updatedSeries: data.updatedSeries,
        isNew: !isEditing,
        persistentStorage: data.persistentStorage,
      });
      onClose();
    } catch {
      setError('Network error while saving calendar event.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initialEvent) return;
    setDeleting(true);
    setError(null);
    try {
      const query = isSingleOccurrenceOverride
        ? `?scope=single&date=${encodeURIComponent(occurrenceDate)}`
        : '';
      const res = await fetch(
        `/api/admin/schedule/${encodeURIComponent(initialEvent.id)}${query}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${adminToken}` },
        }
      );
      if (res.status === 401) {
        onAuthExpired();
        onClose();
        return;
      }
      const data = (await res.json()) as {
        deletedId?: string;
        updatedSeries?: CalendarEvent;
        persistentStorage?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error ?? 'Failed to delete calendar event.');
        return;
      }
      onDeleted({
        deletedId: data.deletedId ?? (!isSingleOccurrenceOverride ? initialEvent.id : undefined),
        updatedSeries: data.updatedSeries,
        persistentStorage: data.persistentStorage,
      });
      onClose();
    } catch {
      setError('Network error while deleting calendar event.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px] dark:bg-slate-950/70"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <h3 id="cal-modal-title" className="font-serif text-base font-semibold text-slate-900 dark:text-slate-100">
            {isEditing ? 'Edit Calendar Block' : 'Add Calendar Block'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4 p-5">
          {/* Scope Switcher (only when editing a weekly recurring event) */}
          {isWeeklySeries && (
            <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3 dark:border-blue-800/60 dark:bg-blue-950/40">
              <span className="block text-xs font-semibold text-blue-950 dark:text-blue-200">
                Apply changes to
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-md border border-blue-100 bg-white p-1 dark:border-blue-900/70 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => {
                    setEditScope('single');
                    setConfirmDelete(false);
                  }}
                  className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    editScope === 'single'
                      ? 'bg-blue-700 text-white shadow-xs dark:bg-blue-600'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  This date ({occurrenceDate})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditScope('series');
                    setConfirmDelete(false);
                  }}
                  className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    editScope === 'series'
                      ? 'bg-blue-700 text-white shadow-xs dark:bg-blue-600'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  All weekly occurrences
                </button>
              </div>
            </div>
          )}

          {/* Type Switcher */}
          <div>
            <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">Block Type</span>
            <div className="mt-1.5 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => handleTypeChange('available')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  type === 'available'
                    ? 'bg-emerald-700 text-white shadow-xs dark:bg-emerald-600'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Available
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('busy')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  type === 'busy'
                    ? 'bg-rose-700 text-white shadow-xs dark:bg-rose-600'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Busy / Unavailable
              </button>
            </div>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="cal-ev-title" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Title
            </label>
            <input
              id="cal-ev-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                type === 'available' ? 'e.g., Consultation & Tutoring' : 'e.g., Star Generation Class'
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
            />
          </div>

          {/* Recurrence & Day/Date */}
          {isSingleOccurrenceOverride ? (
            <div>
              <label htmlFor="cal-ev-date" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Date (WIB · overrides {occurrenceDate})
              </label>
              <input
                id="cal-ev-date"
                type="date"
                required
                value={date}
                onChange={(e) => handleDateChange(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="cal-ev-recurrence" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Schedule
                </label>
                <select
                  id="cal-ev-recurrence"
                  value={recurrence}
                  onChange={(e) => setRecurrence(e.target.value as CalendarRecurrence)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                >
                  <option value="once">Specific Date</option>
                  <option value="weekly">Every Week</option>
                </select>
              </div>

              {recurrence === 'weekly' ? (
                <div>
                  <label htmlFor="cal-ev-dow" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Day of Week (WIB)
                  </label>
                  <select
                    id="cal-ev-dow"
                    value={dayOfWeek}
                    onChange={(e) => setDayOfWeek(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                  >
                    {DAY_NAMES_FULL.map((name, idx) => (
                      <option key={name} value={idx}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label htmlFor="cal-ev-date" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Date (WIB)
                  </label>
                  <input
                    id="cal-ev-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                  />
                </div>
              )}
            </div>
          )}

          {/* Start & End Time (WIB) */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="cal-ev-start" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Start (WIB · UTC+7)
              </label>
              <input
                id="cal-ev-start"
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="cal-ev-end" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                End (WIB · UTC+7)
              </label>
              <input
                id="cal-ev-end"
                type="time"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
              />
            </div>
          </div>

          {/* Format / Location */}
          <div>
            <label htmlFor="cal-ev-format" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Location / Label (optional)
            </label>
            <input
              id="cal-ev-format"
              type="text"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              placeholder={type === 'available' ? 'Online / Jakarta' : 'Optional note'}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-200">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            {isEditing ? (
              confirmDelete ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => void handleDelete()}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                  >
                    {deleting
                      ? 'Removing...'
                      : isSingleOccurrenceOverride
                      ? 'Confirm Remove Date'
                      : isWeeklySeries
                      ? 'Confirm Delete Series'
                      : 'Confirm Delete'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 cursor-pointer dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-900/60"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {isSingleOccurrenceOverride ? 'Remove This Date' : 'Delete'}
                </button>
              )
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50 cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Add to Calendar'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

interface AdminUnlockModalProps {
  onClose: () => void;
  onAuthenticated: (token: string) => void;
}

export function AdminUnlockModal({ onClose, onAuthenticated }: AdminUnlockModalProps) {
  const [passcode, setPasscode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notConfigured, setNotConfigured] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotConfigured(false);
    if (!passcode) {
      setError('Enter your admin passcode.');
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passcode }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (res.status === 403) {
        setNotConfigured(true);
        setError(data.error ?? 'ADMIN_PASSCODE is not configured on this server.');
        return;
      }
      if (!res.ok || !data.token) {
        setError(data.error ?? 'Invalid admin passcode.');
        return;
      }
      onAuthenticated(data.token);
      onClose();
    } catch {
      setError('Unable to reach server authentication endpoint.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cal-unlock-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px] dark:bg-slate-950/70"
    >
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Owner Calendar Access</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4 p-5">
          <div>
            <h3 id="cal-unlock-title" className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
              Sign in to Edit Calendar
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Enter your admin passcode to add, edit, or remove availability and busy schedule blocks.
            </p>
          </div>

          <div>
            <label htmlFor="cal-admin-pass" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Admin Passcode
            </label>
            <input
              id="cal-admin-pass"
              type="password"
              autoComplete="current-password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-200">
              <p className="font-medium">{error}</p>
              {notConfigured && (
                <p className="mt-1 text-[11px] text-rose-700 dark:text-rose-300">
                  Set <code className="font-mono">ADMIN_PASSCODE</code> in AI Studio Secrets or your
                  environment variables to enable calendar editing.
                </p>
              )}
            </div>
          )}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50 cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {busy ? 'Signing in...' : 'Unlock'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
