import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  DownloadSimple,
  EnvelopeSimple,
  FileText,
  LinkedinLogo,
  MapPin,
  PaperPlaneTilt,
  Phone,
} from '@phosphor-icons/react';
import Reveal from '../../common/Reveal/Reveal';
import Tilt from '../../common/Tilt/Tilt';
import { mailto, profile } from '../../../data/profile';
import profilePhoto from '../../../assets/profile.jpg';
import './Contact.css';

const emptyFields = { name: '', email: '', subject: '', message: '' };

const quickSubjects = ['iOS Role', 'App Architecture', 'Freelance Project', 'Just saying hi'];

function validate(fields) {
  const errors = {};
  if (fields.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (fields.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (fields.message.trim().length < 10) {
    errors.message = 'Your message should be at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const [fields, setFields] = useState(emptyFields);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const updateField = (key) => (event) => {
    const value = event.target.value;
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (sent) setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`cf-${firstKey}`)?.focus();
      return;
    }

    const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`;
    window.location.href = `${mailto}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setFields(emptyFields);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = mailto;
    }
  };

  const renderFieldRow = (key, label, placeholder, type = 'text', autoComplete) => (
    <div className="mail-row-wrap">
      <label htmlFor={`cf-${key}`} className="mail-row">
        <span className="mail-label">{label}</span>
        <input
          id={`cf-${key}`}
          type={type}
          autoComplete={autoComplete}
          value={fields[key]}
          onChange={updateField(key)}
          placeholder={placeholder}
          className="mail-input"
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `cf-${key}-err` : undefined}
        />
      </label>
      {errors[key] && (
        <p id={`cf-${key}-err`} className="mail-error">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <section className="section-wrap contact-section" id="contact">
      <div className="contact-glow" aria-hidden="true" />

      <div className="contact-header">
        <Reveal>
          <div className="eyebrow">HAVE A PROJECT IN MIND?</div>
        </Reveal>
        <Reveal delay={50}>
          <h2>
            <span className="text-chrome">Let's build something </span>
            <span className="gradient-text-anim">meaningful.</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="contact-intro">
            Have an iOS role, product idea, or engineering question? Drop a message straight from here or reach out directly.
          </p>
        </Reveal>
      </div>

      <div className="contact-grid">
        <Reveal className="contact-cards">
          <div className="contact-info-card edge-glow">
            <span className="contact-icon contact-icon--orange">
              <EnvelopeSimple size={20} weight="duotone" />
            </span>
            <div className="contact-info-text">
              <small>Email</small>
              <a href={mailto}>{profile.email}</a>
            </div>
            <button
              type="button"
              className="trailing-btn"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              title={copied ? 'Copied!' : 'Copy email'}
            >
              {copied ? <Check size={16} className="copy-ok" weight="bold" /> : <Copy size={16} />}
            </button>
          </div>

          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact-info-card contact-info-link edge-glow">
            <span className="contact-icon contact-icon--green">
              <Phone size={20} weight="duotone" />
            </span>
            <div className="contact-info-text">
              <small>Phone</small>
              <strong>{profile.phone}</strong>
            </div>
          </a>

          <div className="contact-info-card edge-glow">
            <span className="contact-icon contact-icon--blue">
              <MapPin size={20} weight="duotone" />
            </span>
            <div className="contact-info-text">
              <small>Location</small>
              <strong>{profile.location}</strong>
            </div>
          </div>

          <div className="contact-info-card contact-info-link edge-glow">
            <Link to="/resume" target="_blank" className="contact-card-main">
              <span className="contact-icon contact-icon--purple">
                <FileText size={20} weight="duotone" />
              </span>
              <div className="contact-info-text">
                <small>Resume</small>
                <strong>View &amp; download PDF</strong>
              </div>
            </Link>
            <Link
              to="/resume?download=1"
              target="_blank"
              className="trailing-btn"
              aria-label="Download resume PDF"
              title="Download PDF"
            >
              <DownloadSimple size={17} weight="bold" />
            </Link>
          </div>

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card contact-info-link edge-glow"
            >
              <span className="contact-icon contact-icon--linkedin">
                <LinkedinLogo size={20} weight="duotone" />
              </span>
              <div className="contact-info-text">
                <small>LinkedIn</small>
                <strong>linkedin.com/in/hari-haran-rs</strong>
              </div>
              <span className="trailing-nav" aria-hidden="true">
                <ArrowUpRight size={17} weight="bold" />
              </span>
            </a>
          )}
        </Reveal>

        <Reveal delay={80}>
          <Tilt max={2.5} radius="26px" glare={false} spotlight>
            <form onSubmit={handleSubmit} noValidate className="mailbox liquid-surface edge-glow" aria-label="Contact form">
              <div className="mailbox-head">
                <div>
                  <p className="mailbox-title">New Message</p>
                  <p className="mailbox-subtitle">Composes a pre-filled email to {profile.name}</p>
                </div>
                <button type="submit" className="mailbox-send-circle" aria-label="Send message">
                  <ArrowUp size={18} weight="bold" />
                </button>
              </div>

              <div className="mail-row mail-row--to">
                <span className="mail-label">To</span>
                <span className="mail-recipient">
                  <img src={profilePhoto} alt="" />
                  {profile.name}
                </span>
              </div>

              {renderFieldRow('name', 'From', 'Your name', 'text', 'name')}
              {renderFieldRow('email', 'Email', 'you@company.com', 'email', 'email')}
              {renderFieldRow('subject', 'Subject', 'What is it about?')}

              <div className="mail-quick" aria-label="Quick subjects">
                {quickSubjects.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setFields((prev) => ({ ...prev, subject: item }));
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    className={`mail-chip${fields.subject === item ? ' is-active' : ''}`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <label htmlFor="cf-message" className="sr-only">
                Message
              </label>
              <textarea
                id="cf-message"
                rows={6}
                value={fields.message}
                onChange={updateField('message')}
                placeholder="Tell me about the project, role, or idea..."
                className="mail-textarea"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'cf-message-err' : undefined}
              />
              {errors.message && (
                <p id="cf-message-err" className="mail-error mail-error--message">
                  {errors.message}
                </p>
              )}

              <div className="mailbox-foot">
                <p className="mailbox-note">Opens your default mail app ready to send.</p>
                <button type="submit" className="button button-primary glass-capsule mailbox-submit">
                  Send <PaperPlaneTilt size={15} weight="bold" />
                </button>
              </div>

              {sent && (
                <div role="status" className="mail-sent">
                  <Check size={16} weight="bold" /> Opening your mail client with your message ready!
                </div>
              )}
            </form>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
