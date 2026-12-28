import { skills } from '@/lib/data';
import Section from '@/components/ui/Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-3">
        {skills.map(({ group, items }) => (
          <div key={group} className="sm:grid sm:grid-cols-[6rem_1fr]">
            <dt className="text-muted">{group}</dt>
            <dd>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
