import { useEffect, useRef, useState } from 'react';

/** Moves a shown number quickly to its new value. Jumps straight there for people who ask for less motion. */
export function useCountUp(target: number, duration = 450) {
  const [value, setValue] = useState(target);
  // Read during render, so the number is right in the same frame. The server always shows the final value.
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shown = useRef(target);

  useEffect(() => {
    const start = shown.current;
    if (start === target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shown.current = target;
      setValue(target);
      return;
    }
    const began = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - began) / duration);
      shown.current = Math.round(start + (target - start) * (1 - (1 - progress) ** 3));
      setValue(shown.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return still ? target : value;
}
