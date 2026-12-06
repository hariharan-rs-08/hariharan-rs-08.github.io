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
          eyebrow="SELECTED WORK / 01"
          title={
            <>
              <span className="text-chrome">Projects with </span>
              <span className="gradient-text-anim">purpose.</span>
            </>
          }
          description="In-house apps, the ZhareHub service, and a shared SwiftUI helper."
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
