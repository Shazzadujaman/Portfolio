import { ArrowUpRight, ChefHat, Code, Medal, Trophy } from 'lucide-react';
import { CodeforcesIcon } from '@/components/ui/Icons';
import Section from '@/components/ui/Section';
import { awards, profiles } from '@/lib/data';

const icons = {
  codeforces: <CodeforcesIcon />,
  codechef: <ChefHat className="size-5" aria-hidden="true" />,
  leetcode: <Code className="size-5" aria-hidden="true" />,
};

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <div className="grid gap-6 lg:grid-cols-2">
        <ul aria-label="Awards" className="panel rows reveal divide-y divide-white/10">
          {awards.map((award, index) => {
            const Icon = index === 0 ? Trophy : Medal;
            return (
              <li key={award.title} className="row">
                <span className={`row-icon medal-${index + 1}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg">{award.title}</h3>
                  <p className="text-base leading-snug text-slate-400">{award.event}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <ul aria-label="Competitive programming profiles" className="panel rows reveal divide-y divide-white/10">
          {profiles.map((profile) => (
            <li key={profile.name}>
              <a href={profile.url} target="_blank" rel="noopener noreferrer" className="row group">
                <span className="row-icon text-blue-300">{icons[profile.icon]}</span>
                <div className="grow">
                  <h3 className="text-lg">{profile.name}</h3>
                  <p className="text-base leading-snug text-slate-400">{profile.detail}</p>
                </div>
                <ArrowUpRight
                  className="size-5 shrink-0 text-slate-400 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
