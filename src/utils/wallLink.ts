// While the wall calculator is on the screen, the WhatsApp button in the fixed bar sends that wall and its price.
import { useSyncExternalStore } from 'react';

let current: string | null = null;
const listeners = new Set<() => void>();

/** Takes the calculator's WhatsApp link, or null when the calculator is off the screen or not used yet. */
export function setWallLink(href: string | null) {
  if (href === current) return;
  current = href;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useWallLink = () =>
  useSyncExternalStore(
    subscribe,
    () => current,
    () => null
  );
