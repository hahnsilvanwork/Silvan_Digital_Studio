'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cardCopy } from '../../content/card-copy';
import labelPoints from '../../content/card-story-labels.json';
import type { Locale } from '../../content/types';
import styles from './card.module.css';

const layers = ['cover', 'print', 'inlay', 'back'] as const;
const endings = ['review', 'menu', 'book'] as const;
type Ending = (typeof endings)[number];

/** 109 rendered pictures; the four paragraphs rest on 0, 36, 72 and 108. */
const STEP = 36;
const LAST = STEP * 3;
const file = (locale: Locale, size: 'gross' | 'klein', name: string | number) => `/images/nfc/ablauf/${locale}/${size}/${typeof name === 'number' ? String(name).padStart(3, '0') : name}.webp`;
/** Rest pictures first, then ever finer steps in between, so scrolling works early. */
const order = [...new Set([0, STEP, STEP * 2, LAST, ...[12, 6, 3, 1].flatMap(step => Array.from({ length: Math.floor(LAST / step) + 1 }, (_, i) => i * step))])];

/**
 * The card explained while scrolling. The page scrolls normally: the picture is
 * sticky beside (desktop) or above (phone) ordinary paragraphs, and shows the
 * moment that belongs to the paragraph being read.
 */
export function CardStory({ locale }: { readonly locale: Locale }) {
  const copy = cardCopy[locale];
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const frames = useRef(new Map<string, HTMLImageElement>());
  const ending = useRef<Ending>('review');
  const now = useRef(0);
  const target = useRef(0);
  const ticking = useRef(0);
  const drawn = useRef('');
  const [near, setNear] = useState(false);
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);
  const [end, setEnd] = useState<Ending>('review');

  const draw = useCallback(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;
    const frame = Math.round(now.current);
    const all = frames.current;
    let name = '';
    if (frame > LAST - 2 && ending.current !== 'review' && all.has(ending.current)) name = ending.current;
    for (let d = 0; !name && d <= LAST; d++) name = all.has(String(frame - d)) ? String(frame - d) : all.has(String(frame + d)) ? String(frame + d) : '';
    const image = all.get(name);
    if (image && drawn.current !== name) {
      if (element.width !== image.naturalWidth) { element.width = image.naturalWidth; element.height = image.naturalHeight; }
      context.drawImage(image, 0, 0);
      drawn.current = name;
      setLive(true);
    }
    // The four layer names appear only while the card is open.
    const points = (labelPoints as Record<string, readonly (readonly number[])[]>)[name];
    const opacity = points ? Math.max(0, Math.min(1, 1.5 - Math.abs(frame - STEP) / 7)) : 0;
    const box = element.getBoundingClientRect();
    const parent = element.parentElement!.getBoundingClientRect();
    labelRefs.current.forEach((label, index) => {
      if (!label) return;
      label.style.opacity = String(opacity);
      if (!points) return;
      const x = box.left - parent.left + points[index][0] * box.width + 6;
      label.style.transform = `translate(${Math.round(Math.min(x, parent.width - label.offsetWidth - 8))}px, ${Math.round(box.top - parent.top + points[index][1] * box.height)}px) translateY(-50%)`;
    });
  }, []);

  const run = useCallback(() => {
    if (ticking.current) return;
    const tick = () => {
      const gap = target.current - now.current;
      now.current = Math.abs(gap) < .2 ? target.current : now.current + gap * .22;
      draw();
      ticking.current = now.current === target.current ? 0 : requestAnimationFrame(tick);
    };
    ticking.current = requestAnimationFrame(tick);
  }, [draw]);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect(); } }, { rootMargin: '900px 0px' });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element || !near) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = window.innerWidth * Math.min(2, window.devicePixelRatio) > 1100 ? 'gross' : 'klein';
    const all = frames.current;
    let cancelled = false;
    const queue: (string | number)[] = still ? [0, STEP, STEP * 2, LAST, 'menu', 'book'] : [...order.slice(0, 14), 'menu', 'book', ...order.slice(14)];
    const load = async () => {
      for (let name = queue.shift(); name !== undefined && !cancelled; name = queue.shift()) {
        const image = new window.Image();
        image.src = file(locale, size, name);
        try { await image.decode(); } catch { continue; }
        all.set(String(name), image);
        if (!cancelled) run();
      }
    };
    for (let i = 0; i < 5; i++) void load();

    let frame = 0;
    const update = () => {
      frame = 0;
      const chapters = [...element.querySelectorAll<HTMLElement>('[data-chapter]')];
      const wide = window.matchMedia('(min-width: 64rem)').matches;
      const line = window.innerHeight * (wide ? 0.5 : 0.76);
      const middles = chapters.map(chapter => { const box = chapter.getBoundingClientRect(); return box.top + box.height / 2; });
      let position = 0;
      for (let i = 0; i < middles.length - 1; i++) {
        const travelled = (line - middles[i]) / (middles[i + 1] - middles[i]);
        // Rest at each paragraph, move in the gap between two of them.
        position += Math.min(1, Math.max(0, (travelled - 0.2) / 0.6));
      }
      target.current = (still ? Math.round(position) : position) * STEP;
      if (still) now.current = target.current;
      setActive(Math.round(position));
      run();
    };
    const later = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', later, { passive: true });
    window.addEventListener('resize', later);
    return () => {
      cancelled = true;
      all.clear();
      cancelAnimationFrame(frame); cancelAnimationFrame(ticking.current); ticking.current = 0;
      window.removeEventListener('scroll', later); window.removeEventListener('resize', later);
    };
  }, [near, locale, run]);

  const choose = (next: Ending) => { ending.current = next; setEnd(next); drawn.current = ''; run(); };

  return <section id="how-it-works" className={styles.story} aria-labelledby="reviews-how-title">
    <div className={styles.storyHead}><h2 id="reviews-how-title">{copy.storyTitle}</h2><p>{copy.storyIntro}</p></div>
    <div ref={root} className={styles.storyBody}>
      <div className={styles.storyStage} aria-hidden="true">
        <div className={styles.storyView}>
          {live ? null : <Image className={styles.still} src={file(locale, 'gross', 0)} width={1100} height={1100} sizes="(min-width: 64rem) 50vw, 60vw" alt="" />}
          <canvas ref={canvas} className={styles.storyCanvas} width={1100} height={1100} />
          {layers.map((layer, index) => <span key={layer} ref={element => { labelRefs.current[index] = element; }} className={styles.layerLabel}>{copy.layers[layer]}</span>)}
        </div>
      </div>
      <ol className={styles.chapters}>
        {copy.chapters.map((chapter, index) => <li key={chapter.title} data-chapter data-active={index === active}>
          <h3>{chapter.title}</h3>
          <p>{chapter.text}</p>
          {index === copy.chapters.length - 1 ? <div className={styles.endings} role="group" aria-label={copy.endingsLabel}>
            {endings.map(item => <button key={item} type="button" aria-pressed={end === item} onClick={() => choose(item)}>{copy.endings[item]}</button>)}
          </div> : null}
          <span className="visually-hidden">{chapter.alt}</span>
        </li>)}
      </ol>
    </div>
  </section>;
}
