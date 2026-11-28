import Button from '../../common/Button/Button';
import CodeWindow from './CodeWindow';
import { profile } from '../../../data/profile';
import swiftIcon from '../../../assets/swift.png';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> Available for iOS opportunities.
        </div>
        <h1>
          Building thoughtful
          <br />
          <span className="gradient-text">Apple experiences.</span>
        </h1>
        <p className="hero-lede">
          I'm an iOS developer focused on crafting clean, reliable apps with Swift and SwiftUI — from polished
          interfaces to maintainable architecture.
        </p>
        <div className="hero-actions">
          <Button href="#work" icon="↘">
            Explore my work
          </Button>
          <Button to="/resume" variant="quiet" icon="↗" target="_blank">
            View résumé
          </Button>
        </div>
        <div className="hero-meta">
          <span>
            <b>{profile.experience}</b> years iOS experience
          </span>
          <i />
          <span>{profile.location} · Open to opportunities</span>
        </div>
      </div>

      <div className="hero-visual" aria-label="Decorative iOS code illustration">
        <CodeWindow />
        <div className="float-chip chip-swift">
          <img className="chip-icon" src={swiftIcon} alt="" /> Swift
        </div>
        <div className="float-chip chip-platform">
          iOS <span>·</span> iPadOS <span>·</span> macOS
        </div>
      </div>

      <div className="scroll-cue">
        <span /> SCROLL TO EXPLORE
      </div>
    </section>
  );
}
