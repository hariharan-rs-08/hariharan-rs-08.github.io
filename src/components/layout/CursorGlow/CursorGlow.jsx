import { useEffect, useRef } from 'react';
import useFinePointer from '../../../hooks/useFinePointer';
import './CursorGlow.css';

/** Soft theme-colored light that smoothly tracks the desktop pointer. */
export default function CursorGlow() {
  const fine = useFinePointer();
  const glowRef = useRef(null);

  useEffect(() => {
    if (!fine) return undefined;
    const target = { x: -600, y: -600 };
    const current = { x: -600, y: -600 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x - 220}px, ${current.y - 220}px, 0)`;
      }
      if (Math.abs(target.x - current.x) > 0.4 || Math.abs(target.y - current.y) > 0.4) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [fine]);

  if (!fine) return null;
  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
