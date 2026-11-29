import { resume } from '../../data/resume';
import './ResumePage.css';

export default function ResumePage() {
  return (
    <div className="resume-page">
      <title>{`Résumé — ${resume.name}`}</title>

      <div className="toolbar">
        <span>Résumé</span>
        <button type="button" className="glass-capsule" onClick={() => window.print()}>
          Print / Save as PDF <span aria-hidden="true">↗</span>
        </button>
      </div>

      <article className="paper">
        <header className="resume-header">
          <h1>{resume.name}</h1>
          <p className="role">{resume.role}</p>
          <ul className="contact">
            {resume.contact.map((item) => (
              <li key={item.label}>
                <span className="contact-label">{item.label}</span>
                {item.href ? <a href={item.href}>{item.value}</a> : <span>{item.value}</span>}
              </li>
            ))}
          </ul>
        </header>

        <section>
          <h2>Summary</h2>
          <p>{resume.summary}</p>
        </section>

        <section>
          <h2>Skills</h2>
          <ul className="skills">
            {resume.skills.map((skill) => (
              <li key={skill.label}>
                <strong>{skill.label}:</strong> {skill.value}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Experience</h2>
          <div className="role-block">
            <h3>{resume.experience.title}</h3>
            <p className="role-meta">{resume.experience.context}</p>
            <ul>
              {resume.experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2>Projects</h2>
          {resume.projects.map((project) => (
            <div className="role-block" key={project.title}>
              <h3>{project.title}</h3>
              <p className="role-meta">
                {project.context}. {project.stack}.
              </p>
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </article>
    </div>
  );
}
