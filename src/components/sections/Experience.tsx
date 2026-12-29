import Image from 'next/image';
import Section from '@/components/ui/Section';
import { job, leadership } from '@/lib/data';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <article className="panel reveal grid gap-8 p-6 md:p-8 lg:grid-cols-[19rem_1fr] lg:gap-12">
        <div>
          <div className="flex items-start gap-3.5">
            {/* The company name is written next to it, so the logo needs no alt text */}
            <Image src={job.logo} alt="" width={48} height={48} className="mt-0.5 size-12 shrink-0" />
            <div>
              <h3 className="text-xl">{job.role}</h3>
              <p className="mt-1 font-medium text-blue-300">{job.company}</p>
              <p className="text-slate-400">
                {job.period}, {job.place.toLowerCase()}
              </p>
            </div>
          </div>
          <p className="mt-5 text-base">Main stack: {job.stack}.</p>
        </div>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {job.work.map((item) => (
            <li key={item.project}>
              <a href={`#${item.project}`} className="text-link">
                {item.name}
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
            <h4 className="text-lg font-bold text-white">{item.role}</h4>
            <p className="font-medium text-blue-300">{item.club}</p>
            <p className="text-slate-400">{item.period}</p>
            <p className="mt-3 text-base leading-relaxed">{item.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
