import { useEffect, useRef, useState } from 'react';
import Reveal from '../../common/Reveal/Reveal';
import SectionHeading from '../../common/SectionHeading/SectionHeading';
import { profile } from '../../../data/profile';
import { resume } from '../../../data/resume';
import profilePhoto from '../../../assets/profile.jpg';
import memoji from '../../../assets/memoji.png';
import './About.css';

const pathStops = [
  {
    kind: 'Experience',
    title: resume.experience.title,
    detail: resume.experience.org,
    when: `${resume.experience.dates} · ${resume.experience.location}`,
    phone: profile.phone,
    current: true,
  },
  ...resume.education.map((item) => ({
    kind: 'Education',
    title: item.degree,
    detail: `${item.school}, ${item.place}`,
    when: item.dates,
  })),
];

export default function About() {
  const [showMemoji, setShowMemoji] = useState(false);
  const recordRef = useRef(null);

  useEffect(() => {
    const record = recordRef.current;
    if (!record) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      record.style.setProperty('--path', '1');
      record.querySelectorAll('.about-node').forEach((node) => node.classList.add('is-reached'));
      return undefined;
    }

    let frame = 0;
    const update = () => {
      const rect = record.getBoundingClientRect();
      const nodes = [...record.querySelectorAll('.about-node')];
      const first = nodes[0]?.getBoundingClientRect();
      const last = nodes[nodes.length - 1]?.getBoundingClientRect();
      if (!first || !last) return;

      const firstCenter = first.top + first.height / 2;
      const lastCenter = last.top + last.height / 2;
      record.style.setProperty('--path-top', `${firstCenter - rect.top}px`);
      record.style.setProperty('--path-bottom', `${rect.bottom - lastCenter}px`);

      const travel = lastCenter - firstCenter || 1;
      const reached = window.innerHeight - firstCenter;
      const progress = Math.min(1, Math.max(0, reached / travel));
      record.style.setProperty('--path', progress.toFixed(3));

      nodes.forEach((node) => {
        const box = node.getBoundingClientRect();
        const along = (box.top + box.height / 2 - firstCenter) / travel;
        node.classList.toggle('is-reached', progress >= along - 0.001);
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('scrollend', update);
    window.addEventListener('touchend', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scrollend', update);
      window.removeEventListener('touchend', update);
    };
  }, []);

  return (
    <section className="section-wrap section-block about-section" id="about">
      <Reveal>
        <SectionHeading
          eyebrow="BACKGROUND"
          title={
            <>
              <span className="text-chrome">Curious by nature.</span>
              <br />
              <span className="gradient-text-anim">Engineer by choice.</span>
            </>
          }
          description="How I approach software craft, the platforms I build for, and the path that brought me here."
          stacked
        />
      </Reveal>

      <div className="about-grid">
        <Reveal delay={60}>
          <figure className="about-photo">
            <div className="about-aura" aria-hidden="true" />
            <div className="about-ripples" aria-hidden="true">
              <span className="about-ripple" />
              <span className="about-ripple" />
              <span className="about-ripple" />
            </div>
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
        </Reveal>

        <Reveal delay={120}>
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
                I work on both sides of the product. I build native iOS clients and the ZhareHub Cloud API in Java 17,
                using internal Zoho frameworks and PostgreSQL.
              </p>
              <a className="text-link glass-capsule" href="#contact">
                Start a conversation <span>↗</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={160}>
        <div className="about-record" ref={recordRef}>
        <div className="about-path" aria-hidden="true">
          <span />
        </div>
        <ol>
          {pathStops.map((stop) => (
            <li key={stop.detail}>
              <span className="about-node" aria-hidden="true" />
              <div className="about-stop">
                <p className="eyebrow">{stop.kind}</p>
                <h3>
                  {stop.title}
                  {stop.current ? <span className="about-current">Current</span> : null}
                </h3>
                <p>{stop.detail}</p>
                <p>{stop.when}</p>
                {stop.phone ? (
                  <p>
                    <a href={`tel:${stop.phone.replace(/\s/g, '')}`}>{stop.phone}</a>
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        </div>
      </Reveal>
    </section>
  );
}
