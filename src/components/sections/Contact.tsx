import { MapPin } from 'lucide-react';
import CopyButton from '@/components/ui/CopyButton';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import Section from '@/components/ui/Section';
import { personalInfo } from '@/lib/data';

export default function Contact() {
  return (
    <Section id="contact" title="Contact" intro="Send me an email or a message on LinkedIn.">
      <div className="panel contact reveal p-6 md:p-10">
        <a href={`mailto:${personalInfo.email}`} className="contact-email">
          {personalInfo.email}
        </a>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <CopyButton text={personalInfo.email} />
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="button">
            <LinkedinIcon className="size-4.5" />
            LinkedIn
          </a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="button">
            <GithubIcon className="size-4.5" />
            GitHub
          </a>
          <p className="flex min-h-12 items-center gap-2 text-slate-300 md:ml-auto">
            <MapPin className="size-4.5" aria-hidden="true" />
            {personalInfo.location}
          </p>
        </div>
      </div>
    </Section>
  );
}
