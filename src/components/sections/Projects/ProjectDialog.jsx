import { useEffect, useRef, useState } from 'react';
import TagList from '../../common/TagList/TagList';
import AppIcon from './AppIcon';
import ZhareHubShot from './ZhareHubShots';
import FaciMapShot from './FaciMapShots';
import VisitorShot from './VisitorShots';
import { mailto, profile } from '../../../data/profile';
import './ProjectDialog.css';

function getPlatformFacts(project) {
  if (!project.platforms) return { value: 'Apple', caption: 'Platforms', list: 'Apple platforms' };
  const [first, ...rest] = project.platforms;
  return { value: first, caption: rest.join(' · '), list: project.platforms.join(' · ') };
}

/**
 * Project details presented like an App Store product page:
 * a sheet on compact screens, a centred card on wide screens.
 */
// Height of the compact toolbar that appears once the page header has scrolled away.
const TOOLBAR_HEIGHT = 68;

export default function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const headerGetRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) {
      // Start focus on the close button: focusing the first link inside the scroller would
      // scroll the page while the sheet is still animating in.
      dialog.querySelector('.dialog-close').setAttribute('autofocus', '');
      dialog.showModal();
    }
    if (!project && dialog.open) dialog.close();
    setScrolled(false);
  }, [project]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  };

  // Once the header's primary button scrolls under the toolbar, the toolbar takes over.
  const handleScroll = (event) => {
    const button = headerGetRef.current;
    if (!button) return;
    const pageTop = event.currentTarget.getBoundingClientRect().top;
    setScrolled(button.getBoundingClientRect().bottom < pageTop + TOOLBAR_HEIGHT);
  };

  const platform = project ? getPlatformFacts(project) : null;

  return (
    <dialog
      ref={dialogRef}
      className={`project-dialog${scrolled ? ' is-scrolled' : ''}`}
      aria-label={project ? `${project.title} on the project page` : undefined}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <button
        type="button"
        className="sheet-grabber"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => dialogRef.current.close()}
      />
      <button type="button" className="dialog-close glass-capsule" aria-label="Close" onClick={() => dialogRef.current.close()}>
        ×
      </button>

      {project && (
        <div className="store-toolbar">
          <span className="store-toolbar-icon">
            <AppIcon project={project} />
          </span>
          <a className="store-get store-toolbar-get glass-capsule" href={mailto} aria-label={`Contact about ${project.title}`}>
            Contact
          </a>
        </div>
      )}

      {project && (
        <div className="store-page" onScroll={handleScroll}>
          <header className="store-header">
            <AppIcon project={project} />
            <div className="store-heading">
              <h2>{project.title}</h2>
              <p className="store-subtitle">{project.subtitle}</p>
              <a ref={headerGetRef} className="store-get glass-capsule" href={mailto} aria-label={`Contact about ${project.title}`}>
                Contact
              </a>
            </div>
          </header>

          <div className="store-facts">
            <div className="store-fact">
              <span className="store-fact-label">Status</span>
              <strong>{project.status}</strong>
              <span className="store-fact-caption">{project.statusNote}</span>
            </div>
            <div className="store-fact">
              <span className="store-fact-label">Platforms</span>
              <strong>{platform.value}</strong>
              <span className="store-fact-caption">{platform.caption}</span>
            </div>
            <div className="store-fact">
              <span className="store-fact-label">Category</span>
              <strong>{project.category}</strong>
              <span className="store-fact-caption" aria-hidden="true" />
            </div>
            <div className="store-fact">
              <span className="store-fact-label">Developer</span>
              <strong>{profile.name}</strong>
              <span className="store-fact-caption">{profile.role}</span>
            </div>
          </div>

          <section className="store-section">
            <h3>Preview</h3>
            <div className="store-previews" data-project={project.id} role="region" aria-label="Preview" tabIndex={0}>
              {project.shots
                ? project.shots.map((shot) =>
                    project.id === 'facimap' ? (
                      <FaciMapShot key={shot.id} id={shot.id} label={shot.label} />
                    ) : project.id === 'visitor' ? (
                      <VisitorShot key={shot.id} id={shot.id} label={shot.label} />
                    ) : (
                      <ZhareHubShot key={shot.id} id={shot.id} label={shot.label} />
                    ),
                  )
                : project.highlights.map((item, index) => (
                    <article className="store-preview" key={item.title}>
                      <span className="store-preview-index">{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    </article>
                  ))}
            </div>
          </section>

          <section className="store-section">
            <h3>Description</h3>
            <p className="store-description">{project.description}</p>
            <p className="store-note">{project.note}</p>
          </section>

          <section className="store-section">
            <h3>Built with</h3>
            <TagList items={project.stack} className="store-tags" />
          </section>

          <section className="store-section">
            <h3>Information</h3>
            <dl className="store-info">
              <div>
                <dt>Developer</dt>
                <dd>{profile.name}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt>Compatibility</dt>
                <dd>{platform.list}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
            </dl>
          </section>
        </div>
      )}
    </dialog>
  );
}
