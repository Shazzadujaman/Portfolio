import { competitive } from '@/lib/data';
import Section from '@/components/ui/Section';

export default function Competitive() {
  return (
    <Section id="competitive" title="Competitive programming">
      <p className="max-w-prose">{competitive.summary}</p>
      <ul className="mt-2">
        {competitive.profiles.map(({ platform, detail, url }) => (
          <li key={platform} className="grid grid-cols-[7.5rem_1fr] items-center gap-x-6">
            <a href={url} target="_blank" rel="noopener noreferrer" className="link">
              {platform}
            </a>
            <span>{detail}</span>
          </li>
        ))}
      </ul>
      <a href={competitive.solutions} target="_blank" rel="noopener noreferrer" className="link">
        Some of my C++ solutions
      </a>
    </Section>
  );
}
