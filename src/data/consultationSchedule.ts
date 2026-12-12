import type { CalendarEvent } from '../types/schedule';

export interface TimezoneOption {
  id: string;
  label: string;
  abbr: string;
  offsetMinutes: number;
}

export const BASE_TIMEZONE_OFFSET_MINUTES = 7 * 60; // Asia/Jakarta (WIB, UTC+7)

export const TIMEZONE_OPTIONS: TimezoneOption[] = [
  { id: 'wib', label: 'Jakarta · WIB (UTC+7)', abbr: 'WIB', offsetMinutes: 7 * 60 },
  {
    id: 'sgt',
    label: 'Singapore / Hong Kong · SGT/HKT (UTC+8)',
    abbr: 'UTC+8',
    offsetMinutes: 8 * 60,
  },
  { id: 'utc', label: 'UTC / GMT (UTC+0)', abbr: 'UTC', offsetMinutes: 0 },
  { id: 'cet', label: 'Central Europe · CET (UTC+1)', abbr: 'CET', offsetMinutes: 60 },
  { id: 'est', label: 'US Eastern · EST (UTC-5)', abbr: 'EST', offsetMinutes: -5 * 60 },
];

export const CONSULTATION_TOPICS = [
  'Initial Consultation (30 min)',
  'Chemistry Olympiad Coaching',
  'Mathematics Olympiad Coaching',
  'IB Chemistry Tutoring (SL / HL)',
  'University & A-Level Prep',
] as const;

export const DAY_NAMES_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const DAY_NAMES_FULL = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const SEED_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-mon-avail',
    type: 'available',
    title: 'Consultation & Tutoring',
    recurrence: 'weekly',
    dayOfWeek: 1,
    startTime: '19:00',
    endTime: '21:00',
    format: 'Online',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-tue-busy',
    type: 'busy',
    title: 'Olympiad Group Class',
    recurrence: 'weekly',
    dayOfWeek: 2,
    startTime: '16:30',
    endTime: '18:30',
    format: 'Star Generation',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-tue-avail',
    type: 'available',
    title: 'Consultation & Tutoring',
    recurrence: 'weekly',
    dayOfWeek: 2,
    startTime: '19:00',
    endTime: '21:00',
    format: 'Online',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-wed-busy',
    type: 'busy',
    title: 'Curriculum & Problem Prep',
    recurrence: 'weekly',
    dayOfWeek: 3,
    startTime: '18:00',
    endTime: '20:30',
    format: 'Reserved',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-thu-avail',
    type: 'available',
    title: 'Consultation & Tutoring',
    recurrence: 'weekly',
    dayOfWeek: 4,
    startTime: '19:00',
    endTime: '21:00',
    format: 'Online',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-fri-busy',
    type: 'busy',
    title: 'Department Meeting',
    recurrence: 'weekly',
    dayOfWeek: 5,
    startTime: '15:00',
    endTime: '17:00',
    format: 'Star Generation',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-fri-avail',
    type: 'available',
    title: 'Consultation & Tutoring',
    recurrence: 'weekly',
    dayOfWeek: 5,
    startTime: '19:00',
    endTime: '21:00',
    format: 'Online',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-sat-am',
    type: 'available',
    title: 'Morning Consultation',
    recurrence: 'weekly',
    dayOfWeek: 6,
    startTime: '09:00',
    endTime: '12:00',
    format: 'Online / Jakarta',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-sat-pm',
    type: 'available',
    title: 'Afternoon Consultation',
    recurrence: 'weekly',
    dayOfWeek: 6,
    startTime: '14:00',
    endTime: '17:00',
    format: 'Online / Jakarta',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'cal-sun-am',
    type: 'available',
    title: 'Initial Consultation',
    recurrence: 'weekly',
    dayOfWeek: 0,
    startTime: '10:00',
    endTime: '12:00',
    format: 'Online',
    note: '',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
];

export function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
}

export function minutesToHHMM(totalMin: number): string {
  const norm = ((totalMin % 1440) + 1440) % 1440;
  const h = String(Math.floor(norm / 60)).padStart(2, '0');
  const m = String(norm % 60).padStart(2, '0');
  return `${h}:${m}`;
}

export function getDateInTimezone(offsetMinutes: number, baseDate = new Date()): string {
  const shifted = new Date(baseDate.getTime() + offsetMinutes * 60_000);
  return shifted.toISOString().slice(0, 10);
}

export function addDaysToYmd(ymd: string, deltaDays: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

export function getDayOfWeekFromYmd(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** Returns Monday-start week array of 7 YYYY-MM-DD strings containing `anchorYmd`. */
export function getWeekDatesMondayStart(anchorYmd: string): string[] {
  const dow = getDayOfWeekFromYmd(anchorYmd); // 0=Sun..6=Sat
  const diffToMon = dow === 0 ? -6 : 1 - dow;
  const monday = addDaysToYmd(anchorYmd, diffToMon);
  return Array.from({ length: 7 }, (_, i) => addDaysToYmd(monday, i));
}

export interface PositionedCalendarInstance {
  instanceKey: string;
  event: CalendarEvent;
  baseDate: string; // YYYY-MM-DD in Asia/Jakarta (UTC+7)
  displayDate: string; // YYYY-MM-DD in target timezone
  startMin: number; // 0..1440 in target timezone
  endMin: number; // 0..1440 in target timezone
  wibRange: string;
  displayRange: string;
  laneIndex: number;
  laneCount: number;
}

/**
 * Expands recurring + single-date events (stored in Asia/Jakarta UTC+7) into
 * positioned block instances for a given 7-day week in `targetOffsetMinutes`,
 * splitting across midnight when timezone conversion crosses a day boundary
 * and assigning side-by-side overlap lanes like Google Calendar.
 */
export function buildWeekCalendarInstances(
  events: CalendarEvent[],
  weekDates: string[],
  targetOffsetMinutes: number
): Record<string, PositionedCalendarInstance[]> {
  const weekSet = new Set(weekDates);
  const delta = targetOffsetMinutes - BASE_TIMEZONE_OFFSET_MINUTES;

  // Candidate base Jakarta dates that could land on any day in `weekDates`
  const candidateBaseDates = new Set<string>();
  for (const d of weekDates) {
    candidateBaseDates.add(addDaysToYmd(d, -1));
    candidateBaseDates.add(d);
    candidateBaseDates.add(addDaysToYmd(d, 1));
  }

  const byDate: Record<string, PositionedCalendarInstance[]> = {};
  for (const d of weekDates) byDate[d] = [];

  for (const ev of events) {
    const baseStart = parseTimeToMinutes(ev.startTime);
    const baseEnd = parseTimeToMinutes(ev.endTime);
    if (baseEnd <= baseStart) continue;

    const wibRange = `${ev.startTime}–${ev.endTime}`;

    const matchingBaseDates: string[] = [];
    if (ev.recurrence === 'once' && ev.date) {
      if (candidateBaseDates.has(ev.date)) {
        matchingBaseDates.push(ev.date);
      }
    } else if (ev.recurrence === 'weekly' && typeof ev.dayOfWeek === 'number') {
      const excluded = ev.excludedDates?.length ? new Set(ev.excludedDates) : null;
      for (const bd of candidateBaseDates) {
        if (getDayOfWeekFromYmd(bd) === ev.dayOfWeek && !excluded?.has(bd)) {
          matchingBaseDates.push(bd);
        }
      }
    }

    for (const bd of matchingBaseDates) {
      const shiftedStart = baseStart + delta;
      const shiftedEnd = baseEnd + delta;
      const displayRange = `${minutesToHHMM(shiftedStart)}–${minutesToHHMM(shiftedEnd)}`;

      // Split across day boundaries if shifted interval crosses 0 or 1440
      const startDayOffset = Math.floor(shiftedStart / 1440);
      const endDayOffset = Math.floor((shiftedEnd - 1) / 1440);

      for (let dayOff = startDayOffset; dayOff <= endDayOffset; dayOff += 1) {
        const targetDate = addDaysToYmd(bd, dayOff);
        if (!weekSet.has(targetDate)) continue;

        const sliceStart = Math.max(0, shiftedStart - dayOff * 1440);
        const sliceEnd = Math.min(1440, shiftedEnd - dayOff * 1440);
        if (sliceEnd <= sliceStart) continue;

        byDate[targetDate].push({
          instanceKey: `${ev.id}-${bd}-${dayOff}`,
          event: ev,
          baseDate: bd,
          displayDate: targetDate,
          startMin: sliceStart,
          endMin: sliceEnd,
          wibRange,
          displayRange,
          laneIndex: 0,
          laneCount: 1,
        });
      }
    }
  }

  // Assign Google-Calendar-style side-by-side lanes for overlapping events per day
  for (const date of weekDates) {
    const items = byDate[date].sort((a, b) => a.startMin - b.startMin || b.endMin - a.endMin);
    const clusters: PositionedCalendarInstance[][] = [];
    let currentCluster: PositionedCalendarInstance[] = [];
    let clusterEnd = -1;

    for (const item of items) {
      if (currentCluster.length === 0 || item.startMin < clusterEnd) {
        currentCluster.push(item);
        clusterEnd = Math.max(clusterEnd, item.endMin);
      } else {
        clusters.push(currentCluster);
        currentCluster = [item];
        clusterEnd = item.endMin;
      }
    }
    if (currentCluster.length > 0) clusters.push(currentCluster);

    for (const cluster of clusters) {
      const laneEnds: number[] = [];
      for (const item of cluster) {
        let assigned = laneEnds.findIndex((end) => end <= item.startMin);
        if (assigned === -1) {
          assigned = laneEnds.length;
          laneEnds.push(item.endMin);
        } else {
          laneEnds[assigned] = item.endMin;
        }
        item.laneIndex = assigned;
      }
      const totalLanes = Math.max(1, laneEnds.length);
      for (const item of cluster) {
        item.laneCount = totalLanes;
      }
    }
  }

  return byDate;
}
