import { useRef, useState } from 'react';
import useFinePointer from '../../../hooks/useFinePointer';
import './Tilt.css';

/**
 * 3D perspective card tilt with pointer-tracking specular glare and theme spotlight.
 */
export default function Tilt({
  children,
  className = '',
  max = 7,
  radius = '22px',
  glare = true,
  spotlight = false,
}) {
  const fine = useFinePointer();
  const cardRef = useRef(null);
  const [tilting, setTilting] = useState(false);

  const onPointerMove = (event) => {
    if (!fine || event.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    const rx = (0.5 - py) * 2 * max;
    const ry = (px - 0.5) * 2 * max;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    if (!tilting) setTilting(true);
  };

  const reset = () => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }
    setTilting(false);
  };

  return (
    <div className={`tilt-wrap${className ? ` ${className}` : ''}`} style={{ '--tilt-radius': radius }}>
      <div
        ref={cardRef}
        className={`tilt-card${tilting ? ' is-tilting' : ''}`}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
      >
        {spotlight && fine && <div className="tilt-spotlight" aria-hidden="true" />}
        {children}
        {glare && fine && <div className="tilt-glare" aria-hidden="true" />}
      </div>
    </div>
  );
}
