import { useEffect, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Counts up from 0 to `total` one "keystroke" at a time.
 * `getDelay(count)` returns the wait (ms) before the next keystroke.
 * Visitors who prefer reduced motion get the finished text immediately.
 */
export default function useTypewriter(total, getDelay, startDelay = 700) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? total : 0));

  useEffect(() => {
    if (count >= total) return undefined;

    const delay = count === 0 ? startDelay : getDelay(count);
    const timer = setTimeout(() => setCount((current) => current + 1), delay);
    return () => clearTimeout(timer);
  }, [count, total, getDelay, startDelay]);

  return count;
}
