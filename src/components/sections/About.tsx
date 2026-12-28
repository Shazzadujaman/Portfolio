import { about } from '@/lib/data';
import Section from '@/components/ui/Section';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 leading-relaxed md:text-xl md:leading-relaxed">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
