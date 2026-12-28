import { education, leadership } from '@/lib/data';
import JobEntry from '@/components/ui/JobEntry';

/** Education and leadership share a row, since both are short. */
export default function Background() {
  return (
    <div className="border-t border-line py-12 md:py-16">
      <div className="mx-auto grid max-w-page gap-12 px-5 md:grid-cols-[2fr_3fr] md:gap-14 md:px-8">
        <section id="education" aria-labelledby="education-title">
          <h2 id="education-title" className="text-title font-semibold leading-tight">
            Education
          </h2>
          <h3 className="mt-5 text-lg font-semibold leading-snug">{education.degree}</h3>
          <p className="text-muted">{education.school}</p>
          <p className="mt-2">
            {education.graduation}. {education.cgpa}.
          </p>
        </section>
        <section id="leadership" aria-labelledby="leadership-title">
          <h2 id="leadership-title" className="text-title font-semibold leading-tight">
            Leadership
          </h2>
          <div className="mt-5 space-y-6">
            {leadership.map((job) => (
              <JobEntry key={job.organization} job={job} small />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
