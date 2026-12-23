import { nextDay, reservationTimes, zurichClock } from "./hours.ts";

export { zurichClock };

export type Reservation = {
  name: string;
  email: string;
  phone: string;
  persons: string;
  date: string;
  time: string;
  message: string;
};
export type ReservationErrors = Partial<Record<keyof Reservation, string>>;
export const limits = { name: 100, email: 254, phone: 40, message: 1000 };
export const emptyReservation: Reservation = {
  name: "",
  email: "",
  phone: "",
  persons: "",
  date: "",
  time: "",
  message: "",
};

export function availableTimes(
  date: string,
  now = new Date(),
): string[] {
  const current = zurichClock(now);
  if (date < current.date) return [];
  return reservationTimes(date).filter(
    (time) => date !== current.date || time > current.time,
  );
}

// The next days that still have a free start time, today included.
export function nextDays(count: number, now = new Date()): string[] {
  const days: string[] = [];
  for (let day = zurichClock(now).date; days.length < count; day = nextDay(day)) {
    if (availableTimes(day, now).length) days.push(day);
  }
  return days;
}

export function validateReservation(input: Reservation, now = new Date()) {
  const value = {
    ...input,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    message: input.message.trim(),
  };
  const errors: ReservationErrors = {};
  if (!value.name) errors.name = "Bitte geben Sie Ihren Namen ein.";
  else if (value.name.length > limits.name)
    errors.name = "Bitte verwenden Sie höchstens 100 Zeichen.";
  if (!value.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email))
    errors.email = "Diese E-Mail-Adresse stimmt noch nicht. Beispiel: anna@example.com";
  else if (value.email.length > limits.email)
    errors.email = "Bitte verwenden Sie höchstens 254 Zeichen.";
  if (value.phone.length > limits.phone)
    errors.phone = "Bitte verwenden Sie höchstens 40 Zeichen.";
  if (!/^[1-8]$/.test(value.persons) && value.persons !== "more")
    errors.persons = "Bitte wählen Sie, wie viele Sie sind.";
  if (!reservationTimes(value.date).length)
    errors.date = "Bitte wählen Sie einen Tag.";
  else if (value.date < zurichClock(now).date)
    errors.date = "Bitte wählen Sie heute oder einen späteren Tag.";
  if (!availableTimes(value.date, now).includes(value.time))
    errors.time = "Bitte wählen Sie eine Uhrzeit.";
  if (value.message.length > limits.message)
    errors.message = "Bitte verwenden Sie höchstens 1000 Zeichen.";
  return { value, errors, valid: Object.keys(errors).length === 0 };
}
