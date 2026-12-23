"use client";

import { useEffect, useRef } from "react";
import { createHairLight, type LightId, type ToneId } from "@/lib/hair-light";

export default function HairLight({ tone, light }: { tone: ToneId; light: LightId }) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hair = useRef<ReturnType<typeof createHairLight>>(null);

  useEffect(() => {
    const box = frame.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = createHairLight(canvas.current!, still);
    if (!scene) return;
    hair.current = scene;
    scene.resize();
    box.dataset.ready = "true";
    const size = new ResizeObserver(() => scene.resize());
    size.observe(box);

    // Mit der Maus führt man das Licht. Auf dem Handy wandert es beim Scrollen.
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.type !== "pointerdown") return;
      const area = box.getBoundingClientRect();
      scene.aim((event.clientX - area.left) / area.width, (event.clientY - area.top) / area.height - 0.04);
    };
    const onScroll = () => {
      const area = box.getBoundingClientRect();
      if (area.bottom < 0 || area.top > window.innerHeight) return;
      const seen = (window.innerHeight - area.top) / (window.innerHeight + area.height);
      scene.aim(0.55, 0.12 + seen * 0.62);
    };
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerdown", onMove);
    if (!still) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      size.disconnect();
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerdown", onMove);
      window.removeEventListener("scroll", onScroll);
      scene.stop();
      hair.current = null;
    };
  }, []);

  useEffect(() => { hair.current?.set(tone, light); }, [tone, light]);

  return <div ref={frame} className="hair" aria-hidden="true"><canvas ref={canvas} /></div>;
}
