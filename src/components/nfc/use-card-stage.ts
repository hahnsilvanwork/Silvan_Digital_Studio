'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import type { CardDesign } from '../../lib/card3d/card-art';
import type { CardStage } from '../../lib/card3d/stage';

export type StageStatus = 'waiting' | 'live' | 'flat';

interface Options {
  readonly design: CardDesign;
  /** Start loading once the card is on screen. */
  readonly start: boolean;
}

/** Loads three.js only when needed and pauses the scene while it is off screen. */
export function useCardStage(canvas: RefObject<HTMLCanvasElement | null>, { design, start }: Options) {
  const stage = useRef<CardStage | null>(null);
  const latest = useRef(design);
  const [status, setStatus] = useState<StageStatus>('waiting');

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
          design: latest.current,
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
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
  }, [canvas, start]);

  return { stage, status };
}
