import About from '@/components/sections/About';
import Achievements from '@/components/sections/Achievements';
import Competitive from '@/components/sections/Competitive';
import Contact from '@/components/sections/Contact';
import Education from '@/components/sections/Education';
import Experience from '@/components/sections/Experience';
import Hero from '@/components/sections/Hero';
import Leadership from '@/components/sections/Leadership';
import Proof from '@/components/sections/Proof';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Competitive />
      <Achievements />
      <Leadership />
      <Education />
      <Contact />
    </>
  );
}
