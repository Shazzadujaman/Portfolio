import Section from '@/components/ui/Section';
import SkillPicker, { type Skill } from '@/components/ui/SkillPicker';
import { job, projects, skillGroups } from '@/lib/data';

/** Taken from the project cards and the job, so it always matches the rest of the page. */
function describe(name: string): Skill {
  const usedIn = projects
    .filter((project) => project.stack.includes(name) || project.part.includes(name))
    .map(({ id, title }) => ({ id, title }));
  if (usedIn.length > 0) return { name, usedIn, note: `${usedIn.length} project${usedIn.length > 1 ? 's' : ''}` };
  if (job.stack.includes(name)) {
    return { name, usedIn: [{ id: 'experience', title: `my work at ${job.company}` }], note: 'main stack' };
  }
  return { name, usedIn, note: '' };
}

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <SkillPicker groups={skillGroups.map(({ name, skills }) => ({ name, skills: skills.map(describe) }))} />
    </Section>
  );
}
