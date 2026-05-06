import { useEffect, useRef, useState } from 'react';

// Adds a `revealed` flag based on whether the element is in view. Toggles
// both directions so scrolling back and forth feels alive and smooth.
// Pass { once: true } to revert to old "reveal once" behavior.
export default function useReveal({
  threshold = 0.18,
  rootMargin = '0px 0px -10% 0px',
  once = false,
} = {}) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setRevealed(true);
            if (once) obs.disconnect();
          } else if (!once) {
            setRevealed(false);
          }
        }
      },
      { threshold, rootMargin }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold, rootMargin, once]);
  return [ref, revealed];
}
