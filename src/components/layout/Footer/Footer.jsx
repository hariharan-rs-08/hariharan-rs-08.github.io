import { Link } from 'react-router';
import { ArrowUp, EnvelopeSimple, LinkedinLogo, Phone } from '@phosphor-icons/react';
import Reveal from '../../common/Reveal/Reveal';
import { navLinks } from '../../../data/navigation';
import { mailto, profile } from '../../../data/profile';
import { resume } from '../../../data/resume';
import { modifierKeys } from '../../../data/shortcuts';
import './Footer.css';

export default function Footer() {
  const actionLinks = [
    { href: mailto, label: 'Email', icon: EnvelopeSimple, external: false },
    { href: `tel:${profile.phone.replace(/\s/g, '')}`, label: 'Phone', icon: Phone, external: false },
    ...(profile.linkedin
      ? [{ href: profile.linkedin, label: 'LinkedIn', icon: LinkedinLogo, external: true }]
      : []),
  ];

  return (
    <footer className="footer">
      <div className="section-wrap">
        <Reveal>
          <div className="footer-bar">
            <div className="footer-brand">
              <p className="footer-name">{resume.name}</p>
              <p className="footer-role">
                {profile.role} · Swift, SwiftUI &amp; Apple platforms
              </p>
            </div>

            <nav className="footer-nav" aria-label="Footer">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`}>
                  {link.label}
                </a>
              ))}
              <Link to="/resume">Resume</Link>
            </nav>

            <div className="footer-actions">
              {actionLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="footer-icon-btn"
                    aria-label={item.label}
                    title={item.label}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <Icon size={18} weight="regular" />
                  </a>
                );
              })}
              <a href="#home" className="footer-icon-btn footer-top-btn" aria-label="Back to top" title="Back to top">
                <ArrowUp size={18} weight="bold" />
              </a>
            </div>
          </div>

          <div className="footer-keys" aria-label="Engineering principles">
            {modifierKeys.map((key) => (
              <div className="key-card" key={key.name}>
                <kbd aria-label={key.name}>{key.symbol}</kbd>
                <p>
                  <strong>{key.name}</strong> — {key.text}
                </p>
              </div>
            ))}
          </div>

          <div className="footer-meta">
            <span>Designed with curiosity. Built with Swift thinking.</span>
            <span>© {new Date().getFullYear()} {resume.name}</span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
