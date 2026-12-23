export type Appointment = {
  name: string;
  email: string;
  desiredDate: string;
  desiredTime: string;
  message: string;
};
export type AppointmentErrors = Partial<Record<keyof Appointment, string>>;

export function swissDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  return ['year', 'month', 'day'].map(type => parts.find(part => part.type === type)!.value).join('-');
}

function parsedDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : null;
}

export function nextDate(value: string): string {
  const date = parsedDate(value);
  if (!date) return '';
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

// Public holidays in the canton of Zurich, including those that move with Easter.
export function isHoliday(value: string): boolean {
  const date = parsedDate(value);
  if (!date) return false;
  if (['01-01', '01-02', '05-01', '08-01', '12-25', '12-26'].includes(value.slice(5))) return true;
  const year = date.getUTCFullYear();
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const easter = Date.UTC(year, month - 1, ((h + l - 7 * m + 114) % 31) + 1, 12);
  // Good Friday, Easter Monday, Ascension Day, Whit Monday.
  return [-2, 1, 39, 50].includes(Math.round((date.getTime() - easter) / 86_400_000));
}

// The next days the salon is open, starting tomorrow. Saves opening the calendar.
export function nextOpenDays(today: string, count: number): string[] {
  const days: string[] = [];
  for (let day = nextDate(today); day && days.length < count; day = nextDate(day)) {
    if (parsedDate(day)!.getUTCDay() !== 0 && !isHoliday(day)) days.push(day);
  }
  return days;
}

export function shortDate(value: string): { weekday: string; day: string } {
  const date = parsedDate(value);
  const part = (options: Intl.DateTimeFormatOptions) => date ? new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich', ...options }).format(date) : '';
  return { weekday: part({ weekday: 'long' }), day: part({ day: 'numeric', month: 'long' }) };
}

export function localizedDate(value: string): string {
  const date = parsedDate(value);
  return date ? new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date) : value;
}

export function durationMinutes(duration: string): number {
  return Math.max(...(duration.match(/\d+/g) ?? ['0']).map(Number));
}

// Fifteen-minute example starts, respecting the longest stated treatment duration.
// A service-free enquiry has no treatment duration and is not a quoted consultation.
export function timeSlots(value: string, duration: number): string[] {
  const date = parsedDate(value);
  if (!date || !Number.isFinite(duration) || duration < 0) return [];
  const day = date.getUTCDay();
  if (day === 0 || isHoliday(value)) return [];
  const closing = (day === 6 ? 17 : day === 4 || day === 5 ? 20 : 19) * 60;
  const slots: string[] = [];
  for (let start = 9 * 60; start < closing && start + duration <= closing; start += 15) {
    slots.push(`${String(Math.floor(start / 60)).padStart(2, '0')}:${String(start % 60).padStart(2, '0')}`);
  }
  return slots;
}

export function validateAppointment(data: Appointment, duration: number, now = new Date()): AppointmentErrors {
  const errors: AppointmentErrors = {};
  if (!data.name.trim() || data.name.length > 100) errors.name = 'Bitte geben Sie Ihren Namen ein (höchstens 100 Zeichen).';
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Diese E-Mail-Adresse stimmt noch nicht. Beispiel: anna@example.com';
  const date = parsedDate(data.desiredDate);
  if (!date || data.desiredDate <= swissDate(now)) errors.desiredDate = 'Bitte wählen Sie einen Tag ab morgen.';
  else if (date.getUTCDay() === 0) errors.desiredDate = 'Sonntags ist geschlossen. Bitte wählen Sie einen anderen Tag.';
  else if (isHoliday(data.desiredDate)) errors.desiredDate = 'An diesem Feiertag ist geschlossen. Bitte wählen Sie einen anderen Tag.';
  if (!timeSlots(data.desiredDate, duration).includes(data.desiredTime)) errors.desiredTime = 'Bitte wählen Sie eine Uhrzeit.';
  if (data.message.length > 1000) errors.message = 'Die Nachricht darf höchstens 1000 Zeichen enthalten.';
  return errors;
}
