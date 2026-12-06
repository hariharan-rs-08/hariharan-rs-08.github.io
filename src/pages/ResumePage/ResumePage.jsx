import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { DownloadSimple } from '@phosphor-icons/react';
import { resume } from '../../data/resume';
import './ResumePage.css';

function ContactIcon({ name }) {
  if (name === 'Email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 6.5h18v11H3z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 7.5 12 13l8-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (name === 'Phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M8 3.5h3.2l1.1 3.2-1.8 1.1a12 12 0 0 0 5.7 5.7l1.1-1.8 3.2 1.1V16a2 2 0 0 1-2.2 2A14.5 14.5 0 0 1 6 6.7 2 2 0 0 1 8 3.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === 'Location') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="11" r="2" fill="currentColor" />
      </svg>
    );
  }
  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
        />
      </svg>
    );
  }
  if (name === 'GitHub') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2.2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2.2z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.07.07l2.12-2.12a5 5 0 0 0-7.07-7.07L10.7 5.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 11a5 5 0 0 0-7.07-.07L4.8 13.05a5 5 0 0 0 7.07 7.07l1.41-1.41" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const resumeFileName = `${resume.name.replace(/\s+/g, '-')}-Resume.pdf`;

async function downloadResume(paper) {
  paper.classList.add('is-exporting');
  await document.fonts?.ready;
  try {
    const canvas = await html2canvas(paper, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      windowWidth: 1200,
    });
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, pageW, pageH);
    pdf.save(resumeFileName);
  } finally {
    paper.classList.remove('is-exporting');
  }
}

const primaryLabels = new Set(['Email', 'Phone']);
const linkLabels = new Set(['Portfolio', 'LinkedIn', 'GitHub']);

export default function ResumePage() {
  const [searchParams] = useSearchParams();
  const [saving, setSaving] = useState(false);
  const paperRef = useRef(null);

  const primaryContacts = resume.contact.filter((item) => primaryLabels.has(item.label));
  const linkContacts = resume.contact.filter((item) => linkLabels.has(item.label));
  const locationContact = resume.contact.find((item) => item.label === 'Location');

  const savePdf = async () => {
    const paper = paperRef.current;
    if (!paper || saving) return;
    setSaving(true);
    try {
      await downloadResume(paper);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (searchParams.get('download') !== '1') return undefined;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled) savePdf();
    }, 220);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [searchParams]);

  return (
    <div className="resume-page">
      <title>{`Resume — ${resume.name}`}</title>

      <div className="toolbar">
        <Link to="/" className="toolbar-back">
          ← Back to portfolio
        </Link>
        <span className="toolbar-spec">A4 · 210 × 297 mm · 1 Sheet</span>
        <div className="toolbar-actions">
          <button type="button" className="toolbar-btn glass-capsule" onClick={savePdf} disabled={saving}>
            <DownloadSimple size={14} weight="bold" aria-hidden="true" />
            {saving ? 'Downloading…' : 'Download PDF'}
          </button>
        </div>
      </div>

      <article className="paper" ref={paperRef}>
        <header className="a4-header">
          <div className="a4-identity">
            <h1>{resume.name}</h1>
            <div className="a4-role-row">
              <p className="a4-role">{resume.role}</p>
              <span className="a4-exp-badge">3+ Years Experience</span>
            </div>
            {locationContact && (
              <p className="a4-location">
                <ContactIcon name="Location" />
                <span>{locationContact.value}</span>
              </p>
            )}
          </div>

          <div className="a4-contact-stack">
            <ul className="a4-contact-primary" aria-label="Direct contact">
              {primaryContacts.map((item) => (
                <li key={item.label}>
                  <a href={item.href} aria-label={`${item.label}: ${item.value}`}>
                    <ContactIcon name={item.label} />
                    <span>{item.value}</span>
                  </a>
                </li>
              ))}
            </ul>

            <ul className="a4-contact-links" aria-label="Profiles">
              {linkContacts.map((item) => (
                <li key={item.label}>
                  <a href={item.href} aria-label={`${item.label}: ${item.value}`}>
                    <ContactIcon name={item.label} />
                    <span>{item.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <div className="a4-body">
          <div className="a4-main">
            <section className="a4-section">
              <h2>Professional Summary</h2>
              <p className="a4-summary">{resume.summary}</p>
            </section>

            <section className="a4-section">
              <h2>Professional Experience</h2>
              <div className="a4-exp-head">
                <div>
                  <h3>{resume.experience.title}</h3>
                  <p className="a4-org">
                    {resume.experience.org} · {resume.experience.location}
                  </p>
                </div>
                <span className="a4-date">{resume.experience.dates}</span>
              </div>
              <ul className="a4-bullets">
                {resume.experience.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </section>

            <section className="a4-section">
              <h2>Selected Projects</h2>
              <div className="a4-projects">
                {resume.projects.map((project) => (
                  <article className="a4-project" key={project.title}>
                    <div className="a4-project-head">
                      <h3>{project.title}</h3>
                      <span className="a4-project-context">{project.context}</span>
                    </div>
                    <p className="a4-project-stack">{project.stack}</p>
                    <ul className="a4-bullets">
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="a4-side">
            <section className="a4-section">
              <h2>Technical Skills</h2>
              <div className="a4-skills">
                {resume.skills.map((skill) => (
                  <div className="a4-skill-group" key={skill.label}>
                    <h3>{skill.label}</h3>
                    <p>{skill.value}</p>
                  </div>
                ))}
              </div>
            </section>

            {resume.education?.length > 0 && (
              <section className="a4-section">
                <h2>Education</h2>
                {resume.education.map((item) => (
                  <div className="a4-edu" key={`${item.school}-${item.dates}`}>
                    <div className="a4-edu-head">
                      <h3>{item.degree}</h3>
                      <span className="a4-date">{item.dates}</span>
                    </div>
                    <p className="a4-edu-school">{item.school}</p>
                    <p className="a4-edu-place">{item.place}</p>
                  </div>
                ))}
              </section>
            )}

            <section className="a4-section">
              <h2>Core Highlights</h2>
              <ul className="a4-highlights">
                <li>
                  <strong>4 Production Apps</strong>
                  <span>Shipped across iOS, iPadOS &amp; macOS</span>
                </li>
                <li>
                  <strong>Zero-Dependency SDK</strong>
                  <span>SUICore Swift package with unit tests</span>
                </li>
                <li>
                  <strong>Full-Stack Ownership</strong>
                  <span>Swift clients + Java 17 / PostgreSQL APIs</span>
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
