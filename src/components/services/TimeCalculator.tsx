'use client';

import { useId, useState, type CSSProperties } from 'react';
import type { Locale } from '../../content/types';
import styles from './time-calculator.module.css';

const WEEKS = 46;
const copy = {
  de: { minutes: 'Wie lange dauert es jedes Mal?', minuteUnit: 'Minuten', times: 'Wie oft pro Woche?', timeUnit: 'Mal', result: 'Das sind rund', hours: 'Stunden pro Jahr', days: (n: string) => `also etwa ${n} Arbeitstage.`, short: 'also weniger als ein Arbeitstag. Hier lohnt sich eine Automation kaum.', note: `Gerechnet mit ${WEEKS} Arbeitswochen und 8 Stunden pro Tag.` },
  en: { minutes: 'How long does it take each time?', minuteUnit: 'minutes', times: 'How often per week?', timeUnit: 'times', result: 'That is around', hours: 'hours per year', days: (n: string) => `or about ${n} working days.`, short: 'or less than one working day. An automation is hardly worth it here.', note: `Based on ${WEEKS} working weeks and 8 hours a day.` },
} as const;

/** Two sliders, one honest number. */
export function TimeCalculator({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  const id = useId();
  const [minutes, setMinutes] = useState(15);
  const [times, setTimes] = useState(5);
  const hours = Math.round((minutes * times * WEEKS) / 60);
  const days = Math.round(hours / 8);
  const slider = (key: string, label: string, value: number, set: (value: number) => void, min: number, max: number, step: number, unit: string) => <div className={styles.field}>
    <label htmlFor={`${id}-${key}`}>{label}</label><output htmlFor={`${id}-${key}`}>{value} {unit}</output>
    <input id={`${id}-${key}`} type="range" min={min} max={max} step={step} value={value} aria-valuetext={`${value} ${unit}`} style={{ '--at': `${((value - min) / (max - min)) * 100}%` } as CSSProperties} onChange={event => set(Number(event.target.value))} />
  </div>;
  return <div className={styles.calculator}>
    <div className={styles.fields}>
      {slider('minutes', c.minutes, minutes, setMinutes, 5, 60, 5, c.minuteUnit)}
      {slider('times', c.times, times, setTimes, 1, 30, 1, c.timeUnit)}
    </div>
    <div className={styles.result} aria-live="polite">
      <p>{c.result}</p><p className={styles.hours}><strong>{hours}</strong> {c.hours}</p>
      <p>{hours < 8 ? c.short : c.days(String(days))}</p>
      <p className={styles.note}>{c.note}</p>
    </div>
  </div>;
}
