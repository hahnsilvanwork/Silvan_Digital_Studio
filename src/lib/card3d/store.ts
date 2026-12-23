import { useSyncExternalStore } from 'react';
import type { CardColour, CardPurpose, CardShape } from './card-art';

/** The visitor's card. Shared by the preview, the story and the enquiry; it never leaves the browser. */
export interface CardChoice { readonly name: string; readonly colour: CardColour; readonly shape: CardShape; readonly purpose: CardPurpose; readonly logo?: ImageBitmap; readonly logoName?: string }

const initial: CardChoice = { name: '', colour: 'white', shape: 'round', purpose: 'review' };
let choice = initial;
const listeners = new Set<() => void>();
const subscribe = (notify: () => void) => { listeners.add(notify); return () => { listeners.delete(notify); }; };

export function setCardChoice(next: Partial<CardChoice>) { choice = { ...choice, ...next }; listeners.forEach(notify => notify()); }
export function useCardChoice() { return useSyncExternalStore(subscribe, () => choice, () => initial); }

export const CARD_DESIGN_EVENT = 'silvan:card-design';
export interface CardDesignRequest { readonly name: string; readonly shape: CardShape; readonly note: string; readonly product: 'personalized-card' | 'fully-custom-card' }
