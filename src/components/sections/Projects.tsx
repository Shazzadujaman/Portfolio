import Image from 'next/image';
import { ArrowUpRight, CalendarDays, Lock, MailCheck, Search, Send, UserRound, Video } from 'lucide-react';
import Section from '@/components/ui/Section';
import { personalInfo, projects, type Project } from '@/lib/data';

const stepIcons = {
  search: Search,
  mail: MailCheck,
  send: Send,
  video: Video,
  avatar: UserRound,
  calendar: CalendarDays,
};

function Steps({ project }: { project: Project }) {
  return (
    <ol aria-label={`How ${project.title} works`} className="flow">
      {project.steps?.map((step) => {
        const Icon = stepIcons[step.icon];
        return (
          <li key={step.label}>
            <span className="flow-icon">
              <Icon className="size-6 md:size-7" aria-hidden="true" />
            </span>
            {step.label}
          </li>
        );
      })}
    </ol>
  );
}

function Card({ project }: { project: Project }) {
  return (
    <article id={project.id} className="panel project reveal">
      {project.image && project.live ? (
        // Same address as the button below, so only the button is read out
        <a href={project.live} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="shot">
          <Image src={project.image} alt="" fill sizes="(max-width: 767px) 100vw, 540px" />
        </a>
      ) : (
        <Steps project={project} />
      )}
      <div className="flex grow flex-col p-6">
        <h3 className="text-xl">{project.title}</h3>
        <p className="mt-2 text-base leading-relaxed">{project.description}</p>
        <p className="mt-3 text-base leading-relaxed text-white">
          <span className="font-semibold">My part:</span> {project.part}.
        </p>
        <ul aria-label="Built with" className="mt-5 mb-6 flex flex-wrap gap-2">
          {project.stack.map((name) => (
            <li key={name} className="chip">
              {name}
            </li>
          ))}
        </ul>
        {project.live ? (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="button mt-auto">
            Open {project.title}
            <ArrowUpRight className="size-4.5" aria-hidden="true" />
          </a>
        ) : (
          <p className="mt-auto flex min-h-12 items-center gap-2.5 text-base text-slate-400">
            <Lock className="size-4 shrink-0" aria-hidden="true" />
            Private {personalInfo.company} project
          </p>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro={`Products I work on at ${personalInfo.company}.`}>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
