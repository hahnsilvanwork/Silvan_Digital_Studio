'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import type { CardDesign } from '../../lib/card3d/card-art';
import type { CardStage, LabelPoint } from '../../lib/card3d/stage';

export type StageStatus = 'waiting' | 'live' | 'flat';

interface Options {
  readonly mode: 'tilt' | 'story';
  readonly design: CardDesign;
  /** Start loading: after the first paint (preview) or when the section comes near (story). */
  readonly start: boolean;
  readonly onLabels?: (points: readonly LabelPoint[], opacity: number) => void;
}

/** Loads three.js only when needed and pauses the scene while it is off screen. */
export function useCardStage(canvas: RefObject<HTMLCanvasElement | null>, { mode, design, start, onLabels }: Options) {
  const stage = useRef<CardStage | null>(null);
  const latest = useRef(design);
  const labels = useRef(onLabels);
  const [status, setStatus] = useState<StageStatus>('waiting');

  useEffect(() => { labels.current = onLabels; }, [onLabels]);
  useEffect(() => { latest.current = design; stage.current?.setDesign(design); }, [design]);

  useEffect(() => {
    const element = canvas.current;
    if (!start || !element) return;
    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    const lost = (event: Event) => { event.preventDefault(); setStatus('flat'); };
    (async () => {
      try {
        const [{ CardStage: Stage }] = await Promise.all([import('../../lib/card3d/stage'), document.fonts?.ready]);
        // Let the page breathe between loading the library and building the scene.
        await new Promise(resolve => setTimeout(resolve, 60));
        if (cancelled) return;
        const instance = new Stage(element, {
          mode, design: latest.current,
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          onLabels: (points, opacity) => labels.current?.(points, opacity),
        });
        stage.current = instance;
        element.addEventListener('webglcontextlost', lost);
        await instance.prepare();
        if (cancelled) return;
        observer = new IntersectionObserver(([entry]) => instance.setVisible(entry.isIntersecting), { rootMargin: '80px' });
        observer.observe(element);
        // Two frames: the first compiles the shaders, the second is on screen.
        requestAnimationFrame(() => requestAnimationFrame(() => { if (!cancelled) setStatus('live'); }));
      } catch { if (!cancelled) setStatus('flat'); }
    })();
    return () => {
      cancelled = true;
      observer?.disconnect();
      element.removeEventListener('webglcontextlost', lost);
      stage.current?.dispose();
      stage.current = null;
    };
  }, [canvas, mode, start]);

  return { stage, status };
}
