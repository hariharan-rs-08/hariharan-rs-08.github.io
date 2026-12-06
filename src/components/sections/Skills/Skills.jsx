import { useEffect, useRef, useState } from 'react';
import { Database, Graph, SquaresFour, Stack } from '@phosphor-icons/react';
import Reveal from '../../common/Reveal/Reveal';
import Tilt from '../../common/Tilt/Tilt';
import SectionHeading from '../../common/SectionHeading/SectionHeading';
import TagList from '../../common/TagList/TagList';
import { coreStack, engineering, exploring, platforms } from '../../../data/skills';
import appleLogo from '../../../assets/apple-logo.png';
import swiftIcon from '../../../assets/swift.png';
import './Skills.css';

const iconImages = { swift: swiftIcon };

const iconGlyphs = {
  swiftui: Stack,
  uikit: SquaresFour,
  swiftdata: Database,
  coredata: Graph,
};

function AppTileContent({ skill }) {
  if (skill.image) return <img src={iconImages[skill.image]} alt="" />;
  const Glyph = iconGlyphs[skill.icon];
  return Glyph ? <Glyph className="app-glyph" weight="duotone" /> : null;
}

// Let long CamelCase names (e.g. SwiftData) wrap between words instead of mid-word.
function breakableName(name) {
  return name.split(/(?<=[a-z])(?=[A-Z])/).map((part, index) => (
    <span key={part}>
      {index > 0 && <wbr />}
      {part}
    </span>
  ));
}

function appCount(projects) {
  return projects.length === 1 ? '1 project' : `${projects.length} projects`;
}

function StackAccordion({ items }) {
  const [active, setActive] = useState(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (active === null) return undefined;
    const collapseOutside = (event) => {
      if (!listRef.current?.contains(event.target)) setActive(null);
    };
    document.addEventListener('pointerdown', collapseOutside);
    return () => document.removeEventListener('pointerdown', collapseOutside);
  }, [active]);

  return (
    <ul
      ref={listRef}
      className={`stack-accordion${active !== null ? ' has-active' : ''}`}
      onMouseLeave={() => setActive(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
      }}
    >
      {items.map((skill, index) => {
        const isActive = active === index;
        const usageId = `stack-usage-${index}`;
        return (
          <li
            key={skill.name}
            className={`stack-item${isActive ? ' is-active' : ''}`}
            style={{ '--tile-a': skill.colors[0], '--tile-b': skill.colors[1] }}
            onMouseEnter={() => setActive(index)}
          >
            <button
              type="button"
              className="stack-trigger"
              aria-expanded={isActive}
              aria-controls={usageId}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
            >
              <span
                className="app-tile"
                style={{ background: `linear-gradient(150deg, ${skill.colors[0]}, ${skill.colors[1]})` }}
                aria-hidden="true"
              >
                <AppTileContent skill={skill} />
              </span>
              <span className="stack-label">
                <span className="stack-name">{breakableName(skill.name)}</span>
                <span className="stack-count">{appCount(skill.projects)}</span>
              </span>
            </button>

            <div className="stack-usage" id={usageId} aria-hidden={!isActive}>
              <div className="stack-usage-inner">
                <p>{skill.usage}</p>
                <ul className="stack-projects" aria-label={`Apps that use ${skill.name}`}>
                  {skill.projects.map((project) => (
                    <li key={project}>{project}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function WidgetHead({ index, title, count, children }) {
  return (
    <header className="widget-head">
      <span className="widget-index">{index}</span>
      <h3>{title}</h3>
      {children ?? <span className="widget-count">{count}</span>}
    </header>
  );
}

export default function Skills() {
  return (
    <section className="section-wrap section-block" id="skills">
      <Reveal>
        <SectionHeading
          eyebrow="ENGINEERING STACK"
          title={
            <>
              <span className="text-chrome">Built on a strong </span>
              <span className="gradient-text-anim">foundation.</span>
            </>
          }
          description="Languages, Apple frameworks, and architecture patterns I rely on to ship clean, maintainable software."
          stacked
        />
      </Reveal>

      <div className="skills-bento">
        {/* Hero tile */}
        <Reveal delay={40} className="bento-span-5">
          <Tilt max={5} radius="22px" glare spotlight>
            <div className="skill-feature edge-glow">
              <img className="skill-symbol" src={appleLogo} alt="Apple logo" />
              <h3>
                Apple ecosystem
                <br />
                development.
              </h3>
              <p>
                Designing native experiences with platform conventions, thoughtful state management and reusable
                components.
              </p>
              <TagList items={platforms} className="skill-platforms" />
            </div>
          </Tilt>
        </Reveal>

        {/* 01 — architecture as a Settings-style list */}
        <Reveal delay={90} className="bento-span-7">
          <Tilt max={4} radius="22px" glare spotlight>
            <section className="skill-widget widget-engineering edge-glow" aria-label="Architecture and engineering">
              <WidgetHead index="01" title="Architecture & engineering" count={engineering.length} />
              <ul className="settings-list">
                {engineering.map((item) => (
                  <li className="settings-row" key={item.name}>
                    <span className="row-text">
                      <b>{item.name}</b>
                      <small>{item.note}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </Tilt>
        </Reveal>

        {/* 02 — core stack, expanding to show where each framework is used */}
        <Reveal delay={140} className="bento-span-full">
          <section className="skill-widget widget-stack edge-glow" aria-label="iOS development">
            <WidgetHead index="02" title="iOS development" count={coreStack.length} />
            <p className="widget-caption">Hover or tap a framework to see where I use it.</p>
            <StackAccordion items={coreStack} />
          </section>
        </Reveal>

        {/* 03 — currently exploring */}
        <Reveal delay={180} className="bento-span-full">
          <Tilt max={3} radius="22px" glare spotlight>
            <section className="skill-widget widget-exploring edge-glow" aria-label="Exploring">
              <WidgetHead index="03" title="Exploring">
                <span className="widget-live">
                  <i aria-hidden="true" /> In progress
                </span>
              </WidgetHead>
              <p className="widget-caption">
                Backend and cross-platform work beyond iOS.
              </p>
              <TagList items={exploring} className="explore-tags" />
            </section>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
