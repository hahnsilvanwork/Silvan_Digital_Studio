'use client';

import { useId, useState } from 'react';
import type { Locale } from '../../content/types';
import styles from './examples.module.css';

const copy = {
  de: {
    input: 'Aufgaben', output: 'Wochenbericht', status: 'Bearbeitungsstand', open: 'Offen', done: 'Erledigt',
    tasks: ['Offerte vorbereiten', 'Lieferung abstimmen', 'Unterlagen prüfen'], owners: ['Alex', 'Sam', 'Alex'],
    approve: 'Freigeben', reset: 'Beispiel zurücksetzen',
    draft: 'Ändern Sie links eine Aufgabe. Der Bericht passt sich sofort an.', draftPhone: 'Ändern Sie oben eine Aufgabe. Der Bericht passt sich sofort an.',
    approved: 'Freigegeben. In diesem Beispiel wird nichts versendet.', note: 'Erfundene Aufgaben. Es wird nichts gespeichert oder versendet.',
    complete: 'erledigt', remaining: 'offen', review: 'Entwurf', ready: 'Freigegeben',
  },
  en: {
    input: 'Tasks', output: 'Weekly report', status: 'Task status', open: 'Open', done: 'Done',
    tasks: ['Prepare a quote', 'Coordinate delivery', 'Check documents'], owners: ['Alex', 'Sam', 'Alex'],
    approve: 'Approve', reset: 'Reset example',
    draft: 'Change a task on the left. The report follows straight away.', draftPhone: 'Change a task above. The report follows straight away.',
    approved: 'Approved. This example does not send anything.', note: 'Made-up tasks. Nothing is saved or sent.',
    complete: 'done', remaining: 'open', review: 'Draft', ready: 'Approved',
  },
} as const;

const start = ['done', 'open', 'open'];

/** A task list on one side, the finished report on the other. The report is there from the start. */
export function WorkflowExample({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  const id = useId();
  const [statuses, setStatuses] = useState(start);
  const [approved, setApproved] = useState(false);
  const done = statuses.filter(status => status === 'done').length;

  return <div className={styles.example} data-workflow-example>
    <p className={styles.disclaimer}>{c.note}</p>
    <div className={styles.workbench}>
      <section className={styles.input} aria-labelledby={`${id}-input`}>
        <h3 id={`${id}-input`}>{c.input}</h3>
        <ul className={styles.tasks}>
          {c.tasks.map((task, index) => <li key={task}>
            <div><label htmlFor={`${id}-${index}`}>{task}</label><small>{c.owners[index]}</small></div>
            <select id={`${id}-${index}`} aria-label={`${c.status}: ${task}`} value={statuses[index]} onChange={event => {
              const { value } = event.target;
              setStatuses(previous => previous.map((status, position) => position === index ? value : status));
              setApproved(false);
            }}><option value="open">{c.open}</option><option value="done">{c.done}</option></select>
          </li>)}
        </ul>
      </section>
      <section className={styles.output} aria-labelledby={`${id}-output`}>
        <div className={styles.reportTop}><h3 id={`${id}-output`}>{c.output}</h3><span>{approved ? c.ready : c.review}</span></div>
        <p className={styles.reportSummary}>{done} {c.complete}<span> / </span>{3 - done} {c.remaining}</p>
        <ul className={styles.reportList}>{c.tasks.map((task, index) => <li key={task}><span>{task}<small>{c.owners[index]}</small></span><strong>{statuses[index] === 'done' ? c.done : c.open}</strong></li>)}</ul>
        <button type="button" className={styles.primary} disabled={approved} onClick={() => setApproved(true)}>{c.approve}</button>
      </section>
    </div>
    <div className={styles.feedback}>
      <p role="status">{approved ? c.approved : <><span className={styles.phoneHint}>{c.draftPhone}</span><span className={styles.wideHint}>{c.draft}</span></>}</p>
      <button type="button" className={styles.reset} onClick={() => { setStatuses(start); setApproved(false); }}>{c.reset}</button>
    </div>
  </div>;
}
