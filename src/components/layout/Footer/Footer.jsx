import { modifierKeys } from '../../../data/shortcuts';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer section-wrap">
      <div className="footer-quote">
        {modifierKeys.map((key) => (
          <div className="key-line" key={key.name}>
            <kbd aria-label={key.name}>{key.symbol}</kbd>
            <p>
              <strong>{key.name}</strong> — {key.text}
            </p>
          </div>
        ))}
      </div>

      <div className="footer-meta">
        <span>Designed with curiosity. Built with Swift thinking.</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
