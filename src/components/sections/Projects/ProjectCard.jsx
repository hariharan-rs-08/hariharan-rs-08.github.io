import TagList from '../../common/TagList/TagList';
import PlatformIcons from '../../common/PlatformIcons/PlatformIcons';
import ProjectArt from './ProjectArt';

export default function ProjectCard({ project, onOpen, interactive = true }) {
  // The whole card opens the project dialog; keyboard users get the same via Enter/Space.
  const handleKeyDown = (event) => {
    if (!interactive) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen();
    }
  };

  const handlePointerMove = (event) => {
    if (!interactive || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (((event.clientX - rect.left) / rect.width) * 100).toFixed(1);
    const y = (((event.clientY - rect.top) / rect.height) * 100).toFixed(1);
    event.currentTarget.style.setProperty('--mx', `${x}%`);
    event.currentTarget.style.setProperty('--my', `${y}%`);
  };

  return (
    <article
      className={`project-card edge-glow${project.featured ? ' featured' : ''}`}
      data-project-id={project.id}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : -1}
      aria-haspopup={interactive ? 'dialog' : undefined}
      aria-hidden={interactive ? undefined : true}
      aria-label={interactive ? `Explore ${project.title}` : undefined}
      onClick={interactive ? onOpen : undefined}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
    >
      <div className="project-top">
        <span className="project-index">{project.index}</span>
        <span className="project-arrow">↗</span>
      </div>

      <ProjectArt project={project} />

      <div className="project-content">
        <TagList items={project.tags} />
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-footer">
          <span className="text-link glass-capsule">
            Explore project <span>→</span>
          </span>
          {project.platforms && <PlatformIcons platforms={project.platforms} />}
        </div>
      </div>
    </article>
  );
}
