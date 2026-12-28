import type { Entry } from '@/lib/data';

export default function EntryDetails({ entry, small = false }: { entry: Entry; small?: boolean }) {
  return (
    <article>
      <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className={`font-semibold leading-snug ${small ? '' : 'text-item'}`}>{entry.title}</h3>
        <p className="shrink-0 text-base text-muted">{entry.period}</p>
      </div>
      <p className="text-muted">
        {entry.organization}, {entry.place}
      </p>
      {entry.summary && <p className={`max-w-prose ${small ? 'mt-1' : 'mt-3'}`}>{entry.summary}</p>}
      {entry.points && (
        <ul className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {entry.points.map(({ project, name, text }) => (
            <li key={project}>
              <a href={`#${project}`} className="link font-semibold">
                {name}
              </a>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
