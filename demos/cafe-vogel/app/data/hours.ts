export const openingHours = [
  { day: "Montag bis Freitag", time: "07:00 bis 18:00", open: 7, close: 18 },
  { day: "Samstag", time: "08:00 bis 17:00", open: 8, close: 17 },
  { day: "Sonntag", time: "08:00 bis 16:00", open: 8, close: 16 },
  { day: "Feiertage", time: "09:00 bis 14:00", open: 9, close: 14 },
];

export function zurichClock(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Zurich",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)!.value;
  return {
    date: `${part("year")}-${part("month")}-${part("day")}`,
    time: `${part("hour")}:${part("minute")}`,
  };
}

function parsedDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(value + "T12:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : null;
}

export function nextDay(value: string): string {
  const date = parsedDate(value)!;
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

// Public holidays in the canton of Zurich, including those that move with Easter.
export function isHoliday(value: string): boolean {
  const date = parsedDate(value);
  if (!date) return false;
  if (["01-01", "01-02", "05-01", "08-01", "12-25", "12-26"].includes(value.slice(5))) return true;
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

// Row in openingHours that applies on this day.
export function hoursIndex(value: string): number {
  if (isHoliday(value)) return 3;
  const day = parsedDate(value)!.getUTCDay();
  return day === 0 ? 2 : day === 6 ? 1 : 0;
}

export function reservationTimes(date: string): string[] {
  if (!parsedDate(date)) return [];
  const hours = openingHours[hoursIndex(date)];
  return Array.from({ length: (hours.close - hours.open) * 2 }, (_, index) => {
    const minutes = hours.open * 60 + index * 30;
    return String(Math.floor(minutes / 60)).padStart(2, "0") + ":" + String(minutes % 60).padStart(2, "0");
  });
}

const clock = (hour: number) => `${String(hour).padStart(2, "0")}:00`;

export type Status = { open: boolean; row: number; title: string; hint: string; perch: number };

// What the door sign says right now, and which menu band the bird sits on.
export function statusAt(now = new Date()): Status {
  const { date, time } = zurichClock(now);
  const row = hoursIndex(date);
  const { open, close } = openingHours[row];
  const hour = Number(time.slice(0, 2));
  if (hour >= open && hour < close) {
    const title = `Jetzt geöffnet bis ${clock(close)} Uhr`;
    if (hour < 11) return { open: true, row, title, hint: "Frühstück gibt es bis 11 Uhr.", perch: 0 };
    if (close - hour <= 1) return { open: true, row, title, hint: "Für einen Kaffee reicht es noch.", perch: 3 };
    if (hour < 14) return { open: true, row, title, hint: "Etwas aus der Backstube geht immer.", perch: 1 };
    return { open: true, row, title, hint: "Zeit für ein Stück Torte.", perch: 2 };
  }
  if (hour < open) return { open: false, row, title: "Jetzt geschlossen", hint: `Wir öffnen heute um ${clock(open)} Uhr.`, perch: 0 };
  const tomorrow = openingHours[hoursIndex(nextDay(date))].open;
  return { open: false, row, title: "Jetzt geschlossen", hint: `Wir öffnen morgen um ${clock(tomorrow)} Uhr.`, perch: 0 };
}
