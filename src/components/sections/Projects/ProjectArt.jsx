import zhareHubLogo from '../../../assets/zharehub-logo.png';

function ZhareHubArt() {
  return (
    <div className="project-art zhare-art">
      <div className="zhare-orbit zhare-orbit-inner">
        <i className="zhare-dot dot-blue" />
      </div>
      <div className="zhare-orbit zhare-orbit-outer">
        <i className="zhare-dot dot-red" />
      </div>

      <div className="app-icon">
        <img src={zhareHubLogo} alt="ZhareHub logo" />
      </div>

      <span className="zhare-chip chip-ipa">IPA</span>
      <span className="zhare-chip chip-qr">QR</span>
      <span className="zhare-chip chip-link">LINK</span>

      <span className="art-caption">APP DISTRIBUTION</span>
    </div>
  );
}

function ISignKitArt() {
  return (
    <div className="project-art isign-art">
      <div className="device">
        <div className="device-screen">
          <div className="device-check">✓</div>
          <span>Signed &amp; Ready</span>
          <small>IPA PACKAGE</small>
        </div>
      </div>
      <span className="art-caption">SIGN · PACKAGE · INSTALL</span>
    </div>
  );
}

function LogoArt({ project, className, chips, caption }) {
  return (
    <div className={`project-art ${className}`}>
      <div className="app-icon">
        <img
          className={project.logoFit === 'contain' ? 'logo-contain' : undefined}
          src={project.logo}
          alt={`${project.title} logo`}
        />
      </div>
      {chips.map((chip) => (
        <span key={chip.label} className={`zhare-chip ${chip.place}${chip.accent ? ' chip-accent' : ''}`}>
          {chip.label}
        </span>
      ))}
      <span className="art-caption">{caption}</span>
    </div>
  );
}

const artById = {
  zharehub: () => <ZhareHubArt />,
  isignkit: () => <ISignKitArt />,
  'zharehub-web': (project) => (
    <LogoArt
      project={project}
      className="zhare-web-art"
      caption="WEB CONSOLE"
      chips={[
        { label: 'TOKENS', place: 'chip-left' },
        { label: 'BUILDS', place: 'chip-right', accent: true },
        { label: 'TEAMS', place: 'chip-low' },
      ]}
    />
  ),
  facimap: (project) => (
    <LogoArt
      project={project}
      className="facimap-art"
      caption="FACILITIES"
      chips={[
        { label: 'PERMIT', place: 'chip-left' },
        { label: 'SECURITY', place: 'chip-right', accent: true },
        { label: 'EXPENSE', place: 'chip-low' },
      ]}
    />
  ),
  zorroware: (project) => (
    <LogoArt
      project={project}
      className="zorro-art"
      caption="KEY MANAGEMENT"
      chips={[
        { label: 'REQUEST', place: 'chip-left' },
        { label: 'APPROVE', place: 'chip-right', accent: true },
        { label: 'RETURN', place: 'chip-low' },
      ]}
    />
  ),
  'zharehub-api': (project) => (
    <LogoArt
      project={project}
      className="zhare-art"
      caption="APP DISTRIBUTION API"
      chips={[
        { label: 'API', place: 'chip-left' },
        { label: 'REST', place: 'chip-right', accent: true },
        { label: 'ORG', place: 'chip-low' },
      ]}
    />
  ),
  suicore: () => (
    <div className="project-art zhare-art">
      <div className="app-icon suicore-mark" aria-hidden="true">
        SC
      </div>
      <span className="zhare-chip chip-left">TOAST</span>
      <span className="zhare-chip chip-right chip-accent">MENU</span>
      <span className="zhare-chip chip-low">KEYCHAIN</span>
      <span className="art-caption">SWIFTUI HELPERS</span>
    </div>
  ),
  visitor: (project) => (
    <LogoArt
      project={project}
      className="visitor-art"
      caption="VISITOR CHECK-IN"
      chips={[
        { label: 'CHECK IN', place: 'chip-left' },
        { label: 'QR', place: 'chip-right', accent: true },
        { label: 'SIGN', place: 'chip-low' },
      ]}
    />
  ),
};

export default function ProjectArt({ project }) {
  const Art = artById[project.id];
  return Art ? Art(project) : <div className="project-art" />;
}
