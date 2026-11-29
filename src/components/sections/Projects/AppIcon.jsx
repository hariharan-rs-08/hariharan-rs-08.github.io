/** Squircle app icon shown on the App Store-style product page. */
export default function AppIcon({ project }) {
  if (project.logo) {
    return (
      <div className="store-icon">
        <img
          className={project.logoFit === 'contain' ? 'logo-contain' : undefined}
          src={project.logo}
          alt={`${project.title} app icon`}
        />
      </div>
    );
  }

  const mark = project.mark ?? project.title.slice(0, 2).toUpperCase();
  return (
    <div className="store-icon store-icon--mark" role="img" aria-label={`${project.title} mark`}>
      <span>{mark}</span>
    </div>
  );
}
