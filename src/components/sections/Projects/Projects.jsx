import { useState } from 'react';
import SectionHeading from '../../common/SectionHeading/SectionHeading';
import ProjectCarousel from './ProjectCarousel';
import ProjectDialog from './ProjectDialog';
import { projects } from '../../../data/projects';
import './Projects.css';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="section-wrap section-block" id="work">
      <SectionHeading
        eyebrow="SELECTED WORK / 01"
        title={
          <>
            Projects with <span className="gradient-text">purpose.</span>
          </>
        }
        description="In-house apps, the ZhareHub service, and a shared SwiftUI helper."
        stacked
      />

      <ProjectCarousel projects={projects} onOpen={setSelectedProject} />

      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
