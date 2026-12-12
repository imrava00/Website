import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Lock,
  Mail,
  Pencil,
  Plus,
  Send,
} from 'lucide-react';
import {
  BASE_TIMEZONE_OFFSET_MINUTES,
  CONSULTATION_TOPICS,
  DAY_NAMES_SHORT,
  SEED_CALENDAR_EVENTS,
  TIMEZONE_OPTIONS,
  addDaysToYmd,
  buildWeekCalendarInstances,
  getDateInTimezone,
  getDayOfWeekFromYmd,
  getWeekDatesMondayStart,
  type PositionedCalendarInstance,
} from '../data/consultationSchedule';
import type {
  CalendarEvent,
  ConsultationBookingPayload,
  ConsultationBookingRequest,
} from '../types/schedule';
import {
  AdminUnlockModal,
  CalendarEventModal,
  type CalendarDeleteResult,
  type CalendarSaveResult,
} from './CalendarEventModal';
import { notifyScheduleChanged, subscribeScheduleChanged } from '../lib/scheduleSync';

const HOUR_HEIGHT_PX = 40;
const HOURS = Array.from({ length: 24 }, (_, i) => i);

interface ConsultationScheduleSectionProps {
  adminToken?: string | null;
  onAdminTokenChange?: (token: string | null) => void;
  embeddedInAdmin?: boolean;
  persistentStorage?: boolean | null;
}

interface ModalDraftTarget {
  event: CalendarEvent | null;
  occurrenceDate: string;
  date: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

function formatMonthHeader(weekDates: string[]): string {
  if (weekDates.length === 0) return '';
  const first = new Date(`${weekDates[0]}T00:00:00Z`);
  const last = new Date(`${weekDates[6]}T00:00:00Z`);
  const m1 = first.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  const m2 = last.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  const d1 = first.getUTCDate();
  const d2 = last.getUTCDate();
  const y1 = first.getUTCFullYear();
  const y2 = last.getUTCFullYear();

  if (y1 !== y2) {
    return `${m1} ${d1}, ${y1} – ${m2} ${d2}, ${y2}`;
  }
  if (m1 === m2) {
    return `${first.toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })} ${d1}–${d2}, ${y1}`;
  }
  return `${m1} ${d1} – ${m2} ${d2}, ${y1}`;
}

export function ConsultationScheduleSection({
  adminToken = null,
  onAdminTokenChange,
  embeddedInAdmin = false,
  persistentStorage: persistentStorageProp = null,
}: ConsultationScheduleSectionProps) {
  const [events, setEvents] = useState<CalendarEvent[]>(SEED_CALENDAR_EVENTS);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [detectedPersistentStorage, setDetectedPersistentStorage] = useState<boolean | null>(
    persistentStorageProp
  );
  const [timezoneId, setTimezoneId] = useState<string>('wib');
  const [weekOffset, setWeekOffset] = useState(0);
  const [editMode, setEditMode] = useState(embeddedInAdmin);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [modalTarget, setModalTarget] = useState<ModalDraftTarget | null>(null);

  const [selectedInstance, setSelectedInstance] = useState<PositionedCalendarInstance | null>(null);
  const [useFlexibleTime, setUseFlexibleTime] = useState(false);
  const [topic, setTopic] = useState<string>(CONSULTATION_TOPICS[0]);
  const [studentName, setStudentName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [submittedRequest, setSubmittedRequest] = useState<ConsultationBookingRequest | null>(null);
  const [copied, setCopied] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (embeddedInAdmin) {
      setEditMode(true);
    }
  }, [embeddedInAdmin]);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('scrollToTarget') === 'consultation-schedule') {
        window.sessionStorage.removeItem('scrollToTarget');
        window.requestAnimationFrame(() => {
          document.getElementById('consultation-schedule')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    if (persistentStorageProp !== null && persistentStorageProp !== undefined) {
      setDetectedPersistentStorage(persistentStorageProp);
    }
  }, [persistentStorageProp]);

  const fetchSchedule = useCallback(async (options?: { silent?: boolean }) => {
    const silent = options?.silent ?? false;
    if (!silent) {
      setLoadingEvents(true);
    }
    try {
      const res = await fetch('/api/schedule', { cache: 'no-store' });
      const contentType = res.headers.get('content-type') ?? '';
      if (res.ok && contentType.includes('application/json')) {
        const data = (await res.json()) as { events?: CalendarEvent[] };
        if (Array.isArray(data.events)) {
          setEvents(data.events);
          setLoadError(null);
          return;
        }
      }
      if (!silent) {
        setLoadError('Unable to load latest schedule from the server.');
      }
    } catch {
      if (!silent) {
        setLoadError('Unable to reach the schedule server. Showing default blocks.');
      }
    } finally {
      if (!silent) {
        setLoadingEvents(false);
      }
    }
  }, []);

  useEffect(() => {
    void fetchSchedule();
  }, [fetchSchedule]);

  useEffect(() => {
    const unsubscribe = subscribeScheduleChanged(() => {
      void fetchSchedule({ silent: true });
    });
    const handleFocus = () => {
      void fetchSchedule({ silent: true });
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void fetchSchedule({ silent: true });
      }
    };
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      unsubscribe();
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [fetchSchedule]);

  useEffect(() => {
    if (!adminToken || embeddedInAdmin || persistentStorageProp !== null) return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch('/api/admin/status', {
          headers: { Authorization: `Bearer ${adminToken}` },
          cache: 'no-store',
        });
        if (!res.ok) return;
        const data = (await res.json()) as { persistentStorage?: boolean };
        if (!cancelled && typeof data.persistentStorage === 'boolean') {
          setDetectedPersistentStorage(data.persistentStorage);
        }
      } catch {
        // Ignore transient status fetch failures
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [adminToken, embeddedInAdmin, persistentStorageProp]);

  // Scroll the calendar grid to 08:00 on initial load (just like Google Calendar)
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 8 * HOUR_HEIGHT_PX;
    }
  }, []);

  const activeTimezone = useMemo(
    () => TIMEZONE_OPTIONS.find((tz) => tz.id === timezoneId) ?? TIMEZONE_OPTIONS[0],
    [timezoneId]
  );

  const todayInTz = useMemo(
    () => getDateInTimezone(activeTimezone.offsetMinutes),
    [activeTimezone.offsetMinutes]
  );

  const anchorDate = useMemo(
    () => addDaysToYmd(todayInTz, weekOffset * 7),
    [todayInTz, weekOffset]
  );

  const weekDates = useMemo(() => getWeekDatesMondayStart(anchorDate), [anchorDate]);

  const weekInstances = useMemo(
    () => buildWeekCalendarInstances(events, weekDates, activeTimezone.offsetMinutes),
    [events, weekDates, activeTimezone.offsetMinutes]
  );

  // Auto-select first available slot in visible week if none selected or current week changed
  useEffect(() => {
    if (selectedInstance && weekDates.includes(selectedInstance.displayDate)) {
      const matching = (weekInstances[selectedInstance.displayDate] ?? []).find(
        (inst) => inst.instanceKey === selectedInstance.instanceKey
      );
      if (matching && matching.event.type === 'available') {
        setSelectedInstance(matching);
        return;
      }
    }
    for (const d of weekDates) {
      const firstAvail = (weekInstances[d] ?? []).find((inst) => inst.event.type === 'available');
      if (firstAvail) {
        setSelectedInstance(firstAvail);
        return;
      }
    }
    setSelectedInstance(null);
  }, [weekDates, weekInstances]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectedSummary = useMemo(() => {
    if (!selectedInstance) return 'Select a green available slot on the calendar';
    const dt = new Date(`${selectedInstance.displayDate}T00:00:00Z`);
    const dayLabel = dt.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    });
    const baseText = `${dayLabel}, ${selectedInstance.displayRange} ${activeTimezone.abbr}`;
    if (activeTimezone.offsetMinutes === BASE_TIMEZONE_OFFSET_MINUTES) {
      return baseText;
    }
    return `${baseText} (${selectedInstance.wibRange} WIB)`;
  }, [selectedInstance, activeTimezone]);

  const activeSlotSummary = useMemo(() => {
    if (useFlexibleTime || !selectedInstance) return 'Flexible / By Arrangement';
    return selectedSummary;
  }, [useFlexibleTime, selectedInstance, selectedSummary]);

  const requestBody = useMemo(() => {
    const lines = [
      'Hello Imanuel,',
      '',
      'I would like to schedule a consultation.',
      `Topic: ${topic}`,
      `Preferred Slot: ${activeSlotSummary}`,
      `Format: ${!useFlexibleTime && selectedInstance?.event.format ? selectedInstance.event.format : 'Online'}`,
    ];
    if (studentName.trim()) {
      lines.push(`Name: ${studentName.trim()}`);
    }
    if (contactEmail.trim()) {
      lines.push(`Email: ${contactEmail.trim()}`);
    }
    if (contactPhone.trim()) {
      lines.push(`Phone / WhatsApp: ${contactPhone.trim()}`);
    }
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`);
    }
    lines.push('', 'Thank you!');
    return lines.join('\n');
  }, [topic, activeSlotSummary, useFlexibleTime, selectedInstance, studentName, contactEmail, contactPhone, notes]);

  const mailtoHref = useMemo(() => {
    const subject = `Consultation Request — ${topic}`;
    return `mailto:imanuelrava790@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(requestBody)}`;
  }, [topic, requestBody]);

  const handleCopyRequest = async () => {
    try {
      await navigator.clipboard.writeText(requestBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const handleSubmitBooking = async (e: FormEvent) => {
    e.preventDefault();
    setBookingError(null);
    if (studentName.trim().length < 2) {
      setBookingError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setBookingError('Please enter a valid email address so I can reply.');
      return;
    }

    const useSlot = Boolean(!useFlexibleTime && selectedInstance);
    const payload: ConsultationBookingPayload = {
      studentName: studentName.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      topic,
      preferredDate: useSlot && selectedInstance ? selectedInstance.baseDate : 'Flexible',
      preferredStartTime: useSlot && selectedInstance ? selectedInstance.event.startTime : '',
      preferredEndTime: useSlot && selectedInstance ? selectedInstance.event.endTime : '',
      displaySummary: activeSlotSummary,
      format: useSlot && selectedInstance?.event.format ? selectedInstance.event.format : 'Online',
      notes: notes.trim(),
    };

    setSubmittingBooking(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        request?: ConsultationBookingRequest;
        error?: string;
      };
      if (!res.ok || !data.request) {
        setBookingError(data.error ?? 'Failed to submit consultation request.');
        return;
      }
      setSubmittedRequest(data.request);
      setNotes('');
    } catch {
      setBookingError('Network error while submitting request. You can also send via email below.');
    } finally {
      setSubmittingBooking(false);
    }
  };

  const openNewEventModal = (dateYmd: string, hour: number) => {
    const wibMinTotal = hour * 60 - (activeTimezone.offsetMinutes - BASE_TIMEZONE_OFFSET_MINUTES);
    const dayShift = Math.floor(wibMinTotal / 1440);
    const wibDate = addDaysToYmd(dateYmd, dayShift);
    const wibMinOfDay = ((wibMinTotal % 1440) + 1440) % 1440;
    const startHour = Math.min(22, Math.max(0, Math.floor(wibMinOfDay / 60)));
    const startH = String(startHour).padStart(2, '0');
    const endH = String(startHour + 1).padStart(2, '0');
    setModalTarget({
      event: null,
      occurrenceDate: wibDate,
      date: wibDate,
      dayOfWeek: getDayOfWeekFromYmd(wibDate),
      startTime: `${startH}:00`,
      endTime: `${endH}:00`,
    });
  };

  const handleCellClick = (dateYmd: string, hour: number) => {
    if (!editMode || !adminToken) return;
    openNewEventModal(dateYmd, hour);
  };

  const handleBlockClick = (inst: PositionedCalendarInstance) => {
    if (editMode && adminToken) {
      setModalTarget({
        event: inst.event,
        occurrenceDate: inst.baseDate,
        date: inst.event.date ?? inst.baseDate,
        dayOfWeek: inst.event.dayOfWeek ?? getDayOfWeekFromYmd(inst.baseDate),
        startTime: inst.event.startTime,
        endTime: inst.event.endTime,
      });
      return;
    }
    if (inst.event.type === 'available') {
      setSelectedInstance(inst);
      setUseFlexibleTime(false);
      setSubmittedRequest(null);
    }
  };

  const handleToggleEdit = () => {
    if (!adminToken) {
      setShowUnlockModal(true);
      return;
    }
    setEditMode((v) => !v);
  };

  const handleSavedEvent = ({
    event: saved,
    updatedSeries,
    isNew,
    persistentStorage,
  }: CalendarSaveResult) => {
    if (typeof persistentStorage === 'boolean') {
      setDetectedPersistentStorage(persistentStorage);
    }
    setEvents((prev) => {
      let next = prev;
      if (updatedSeries) {
        next = next.map((item) => (item.id === updatedSeries.id ? updatedSeries : item));
      }
      if (isNew || updatedSeries) {
        return [...next, saved];
      }
      return next.map((item) => (item.id === saved.id ? saved : item));
    });
    notifyScheduleChanged();
    void fetchSchedule({ silent: true });
  };

  const handleDeletedEvent = ({
    deletedId,
    updatedSeries,
    persistentStorage,
  }: CalendarDeleteResult) => {
    if (typeof persistentStorage === 'boolean') {
      setDetectedPersistentStorage(persistentStorage);
    }
    setEvents((prev) => {
      if (updatedSeries) {
        return prev.map((item) => (item.id === updatedSeries.id ? updatedSeries : item));
      }
      if (deletedId) {
        return prev.filter((item) => item.id !== deletedId);
      }
      return prev;
    });
    notifyScheduleChanged();
    void fetchSchedule({ silent: true });
  };

  const isEditingActive = Boolean(adminToken && editMode);

  return (
    <div
      id="consultation-schedule"
      className={
        embeddedInAdmin ? '' : 'mt-10 scroll-mt-20 border-t border-slate-200 pt-10 dark:border-slate-800'
      }
    >
      {/* Header + Toolbar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
            {embeddedInAdmin ? 'Schedule Calendar' : 'Consultation Calendar'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {isEditingActive
              ? 'Click any time slot on the calendar to add Availability or Busy blocks, or click an existing block to edit.'
              : 'Browse weekly available and busy blocks, switch timezones, and click any green slot to request a consultation.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            id="consultation-timezone"
            aria-label="Display timezone"
            value={timezoneId}
            onChange={(e) => setTimezoneId(e.target.value)}
            className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
          >
            {TIMEZONE_OPTIONS.map((tz) => (
              <option key={tz.id} value={tz.id}>
                {tz.label}
              </option>
            ))}
          </select>

          {isEditingActive && (
            <button
              type="button"
              onClick={() => openNewEventModal(todayInTz, 19)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-3 text-xs font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Block
            </button>
          )}

          {!embeddedInAdmin && (
            <button
              type="button"
              onClick={handleToggleEdit}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isEditingActive
                  ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {adminToken ? (
                <>
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  {isEditingActive ? 'Done Editing' : 'Edit Calendar'}
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  Manage Calendar
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {isEditingActive && !embeddedInAdmin && detectedPersistentStorage === false && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
          <p className="leading-relaxed">
            <span className="font-semibold">Temporary server storage active:</span> edits on this
            deployment currently write to ephemeral <code className="font-mono">/tmp</code> storage
            and may reset across requests or other browsers. Set{' '}
            <code className="font-mono">DATABASE_URL</code> to your{' '}
            <span className="font-semibold">Neon PostgreSQL</span> connection string in Vercel
            Environment Variables and redeploy for global persistence.
          </p>
        </div>
      )}

      {loadError && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-200">
          <span>{loadError}</span>
          <button
            type="button"
            onClick={() => void fetchSchedule()}
            className="rounded-md border border-rose-300 bg-white px-2.5 py-1 font-medium text-rose-800 hover:bg-rose-100 cursor-pointer dark:border-rose-700 dark:bg-slate-900 dark:text-rose-200 dark:hover:bg-rose-900/50"
          >
            Retry
          </button>
        </div>
      )}

      {/* Main Split: Google Calendar Grid + Request Sidebar (or Full-Width Grid in Admin) */}
      <div
        className={`mt-5 grid grid-cols-1 gap-6 ${
          embeddedInAdmin ? '' : 'lg:grid-cols-12 lg:items-start'
        }`}
      >
        {/* Google Calendar Weekly Time-Grid */}
        <div
          className={`overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${
            embeddedInAdmin ? '' : 'lg:col-span-8'
          }`}
        >
          {/* Calendar Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWeekOffset(0)}
                className="h-8 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Today
              </button>
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setWeekOffset((w) => w - 1)}
                  aria-label="Previous week"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setWeekOffset((w) => w + 1)}
                  aria-label="Next week"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <h3 className="font-serif text-sm font-semibold text-slate-900 sm:text-base tabular-nums dark:text-slate-100">
                {formatMonthHeader(weekDates)}
              </h3>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs border border-emerald-400 bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-900/70" />
                Available
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs border border-rose-300 bg-rose-100 dark:border-rose-700 dark:bg-rose-900/70" />
                Busy
              </span>
            </div>
          </div>

          {/* Horizontally Scrollable Week Grid Container */}
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
              {/* Day Column Header */}
              <div className="grid grid-cols-[56px_repeat(7,minmax(0,1fr))] border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-center border-r border-slate-200 py-2 font-mono text-[10px] font-medium text-slate-400 dark:border-slate-800 dark:text-slate-500">
                  {activeTimezone.abbr}
                </div>
                {weekDates.map((ymd) => {
                  const dow = getDayOfWeekFromYmd(ymd);
                  const dayNum = Number(ymd.slice(8, 10));
                  const isToday = ymd === todayInTz;
                  return (
                    <div
                      key={ymd}
                      className="flex flex-col items-center justify-center border-r border-slate-100 py-2 last:border-r-0 dark:border-slate-800"
                    >
                      <span
                        className={`text-[11px] font-medium ${
                          isToday ? 'text-blue-700 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {DAY_NAMES_SHORT[dow]}
                      </span>
                      <span
                        className={`mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full font-mono text-xs font-semibold tabular-nums ${
                          isToday ? 'bg-blue-700 text-white dark:bg-blue-600' : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {dayNum}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Scrollable 24-Hour Grid */}
              <div
                ref={scrollContainerRef}
                className="relative h-[500px] overflow-y-auto bg-white dark:bg-slate-950"
              >
                {loadingEvents && (
                  <div className="pointer-events-none absolute inset-x-0 top-2 z-20 text-center text-xs text-slate-400 dark:text-slate-500">
                    Loading schedule...
                  </div>
                )}

                <div
                  className="grid grid-cols-[56px_repeat(7,minmax(0,1fr))]"
                  style={{ height: `${HOURS.length * HOUR_HEIGHT_PX}px` }}
                >
                  {/* Time Gutter */}
                  <div className="border-r border-slate-200 bg-slate-50/40 dark:border-slate-800 dark:bg-slate-900/70">
                    {HOURS.map((hr) => (
                      <div
                        key={hr}
                        style={{ height: `${HOUR_HEIGHT_PX}px` }}
                        className="relative border-b border-slate-100 pr-2 text-right dark:border-slate-800/80"
                      >
                        <span className="font-mono text-[10px] text-slate-400 tabular-nums dark:text-slate-500">
                          {String(hr).padStart(2, '0')}:00
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 7 Day Columns */}
                  {weekDates.map((ymd) => {
                    const dayInstances = weekInstances[ymd] ?? [];
                    const isToday = ymd === todayInTz;
                    return (
                      <div
                        key={ymd}
                        className={`relative border-r border-slate-200/80 last:border-r-0 dark:border-slate-800 ${
                          isToday ? 'bg-blue-50/15 dark:bg-blue-950/20' : ''
                        }`}
                      >
                        {/* Hour Grid Cells */}
                        {HOURS.map((hr) => (
                          <div
                            key={hr}
                            style={{ height: `${HOUR_HEIGHT_PX}px` }}
                            onClick={() => handleCellClick(ymd, hr)}
                            title={
                              isEditingActive
                                ? `Add block on ${ymd} at ${String(hr).padStart(2, '0')}:00`
                                : undefined
                            }
                            className={`border-b border-slate-100 dark:border-slate-800/70 ${
                              isEditingActive
                                ? 'cursor-pointer hover:bg-blue-50/50 transition-colors dark:hover:bg-blue-950/40'
                                : ''
                            }`}
                          />
                        ))}

                        {/* Positioned Event Blocks */}
                        {dayInstances.map((inst) => {
                          const topPx = (inst.startMin / 60) * HOUR_HEIGHT_PX;
                          const heightPx = Math.max(
                            22,
                            ((inst.endMin - inst.startMin) / 60) * HOUR_HEIGHT_PX - 2
                          );
                          const widthPct = 100 / inst.laneCount;
                          const leftPct = inst.laneIndex * widthPct;
                          const isAvailable = inst.event.type === 'available';
                          const isSelected =
                            !isEditingActive &&
                            selectedInstance?.instanceKey === inst.instanceKey;

                          return (
                            <button
                              key={inst.instanceKey}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleBlockClick(inst);
                              }}
                              style={{
                                top: `${topPx + 1}px`,
                                height: `${heightPx}px`,
                                left: `calc(${leftPct}% + 2px)`,
                                width: `calc(${widthPct}% - 4px)`,
                              }}
                              className={`absolute z-10 overflow-hidden rounded-md border px-1.5 py-1 text-left transition-all ${
                                isAvailable
                                  ? isSelected
                                    ? 'border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-600/30 cursor-pointer dark:border-blue-500 dark:bg-blue-950/80 dark:text-blue-100 dark:ring-blue-500/40'
                                    : 'border-emerald-300 bg-emerald-50/95 text-emerald-950 hover:bg-emerald-100 cursor-pointer dark:border-emerald-700/80 dark:bg-emerald-950/75 dark:text-emerald-100 dark:hover:bg-emerald-900/80'
                                  : isEditingActive
                                  ? 'border-rose-300 bg-rose-50/90 text-rose-950 hover:bg-rose-100 cursor-pointer dark:border-rose-700/80 dark:bg-rose-950/75 dark:text-rose-100 dark:hover:bg-rose-900/80'
                                  : 'border-rose-200 bg-rose-50/80 text-rose-900 cursor-default dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-200'
                              }`}
                            >
                              <p className="truncate font-mono text-[10px] font-semibold leading-tight tabular-nums">
                                {inst.displayRange}
                              </p>
                              <p className="truncate text-[11px] font-medium leading-tight">
                                {isAvailable ? inst.event.title : `Busy · ${inst.event.title}`}
                              </p>
                              {heightPx >= 46 && inst.event.format && (
                                <p className="truncate text-[10px] opacity-75">
                                  {inst.event.format}
                                </p>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visitor Direct Booking Request Sidebar (hidden inside Admin tab) */}
        {!embeddedInAdmin && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
              <div className="flex items-start gap-2.5 min-w-0">
                <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="font-serif text-base font-semibold text-slate-900 dark:text-slate-100">
                    Book a Consultation
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600 tabular-nums dark:text-slate-300">
                    {activeSlotSummary}
                  </p>
                </div>
              </div>
              {selectedInstance && (
                <button
                  type="button"
                  onClick={() => setUseFlexibleTime((v) => !v)}
                  className="shrink-0 text-[11px] font-medium text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                >
                  {useFlexibleTime ? 'Use slot' : 'Flexible'}
                </button>
              )}
            </div>

            {submittedRequest ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/50">
                  <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold">Request Received</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    Thank you, <span className="font-semibold">{submittedRequest.studentName}</span>.
                    Your request for <span className="font-semibold">{submittedRequest.topic}</span>{' '}
                    ({submittedRequest.displaySummary}) has been saved. Imanuel will follow up at{' '}
                    <span className="font-medium text-slate-900 dark:text-slate-100">{submittedRequest.contactEmail}</span>.
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Ref: {submittedRequest.id}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedRequest(null)}
                  className="inline-flex min-h-9 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => void handleSubmitBooking(e)} className="mt-4 space-y-3">
                <div>
                  <label
                    htmlFor="consultation-topic"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Consultation Focus
                  </label>
                  <select
                    id="consultation-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                  >
                    {CONSULTATION_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consultation-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Student or Parent Name <span className="text-rose-600 dark:text-rose-400">*</span>
                  </label>
                  <input
                    id="consultation-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <label
                      htmlFor="consultation-email"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Email Address <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="consultation-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="consultation-phone"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      WhatsApp / Phone
                    </label>
                    <input
                      id="consultation-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="Optional"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="consultation-notes"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Grade / Exam Goal (optional)
                  </label>
                  <textarea
                    id="consultation-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Grade 11 IB HL Chemistry, or OSN Kimia prep"
                    className="mt-1 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                  />
                </div>

                {bookingError && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-200">
                    {bookingError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submittingBooking}
                  className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {submittingBooking ? 'Sending Request...' : 'Submit Booking Request'}
                </button>

                <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <button
                    type="button"
                    onClick={() => void handleCopyRequest()}
                    className="inline-flex items-center gap-1 hover:text-slate-800 cursor-pointer dark:hover:text-slate-200"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        Copied details
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy details
                      </>
                    )}
                  </button>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1 hover:text-blue-700 hover:underline underline-offset-4 dark:hover:text-blue-400"
                  >
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    Send via email app
                  </a>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Add / Edit Event Modal */}
      {modalTarget && adminToken && (
        <CalendarEventModal
          initialEvent={modalTarget.event}
          occurrenceDate={modalTarget.occurrenceDate}
          prefillDate={modalTarget.date}
          prefillDayOfWeek={modalTarget.dayOfWeek}
          prefillStartTime={modalTarget.startTime}
          prefillEndTime={modalTarget.endTime}
          adminToken={adminToken}
          onClose={() => setModalTarget(null)}
          onSaved={handleSavedEvent}
          onDeleted={handleDeletedEvent}
          onAuthExpired={() => {
            onAdminTokenChange?.(null);
            setEditMode(false);
          }}
        />
      )}

      {/* Owner Sign-In Modal */}
      {showUnlockModal && (
        <AdminUnlockModal
          onClose={() => setShowUnlockModal(false)}
          onAuthenticated={(tok) => {
            onAdminTokenChange?.(tok);
            setEditMode(true);
          }}
        />
      )}
    </div>
  );
}
