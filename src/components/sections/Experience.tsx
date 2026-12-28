import { experience } from '@/lib/data';
import EntryDetails from '@/components/ui/EntryDetails';
import Section from '@/components/ui/Section';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-10">
        {experience.map((job) => (
          <EntryDetails key={job.organization} entry={job} />
        ))}
      </div>
    </Section>
  );
}
