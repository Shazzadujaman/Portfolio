import { achievements, competitive } from '@/lib/data';
import Section from '@/components/ui/Section';

// One square is 10 problems: 1200 in total, 700 of them on Codeforces.
const squares = 120;
const codeforces = 70;

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements" stacked>
      <div className="grid gap-10 md:grid-cols-[3fr_2fr] md:gap-14">
        <div>
          <h3 className="text-item font-semibold leading-tight">{competitive.summary}</h3>
          <div
            role="img"
            aria-label="120 squares, one for every 10 problems. 70 are Codeforces, 50 are other judges."
            className="mt-5 grid grid-cols-[repeat(20,1fr)] gap-1 sm:grid-cols-[repeat(24,1fr)] sm:gap-1.5"
          >
            {Array.from({ length: squares }, (_, index) => (
              <span key={index} className={`aspect-square rounded-xs ${index < codeforces ? 'bg-accent' : 'bg-mint'}`} />
            ))}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-6 text-base text-muted">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-3 rounded-xs bg-accent" /> Codeforces
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-3 rounded-xs bg-mint" /> Other judges
            </span>
            <span>One square is 10 problems</span>
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8">
            {competitive.profiles.map(({ platform, detail, url }) => (
              <li key={platform} className="flex items-center gap-2">
                <a href={url} target="_blank" rel="noopener noreferrer" className="link">
                  {platform}
                </a>
                {detail && <span className="text-muted">{detail}</span>}
              </li>
            ))}
            <li>
              <a href={competitive.solutions} target="_blank" rel="noopener noreferrer" className="link">
                Some of my C++ solutions
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-item font-semibold leading-tight">Contest results</h3>
          <ul className="mt-3">
            {achievements.map(({ result, event }) => (
              <li key={event} className="border-t border-line py-3.5 first:border-0">
                <span className="block text-lg font-medium text-accent">{result}</span>
                {event}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
