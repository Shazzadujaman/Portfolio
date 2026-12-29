import Counter from '@/components/ui/Counter';
import Section from '@/components/ui/Section';
import { personalInfo, stats } from '@/lib/data';

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <div className="space-y-5">
          {personalInfo.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul aria-label="In numbers" className="panel reveal divide-y divide-white/10 px-6">
          {stats.map((stat) => (
            <li key={stat.label} className="flex items-center gap-4 py-5 sm:gap-5">
              <span className="w-24 shrink-0 text-3xl sm:w-28 sm:text-4xl font-bold tracking-tight text-white">
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="leading-snug text-slate-300">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
