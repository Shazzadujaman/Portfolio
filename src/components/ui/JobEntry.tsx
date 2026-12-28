import type { Job } from '@/lib/data';

export default function JobEntry({ job, small = false }: { job: Job; small?: boolean }) {
  return (
    <article className={small ? 'text-base' : undefined}>
      <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className={`font-semibold leading-snug ${small ? 'text-[1.0625rem]' : 'text-item'}`}>{job.role}</h3>
        <p className="shrink-0 text-muted">{job.period}</p>
      </div>
      <p className="text-muted">
        {job.organization}, {job.place}
      </p>
      {job.summary && <p className={`max-w-prose ${small ? 'mt-1' : 'mt-3'}`}>{job.summary}</p>}
      {job.points.length > 0 && (
        <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 marker:text-muted">
          {job.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
