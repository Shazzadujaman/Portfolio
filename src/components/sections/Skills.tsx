import { skills } from '@/lib/data';
import Section from '@/components/ui/Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" stacked>
      <dl className="space-y-4">
        {skills.map(({ group, items }) => (
          // Same columns as the other sections, so the lists line up down the page.
          <div key={group} className="md:grid md:grid-cols-[13rem_1fr] md:gap-10">
            <dt className="text-muted">{group}</dt>
            <dd>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
