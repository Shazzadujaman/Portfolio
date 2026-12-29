import type { CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowDown, FileText, Mail } from 'lucide-react';
import Tilt from '@/components/effects/Tilt';
import { CodeforcesIcon, GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { personalInfo } from '@/lib/data';
// Imported, so its address changes with the picture and no browser keeps showing an old one
import portrait from '../../../public/shazzadujaman-portrait.webp';

const links = [
  { name: 'GitHub', href: personalInfo.github, icon: <GithubIcon /> },
  { name: 'LinkedIn', href: personalInfo.linkedin, icon: <LinkedinIcon /> },
  { name: 'Codeforces', href: personalInfo.codeforces, icon: <CodeforcesIcon className="size-6" /> },
  { name: 'Email', href: `mailto:${personalInfo.email}`, icon: <Mail className="size-5" aria-hidden="true" /> },
];

/** Position in the entrance of the first screen */
const order = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="hero">
      <div className="wrap grid items-center gap-x-8 md:grid-cols-[1fr_auto] lg:gap-x-14">
        <div>
          <h1 className="hero-title enter">
            Hi, I’m <span className="name-gradient block">{personalInfo.name}</span>
          </h1>
          <p className="enter mt-4 text-xl font-semibold text-white lg:text-2xl" style={order(1)}>
            {personalInfo.role} at {personalInfo.company}
          </p>
          <p className="enter mt-3 max-w-xl lg:text-lg lg:leading-relaxed" style={order(2)}>
            {personalInfo.summary}
          </p>
          <div className="enter mt-7 flex flex-wrap gap-3" style={order(3)}>
            <a href="#projects" className="button button-primary grow sm:grow-0">
              View projects
              <ArrowDown className="size-4.5" aria-hidden="true" />
            </a>
            <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="button grow sm:grow-0">
              <FileText className="size-4.5" aria-hidden="true" />
              Resume
            </a>
          </div>
          <ul className="enter mt-6 flex gap-3" style={order(4)}>
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  aria-label={link.name}
                  title={link.name}
                  className="icon-link"
                >
                  {link.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Tilt className="portrait">
          <div className="portrait-card">
            <div className="portrait-panel" />
            <div className="portrait-person">
              <Image
                src={portrait}
                alt={`Portrait of ${personalInfo.name}`}
                sizes="(max-width: 440px) 104vw, 448px"
                quality={90}
                preload
                fetchPriority="high"
              />
            </div>
          </div>
        </Tilt>
      </div>
    </section>
  );
}
