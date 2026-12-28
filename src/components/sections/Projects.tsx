import { projects, type Project } from '@/lib/data';
import { findImage } from '@/lib/assets';
import ProjectMedia from '@/components/demos/ProjectMedia';
import Section from '@/components/ui/Section';

/** Wide cards put the demo beside the text. The rest sit two to a row, sharing row heights so they line up. */
function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article
      id={project.slug}
      className={`grid scroll-mt-6 overflow-hidden rounded-xl border border-line target:border-accent ${
        wide ? 'md:col-span-2 md:grid-cols-[2fr_3fr]' : 'gap-0 md:row-span-2 md:grid-rows-subgrid'
      }`}
    >
      <div className={`p-5 sm:p-6 ${wide ? 'md:self-center md:p-8' : ''}`}>
        <h3 className={`font-semibold leading-tight ${wide ? 'text-item md:text-title' : 'text-item'}`}>{project.name}</h3>
        <p className="mt-2 text-pretty">{project.description}</p>
        <p className="mt-3 text-base text-pretty text-muted">{project.stack.join(', ')}</p>
        {(project.repo || project.live) && (
          <p className="mt-1 flex flex-wrap gap-x-6">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="link">
                See {project.name} live
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link">
                View code on GitHub
              </a>
            )}
          </p>
        )}
        {project.note && <p className="mt-3 text-base">{project.note}</p>}
      </div>
      <ProjectMedia slug={project.slug} name={project.name} screenshot={findImage(project.slug)} />
    </article>
  );
}

/** The first card is wide. So is the last one, but only when it would otherwise sit alone in its row. */
const isWide = (index: number) => index === 0 || (projects.length % 2 === 0 && index === projects.length - 1);

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Each one has a small demo you can use. They are simplified versions I made for this page, with sample data."
      stacked
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} wide={isWide(index)} />
        ))}
      </div>
    </Section>
  );
}
