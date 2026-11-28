import { demoApps, demoInfo, demoUpload, demoUser } from '../../../data/demoApps';
import './ZhareHubShots.css';

/* ---- Pseudo QR code (decorative, deterministic) ---- */
const QR_SIZE = 21;
const QR_FINDERS = [
  [0, 0],
  [QR_SIZE - 7, 0],
  [0, QR_SIZE - 7],
];

const QR_CELLS = (() => {
  let seed = 11;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const cells = [];
  for (let y = 0; y < QR_SIZE; y += 1) {
    for (let x = 0; x < QR_SIZE; x += 1) {
      const finder = QR_FINDERS.find(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
      let filled;
      if (finder) {
        const dx = x - finder[0];
        const dy = y - finder[1];
        filled = dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
      } else {
        filled = random() > 0.52;
      }
      if (filled) cells.push([x, y]);
    }
  }
  return cells;
})();

function QrCode() {
  return (
    <svg className="zs-qr" viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} shapeRendering="crispEdges" aria-hidden="true">
      {QR_CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  );
}

/* ---- Shared pieces ---- */
function Lights({ muted = false }) {
  return (
    <div className={`zs-lights${muted ? ' is-muted' : ''}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

function AppIcon({ app, size = 34 }) {
  return (
    <span
      className="zs-icon"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.46,
        background: `linear-gradient(145deg, ${app.colors[0]}, ${app.colors[1]})`,
      }}
      aria-hidden="true"
    >
      {app.name[0]}
    </span>
  );
}

function Glyph() {
  return <i className="zs-glyph" aria-hidden="true" />;
}

function AppHead({ app }) {
  return (
    <div className="zs-app-head">
      <AppIcon app={app} />
      <div>
        <b>{app.name}</b>
        <small>{app.version}</small>
      </div>
      <i className={`zs-os zs-os--${app.platform}`} aria-hidden="true" />
    </div>
  );
}

function AppMeta({ app }) {
  return (
    <div className="zs-meta">
      <div>
        <small>Created</small>
        <b>{app.created}</b>
      </div>
      <div>
        <small>Size</small>
        <b>{app.size}</b>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="zs-sidebar">
      <Lights />
      <div className="zs-user">
        <span className="zs-avatar">{demoUser.initials}</span>
        <div>
          <b>{demoUser.name}</b>
          <small>{demoUser.role}</small>
        </div>
      </div>

      <p className="zs-label">Applications</p>
      <div className="zs-nav is-active">
        <Glyph />
        My Applications
      </div>
      <div className="zs-nav">
        <Glyph />
        Shared with me
      </div>

      <p className="zs-label">Manage Team</p>
      <div className="zs-nav">
        <Glyph />
        Team Users
      </div>
      <div className="zs-nav">
        <Glyph />
        Team Builds
      </div>

      <div className="zs-upload">
        <span>Upload</span>
        <small>⌘U to open the upload window</small>
      </div>
    </aside>
  );
}

/* ---- Window 1: library ---- */
function LibraryWindow() {
  const selected = demoApps[0];

  return (
    <div className="zs-window zs-library">
      <Sidebar />

      <section className="zs-list">
        <h4>Applications</h4>
        <p className="zs-sub">Manage all applications in your team</p>
        <h5>This Week</h5>
        {demoApps.map((app, index) => (
          <div className={`zs-app${index === 0 ? ' is-selected' : ''}`} key={app.name}>
            <AppHead app={app} />
            <AppMeta app={app} />
            <small className="zs-notes-label">What’s new</small>
            <p className={`zs-notes${app.notes ? '' : ' is-empty'}`}>{app.notes ?? 'No release notes for this build.'}</p>
          </div>
        ))}
      </section>

      <section className="zs-main">
        <div className="zs-toolbar">
          <span className="zs-tool" />
          <span className="zs-tool" />
          <span className="zs-search">Search my applications</span>
        </div>

        <div className="zs-columns">
          <div className="zs-detail">
            <div className="zs-card">
              <AppHead app={selected} />
              <AppMeta app={selected} />
            </div>

            <div className="zs-card zs-share">Share</div>

            <div className="zs-card zs-qr-card">
              <QrCode />
              <div>
                <b>Install on iPhone and iPad</b>
                <small>Scan with your device’s camera to download and install this build.</small>
                <small className="zs-refresh">↻ Refresh</small>
              </div>
            </div>

            <h5>What’s new</h5>
            <div className="zs-card zs-notes-card">
              {selected.notes.split('\n').map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p>- Get faster, more accurate, and helpful responses.</p>
              <p>- Smoother conversations and improved contextual understanding.</p>
            </div>

            <div className="zs-card zs-delete">Delete Application</div>
          </div>

          <div className="zs-info">
            <h4>App Information</h4>
            <div className="zs-card zs-rows">
              {demoInfo.map(([label, value]) => (
                <div className="zs-row" key={label}>
                  <small>{label}</small>
                  <b>{value}</b>
                </div>
              ))}
              <div className="zs-row zs-row--stack">
                <small>Permissions</small>
                <span className="zs-chip">Access network state</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---- Overlay windows ---- */
function SettingsWindow() {
  return (
    <div className="zs-window zs-modal zs-settings">
      <aside className="zs-sidebar">
        <Lights />
        <div className="zs-user">
          <span className="zs-avatar">{demoUser.initials}</span>
          <div>
            <b>{demoUser.name}</b>
            <small>Acme Studio • Admin</small>
          </div>
        </div>
        <div className="zs-nav is-active">
          <Glyph />
          General
        </div>
        <div className="zs-nav">
          <Glyph />
          Organizations <em>2</em>
        </div>
        <div className="zs-nav">
          <Glyph />
          Teams <em>2</em>
        </div>
        <div className="zs-nav">
          <Glyph />
          Users <em>1</em>
        </div>
        <p className="zs-label">Support</p>
        <div className="zs-nav">
          <Glyph />
          Feedback
        </div>
        <div className="zs-nav">
          <Glyph />
          Rate Our App
        </div>
        <p className="zs-label">Legal</p>
        <div className="zs-nav">
          <Glyph />
          Privacy Policy
        </div>
        <div className="zs-nav">
          <Glyph />
          Terms and Conditions
        </div>
        <div className="zs-signout">Sign Out</div>
      </aside>

      <section className="zs-pane">
        <h4>General</h4>
        <div className="zs-card zs-setting">
          <b>Appearance</b>
          <div className="zs-tiles">
            {['Auto', 'Light', 'Dark'].map((mode) => (
              <div className="zs-tile-wrap" key={mode}>
                <span className={`zs-tile zs-tile--${mode.toLowerCase()}${mode === 'Light' ? ' is-selected' : ''}`} />
                <small>{mode}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="zs-card zs-setting">
          <div>
            <b>Home Style</b>
            <small>How the Home window is laid out.</small>
          </div>
          <div className="zs-tiles">
            <div className="zs-tile-wrap">
              <span className="zs-tile zs-tile--split is-selected" />
              <small>Split View</small>
            </div>
            <div className="zs-tile-wrap">
              <span className="zs-tile zs-tile--full" />
              <small>Full View</small>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function UploadWindow() {
  const { app, steps, bundleRows, profileRows, project } = demoUpload;

  return (
    <div className="zs-window zs-modal zs-uploader">
      <aside className="zs-steps">
        <Lights />
        <h4>Upload Build</h4>
        <small className="zs-project">{project}</small>
        <ol>
          {steps.map((step) => (
            <li className={`is-${step.state}`} key={step.title}>
              <i />
              <div>
                <b>{step.title}</b>
                <small>{step.text}</small>
              </div>
            </li>
          ))}
        </ol>
        <div className="zs-progress">
          <div>
            <small>0%</small>
            <small>{app.size}</small>
          </div>
          <span />
          <small>Waiting for application</small>
        </div>
      </aside>

      <section className="zs-pane">
        <h4>App Information</h4>
        <small className="zs-sub">Confirm details</small>

        <div className="zs-card zs-picked">
          <AppHead app={app} />
        </div>

        <h5>App Information</h5>
        <div className="zs-card zs-rows">
          {bundleRows.map(([label, value]) => (
            <div className="zs-row" key={label}>
              <small>{label}</small>
              <b>{value}</b>
            </div>
          ))}
        </div>

        <h5>Provisioning Profile</h5>
        <div className="zs-card zs-rows">
          {profileRows.map(([label, value]) => (
            <div className="zs-row" key={label}>
              <small>{label}</small>
              <b>{value}</b>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const shots = {
  library: () => <LibraryWindow />,
  settings: () => (
    <>
      <div className="zs-backdrop">
        <LibraryWindow />
      </div>
      <SettingsWindow />
    </>
  ),
  upload: () => (
    <>
      <div className="zs-backdrop">
        <LibraryWindow />
      </div>
      <UploadWindow />
    </>
  ),
};

/** A dummy-data recreation of a ZhareHub screen, drawn at 920×580 and scaled down by CSS. */
export default function ZhareHubShot({ id, label }) {
  const Shot = shots[id];
  return (
    <figure className="zs-shot" role="img" aria-label={label}>
      <div className="zs-canvas" aria-hidden="true">
        <Shot />
      </div>
    </figure>
  );
}
