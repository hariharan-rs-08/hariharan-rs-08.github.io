import { useState } from 'react';
import SectionHeading from '../../common/SectionHeading/SectionHeading';
import { mailto } from '../../../data/profile';
import profilePhoto from '../../../assets/profile.jpg';
import memoji from '../../../assets/memoji.png';
import './About.css';

export default function About() {
  const [showMemoji, setShowMemoji] = useState(false);

  return (
    <section className="section-wrap section-block about-section" id="about">
      <SectionHeading
        eyebrow="A LITTLE ABOUT ME / 03"
        title={
          <>
            Curious by nature.
            <br />
            <span className="gradient-text">Engineer by choice.</span>
          </>
        }
      />

      <div className="about-grid">
        <figure className="about-photo">
          <button
            type="button"
            className={`about-flip${showMemoji ? ' is-flipped' : ''}`}
            onClick={() => setShowMemoji((value) => !value)}
            aria-pressed={showMemoji}
            aria-label={showMemoji ? 'Show portrait photo' : 'Show memoji'}
          >
            <span className="about-flip-inner">
              <img
                className="about-flip-face about-flip-front"
                src={profilePhoto}
                alt="Portrait of the iOS developer"
                loading="lazy"
              />
              <span className="about-flip-face about-flip-back">
                <img src={memoji} alt="" aria-hidden="true" />
              </span>
            </span>
          </button>
        </figure>

        <div className="about-copy">
          <p className="about-lede">
            I enjoy understanding how things work beneath the interface — then turning that understanding into
            software that feels simple to use.
          </p>
          <div className="about-details">
            <p>
              My main focus is native Apple-platform development. I care about code clarity, scalable architecture,
              security best practices and the small interaction details that make an app feel at home on its
              platform.
            </p>
            <p>
              Beyond iOS, I'm exploring backend engineering with Java and Spring Boot, along with Kotlin Multiplatform.
            </p>
            <a className="text-link glass-capsule" href={mailto}>
              Start a conversation <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
