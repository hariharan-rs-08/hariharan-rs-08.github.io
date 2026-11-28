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

  return (
    <div className="store-icon store-icon--isignkit" role="img" aria-label={`${project.title} app icon`}>
      <span>✓</span>
    </div>
  );
}
