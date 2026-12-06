import { coreStack, engineering, exploring, platforms } from '../../../data/skills';
import './Marquee.css';

const marqueeItems = [
  ...coreStack.map((item) => item.name),
  ...engineering.map((item) => item.name),
  ...platforms,
  ...exploring,
];

const repeatedItems = [...marqueeItems, ...marqueeItems];

/** Infinite 3D-tilted ticker of Hariharan's iOS and engineering stack. */
export default function Marquee() {
  return (
    <div className="marquee-band" aria-label="Technologies and skills">
      <div className="marquee-tilt">
        <div className="marquee-rail">
          <ul className="marquee-track">
            {repeatedItems.map((label, index) => (
              <li
                key={`${label}-${index}`}
                className="marquee-item"
                aria-hidden={index >= marqueeItems.length}
              >
                <span>{label}</span>
                <span className="marquee-dot" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
