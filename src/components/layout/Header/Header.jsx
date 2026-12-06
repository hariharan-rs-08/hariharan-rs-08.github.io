import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { DownloadSimple, Moon, Sun } from '@phosphor-icons/react';
import NavIcon from './NavIcon';
import { useTheme } from '../../../hooks/useTheme';
import { navLinks } from '../../../data/navigation';
import { profile } from '../../../data/profile';
import profilePhoto from '../../../assets/profile.jpg';
import './Header.css';

/**
 * Wide screens: a centred floating liquid-glass capsule pill.
 * Compact screens: a floating top pill + iOS-style floating bottom tab bar.
 */
export default function Header({ activeSection }) {
  const [thumb, setThumb] = useState({ x: 0, width: 0, visible: false });
  const [animate, setAnimate] = useState(false);
  const { isLight, toggleTheme } = useTheme();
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

  // Update the pill scroll progress bar.
  useEffect(() => {
    let frame = 0;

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
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header className="topbar">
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

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            title={isLight ? 'Dark theme' : 'Light theme'}
          >
            <span className="theme-toggle-icons" aria-hidden="true">
              <Sun className="theme-icon theme-icon--sun" size={16} weight="duotone" />
              <Moon className="theme-icon theme-icon--moon" size={16} weight="duotone" />
            </span>
          </button>

          <Link
            className="resume-pill glass-capsule"
            to="/resume?download=1"
            target="_blank"
            aria-label="Download resume PDF"
          >
            <DownloadSimple size={14} weight="bold" aria-hidden="true" />
            <span>Resume</span>
          </Link>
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
