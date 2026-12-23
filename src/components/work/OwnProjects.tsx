import Image from 'next/image';
import { ownProjects } from '../../content/own-projects';
import type { Locale } from '../../content/types';
import { Arrow } from '../editorial/icons';
import { SectionHead, editorialStyles } from '../editorial/Sections';
import styles from './own-projects.module.css';

const copy = {
  de: { title: 'Das habe ich auch gebaut', intro: 'Zwei eigene Projekte, die es wirklich gibt. Sie zeigen, was über eine normale Website hinaus möglich ist.', external: '(öffnet in neuem Tab)' },
  en: { title: 'I also built these', intro: 'Two projects of my own that really exist. They show what is possible beyond a normal website.', external: '(opens in a new tab)' },
} as const;

/** Real own work next to the fictional examples. */
export function OwnProjects({ locale, band = false }: { readonly locale: Locale; readonly band?: boolean }) {
  const c = copy[locale];
  return <div className={band ? editorialStyles.band : undefined}><section id="own-projects" className={editorialStyles.section} aria-labelledby="own-projects-title">
    <SectionHead id="own-projects-title" title={c.title} intro={c.intro} />
    <ul className={styles.list}>{ownProjects.map(project => <li key={project.id} data-kind={project.id} data-reveal="rise">
      <div className={styles.pictures}>
        {project.wide ? <Image className={styles.wide} src={project.wide.src} width={1600} height={1000} sizes="(min-width: 64rem) 640px, 92vw" alt={project.wide.alt[locale]} /> : null}
        {project.phones.map(phone => <Image key={phone.src} className={styles.phone} src={phone.src} width={780} height={1688} sizes="(min-width: 64rem) 240px, 38vw" alt={phone.alt[locale]} />)}
      </div>
      <div className={styles.text}>
        <h3>{project.name}</h3>
        <p className={styles.kind}>{project.kind[locale]}</p>
        <p>{project.text[locale]}</p>
        {project.link ? <a className={editorialStyles.textLink} href={project.link.href} target="_blank" rel="noopener noreferrer">{project.link.label[locale]}<Arrow /><span className="visually-hidden">{c.external}</span></a> : null}
        <p className={styles.note}>{project.note[locale]}</p>
      </div>
    </li>)}</ul>
  </section></div>;
}
