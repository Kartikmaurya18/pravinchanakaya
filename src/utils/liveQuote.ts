// Lets the calculator show its live price in the phone's fixed Call and WhatsApp bar.
import { useSyncExternalStore } from 'react';

export type LiveQuote = { price: string; href: string } | null;

let current: LiveQuote = null;
const listeners = new Set<() => void>();

export function setLiveQuote(quote: LiveQuote) {
  if (quote?.price === current?.price && quote?.href === current?.href) return;
  current = quote;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useLiveQuote = () =>
  useSyncExternalStore(
    subscribe,
    () => current,
    () => null
  );
