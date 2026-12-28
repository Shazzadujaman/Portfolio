import { education } from '@/lib/data';
import Section from '@/components/ui/Section';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <h3 className="text-item font-semibold leading-snug">{education.degree}</h3>
      <p className="text-muted">{education.school}</p>
      <p className="mt-3">
        {education.graduation}. {education.cgpa}.
      </p>
    </Section>
  );
}
