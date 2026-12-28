import About from '@/components/sections/About';
import Achievements from '@/components/sections/Achievements';
import Background from '@/components/sections/Background';
import Contact from '@/components/sections/Contact';
import Experience from '@/components/sections/Experience';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Background />
      <Contact />
    </>
  );
}
