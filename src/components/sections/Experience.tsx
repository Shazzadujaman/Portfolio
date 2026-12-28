import { experience } from '@/lib/data';
import JobEntry from '@/components/ui/JobEntry';
import Section from '@/components/ui/Section';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-10">
        {experience.map((job) => (
          <JobEntry key={job.organization} job={job} />
        ))}
      </div>
    </Section>
  );
}
