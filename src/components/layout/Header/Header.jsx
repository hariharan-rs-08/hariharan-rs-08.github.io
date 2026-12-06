import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import NavIcon from './NavIcon';
import { navLinks } from '../../../data/navigation';
import { profile } from '../../../data/profile';
import profilePhoto from '../../../assets/profile.jpg';
import './Header.css';

/**
 * Wide screens: a centred floating liquid-glass capsule pill.
 * Compact screens: a floating top pill + iOS-style floating bottom tab bar.
 * Hides while actively scrolling and reappears once scrolling stops.
 */
export default function Header({ activeSection }) {
  const [thumb, setThumb] = useState({ x: 0, width: 0, visible: false });
  const [animate, setAnimate] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const navRef = useRef(null);
  const progressRef = useRef(null);

  // Position the sliding "selected segment / tab" behind the active link.
  useLayoutEffect(() => {
    const nav = navRef.current;

    const measure = () => {
      const active = nav.querySelector('.nav-link.active');
      setThumb((previous) =>
        active
          ? { x: active.offsetLeft, width: active.offsetWidth, visible: true }
          : { ...previous, visible: false },
      );
    };

    measure();
    // Enable the slide animation only after the first placement, so it doesn't fly in on load.
    const frame = requestAnimationFrame(() => setAnimate(true));
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
    };
  }, [activeSection]);

  // Hide while scrolling and show when scroll stops; also update the pill progress bar.
  useEffect(() => {
    let frame = 0;
    let stopTimer = 0;
    let lastY = window.scrollY;

    const updateProgress = () => {
      frame = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);

      const y = window.scrollY;
      const moved = Math.abs(y - lastY) > 1;
      lastY = y;

      if (y <= 16) {
        window.clearTimeout(stopTimer);
        setScrolling(false);
        return;
      }

      if (moved) setScrolling(true);
      window.clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => {
        setScrolling(false);
      }, 180);
    };

    const onResize = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(stopTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className={`topbar${scrolling ? ' is-scrolling' : ''}`}>
      <div className="topbar-dock">
        <div className="topbar-head-pill">
          <div className="profile-cluster">
            <a className="profile-avatar" href="#home" aria-label="Home">
              <img src={profilePhoto} alt="" />
            </a>

            <a className="profile-identity" href="#home">
              <strong>{profile.name}</strong>
              <span>{profile.role}</span>
            </a>
          </div>

          <a className="contact-pill glass-capsule" href="#contact">
            Let's talk <span>↗</span>
          </a>
        </div>

        <span className="pill-divider pill-divider--left" aria-hidden="true" />

        <nav ref={navRef} className="main-nav" aria-label="Main navigation">
          <span
            className={`nav-thumb${animate ? ' nav-thumb--animated' : ''}`}
            style={{
              width: thumb.width,
              transform: `translateX(${thumb.x}px)`,
              opacity: thumb.visible ? 1 : 0,
            }}
            aria-hidden="true"
          />
          {navLinks.map((link) => (
            <a
              key={link.id}
              className={`nav-link${activeSection === link.id ? ' active' : ''}`}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? 'true' : undefined}
            >
              <NavIcon name={link.icon} />
              <span className="nav-label">{link.label}</span>
            </a>
          ))}
        </nav>

        <span className="pill-divider pill-divider--right" aria-hidden="true" />

        <span ref={progressRef} className="topbar-progress" aria-hidden="true" />
      </div>
    </header>
  );
}
