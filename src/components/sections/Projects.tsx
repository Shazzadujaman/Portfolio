import Image from 'next/image';
import { projects, type Project } from '@/lib/data';
import { findImage } from '@/lib/assets';
import Section from '@/components/ui/Section';

function Screenshot({ project }: { project: Project }) {
  const src = findImage(`projects/${project.slug}`);

  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-video items-end border-b border-line bg-tint p-5 text-[1.75rem] font-semibold leading-tight text-accent sm:p-6 lg:text-4xl"
      >
        {project.name}
      </div>
    );
  }

  return (
    <div className="relative aspect-video border-b border-line bg-tint">
      <Image
        src={src}
        alt={`Screenshot of ${project.name}`}
        fill
        sizes="(max-width: 768px) 100vw, 540px"
        className="object-cover object-top"
      />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-line transition-shadow duration-200 hover:shadow-md">
      <Screenshot project={project} />
      <div className="flex grow flex-col p-5 sm:p-6">
        <h3 className="text-item font-semibold leading-snug">{project.name}</h3>
        <p className="mt-2">{project.description}</p>
        <p className="mt-3 text-base text-muted">{project.stack.join(', ')}</p>
        {(project.repo || project.live) && (
          <p className="mt-1 flex flex-wrap gap-x-6">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="link">
                Open {project.name}
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link">
                View code on GitHub
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" stacked>
      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
