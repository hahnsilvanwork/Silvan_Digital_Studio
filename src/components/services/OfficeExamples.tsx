import type { ReactNode } from 'react';
import type { Locale } from '../../content/types';
import { automationPageCopy } from '../../content/service-pages-copy';
import { InView } from './InView';
import { RequestFlow } from './RequestFlow';
import styles from './office-examples.module.css';

const copy = {
  de: {
    form: 'Kontaktformular', message: 'Guten Tag, was kostet eine neue Haustüre? Freundliche Grüsse, Reto Frei', list: 'Anfragen',
    head: ['Name', 'Anliegen', 'Stand'], fresh: ['Reto Frei', 'Haustüre', 'Neu'], rows: [['Anna Weber', 'Küche', 'Offerte'], ['Luca Meier', 'Reparatur', 'Erledigt']],
    quotes: 'Offerten', quoteRows: [['Anna Weber', 'Küche', 'seit 7 Tagen offen'], ['Beat Suter', 'Regal', 'seit 2 Tagen offen'], ['Luca Meier', 'Tisch', 'angenommen']],
    reminder: 'Erinnerung', reminderText: 'Anna Weber hat noch nicht geantwortet.', call: '044 000 00 00 anrufen',
    quote: 'Offerte', invoice: 'Rechnung', draft: 'Entwurf', customer: ['Anna Weber', 'Musterweg 4', '8000 Musterort'], items: [['Küchenfront', '2’400.–'], ['Montage', '680.–']], total: 'Total', sum: '3’080.–', accepted: 'Angenommen',
  },
  en: {
    form: 'Contact form', message: 'Hello, how much is a new front door? Kind regards, Reto Frei', list: 'Enquiries',
    head: ['Name', 'Request', 'Status'], fresh: ['Reto Frei', 'Front door', 'New'], rows: [['Anna Weber', 'Kitchen', 'Quoted'], ['Luca Meier', 'Repair', 'Done']],
    quotes: 'Quotes', quoteRows: [['Anna Weber', 'Kitchen', 'open for 7 days'], ['Beat Suter', 'Shelf', 'open for 2 days'], ['Luca Meier', 'Table', 'accepted']],
    reminder: 'Reminder', reminderText: 'Anna Weber has not replied yet.', call: 'Call 044 000 00 00',
    quote: 'Quote', invoice: 'Invoice', draft: 'Draft', customer: ['Anna Weber', 'Musterweg 4', '8000 Musterort'], items: [['Kitchen front', '2’400.–'], ['Fitting', '680.–']], total: 'Total', sum: '3’080.–', accepted: 'Accepted',
  },
} as const;

const Down = () => <svg className={styles.arrow} aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v15m-6-6 6 6 6-6" /></svg>;

/** Four everyday jobs. Each one shows the result, not a drawing of it. */
export function OfficeExamples({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  const page = automationPageCopy[locale];
  const pictures: readonly ReactNode[] = [
    <div key="list" className={styles.scene} aria-hidden="true">
      <div className={styles.mail}><span>{c.form}</span><p>{c.message}</p></div>
      <Down />
      <div className={styles.sheet}><strong>{c.list}</strong>
        <table><thead><tr>{c.head.map(cell => <th key={cell}>{cell}</th>)}</tr></thead>
          <tbody><tr className={styles.fresh}>{c.fresh.map(cell => <td key={cell}>{cell}</td>)}</tr>{c.rows.map(row => <tr key={row[0]}>{row.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table>
      </div>
    </div>,
    <div key="flow" className={styles.scene}><RequestFlow locale={locale} /></div>,
    <div key="quotes" className={styles.scene} aria-hidden="true">
      <div className={styles.sheet}><strong>{c.quotes}</strong>
        <table><tbody>{c.quoteRows.map((row, index) => <tr key={row[0]} data-late={index === 0}>{row.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table>
      </div>
      <Down />
      <div className={`${styles.mail} ${styles.late}`}><span>{c.reminder}</span><p>{c.reminderText}</p><b>{c.call}</b></div>
    </div>,
    <div key="invoice" className={`${styles.scene} ${styles.papers}`} aria-hidden="true">
      {[c.quote, c.invoice].map((title, index) => <div key={title} className={styles.paper} data-copy={index === 1}>
        <strong>{title}</strong><span className={styles.state}>{index ? c.draft : c.accepted}</span>
        <p>{c.customer.map(line => <span key={line}>{line}</span>)}</p>
        <dl>{c.items.map(([name, price]) => <div key={name}><dt>{name}</dt><dd>{price}</dd></div>)}<div><dt>{c.total}</dt><dd>{c.sum}</dd></div></dl>
      </div>)}
    </div>,
  ];
  return <ul className={styles.list}>{page.cases.map((item, index) => <li key={item.title}>
    <div className={styles.text}>
      <h3>{item.title}</h3>
      <dl>
        <div><dt>{page.todayLabel}</dt><dd>{item.today}</dd></div>
        <div><dt>{page.automatedLabel}</dt><dd>{item.automated}</dd></div>
      </dl>
    </div>
    <InView className={styles.picture}>{pictures[index]}</InView>
  </li>)}</ul>;
}
