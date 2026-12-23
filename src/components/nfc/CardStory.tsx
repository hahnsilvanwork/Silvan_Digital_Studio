'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cardCopy } from '../../content/card-copy';
import type { Locale } from '../../content/types';
import type { CardDesign } from '../../lib/card3d/card-art';
import type { LabelPoint, StoryLayer } from '../../lib/card3d/stage';
import { useCardChoice } from '../../lib/card3d/store';
import styles from './card.module.css';
import { useCardStage } from './use-card-stage';

const layers: readonly StoryLayer[] = ['cover', 'print', 'inlay', 'back'];

/**
 * The card explained while scrolling. The page scrolls normally: the scene is
 * sticky beside (desktop) or above (phone) ordinary paragraphs, and its state
 * follows the paragraph being read.
 */
export function CardStory({ locale }: { readonly locale: Locale }) {
  const copy = cardCopy[locale];
  const choice = useCardChoice();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<Partial<Record<StoryLayer, HTMLSpanElement | null>>>({});
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(0);
  const design = useMemo<CardDesign>(() => ({ locale, colour: choice.colour, shape: choice.shape, name: choice.name.trim() || copy.placeholder, logo: choice.logo }), [locale, choice, copy.placeholder]);
  const place = useCallback((points: readonly LabelPoint[], opacity: number) => {
    for (const layer of layers) {
      const element = labelRefs.current[layer];
      if (!element) continue;
      const point = points.find(item => item.layer === layer);
      element.style.opacity = String(point ? opacity : 0);
      if (point) {
        // On a phone the words stay inside the picture instead of running off the edge.
        const room = (element.parentElement?.clientWidth ?? 0) - element.offsetWidth - 12;
        element.style.transform = `translate(${Math.round(Math.min(point.x, room))}px, ${Math.round(point.y)}px) translateY(-50%)`;
      }
    }
  }, []);
  const { stage, status } = useCardStage(canvas, { mode: 'story', design, start: near, onLabels: place });

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect(); } }, { rootMargin: '300px 0px' });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element || !near) return;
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
        position += Math.min(1, Math.max(0, (travelled - 0.22) / 0.56));
      }
      stage.current?.setProgress(position);
      setActive(Math.round(position));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, [near, stage, status]);

  return <section id="how-it-works" className={styles.story} aria-labelledby="reviews-how-title">
    <div className={styles.storyHead}><h2 id="reviews-how-title">{copy.storyTitle}</h2><p>{copy.storyIntro} {copy.storyNote}</p></div>
    <div ref={root} className={styles.storyBody}>
      <div className={styles.storyStage} data-status={status} aria-hidden="true">
        <div className={styles.storyView}>
          {status !== 'live' ? <Image className={styles.still} src={`/images/nfc/ablauf-${locale}-${active + 1}.webp`} width={1200} height={1200} sizes="(min-width: 64rem) 50vw, 60vw" alt="" /> : null}
          <canvas ref={canvas} className={styles.canvas} />
          {layers.map(layer => <span key={layer} ref={element => { labelRefs.current[layer] = element; }} className={styles.layerLabel}>{copy.layers[layer]}</span>)}
        </div>
      </div>
      <ol className={styles.chapters}>
        {copy.chapters.map((chapter, index) => <li key={chapter.title} data-chapter data-active={index === active}>
          <h3>{chapter.title}</h3>
          <p>{chapter.text}</p>
          <span className="visually-hidden">{chapter.alt}</span>
        </li>)}
      </ol>
    </div>
  </section>;
}
