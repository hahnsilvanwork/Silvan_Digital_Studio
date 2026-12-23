"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  availableTimes,
  nextDays,
  emptyReservation,
  limits,
  validateReservation,
  zurichClock,
} from "../data/reservation";
import { forgetWish, pendingWish, wishText } from "../data/torte";
import type { Reservation, ReservationErrors } from "../data/reservation";

const subscribeToReadiness = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
const dayFormat = (value: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("de-CH", { timeZone: "Europe/Zurich", ...options }).format(new Date(value + "T12:00:00Z"));
const people = (value: string) => value === "more" ? "Mehr als 8 Personen" : `${value} ${value === "1" ? "Person" : "Personen"}`;
// Reading order of the form: the focus goes to the first field that needs attention.
const order: (keyof Reservation)[] = ["persons", "date", "time", "name", "email", "phone", "message"];

export default function ReservationForm() {
  const ready = useSyncExternalStore(
    subscribeToReadiness,
    clientReady,
    serverReady,
  );
  // Coming from the cake planner, the form already knows what it is about.
  const [cake, setCake] = useState(() => pendingWish());
  const [form, setForm] = useState<Reservation>(() => cake
    ? { ...emptyReservation, persons: cake.people > 8 ? "more" : String(cake.people), message: wishText(cake) }
    : { ...emptyReservation });
  useEffect(() => forgetWish, []);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [review, setReview] = useState(false);
  const focusFirst = useRef(false);
  const firstRef = useRef<HTMLSelectElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const today = ready ? zurichClock().date : "";
  const quickDays = ready ? nextDays(4, cake ? new Date(new Date().getTime() + 3 * 86_400_000) : undefined) : [];
  const times = ready ? availableTimes(form.date) : [];

  useEffect(() => {
    if (review) {
      summaryRef.current?.focus({ preventScroll: true });
      document.getElementById("anfrage")?.scrollIntoView({ behavior: "instant" });
    }
    else if (focusFirst.current) {
      firstRef.current?.focus();
      focusFirst.current = false;
    }
  }, [review]);

  const change = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "date" ? { time: "" } : {}),
    }));
    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
      ...(name === "date" ? { time: undefined } : {}),
    }));
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ready) return;
    const result = validateReservation(form);
    setErrors(result.errors);
    if (result.valid) {
      setForm(result.value);
      setReview(true);
    } else document.getElementById(order.find((key) => result.errors[key])!)?.focus();
  };
  const pickDay = (date: string) => {
    setForm((previous) => ({ ...previous, date, time: "" }));
    setErrors((previous) => ({ ...previous, date: undefined, time: undefined }));
  };
  const returnToForm = (clear = false) => {
    if (clear) { setForm({ ...emptyReservation }); setCake(null); }
    setErrors({});
    focusFirst.current = true;
    setReview(false);
    if (!review) {
      firstRef.current?.focus();
      focusFirst.current = false;
    }
  };
  const error = (key: keyof Reservation) =>
    errors[key] ? (
      <p className="field-error" id={`${key}-error`}>
        {errors[key]}
      </p>
    ) : null;
  const describedBy = (key: keyof Reservation) =>
    errors[key] ? `${key}-error` : undefined;

  if (review)
    return (
      <div className="reservation-summary" data-testid="reservation-summary" ref={summaryRef} tabIndex={-1} aria-labelledby="summary-title">
        <h1 id="summary-title">Stimmt alles?</h1>
        <p className="summary-main">
          {people(form.persons)}<br />
          {dayFormat(form.date, { weekday: "long", day: "numeric", month: "long" })}<br />
          um {form.time} Uhr
        </p>
        <dl>
          <div><dt>Name</dt><dd>{form.name}</dd></div>
          <div><dt>E-Mail</dt><dd>{form.email}</dd></div>
          {form.phone ? <div><dt>Telefon</dt><dd>{form.phone}</dd></div> : null}
          {form.message ? <div><dt>Wünsche</dt><dd className="summary-message">{form.message}</dd></div> : null}
        </dl>
        <p role="status">Hier endet die Demo. Nichts wurde versendet oder gespeichert, {cake ? "keine Torte ist bestellt." : "kein Tisch ist reserviert."}</p>
        <div className="actions">
          <button type="button" className="cafe-button" onClick={() => returnToForm()}>Angaben ändern</button>
          <button type="button" className="cafe-link" onClick={() => returnToForm(true)}>Angaben löschen</button>
        </div>
      </div>
    );

  return (
    <form className="reservation-form" onSubmit={submit} noValidate aria-describedby="demo-note">
      <h1>{cake ? "Torte anfragen" : "Tisch anfragen"}</h1>
      <noscript><p>Zum Ausprobieren muss JavaScript in Ihrem Browser eingeschaltet sein.</p></noscript>
      <fieldset disabled={!ready} aria-label={cake ? "Tortenanfrage" : "Tischanfrage"}>
        {Object.keys(errors).some((key) => errors[key as keyof Reservation]) && (
          <p className="field-error" role="alert">Bitte prüfen Sie die markierten Angaben.</p>
        )}
        <div className="field">
          <label htmlFor="persons">{cake ? "Für wie viele Personen?" : "Wie viele sind Sie?"}</label>
          <select ref={firstRef} id="persons" name="persons" value={form.persons} onChange={change} required aria-invalid={Boolean(errors.persons)} aria-describedby={describedBy("persons")}>
            <option value="">Anzahl wählen</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => <option value={number} key={number}>{people(String(number))}</option>)}
            <option value="more">Mehr als 8 Personen</option>
          </select>
          {error("persons")}
        </div>
        <div className="field">
          <label htmlFor="date">{cake ? "Wann holen Sie die Torte ab?" : "Wann kommen Sie?"}</label>
          <div className="days" role="group" aria-label="Nächste Tage">
            {quickDays.map((day) => (
              <button type="button" key={day} aria-pressed={form.date === day} onClick={() => pickDay(day)}>
                <strong>{day === today ? "Heute" : dayFormat(day, { weekday: "long" })}</strong>
                {dayFormat(day, { day: "numeric", month: "long" })}
              </button>
            ))}
          </div>
        </div>
        <div className="field-pair">
          <div className="field">
            <span className="field-hint" id="date-hint">Oder im Kalender wählen</span>
            <input type="date" id="date" name="date" value={form.date} min={today || undefined} onChange={change} required aria-invalid={Boolean(errors.date)} aria-describedby={["date-hint", describedBy("date")].filter(Boolean).join(" ")} />
            {error("date")}
          </div>
          <div className="field">
            <label htmlFor="time">Uhrzeit</label>
            <select id="time" name="time" value={form.time} onChange={change} disabled={!form.date} required aria-invalid={Boolean(errors.time)} aria-describedby={describedBy("time")}>
              <option value="">{!form.date ? "Zuerst Tag wählen" : !times.length ? "An diesem Tag geht nichts mehr" : "Uhrzeit wählen"}</option>
              {times.map((time) => <option value={time} key={time}>{time} Uhr</option>)}
            </select>
            {error("time")}
          </div>
        </div>
        <div className="field-pair">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" value={form.name} onChange={change} required maxLength={limits.name} placeholder="Anna Beispiel" autoComplete="off" aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} />
            {error("name")}
          </div>
          <div className="field">
            <label htmlFor="email">E-Mail</label>
            <input id="email" name="email" type="email" value={form.email} onChange={change} required maxLength={limits.email} placeholder="anna@example.com" autoComplete="off" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} />
            {error("email")}
          </div>
        </div>
        <div className="field">
          <label htmlFor="phone">Telefon <span>(freiwillig)</span></label>
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={change} maxLength={limits.phone} autoComplete="off" aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} />
          {error("phone")}
        </div>
        <div className="field">
          <label htmlFor="message">Wünsche <span>(freiwillig)</span></label>
          <textarea id="message" name="message" value={form.message} onChange={change} rows={3} maxLength={limits.message} placeholder="Zum Beispiel: Kinderstuhl, Platz am Fenster" aria-invalid={Boolean(errors.message)} aria-describedby={describedBy("message")} />
          {error("message")}
        </div>
        <p id="demo-note" className="field-hint">Zum Ausprobieren: Bitte erfundene Angaben verwenden. Sie bleiben in Ihrem Browser.</p>
        <div className="actions">
          <button type="submit" className="cafe-button">Angaben prüfen</button>
          <button type="button" className="cafe-link" onClick={() => returnToForm(true)}>Angaben löschen</button>
        </div>
      </fieldset>
    </form>
  );
}
