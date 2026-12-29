import { GraduationCap, School } from 'lucide-react';
import Section from '@/components/ui/Section';
import { education } from '@/lib/data';

/** One bar for each year of the degree, filled up to the year in which the site was built. */
function Years({ from, to }: { from: number; to: number }) {
  const now = new Date().getFullYear();
  const years = Array.from({ length: to - from + 1 }, (_, index) => from + index);

  return (
    <div className="mt-auto pt-6">
      <div aria-hidden="true" className="years">
        {years.map((year) => (
          <span key={year} data-done={year <= now} />
        ))}
      </div>
      <p className="mt-2 text-base">Expected graduation in {to}</p>
    </div>
  );
}

export default function Education() {
  const { degree, college } = education;

  return (
    <Section id="education" title="Education">
      <div className="grid gap-5 md:grid-cols-[1.75fr_1fr]">
        <article className="panel contact reveal flex flex-col p-5 md:p-7">
          <div className="flex flex-wrap items-start gap-4">
            <span className="row-icon text-blue-300">
              <GraduationCap className="size-6" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1 basis-56">
              <h3 className="text-xl">{degree.title}</h3>
              <p className="font-medium text-blue-300">{degree.school}</p>
              <p className="text-base text-slate-400">{degree.period}</p>
            </div>
            <p className="cgpa">
              <span className="text-base text-slate-300">CGPA</span> <strong>{degree.cgpa}</strong>
            </p>
          </div>
          <ul aria-label="Courses" className="mt-5 flex flex-wrap gap-2">
            {degree.courses.map((course) => (
              <li key={course} className="chip">
                {course}
              </li>
            ))}
          </ul>
          <Years from={degree.start} to={degree.graduation} />
        </article>
        <article className="panel reveal p-5 md:p-7">
          <span className="row-icon text-purple-400">
            <School className="size-5" aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-lg">{college.title}</h3>
          <p className="mt-1 font-medium text-blue-300">{college.school}</p>
          <p className="text-base text-slate-400">{college.period}</p>
        </article>
      </div>
    </Section>
  );
}
