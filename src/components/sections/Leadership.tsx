import { leadership } from '@/lib/data';
import JobEntry from '@/components/ui/JobEntry';
import Section from '@/components/ui/Section';

export default function Leadership() {
  return (
    <Section id="leadership" title="Leadership">
      <div className="space-y-6">
        {leadership.map((job) => (
          <JobEntry key={job.organization} job={job} small />
        ))}
      </div>
    </Section>
  );
}
