import Image from 'next/image';
import { ArrowDown, FlaskConical, UsersRound } from 'lucide-react';
import Section from '@/components/ui/Section';
import { job, leadership } from '@/lib/data';

const clubIcons = {
  science: <FlaskConical className="size-5" aria-hidden="true" />,
  programmers: <UsersRound className="size-5" aria-hidden="true" />,
};

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <article className="panel job reveal">
        <div className="job-head">
          {/* The company name is written next to it, so the logo needs no alt text */}
          <Image src={job.logo} alt="" width={72} height={72} className="job-logo" />
          <div className="min-w-0">
            <h3 className="job-title">{job.role}</h3>
            <p className="font-semibold text-blue-300">{job.company}</p>
            <p className="text-base text-slate-300">
              {job.period}, {job.place.toLowerCase()}
            </p>
          </div>
          <div className="job-stack">
            <p className="text-sm text-slate-300">Main stack</p>
            <ul aria-label="Main stack" className="mt-2 flex flex-wrap gap-2">
              {job.stack.map((name) => (
                <li key={name} className="chip">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="grid gap-3 p-4 sm:grid-cols-2 md:gap-4 md:p-6">
          {job.work.map((item) => (
            <li key={item.project} className="tile">
              <a href={`#${item.project}`} className="tile-link">
                {item.name}
                <ArrowDown className="size-4.5" aria-hidden="true" />
              </a>
              <p className="mt-1.5 text-base leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>
      </article>

      <h3 className="mt-10 text-xl">Leadership</h3>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {leadership.map((item) => (
          <article key={item.role} className="panel reveal p-6">
            <div className="flex items-start gap-3.5">
              <span className="row-icon mt-1 text-blue-300">{clubIcons[item.icon]}</span>
              <div>
                <h4 className="text-lg font-bold text-white">{item.role}</h4>
                <p className="font-medium text-blue-300">{item.club}</p>
                <p className="text-slate-400">{item.period}</p>
              </div>
            </div>
            <p className="mt-3 text-base leading-relaxed">{item.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
