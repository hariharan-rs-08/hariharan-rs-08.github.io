import { useEffect, useState } from 'react';

/** True only on desktop/trackpad environments with motion enabled. */
export default function useFinePointer() {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setFine(pointerQuery.matches && !motionQuery.matches);
    update();
    pointerQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      pointerQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return fine;
}
