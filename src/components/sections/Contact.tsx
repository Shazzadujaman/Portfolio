import { person } from '@/lib/data';
import { resumeUrl } from '@/lib/assets';
import Section from '@/components/ui/Section';

export default function Contact() {
  const rows = [
    { label: 'Email', text: person.email, href: `mailto:${person.email}` },
    { label: 'LinkedIn', text: 'shazzadujaman-hemal', href: person.linkedin },
    { label: 'GitHub', text: 'Shazzadujaman', href: person.github },
    ...(resumeUrl ? [{ label: 'Resume', text: 'Open PDF', href: resumeUrl }] : []),
  ];

  return (
    <Section id="contact" title="Contact">
      {/* Pulled up so the first 44px row lines up with the heading. */}
      <dl className="-mt-2">
        {rows.map(({ label, text, href }) => (
          <div key={label} className="grid grid-cols-[5.5rem_1fr] items-center gap-x-4 sm:grid-cols-[7.5rem_1fr] sm:gap-x-6">
            <dt className="text-muted">{label}</dt>
            <dd className="min-w-0">
              <a
                href={href}
                className="link break-all"
                {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {text}
              </a>
            </dd>
          </div>
        ))}
        <div className="grid min-h-11 grid-cols-[5.5rem_1fr] items-center gap-x-4 sm:grid-cols-[7.5rem_1fr] sm:gap-x-6">
          <dt className="text-muted">Location</dt>
          <dd>{person.location}</dd>
        </div>
      </dl>
    </Section>
  );
}
