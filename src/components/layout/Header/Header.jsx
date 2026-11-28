import { useLayoutEffect, useRef, useState } from 'react';
import NavIcon from './NavIcon';
import { navLinks } from '../../../data/navigation';
import { mailto, profile } from '../../../data/profile';
import profilePhoto from '../../../assets/profile.jpg';
import './Header.css';

/**
 * Wide screens: a macOS-style segmented control in the toolbar.
 * Compact screens: the same links become an iOS-style tab bar pinned to the bottom.
 */
export default function Header({ activeSection }) {
  const [thumb, setThumb] = useState({ x: 0, width: 0, visible: false });
  const [animate, setAnimate] = useState(false);
  const navRef = useRef(null);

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

  return (
    <header className="topbar">
      <div className="profile-cluster">
        <a className="profile-avatar" href="#home" aria-label="Home">
          <img src={profilePhoto} alt="" />
        </a>

        <a className="profile-identity" href="#home">
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </a>
      </div>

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

      <a className="contact-pill glass-capsule" href={mailto}>
        Let's talk <span>↗</span>
      </a>
    </header>
  );
}
