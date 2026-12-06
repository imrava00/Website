export type CalendarBlockType = 'available' | 'busy';
export type CalendarRecurrence = 'weekly' | 'once';
export type CalendarEditScope = 'single' | 'series';

export interface CalendarEvent {
  id: string;
  type: CalendarBlockType;
  title: string;
  recurrence: CalendarRecurrence;
  dayOfWeek?: number; // 0 = Sun .. 6 = Sat (in Asia/Jakarta UTC+7)
  date?: string; // YYYY-MM-DD (in Asia/Jakarta UTC+7)
  excludedDates?: string[]; // YYYY-MM-DD dates excluded from a weekly recurring rule
  startTime: string; // HH:MM (24h, in Asia/Jakarta UTC+7)
  endTime: string; // HH:MM (24h, in Asia/Jakarta UTC+7)
  format: string;
  note: string;
  createdAt: string;
  updatedAt: string;
}

export type CalendarEventPayload = Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>;

export type BookingStatus = 'pending' | 'approved' | 'declined';

export interface ConsultationBookingRequest {
  id: string;
  studentName: string;
  contactEmail: string;
  contactPhone: string;
  topic: string;
  preferredDate: string; // YYYY-MM-DD (Asia/Jakarta UTC+7) or 'Flexible'
  preferredStartTime: string; // HH:MM (WIB) or ''
  preferredEndTime: string; // HH:MM (WIB) or ''
  displaySummary: string;
  format: string;
  notes: string;
  status: BookingStatus;
  calendarEventId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConsultationBookingPayload {
  studentName: string;
  contactEmail: string;
  contactPhone: string;
  topic: string;
  preferredDate: string;
  preferredStartTime: string;
  preferredEndTime: string;
  displaySummary: string;
  format: string;
  notes: string;
}
