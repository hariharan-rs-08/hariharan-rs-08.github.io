import Button from '../../common/Button/Button';
import Reveal from '../../common/Reveal/Reveal';
import Tilt from '../../common/Tilt/Tilt';
import CodeWindow from './CodeWindow';
import { profile } from '../../../data/profile';
import swiftIcon from '../../../assets/swift.png';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-aurora" />
        <div className="hero-grid-stage">
          <div className="hero-grid-floor" />
        </div>
        <div className="hero-backdrop-fade" />
      </div>

      <div className="hero-copy">
        <Reveal>
          <div className="eyebrow hero-badge">
            <span className="status-dot-wrap" aria-hidden="true">
              <span className="status-ping" />
              <span className="status-dot" />
            </span>
            Available for iOS opportunities.
          </div>
        </Reveal>

        <Reveal delay={70}>
          <h1>
            <span className="text-chrome">Building thoughtful</span>
            <br />
            <span className="gradient-text-anim">Apple experiences.</span>
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="hero-lede">
            I'm an iOS developer at Zoho Corporation, building native apps with Swift and SwiftUI, from polished
            interfaces to maintainable architecture.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="hero-actions">
            <Button href="#work" icon="↘">
              Explore my work
            </Button>
            <Button to="/resume" variant="quiet" icon="↗" target="_blank">
              View resume
            </Button>
          </div>
        </Reveal>

        <Reveal delay={260}>
          <div className="hero-meta">
            <span>
              <b>{profile.experience}</b> years iOS experience
            </span>
            <i />
            <span>Zoho Corporation · {profile.location}</span>
          </div>
        </Reveal>
      </div>

      <Reveal delay={120} className="hero-visual-reveal">
        <div className="hero-visual" aria-label="Decorative iOS code illustration">
          <div className="hero-window-glow" aria-hidden="true" />
          <Tilt max={6} radius="13px" glare spotlight>
            <CodeWindow />
          </Tilt>
          <div className="float-chip chip-swift liquid-surface">
            <img className="chip-icon" src={swiftIcon} alt="" /> Swift
          </div>
          <div className="float-chip chip-platform liquid-surface">
            iOS <span>·</span> iPadOS <span>·</span> macOS
          </div>
        </div>
      </Reveal>

      <div className="scroll-cue">
        <span /> SCROLL TO EXPLORE
      </div>
    </section>
  );
}
