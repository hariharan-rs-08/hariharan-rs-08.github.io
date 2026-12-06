import { useState } from 'react';
import Reveal from '../../common/Reveal/Reveal';
import SectionHeading from '../../common/SectionHeading/SectionHeading';
import ProjectCarousel from './ProjectCarousel';
import ProjectDialog from './ProjectDialog';
import { projects } from '../../../data/projects';
import './Projects.css';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="section-wrap section-block" id="work">
      <Reveal>
        <SectionHeading
          eyebrow="SHIPPED WORK"
          title={
            <>
              <span className="text-chrome">Projects with </span>
              <span className="gradient-text-anim">purpose.</span>
            </>
          }
          description="Native Apple apps, an internal build distribution platform, and a shared SwiftUI package built for daily use."
          stacked
        />
      </Reveal>

      <Reveal delay={90}>
        <ProjectCarousel projects={projects} onOpen={setSelectedProject} />
      </Reveal>

      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
