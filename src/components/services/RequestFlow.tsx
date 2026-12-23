'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '../../content/types';
import styles from './live-examples.module.css';

const copy = {
  de: {
    from: 'Neue Terminanfrage', who: 'Frau Keller', text: 'Grüezi, haben Sie am Freitag um 14 Uhr Zeit für einen Haarschnitt?', confirm: 'Termin bestätigen', confirmed: 'Bestätigt', auto: 'Den Rest erledigt das Programm',
    steps: [['Bestätigung', 'geht per E-Mail an Frau Keller'], ['Kalender', 'Freitag 14.00, Haarschnitt'], ['Erinnerung', 'geht am Donnerstag automatisch raus']],
    again: 'Nochmals abspielen', caption: 'Beispiel mit erfundenen Angaben. Es wird nichts gesendet.',
  },
  en: {
    from: 'New appointment request', who: 'Ms Keller', text: 'Hello, do you have time for a haircut on Friday at 2 pm?', confirm: 'Confirm appointment', confirmed: 'Confirmed', auto: 'The program does the rest',
    steps: [['Confirmation', 'goes to Ms Keller by email'], ['Calendar', 'Friday 2 pm, haircut'], ['Reminder', 'goes out automatically on Thursday']],
    again: 'Play again', caption: 'Example with invented details. Nothing is sent.',
  },
} as const;

/** One tap by the owner, three jobs done by the program. */
export function RequestFlow({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  const [done, setDone] = useState(-1);
  const timers = useRef<number[]>([]);
  const clear = () => { timers.current.forEach(window.clearTimeout); timers.current = []; };
  useEffect(() => clear, []);
  const play = () => {
    clear();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDone(3); return; }
    setDone(0);
    timers.current = [1, 2, 3].map(step => window.setTimeout(() => setDone(step), step * 650));
  };
  const started = done >= 0;
  return <div className={styles.example}>
    <div className={styles.card} data-still="automation">
      <div className={styles.request}>
        <span>{c.from}</span>
        <strong>{c.who}</strong>
        <p>{c.text}</p>
        <button type="button" className={styles.confirm} onClick={play} disabled={started && done < 3} data-done={started}>{started ? (done < 3 ? c.confirmed : c.again) : c.confirm}</button>
      </div>
      <p className={styles.autoTitle}>{c.auto}</p>
      <ol className={styles.flow} aria-live="polite">{c.steps.map(([title, text], index) => <li key={title} data-done={done > index}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="11" /><path d="m7 12.5 3.4 3.4L17.2 9" pathLength={1} /></svg>
        <span><strong>{title}</strong><span>{text}</span></span>
      </li>)}</ol>
    </div>
    <p className={styles.caption}>{c.caption}</p>
  </div>;
}
