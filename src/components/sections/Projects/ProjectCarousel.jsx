import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ProjectCard from './ProjectCard';

const COMPACT_QUERY = '(max-width: 620px)';
const SWIPE_THRESHOLD = 56;
const SLIDE_MS = 560;
const SIDE_SCALE = 0.82;
const SLIDE_GAP = 32;

function useCompact() {
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(COMPACT_QUERY);
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return compact;
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const PEEK = 36;

function stackStyle(depth, count, leaveDirection, dragY) {
  if (leaveDirection) {
    const out = leaveDirection === 'down' ? '108%' : '-108%';
    return {
      transform: `translateY(${out}) scale(0.96)`,
      opacity: 0,
      zIndex: 20,
      pointerEvents: 'none',
    };
  }

  if (depth === 0) {
    const scale = 1 - Math.min(Math.abs(dragY), 180) / 2200;
    return {
      transform: `translateY(${dragY}px) scale(${scale})`,
      opacity: 1,
      zIndex: 10,
      pointerEvents: 'auto',
    };
  }

  if (depth === 1) {
    return {
      transform: `translateY(${PEEK + Math.min(0, dragY) * 0.2}px) scale(0.94)`,
      opacity: 1,
      zIndex: 8,
      pointerEvents: 'none',
    };
  }

  if (depth === count - 1 && count > 1) {
    return {
      transform: `translateY(${-PEEK + Math.max(0, dragY) * 0.2}px) scale(0.94)`,
      opacity: 1,
      zIndex: 8,
      pointerEvents: 'none',
    };
  }

  return {
    transform: 'translateY(0) scale(0.9)',
    opacity: 0,
    zIndex: 0,
    pointerEvents: 'none',
  };
}

export default function ProjectCarousel({ projects, onOpen }) {
  const compact = useCompact();
  const count = projects.length;
  const [position, setPosition] = useState(count);
  const [motion, setMotion] = useState(true);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [step, setStep] = useState(480);
  const [leaving, setLeaving] = useState(null);
  const [instant, setInstant] = useState(false);
  const [dragY, setDragY] = useState(0);
  const stageRef = useRef(null);
  const stackRef = useRef(null);
  const dragRef = useRef(null);
  const busyRef = useRef(false);
  const openedRef = useRef(0);

  const active = ((position % count) + count) % count;
  const current = projects[active];

  const openProject = (project) => {
    if (!project) return;
    if (performance.now() - openedRef.current < 400) return;
    openedRef.current = performance.now();
    onOpen(project);
  };

  const go = (direction) => {
    if (busyRef.current || count < 2) return;

    if (!compact) {
      setMotion(!prefersReducedMotion());
      setDragX(0);
      setPosition((value) => value + direction);
      return;
    }

    const next = (active + direction + count) % count;
    setDragY(0);
    if (prefersReducedMotion()) {
      setPosition(count + next);
      return;
    }

    busyRef.current = true;
    setDragY(0);
    setLeaving({ id: projects[active].id, direction: direction > 0 ? 'up' : 'down' });
    setPosition(count + next);
    window.setTimeout(() => {
      setInstant(true);
      setLeaving(null);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setInstant(false);
          busyRef.current = false;
        });
      });
    }, 520);
  };

  useEffect(() => {
    if (compact || count === 0) return undefined;
    if (position >= count && position < count * 2) return undefined;

    const delay = motion && !prefersReducedMotion() ? SLIDE_MS : 0;
    const timer = window.setTimeout(() => {
      setMotion(false);
      setPosition((value) => {
        let next = value;
        while (next >= count * 2) next -= count;
        while (next < count) next += count;
        return next;
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setMotion(true));
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [position, count, motion, compact]);

  useLayoutEffect(() => {
    if (compact) return undefined;
    const stage = stageRef.current;
    if (!stage) return undefined;

    const apply = () => {
      const card = stage.querySelector('.is-current .project-card');
      const slide = stage.querySelector('.project-slide');
      if (card) stage.style.height = `${card.offsetHeight}px`;
      if (slide) setStep((slide.offsetWidth * (1 + SIDE_SCALE)) / 2 + SLIDE_GAP);
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [compact, position, active]);

  useLayoutEffect(() => {
    if (!compact) return undefined;
    const root = stackRef.current;
    const card = root?.querySelector('.is-front .project-card');
    if (!root || !card) return undefined;

    const apply = () => {
      root.style.setProperty('--stack-height', `${card.offsetHeight + PEEK * 2}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(card);
    return () => observer.disconnect();
  }, [compact, active, leaving]);

  const onPointerDown = (event) => {
    if (event.button !== 0 || busyRef.current) return;
    window.getSelection()?.removeAllRanges();
    event.preventDefault();
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moved: false,
      axis: null,
      projectId: event.target.closest?.('.project-card')?.getAttribute('data-project-id') ?? null,
      offset: Number(event.target.closest?.('.project-slide')?.getAttribute('data-offset')),
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Some pointer events cannot be captured. The gesture still tracks on this element.
    }
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;

    if (!drag.axis) {
      if (Math.hypot(dx, dy) < 8) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (compact) {
      if (drag.axis !== 'y') return;
      drag.moved = true;
      setDragY(dy < 0 ? dy : dy * 0.3);
      return;
    }

    if (drag.axis !== 'x') return;
    drag.moved = true;
    setDragging(true);
    setMotion(false);
    setDragX(dx);
  };

  const finishDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;

    if (compact) {
      if (dy < -SWIPE_THRESHOLD) go(1);
      else if (dy > SWIPE_THRESHOLD) go(-1);
      else setDragY(0);

      if (!drag.moved) {
        openProject(projects.find((item) => item.id === drag.projectId));
      }
      return;
    }

    if (drag.moved && drag.axis === 'x') {
      if (dx < -SWIPE_THRESHOLD) go(1);
      else if (dx > SWIPE_THRESHOLD) go(-1);
      else {
        setMotion(true);
        setDragX(0);
      }
      return;
    }

    if (!drag.moved) {
      if (drag.offset === -1) go(-1);
      else if (drag.offset === 1) go(1);
      else openProject(projects.find((item) => item.id === drag.projectId));
    }
  };

  const onKeyDown = (event) => {
    if (event.target.closest('.project-card')) return;
    if (event.key === 'ArrowRight' || (compact && event.key === 'ArrowUp')) {
      event.preventDefault();
      go(1);
    } else if (event.key === 'ArrowLeft' || (compact && event.key === 'ArrowDown')) {
      event.preventDefault();
      go(-1);
    }
  };

  const copies = [0, 1, 2];

  return (
    <div
      className={`project-carousel${compact ? ' is-compact' : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected work. Use the arrow keys to change project."
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <p className="carousel-status" aria-live="polite">
        {`${current.title}, ${active + 1} of ${count}`}
      </p>

      {compact ? (
        <div
          className={`project-stack${instant ? ' is-instant' : ''}${dragY !== 0 ? ' is-dragging' : ''}`}
          ref={stackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          {projects.map((project, projectIndex) => {
            const depth = (projectIndex - active + count) % count;
            const leavingThis = leaving?.id === project.id ? leaving.direction : null;
            return (
              <div
                key={project.id}
                className={`project-stack-card${depth === 0 && !leavingThis ? ' is-front' : ''}`}
                style={stackStyle(depth, count, leavingThis, dragY)}
              >
                <ProjectCard
                  project={project}
                  interactive={depth === 0 && !leavingThis}
                  onOpen={() => openProject(project)}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div
          className={`project-stage${dragging ? ' is-dragging' : ''}`}
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          {copies.flatMap((copy) =>
            projects.map((project, projectIndex) => {
              const slideIndex = copy * count + projectIndex;
              const offset = slideIndex - position;
              const distance = Math.abs(offset);
              const currentSlide = offset === 0;
              const shift = offset * step + dragX;
              const scale = currentSlide ? 1 : SIDE_SCALE;

              return (
                <div
                  key={`${project.id}-${copy}`}
                  className={`project-slide${currentSlide ? ' is-current' : ''}`}
                  data-offset={offset}
                  style={{
                    transform: `translateX(calc(-50% + ${shift}px)) scale(${scale})`,
                    filter: currentSlide ? 'none' : 'blur(1.6px)',
                    opacity: distance > 2 ? 0 : 1,
                    zIndex: currentSlide ? 3 : distance === 1 ? 2 : 0,
                    pointerEvents: distance === 0 || distance === 1 ? 'auto' : 'none',
                    transition: motion && !dragging
                      ? `transform ${SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1), filter ${SLIDE_MS}ms ease, opacity ${SLIDE_MS}ms ease`
                      : 'none',
                  }}
                >
                  <ProjectCard
                    project={project}
                    interactive={currentSlide}
                    onOpen={() => openProject(project)}
                  />
                </div>
              );
            }),
          )}
        </div>
      )}

    </div>
  );
}
