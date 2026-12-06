import { useCallback, useEffect, useRef, useState } from 'react';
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

function getSourceCardRect(projectId) {
  if (!projectId) return null;
  const el =
    document.querySelector(`.is-current .project-card[data-project-id="${projectId}"]`) ??
    document.querySelector(`.is-front .project-card[data-project-id="${projectId}"]`) ??
    document.querySelector(`.project-card[data-project-id="${projectId}"]`);
  return el ? el.getBoundingClientRect() : null;
}

function getZoomTransform(dialogRect, sourceRect) {
  if (!sourceRect || !dialogRect.width || !dialogRect.height) {
    return 'translate3d(0, 18px, 0) scale(0.84)';
  }
  const dx = sourceRect.left + sourceRect.width / 2 - (dialogRect.left + dialogRect.width / 2);
  const dy = sourceRect.top + sourceRect.height / 2 - (dialogRect.top + dialogRect.height / 2);
  const ratio = Math.min(sourceRect.width / dialogRect.width, sourceRect.height / dialogRect.height);
  const scale = Math.max(0.42, Math.min(0.9, ratio));
  return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Project details presented like an App Store product page:
 * a sheet on compact screens, a centred card on wide screens.
 */
// Height of the compact toolbar that appears once the page header has scrolled away.
const TOOLBAR_HEIGHT = 68;
const OPEN_DURATION = 380;
const CLOSE_DURATION = 280;

export default function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const headerGetRef = useRef(null);
  const animRef = useRef(null);
  const closingRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      closingRef.current = false;
      dialog.classList.remove('is-closing');
      animRef.current?.cancel();

      // Start focus on the close button: focusing the first link inside the scroller would
      // scroll the page while the sheet is still animating in.
      dialog.querySelector('.dialog-close').setAttribute('autofocus', '');
      dialog.showModal();

      if (!prefersReducedMotion() && typeof dialog.animate === 'function') {
        const dialogRect = dialog.getBoundingClientRect();
        const sourceRect = getSourceCardRect(project.id);
        const fromTransform = getZoomTransform(dialogRect, sourceRect);
        const anim = dialog.animate(
          [
            { opacity: 0, transform: fromTransform, filter: 'blur(4px)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)', filter: 'blur(0px)' },
          ],
          { duration: OPEN_DURATION, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' },
        );
        animRef.current = anim;
      }
    }

    if (!project && dialog.open) {
      closingRef.current = false;
      dialog.classList.remove('is-closing');
      dialog.close();
    }

    setScrolled(false);
  }, [project]);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closingRef.current) return;

    if (prefersReducedMotion() || typeof dialog.animate !== 'function') {
      dialog.close();
      return;
    }

    closingRef.current = true;
    animRef.current?.cancel();
    dialog.classList.add('is-closing');

    const dialogRect = dialog.getBoundingClientRect();
    const sourceRect = getSourceCardRect(project?.id);
    const toTransform = getZoomTransform(dialogRect, sourceRect);

    const anim = dialog.animate(
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: toTransform, filter: 'blur(4px)' },
      ],
      { duration: CLOSE_DURATION, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', fill: 'forwards' },
    );
    animRef.current = anim;

    anim.finished
      .catch(() => {})
      .finally(() => {
        if (!closingRef.current) return;
        closingRef.current = false;
        anim.cancel();
        dialog.classList.remove('is-closing');
        if (dialog.open) dialog.close();
      });
  }, [project]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) requestClose();
  };

  const handleCancel = (event) => {
    event.preventDefault();
    requestClose();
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
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <button
        type="button"
        className="sheet-grabber"
        aria-hidden="true"
        tabIndex={-1}
        onClick={requestClose}
      />
      <button type="button" className="dialog-close glass-capsule" aria-label="Close" onClick={requestClose}>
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
