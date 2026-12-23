"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { services, allServices, isColour, serviceFromQuery, toneFromQuery } from "@/content/services";
import Visit from "./Visit";
import { type Appointment, type AppointmentErrors, swissDate, nextDate, durationMinutes, timeSlots, validateAppointment, localizedDate, nextOpenDays, shortDate } from "@/lib/appointment";

const subscribeToReadiness = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
const subscribeToService = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
};
const currentService = () => serviceFromQuery(window.location.search);
const currentTone = () => toneFromQuery(window.location.search);
const emptySnapshot = () => "";
const subscribeToDate = (notify: () => void) => {
  const timer = window.setInterval(notify, 60_000);
  return () => window.clearInterval(timer);
};
const todaySnapshot = () => swissDate();
const emptyForm: Appointment = { name: "", email: "", message: "", desiredDate: "", desiredTime: "" };

export default function Kontakt() {
  const requestedService = useSyncExternalStore(subscribeToService, currentService, emptySnapshot);
  const [chosenService, setChosenService] = useState<string | null>(null);
  const service = chosenService ?? requestedService;
  const requestedTone = useSyncExternalStore(subscribeToService, currentTone, emptySnapshot);
  const [toneRemoved, setToneRemoved] = useState(false);
  const tone = !toneRemoved && (!service || isColour(service)) ? requestedTone : "";
  const selected = allServices.find(({ id }) => id === service);
  const duration = selected ? durationMinutes(selected.duration) : 0;
  const ready = useSyncExternalStore(subscribeToReadiness, clientReady, serverReady);
  const today = useSyncExternalStore(subscribeToDate, todaySnapshot, emptySnapshot);
  const [formData, setFormData] = useState<Appointment>(emptyForm);
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);
  const focusAfterRender = useRef<string | null>(null);
  const quickDays = today ? nextOpenDays(today, 4) : [];
  const slots = timeSlots(formData.desiredDate, duration);
  useEffect(() => {
    if (submitted) {
      statusRef.current?.focus({ preventScroll: true });
      document.getElementById("anfrage")?.scrollIntoView({ behavior: "instant" });
    }
    else if (focusAfterRender.current) {
      document.getElementById(focusAfterRender.current)?.focus();
      focusAfterRender.current = null;
    }
  }, [submitted, notice]);

  // First error in reading order, so the focus never jumps past an earlier one.
  const order: (keyof Appointment)[] = ["desiredDate", "desiredTime", "name", "email", "message"];
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validateAppointment(formData, duration);
    setErrors(nextErrors);
    const firstError = order.find(field => nextErrors[field]);
    if (firstError) {
      setNotice("Bitte prüfen Sie die markierten Angaben.");
      document.getElementById(firstError)?.focus();
    } else {
      setNotice("");
      setSubmitted(true);
    }
  }
  function change(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value, ...(name === "desiredDate" ? { desiredTime: "" } : {}) }));
    setErrors(prev => ({ ...prev, [name]: undefined, ...(name === "desiredDate" ? { desiredTime: undefined } : {}) }));
    setNotice("");
  }
  function pickDay(day: string) {
    setFormData(prev => ({ ...prev, desiredDate: day, desiredTime: "" }));
    setErrors(prev => ({ ...prev, desiredDate: undefined, desiredTime: undefined }));
    setNotice("");
  }
  function edit() {
    focusAfterRender.current = "service";
    setSubmitted(false);
  }
  function clear() {
    setFormData({ ...emptyForm });
    setChosenService("");
    setToneRemoved(true);
    setErrors({});
    focusAfterRender.current = "service";
    setSubmitted(false);
    setNotice("Alle Angaben wurden gelöscht.");
    // Also works when clearing an already-visible form.
    document.getElementById("service")?.focus();
  }
  function describedBy(field: keyof Appointment, hint?: string) {
    return [hint, errors[field] ? `${field}-error` : ""].filter(Boolean).join(" ") || undefined;
  }
  const error = (field: keyof Appointment) => errors[field] ? <p id={`${field}-error`} className="error">{errors[field]}</p> : null;

  return (
    <>
      <section className="shell request" id="anfrage">
        <div className="request-main">
          <h1>{submitted ? "Stimmt alles?" : "Termin anfragen"}</h1>
          <p role="status" aria-live="polite" className="notice">{notice}</p>
          {submitted ? (
            <div ref={statusRef} tabIndex={-1} className="summary" aria-label="Zusammenfassung Ihrer Beispielanfrage">
              <dl data-testid="inquiry-summary">
                <div className="summary-main"><dt>Leistung</dt><dd>{selected?.name ?? "Beratung"}<span>{selected ? `${selected.price}, ${selected.duration.replace("min", "Minuten")}` : "Preis und Dauer nach dem Gespräch"}{tone ? `, Wunschton ${tone}` : ""}</span></dd></div>
                <div className="summary-main"><dt>Wunschtermin</dt><dd>{localizedDate(formData.desiredDate)}<span>um {formData.desiredTime} Uhr</span></dd></div>
                <div><dt>Name</dt><dd>{formData.name}</dd></div>
                <div><dt>E-Mail</dt><dd>{formData.email}</dd></div>
                {formData.message ? <div><dt>Nachricht</dt><dd className="summary-message">{formData.message}</dd></div> : null}
              </dl>
              <p role="status" className="demo-end">Hier endet die Demo. Nichts wurde versendet oder gespeichert, kein Termin ist gebucht.</p>
              <div className="actions">
                <button type="button" className="button" onClick={edit}>Angaben ändern</button>
                <button type="button" className="link" onClick={clear}>Angaben löschen</button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate autoComplete="off">
              <noscript><p>Zum Ausprobieren muss JavaScript in Ihrem Browser eingeschaltet sein.</p></noscript>
              <fieldset disabled={!ready} className="fields" aria-label="Terminanfrage">
                <div className="field field-service">
                  <label htmlFor="service">Leistung</label>
                  <select id="service" name="service" value={service} aria-describedby="service-detail" onChange={event => { setChosenService(event.target.value); setFormData(prev => ({ ...prev, desiredTime: "" })); setErrors(prev => ({ ...prev, desiredTime: undefined })); }}>
                    <option value="">Bitte beraten Sie mich</option>
                    {services.map(({ category, items }) => (
                      <optgroup key={category} label={category}>
                        {items.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                      </optgroup>
                    ))}
                  </select>
                  <p id="service-detail" className="service-detail" aria-live="polite">{selected ? `${selected.price}, ${selected.duration.replace("min", "Minuten")}` : "Preis und Dauer klären wir im Gespräch."}</p>
                  {tone ? <p className="tone-line">Wunschton: {tone} <button type="button" className="link" onClick={() => setToneRemoved(true)}>Entfernen</button></p> : null}
                </div>
                <div className="field">
                  <label htmlFor="desiredDate">Tag</label>
                  <div className="days" role="group" aria-label="Nächste offene Tage">
                    {quickDays.map(day => {
                      const { weekday, day: date } = shortDate(day);
                      return <button type="button" key={day} aria-pressed={formData.desiredDate === day} onClick={() => pickDay(day)}><strong>{weekday}</strong>{date}</button>;
                    })}
                  </div>
                </div>
                <div className="pair">
                  <div className="field">
                    <span className="sublabel" id="date-label">Oder im Kalender wählen</span>
                    <input id="desiredDate" name="desiredDate" type="date" required min={today ? nextDate(today) : undefined} value={formData.desiredDate} onChange={change} aria-invalid={!!errors.desiredDate} aria-describedby={describedBy("desiredDate", "date-label")} />
                    {error("desiredDate")}
                  </div>
                  <div className="field">
                    <label htmlFor="desiredTime">Uhrzeit</label>
                    <select id="desiredTime" name="desiredTime" required value={formData.desiredTime} onChange={change} aria-invalid={!!errors.desiredTime} aria-describedby={describedBy("desiredTime")}>
                      <option value="">{!formData.desiredDate ? "Zuerst Tag wählen" : slots.length ? "Uhrzeit wählen" : "An diesem Tag geschlossen"}</option>
                      {slots.map(time => <option key={time} value={time}>{time} Uhr</option>)}
                    </select>
                    {error("desiredTime")}
                  </div>
                </div>
                <div className="pair">
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" type="text" required maxLength={100} value={formData.name} onChange={change} placeholder="Anna Beispiel" aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
                    {error("name")}
                  </div>
                  <div className="field">
                    <label htmlFor="email">E-Mail</label>
                    <input id="email" name="email" type="email" inputMode="email" required maxLength={254} value={formData.email} onChange={change} placeholder="anna@example.com" aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
                    {error("email")}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="message">Nachricht <span>(freiwillig)</span></label>
                  <textarea id="message" name="message" rows={3} maxLength={1000} value={formData.message} onChange={change} placeholder="Zum Beispiel: schulterlanges Haar, vor zwei Jahren gefärbt" aria-invalid={!!errors.message} aria-describedby={describedBy("message")} />
                  {error("message")}
                </div>
                <p className="form-note">Zum Ausprobieren: Bitte erfundene Angaben verwenden. Sie bleiben in Ihrem Browser.</p>
                <div className="actions">
                  <button type="submit" className="button">Angaben prüfen</button>
                  <button type="button" className="link" onClick={clear}>Angaben löschen</button>
                </div>
              </fieldset>
            </form>
          )}
        </div>
        <aside className="request-aside" aria-label="Öffnungszeiten und Adresse"><Visit /></aside>
      </section>
    </>
  );
}
