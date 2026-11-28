import { resume } from '../../data/resume';
import './ResumePage.css';

export default function ResumePage() {
  return (
    <div className="resume-page">
      <title>Résumé — iOS Developer</title>
      <main className="paper">
        <div className="toolbar">
          <span>RÉSUMÉ PREVIEW</span>
          <button type="button" className="glass-capsule" onClick={() => window.print()}>
            Print / Save as PDF ↗
          </button>
        </div>

        <header className="resume-header">
          <div>
            <h1>{resume.name}</h1>
            <p className="role">{resume.role}</p>
          </div>
          <div className="contact">
            {resume.contact.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </header>

        <section>
          <h2>PROFILE</h2>
          <p>{resume.profile}</p>
        </section>

        <section>
          <h2>TECHNICAL SKILLS</h2>
          {resume.skills.map((skill) => (
            <p key={skill.label}>
              <b>{skill.label}:</b> {skill.value}
            </p>
          ))}
        </section>

        <section>
          <h2>SELECTED PROJECTS</h2>
          {resume.projects.map((project) => (
            <div key={project.title}>
              <h3>{project.title}</h3>
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>EXPERIENCE</h2>
          {resume.experience.map((job) => (
            <div key={job.role}>
              <p>
                <b>{job.role}</b> · {job.dates}
              </p>
              <p>{job.summary}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>EDUCATION</h2>
          {resume.education.map((entry) => (
            <p key={entry}>{entry}</p>
          ))}
        </section>

        <p className="footnote">
          Before sharing, replace every bracketed placeholder with accurate personal details and verify all experience
          and project claims.
        </p>
      </main>
    </div>
  );
}
