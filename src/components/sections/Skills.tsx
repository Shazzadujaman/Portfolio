import Section from '@/components/ui/Section';
import { skillGroups } from '@/lib/data';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="panel reveal divide-y divide-white/10 px-6 md:px-8">
        {skillGroups.map((group) => (
          <div key={group.name} className="grid gap-3 py-5 sm:grid-cols-[9rem_1fr] sm:items-center">
            <dt className="font-semibold text-white">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
