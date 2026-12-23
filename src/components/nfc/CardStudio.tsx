'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type PointerEvent } from 'react';
import { cardCopy } from '../../content/card-copy';
import type { Locale } from '../../content/types';
import { cardColours, cardShapes, drawCard, NAME_LIMIT, palette, type CardDesign } from '../../lib/card3d/card-art';
import { CARD_DESIGN_EVENT, setCardChoice, useCardChoice, type CardDesignRequest } from '../../lib/card3d/store';
import { Arrow } from '../editorial/icons';
import styles from './card.module.css';
import { useCardStage } from './use-card-stage';

const LOGO_LIMIT = 8 * 1024 * 1024;

/** Turns any chosen picture into a bitmap; an SVG without a size gets one. */
async function readLogo(file: File): Promise<ImageBitmap> {
  if (!file.type.startsWith('image/') || file.size > LOGO_LIMIT) throw new Error('unsupported');
  const url = URL.createObjectURL(file);
  try {
    const image = new window.Image();
    image.src = url;
    await image.decode();
    const w = image.naturalWidth || 800, h = image.naturalHeight || 800;
    const k = Math.min(4, 1100 / Math.max(w, h));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w * k)); canvas.height = Math.max(1, Math.round(h * k));
    canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await createImageBitmap(canvas);
  } finally { URL.revokeObjectURL(url); }
}

/** Live card: type a name, load a logo, choose colour and shape, take it to the enquiry. */
export function CardStudio({ locale }: { readonly locale: Locale }) {
  const copy = cardCopy[locale];
  const choice = useCardChoice();
  const canvas = useRef<HTMLCanvasElement>(null);
  const flat = useRef<HTMLCanvasElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const drag = useRef<{ x: number; tilt: number } | null>(null);
  const [start, setStart] = useState(false);
  const [logoError, setLogoError] = useState(false);
  // Black and white are existing designs; any other colour is an individual design.
  const ownColour = choice.colour === 'navy' || choice.colour === 'green';
  const design = useMemo<CardDesign>(() => ({ locale, colour: choice.colour, shape: choice.shape, name: choice.name.trim() || copy.placeholder, logo: choice.logo }), [locale, choice, copy.placeholder]);
  const { stage, status } = useCardStage(canvas, { mode: 'tilt', design, start });

  useEffect(() => {
    // The picture is there from the first paint. The live card follows once the page has
    // loaded and the card is on screen, so phones do not pay for it before it is seen.
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = window.setTimeout(() => setStart(true), 200);
    }, { threshold: .35 });
    const begin = () => { if (canvas.current) observer.observe(canvas.current); };
    if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin, { once: true });
    return () => { observer.disconnect(); window.clearTimeout(timer); window.removeEventListener('load', begin); };
  }, []);
  useEffect(() => { if (status === 'flat' && flat.current) drawCard(flat.current, design, 1024); }, [status, design]);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    if (event.pointerType === 'mouse') {
      stage.current?.setTilt(((event.clientX - box.left) / box.width) * 2 - 1, ((event.clientY - box.top) / box.height) * 2 - 1);
    } else if (drag.current) {
      drag.current.tilt = Math.max(-1.5, Math.min(1.5, ((event.clientX - drag.current.x) / box.width) * 3));
      stage.current?.setTilt(drag.current.tilt, 0);
    }
  };
  const release = () => { drag.current = null; stage.current?.setTilt(0, 0); };
  const loadLogo = async (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = event.target.files?.[0];
    event.target.value = '';
    if (!chosen) return;
    try { setCardChoice({ logo: await readLogo(chosen), logoName: chosen.name }); setLogoError(false); } catch { setLogoError(true); }
  };
  const request = () => {
    const note = `${copy.noteLead}: ${copy.colours[choice.colour]}, ${copy.shapes[choice.shape]}.${choice.logo ? ` ${copy.noteLogo}` : ''}`;
    window.dispatchEvent(new CustomEvent<CardDesignRequest>(CARD_DESIGN_EVENT, { detail: { name: choice.name.trim(), shape: choice.shape, note, product: ownColour ? 'fully-custom-card' : 'personalized-card' } }));
  };

  return <div className={styles.studio} role="group" aria-label={copy.studioLabel}>
    <div className={styles.stage} data-status={status} onPointerMove={move} onPointerLeave={release} onPointerCancel={release} onPointerUp={release}
      onPointerDown={event => { if (event.pointerType !== 'mouse') { drag.current = { x: event.clientX, tilt: 0 }; event.currentTarget.setPointerCapture(event.pointerId); } }}>
      <Image className={styles.poster} src={`/images/nfc/karte-${locale}.webp`} width={1100} height={1100} sizes="(min-width: 72rem) 520px, (min-width: 48rem) 480px, 88vw" alt={copy.chapters[0].alt} preload quality={90} />
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      {status === 'flat' ? <canvas ref={flat} className={styles.flat} data-shape={choice.shape} aria-hidden="true" /> : null}
    </div>
    <div className={styles.controls}>
      <label className={styles.nameLabel} htmlFor="card-name">{copy.name}</label>
      <div className={styles.nameRow}>
        <input id="card-name" className={styles.nameInput} type="text" value={choice.name} maxLength={NAME_LIMIT} placeholder={copy.nameHint} autoComplete="organization" enterKeyHint="done"
          onFocus={() => setStart(true)} onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur(); }}
          onChange={event => setCardChoice({ name: event.target.value })} />
        <input ref={file} className="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" tabIndex={-1} aria-hidden="true" onChange={loadLogo} />
        <button type="button" className={styles.logoButton} onClick={() => { if (choice.logo) setCardChoice({ logo: undefined, logoName: undefined }); else file.current?.click(); }}>{choice.logo ? copy.logoRemove : copy.logo}</button>
      </div>
      {logoError || choice.logo ? <p className={styles.logoNote} role="status">{logoError ? copy.logoError : copy.logoLocal}</p> : null}
      <div className={styles.options}>
        <fieldset className={styles.swatches}>
          <legend className="visually-hidden">{copy.colour}</legend>
          {cardColours.map(colour => <label key={colour} className={styles.swatch} title={copy.colours[colour]}>
            <input type="radio" name="card-colour" value={colour} checked={choice.colour === colour} onChange={() => setCardChoice({ colour })} />
            <span style={{ background: palette[colour].paper }} aria-hidden="true" /><span className="visually-hidden">{copy.colours[colour]}</span>
          </label>)}
        </fieldset>
        <fieldset className={styles.shapes}>
          <legend className="visually-hidden">{copy.shape}</legend>
          {cardShapes.map(shape => <label key={shape} className={styles.shape}>
            <input type="radio" name="card-shape" value={shape} checked={choice.shape === shape} onChange={() => setCardChoice({ shape })} />
            <span>{copy.shapes[shape]}</span>
          </label>)}
        </fieldset>
      </div>
      <a className={styles.request} href="#inquiry" onClick={request}><span>{copy.request}</span><span className={styles.requestPrice}>{ownColour ? 'CHF 99' : 'CHF 69'}<Arrow /></span></a>
      <p className={styles.previewNote}>{copy.preview}</p>
    </div>
  </div>;
}
