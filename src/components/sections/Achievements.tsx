import { achievements } from '@/lib/data';
import Section from '@/components/ui/Section';

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="space-y-4">
        {achievements.map(({ result, event }) => (
          <li key={event}>
            <span className="font-semibold">{result}</span>
            <span className="block text-muted">{event}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
