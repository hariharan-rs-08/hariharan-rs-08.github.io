import {
  CaretLeft,
  ChartLine,
  ChatCircleDots,
  Clock,
  FileText,
  Info,
  Lock,
  MagnifyingGlass,
  MapPin,
  ShieldCheck,
  SignOut,
  SquaresFour,
  Sun,
  User,
  UsersThree,
  Wrench,
} from '@phosphor-icons/react';
import facimapLogo from '../../../assets/facimap-logo.png';
import './FaciMapShots.css';

const modules = [
  { name: 'Maintenance', icon: Wrench, tint: '#3b82f6', wash: '#e8f1ff' },
  { name: 'Security', icon: ShieldCheck, tint: '#f59e0b', wash: '#fff4e0' },
  { name: 'Permission', icon: Clock, tint: '#8b5cf6', wash: '#f3eefe' },
  { name: 'Permit', icon: MapPin, tint: '#ec4899', wash: '#fde8f3' },
  { name: 'Interview', icon: UsersThree, tint: '#22a06b', wash: '#e7f7ef' },
  { name: 'Approval', icon: FileText, tint: '#14b8a6', wash: '#e6f8f6' },
];

const requests = [
  { initials: 'MC', name: 'Maya Chen', when: '26 Nov, 3:40 PM', place: 'North Wing', role: 'Floor lead', tone: '#3b82f6', state: 'For evaluation' },
  { initials: 'JO', name: 'Jules Okonkwo', when: '26 Nov, 1:15 PM', place: 'East Block', role: 'Technician', tone: '#22a06b', state: 'Scheduled' },
  { initials: 'PN', name: 'Priya Nair', when: '25 Nov, 11:02 AM', place: 'South Gate', role: 'Coordinator', tone: '#8b5cf6', state: 'Completed' },
  { initials: 'OH', name: 'Omar Haddad', when: '25 Nov, 4:20 PM', place: 'West Yard', role: 'Supervisor', tone: '#f59e0b', state: 'For evaluation' },
];

function StatusBar() {
  return (
    <div className="fm-status" aria-hidden="true">
      <span>9:41</span>
      <span>5G</span>
    </div>
  );
}

function HomeShot() {
  return (
    <>
      <StatusBar />
      <header className="fm-hello">
        <div>
          <small>Welcome back,</small>
          <strong>Alex Morgan</strong>
        </div>
        <span className="fm-avatar">AM</span>
      </header>
      <div className="fm-modules">
        {modules.map((item) => {
          const Icon = item.icon;
          return (
            <article className="fm-module" key={item.name}>
              <span style={{ color: item.tint, background: item.wash }}>
                <Icon weight="duotone" />
              </span>
              <b>{item.name}</b>
            </article>
          );
        })}
      </div>
    </>
  );
}

function SettingsShot() {
  return (
    <>
      <StatusBar />
      <h4>Settings</h4>
      <section className="fm-card fm-profile">
        <span className="fm-avatar">AM</span>
        <div>
          <b>Alex Morgan</b>
          <small>alex.morgan@example.com</small>
        </div>
      </section>
      <section className="fm-card fm-row">
        <Sun weight="duotone" />
        <span>Appearance</span>
        <em>System</em>
      </section>
      <section className="fm-card fm-group">
        <div className="fm-row">
          <ChartLine weight="duotone" />
          <span>Analytics</span>
        </div>
        <div className="fm-row">
          <Info weight="duotone" />
          <span>About</span>
          <em>3.5.1</em>
        </div>
        <div className="fm-row">
          <ChatCircleDots weight="duotone" />
          <span>Feedback</span>
          <em>›</em>
        </div>
      </section>
      <section className="fm-card fm-row fm-signout">
        <SignOut weight="bold" />
        <span>Sign out</span>
      </section>
      <p className="fm-legal">Sample preview. Not a live account.</p>
    </>
  );
}

function InterviewShot() {
  return (
    <>
      <StatusBar />
      <header className="fm-nav">
        <CaretLeft weight="bold" />
        <div>
          <b>Interview</b>
          <small>All requests</small>
        </div>
      </header>
      <div className="fm-list">
        {requests.map((person) => (
          <article className="fm-person" key={person.initials}>
            <span className="fm-avatar" style={{ background: person.tone }}>
              {person.initials}
            </span>
            <div>
              <b>{person.name}</b>
              <small>
                {person.when} · {person.place}
              </small>
              <small>{person.role}</small>
            </div>
            <em>{person.state}</em>
          </article>
        ))}
      </div>
      <div className="fm-tabs" aria-hidden="true">
        <span>
          <SquaresFour weight="duotone" />
          Home
        </span>
        <span className="is-on">
          <UsersThree weight="fill" />
          Interview
        </span>
        <MagnifyingGlass weight="bold" />
      </div>
    </>
  );
}

function WelcomeShot() {
  return (
    <>
      <StatusBar />
      <header className="fm-welcome">
        <small>Welcome to</small>
        <strong>Zoho FaciMap</strong>
      </header>
      <div className="fm-hero" aria-hidden="true">
        <span className="fm-float fm-float-a">
          <Wrench weight="duotone" />
        </span>
        <div className="fm-phone">
          <img src={facimapLogo} alt="" />
        </div>
        <span className="fm-float fm-float-b">
          <ShieldCheck weight="duotone" />
        </span>
      </div>
      <div className="fm-actions">
        <span>
          <User weight="fill" /> Vendor
        </span>
        <span className="is-admin">
          <Lock weight="fill" /> Admin
        </span>
      </div>
    </>
  );
}

const screens = {
  home: HomeShot,
  settings: SettingsShot,
  interview: InterviewShot,
  welcome: WelcomeShot,
};

/** Dummy-data recreation of a Zoho FaciMap screen. No real people or account details. */
export default function FaciMapShot({ id, label }) {
  const Screen = screens[id];
  return (
    <article className="fm-shot" aria-label={label}>
      <div className="fm-canvas">{Screen ? <Screen /> : null}</div>
    </article>
  );
}
