import { education, leadership } from '@/lib/data';
import EntryDetails from '@/components/ui/EntryDetails';

const columns = [
  { id: 'education', title: 'Education', entries: education },
  { id: 'leadership', title: 'Leadership', entries: leadership },
];

/** Education and leadership share a row, since both are short. */
export default function Background() {
  return (
    <div className="border-t border-line py-10 md:py-14">
      <div className="mx-auto grid max-w-page gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        {columns.map(({ id, title, entries }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="text-title font-semibold leading-tight">
              {title}
            </h2>
            <div className="mt-5 space-y-6">
              {entries.map((entry) => (
                <EntryDetails key={entry.title} entry={entry} small />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
