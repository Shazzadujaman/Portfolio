import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import AIAutomation from '@/components/sections/AIAutomation';
import Competitive from '@/components/sections/Competitive';
import Education from '@/components/sections/Education';
import Achievements from '@/components/sections/Achievements';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Skills Section */}
      <Skills />

      {/* Experience Section */}
      <Experience />

      {/* Projects Section */}
      <Projects />

      {/* AI & Automation Section */}
      <AIAutomation />

      {/* Competitive Programming Section */}
      <Competitive />

      {/* Education Section */}
      <Education />

      {/* Achievements Section */}
      <Achievements />


      {/* Contact Section */}
      <Contact />
    </div>
  );
}
