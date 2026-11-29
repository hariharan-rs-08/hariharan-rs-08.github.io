import {
  ArrowClockwise,
  Camera,
  CaretLeft,
  ChatCircle,
  EnvelopeSimple,
  Gear,
  IdentificationBadge,
  Info,
  MapPin,
  Phone,
  SignOut,
  Sun,
  User,
  Buildings,
} from '@phosphor-icons/react';
import './VisitorShots.css';

function StatusBar() {
  return (
    <div className="vm-status" aria-hidden="true">
      <span>9:41</span>
      <span className="vm-status-right">
        <i />
        <b>100</b>
      </span>
    </div>
  );
}

function Mark() {
  return (
    <span className="vm-mark" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <small>ZOHO</small>
    </span>
  );
}

function Reception() {
  return (
    <svg className="vm-scene" viewBox="0 0 460 250" aria-hidden="true">
      <ellipse cx="230" cy="214" rx="168" ry="28" fill="#d7e7f6" />
      <rect x="118" y="42" width="196" height="92" rx="4" fill="#f7f8fa" stroke="#d5dde6" />
      <rect x="132" y="28" width="168" height="10" rx="2" fill="#e4ebf2" />
      <path d="M214 28 v-16 h32" fill="none" stroke="#c5d0dc" strokeWidth="3" />
      <path d="M246 12 l14 16 h-28 z" fill="#d5dee8" />
      <rect x="148" y="128" width="150" height="62" rx="6" fill="#8d6d86" />
      <rect x="148" y="128" width="150" height="14" rx="4" fill="#7b5d76" />
      <rect x="86" y="168" width="22" height="26" rx="3" fill="#6b4634" />
      <circle cx="97" cy="150" r="16" fill="#7dba6a" />
      <circle cx="84" cy="162" r="12" fill="#6aa85a" />
      <circle cx="110" cy="160" r="11" fill="#8bc77a" />
      <rect x="198" y="146" width="28" height="18" rx="2" fill="#d9dee6" />
      <g>
        <circle cx="176" cy="154" r="9" fill="#f0c7a8" />
        <rect x="166" y="164" width="20" height="22" rx="4" fill="#3d7edb" />
      </g>
      <g>
        <circle cx="214" cy="142" r="9" fill="#f0c7a8" />
        <path d="M204 168 v-14 h20 v14" fill="#5aa0e6" />
      </g>
      <g>
        <circle cx="268" cy="146" r="9" fill="#e7b898" />
        <path d="M258 174 v-16 h22 v16" fill="#3c4250" />
        <path d="M276 156 h16" stroke="#3c4250" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="318" cy="142" r="9" fill="#f3d2b8" />
        <path d="M308 176 v-20 h18 v20" fill="#c45b6a" />
        <rect x="328" y="164" width="8" height="10" rx="2" fill="#2c2c2e" />
      </g>
    </svg>
  );
}

function WelcomeShot() {
  return (
    <>
      <StatusBar />
      <div className="vm-welcome">
        <p>Welcome to</p>
        <h4>Visitor management</h4>
        <Reception />
        <div className="vm-login-row">
          <span>Admin Login</span>
          <span>Customer Login</span>
        </div>
      </div>
    </>
  );
}

function HomeShot() {
  return (
    <>
      <div className="vm-top">
        <StatusBar />
        <div className="vm-top-tools">
          <Mark />
          <span className="vm-gear" aria-hidden="true">
            <Gear weight="fill" />
          </span>
        </div>
      </div>
      <div className="vm-choices">
        <article>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <rect x="28" y="18" width="64" height="82" rx="8" fill="none" stroke="#24315c" strokeWidth="6" />
            <rect x="44" y="12" width="32" height="12" rx="3" fill="#24315c" />
            <rect x="40" y="40" width="12" height="10" rx="2" fill="#8eb4e8" />
            <rect x="58" y="42" width="22" height="6" rx="2" fill="#24315c" />
            <rect x="40" y="58" width="12" height="10" rx="2" fill="#8eb4e8" />
            <rect x="58" y="60" width="22" height="6" rx="2" fill="#24315c" />
            <rect x="40" y="76" width="12" height="10" rx="2" fill="#8eb4e8" />
            <rect x="58" y="78" width="22" height="6" rx="2" fill="#24315c" />
          </svg>
          <b>Tap to Self Check In</b>
        </article>
        <article>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <path d="M24 40 V24 H40 M80 24 H96 V40 M96 80 V96 H80 M40 96 H24 V80" fill="none" stroke="#24315c" strokeWidth="7" strokeLinejoin="round" />
            <rect x="40" y="40" width="14" height="14" fill="#8eb4e8" />
            <rect x="66" y="40" width="14" height="14" fill="#8eb4e8" />
            <rect x="40" y="66" width="14" height="14" fill="#24315c" />
            <rect x="66" y="66" width="14" height="14" fill="#8eb4e8" />
          </svg>
          <b>Tap to Scan QR Code</b>
        </article>
      </div>
    </>
  );
}

const fields = [
  { icon: User, label: 'Name', required: true },
  { icon: Phone, label: 'Phone number', required: true },
  { icon: EnvelopeSimple, label: 'Email' },
  { icon: Buildings, label: 'Company / Institution' },
  { icon: User, label: 'Employee Name', required: true },
  { icon: User, label: 'Purpose of visit', required: true },
];

function CheckInShot() {
  return (
    <>
      <div className="vm-top">
        <StatusBar />
        <div className="vm-checkin-head">
          <span className="vm-back" aria-hidden="true">
            <CaretLeft weight="bold" />
          </span>
          <Mark />
        </div>
      </div>
      <h4 className="vm-title">Visitor Self Check In</h4>
      <div className="vm-form">
        <div className="vm-fields">
          {fields.map((field) => (
            <div className="vm-field" key={field.label}>
              <field.icon weight="regular" />
              <span>
                {field.label}
                {field.required ? <em>*</em> : null}
              </span>
            </div>
          ))}
        </div>
        <div className="vm-aside">
          <div className="vm-photo">
            <Camera weight="fill" />
            <span>Please take photo</span>
          </div>
          <div className="vm-sign">
            <span>
              Sign Here<em>*</em>
            </span>
          </div>
          <div className="vm-temp">
            <IdentificationBadge />
            <span>Temporary Id</span>
          </div>
          <div className="vm-device">
            <span>Do you have any other device?</span>
            <i aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="vm-submit">Check in</div>
    </>
  );
}

const general = [
  { icon: Info, label: 'About' },
  { icon: MapPin, label: 'Location' },
  { icon: ChatCircle, label: 'Feedback' },
  { icon: ArrowClockwise, label: 'Sync' },
];

function SettingsShot() {
  return (
    <div className="vm-settings">
      <section className="vm-side">
        <StatusBar />
        <div className="vm-side-head">
          <span className="vm-back" aria-hidden="true">
            <CaretLeft weight="bold" />
          </span>
          <b>Settings</b>
          <span className="vm-sun" aria-hidden="true">
            <Sun weight="fill" />
          </span>
        </div>
        <div className="vm-profile">
          <span>AM</span>
          <div>
            <strong>Alex Morgan</strong>
            <small>alex.morgan@example.com</small>
          </div>
        </div>
        <p className="vm-group">Privacy and Security</p>
        <div className="vm-card vm-toggles">
          <div className="vm-toggle-row">
            <div>
              <b>Share usage statistics</b>
              <small>This data will remain completely anonymous and not be shared with any third party.</small>
            </div>
            <i className="is-on" aria-hidden="true" />
          </div>
          <div className="vm-toggle-row">
            <b>Send crash report</b>
            <i className="is-on" aria-hidden="true" />
          </div>
        </div>
        <p className="vm-group">General</p>
        <div className="vm-card vm-links">
          {general.map((item) => (
            <div key={item.label}>
              <item.icon />
              <span>{item.label}</span>
            </div>
          ))}
          <div className="is-danger">
            <SignOut />
            <span>Logout</span>
          </div>
        </div>
        <small className="vm-legal">Sample preview. Not a signed-in account.</small>
      </section>
      <section className="vm-about">
        <StatusBar />
        <h4>About</h4>
        <div className="vm-about-mark" aria-hidden="true">
          <User weight="fill" />
        </div>
        <strong>Visitor Management</strong>
        <small>Version 1.1.0</small>
        <p>
          An iPad check-in app for the front desk, built with Zoho Creator. Visitors check themselves in, or a
          pre-registered visit opens from a QR code.
        </p>
        <p>A visit can store a photo, a signature, and any devices brought in.</p>
      </section>
    </div>
  );
}

const screens = {
  welcome: WelcomeShot,
  home: HomeShot,
  checkin: CheckInShot,
  settings: SettingsShot,
};

/** Drawn stand-ins for the Visitor Management iPad screens. No real account details. */
export default function VisitorShot({ id, label }) {
  const Screen = screens[id];
  if (!Screen) return null;

  return (
    <article className="vm-shot" aria-label={label}>
      <div className="vm-canvas">
        <Screen />
      </div>
    </article>
  );
}
