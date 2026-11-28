import AmbientBackground from '../../components/layout/AmbientBackground/AmbientBackground';
import Header from '../../components/layout/Header/Header';
import Footer from '../../components/layout/Footer/Footer';
import Hero from '../../components/sections/Hero/Hero';
import Projects from '../../components/sections/Projects/Projects';
import Skills from '../../components/sections/Skills/Skills';
import About from '../../components/sections/About/About';
import Contact from '../../components/sections/Contact/Contact';
import useActiveSection from '../../hooks/useActiveSection';
import { sectionIds } from '../../data/navigation';

export default function HomePage() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <title>iOS Developer — Portfolio</title>
      <AmbientBackground />
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
