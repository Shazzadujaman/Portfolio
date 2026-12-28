import { person } from '@/lib/data';
import CopyButton from '@/components/ui/CopyButton';

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark bg-forest py-14 text-white md:py-20">
      <div className="mx-auto max-w-page px-5 md:px-8">
        <h2 id="contact-title" className="text-title font-semibold leading-tight">
          Contact
        </h2>
        <a
          href={`mailto:${person.email}`}
          className="mt-4 block w-fit py-2 text-[1.4375rem] font-semibold leading-tight tracking-tight underline decoration-white/40 decoration-2 underline-offset-8 transition-colors hover:decoration-amber sm:text-4xl lg:text-6xl"
        >
          {person.email}
        </a>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
          <CopyButton
            text={person.email}
            label="Copy email"
            className="button border-white bg-white text-forest hover:border-amber hover:bg-amber hover:text-ink"
          />
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center underline underline-offset-4 hover:text-amber">
            LinkedIn
          </a>
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center underline underline-offset-4 hover:text-amber">
            GitHub
          </a>
          <p className="text-mint">{person.location}</p>
        </div>
      </div>
    </section>
  );
}
