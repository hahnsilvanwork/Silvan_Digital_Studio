import type { ReactNode } from 'react';
import type { Locale } from '../../content/types';
import { automationPageCopy } from '../../content/service-pages-copy';
import { InView } from './InView';
import { RequestFlow } from './RequestFlow';
import styles from './office-examples.module.css';

const copy = {
  de: {
    mailFrom: 'Reto Frei', mailTo: 'über Ihr Kontaktformular', time: '10:24', subject: 'Neue Haustüre', message: 'Guten Tag, was kostet eine neue Haustüre mit Glas? Unser Haus ist von 1978. Freundliche Grüsse, Reto Frei',
    file: 'Anfragen', head: ['Name', 'Anliegen', 'Telefon', 'Stand'],
    rows: [['Reto Frei', 'Haustüre', '079 000 00 01', 'Neu'], ['Anna Weber', 'Küche', '079 000 00 02', 'Offerte'], ['Beat Suter', 'Regal', '079 000 00 03', 'Offerte'], ['Luca Meier', 'Tisch', '079 000 00 04', 'Erledigt']],
    alert: 'Offerte Küche, Anna Weber', alertText: 'Seit 7 Tagen keine Antwort', draft: 'Entwurf', to: 'An', toName: 'Anna Weber', about: 'Betreff', aboutText: 'Ihre Offerte für die Küche',
    body: ['Guten Tag Frau Weber', 'Letzte Woche habe ich Ihnen die Offerte für die Küche geschickt. Haben Sie noch Fragen dazu? Gern komme ich für die Farben nochmals vorbei.', 'Freundliche Grüsse'], send: 'Senden', call: '079 000 00 02 anrufen',
    company: ['Holzrain Schreinerei', 'Beispielweg 3', '8000 Musterstadt'], customer: ['Anna Weber', 'Musterweg 4', '8000 Musterstadt'], invoice: 'Rechnung 2041', from: 'aus Offerte 2041 übernommen', items: [['Küchenfront Eiche', '2’400.00'], ['Montage', '680.00']], total: 'Total CHF', sum: '3’080.00',
    receipt: 'Empfangsschein', payment: 'Zahlteil', currency: 'Währung', amount: 'Betrag', account: 'Konto / Zahlbar an', payer: 'Zahlbar durch',
  },
  en: {
    mailFrom: 'Reto Frei', mailTo: 'through your contact form', time: '10:24', subject: 'New front door', message: 'Hello, how much is a new front door with glass? Our house was built in 1978. Kind regards, Reto Frei',
    file: 'Enquiries', head: ['Name', 'Request', 'Phone', 'Status'],
    rows: [['Reto Frei', 'Front door', '079 000 00 01', 'New'], ['Anna Weber', 'Kitchen', '079 000 00 02', 'Quoted'], ['Beat Suter', 'Shelf', '079 000 00 03', 'Quoted'], ['Luca Meier', 'Table', '079 000 00 04', 'Done']],
    alert: 'Kitchen quote, Anna Weber', alertText: 'No reply for 7 days', draft: 'Draft', to: 'To', toName: 'Anna Weber', about: 'Subject', aboutText: 'Your quote for the kitchen',
    body: ['Dear Ms Weber', 'Last week I sent you the quote for your kitchen. Do you have any questions? I am happy to come by again to look at the colours.', 'Kind regards'], send: 'Send', call: 'Call 079 000 00 02',
    company: ['Holzrain Schreinerei', 'Beispielweg 3', '8000 Musterstadt'], customer: ['Anna Weber', 'Musterweg 4', '8000 Musterstadt'], invoice: 'Invoice 2041', from: 'taken from quote 2041', items: [['Oak kitchen front', '2’400.00'], ['Fitting', '680.00']], total: 'Total CHF', sum: '3’080.00',
    receipt: 'Receipt', payment: 'Payment part', currency: 'Currency', amount: 'Amount', account: 'Account / Payable to', payer: 'Payable by',
  },
} as const;

const Down = () => <svg className={styles.arrow} aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v15m-6-6 6 6 6-6" /></svg>;

/** Looks like a Swiss QR code, but is deliberately not a valid one. */
function QrPattern() {
  const size = 25;
  const cells: string[] = [];
  const finder = (x: number, y: number) => (x < 8 && y < 8) || (x > size - 9 && y < 8) || (x < 8 && y > size - 9);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!finder(x, y) && !(Math.abs(x - 12) < 4 && Math.abs(y - 12) < 4) && (x * 7 + y * 13 + ((x * y) % 5) * 3 + (x ^ y)) % 5 < 2) cells.push(`M${x} ${y}h1v1h-1z`);
  return <svg aria-hidden="true" viewBox="0 0 25 25" shapeRendering="crispEdges">
    <path d={cells.join('')} />
    {[[0, 0], [18, 0], [0, 18]].map(([x, y]) => <path key={`${x}-${y}`} fillRule="evenodd" d={`M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`} />)}
    <path d="M9.5 9.5h6v6h-6z" /><path fill="#fff" d="M11.9 10.5h1.200v1.400h1.400v1.200h-1.400v1.400h-1.200v-1.400h-1.400v-1.200h1.400z" />
  </svg>;
}

/** Four everyday jobs. The picture shows what lands on the owner's screen. */
export function OfficeExamples({ locale }: { readonly locale: Locale }) {
  const c = copy[locale];
  const page = automationPageCopy[locale];
  const pictures: readonly ReactNode[] = [
    <div key="list" className={styles.scene} aria-hidden="true">
      <div className={styles.window}>
        <div className={styles.sender}><i>RF</i><p><strong>{c.mailFrom}</strong><span>{c.mailTo}</span></p><span>{c.time}</span></div>
        <div className={styles.letter}><strong>{c.subject}</strong><p>{c.message}</p></div>
      </div>
      <Down />
      <div className={`${styles.window} ${styles.sheet}`}>
        <p className={styles.file}>{c.file}</p>
        <table><thead><tr>{c.head.map(cell => <th key={cell}>{cell}</th>)}</tr></thead>
          <tbody>{c.rows.map((row, index) => <tr key={row[0]} className={index ? undefined : styles.fresh}>{row.map((cell, i) => <td key={cell} data-state={i === 3 ? index : undefined}>{cell}</td>)}</tr>)}</tbody></table>
      </div>
    </div>,
    <div key="flow" className={styles.scene}><RequestFlow locale={locale} /></div>,
    <div key="quotes" className={styles.scene} aria-hidden="true">
      <div className={`${styles.window} ${styles.alert}`}><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5.5l3.5 2" /></svg><p><strong>{c.alert}</strong><span>{c.alertText}</span></p></div>
      <Down />
      <div className={`${styles.window} ${styles.late}`}>
        <p className={styles.file}>{c.draft}</p>
        <dl className={styles.address}><div><dt>{c.to}</dt><dd>{c.toName}</dd></div><div><dt>{c.about}</dt><dd>{c.aboutText}</dd></div></dl>
        <div className={styles.letter}>{c.body.map(line => <p key={line}>{line}</p>)}</div>
        <p className={styles.buttons}><b>{c.send}</b><span>{c.call}</span></p>
      </div>
    </div>,
    <div key="invoice" className={styles.scene} aria-hidden="true">
      <div className={styles.paper}>
        <div className={styles.parties}><p>{c.company.map(line => <span key={line}>{line}</span>)}</p><p className={styles.filled}>{c.customer.map(line => <span key={line}>{line}</span>)}</p></div>
        <p className={styles.number}><strong>{c.invoice}</strong><span>{c.from}</span></p>
        <dl className={styles.items}>{c.items.map(([name, price]) => <div key={name} className={styles.filled}><dt>{name}</dt><dd>{price}</dd></div>)}<div className={styles.filled}><dt>{c.total}</dt><dd>{c.sum}</dd></div></dl>
        <div className={styles.slip}>
          <div><strong>{c.receipt}</strong><b>{c.payer}</b><span>{c.customer[0]}</span><span>{c.customer[2]}</span><b>{c.amount}</b><span>CHF {c.sum}</span></div>
          <div><strong>{c.payment}</strong><QrPattern /></div>
          <div><b>{c.account}</b><span>{c.company[0]}</span><span>{c.company[2]}</span><b>{c.payer}</b><span>{c.customer[0]}</span><span>{c.customer[1]}</span><span>{c.customer[2]}</span></div>
        </div>
      </div>
    </div>,
  ];
  return <ul className={styles.list}>{page.cases.map((item, index) => <li key={item.title}>
    <div className={styles.text}>
      <h3>{item.title}</h3>
      <dl>
        <div><dt>{page.todayLabel}</dt><dd>{item.today}</dd></div>
        <div><dt>{page.automatedLabel}</dt><dd>{item.automated}</dd></div>
        <div className={styles.yours}><dt>{page.yoursLabel}</dt><dd>{item.yours}</dd></div>
      </dl>
    </div>
    <InView className={styles.picture}>{pictures[index]}</InView>
  </li>)}</ul>;
}
