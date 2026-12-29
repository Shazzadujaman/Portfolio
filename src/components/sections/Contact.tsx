import { Fragment } from 'react';
import { Download, FileText, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/ui/ContactForm';
import CopyButton from '@/components/ui/CopyButton';
import { LinkedinIcon } from '@/components/ui/Icons';
import Section from '@/components/ui/Section';
import { personalInfo } from '@/lib/data';

const details = [
  {
    label: 'Email me directly',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: <Mail className="size-5 text-blue-400" aria-hidden="true" />,
    copy: true,
  },
  {
    label: 'Connect on LinkedIn',
    value: personalInfo.name,
    href: personalInfo.linkedin,
    icon: <LinkedinIcon className="size-5 text-purple-400" />,
  },
  {
    label: 'Call my number',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    icon: <Phone className="size-5 text-amber-300" aria-hidden="true" />,
  },
  {
    label: 'Current location',
    value: personalInfo.location,
    icon: <MapPin className="size-5 text-emerald-400" aria-hidden="true" />,
  },
];

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Let’s Build Something Together"
      intro="Feel free to send me a message or download my resume."
      centered
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[1fr_1.2fr] lg:gap-8">
        <div className="flex flex-col">
          <h3 className="text-xl">Let’s connect!</h3>
          <p className="mt-1.5 text-base leading-normal">
            Whether you want to talk about software engineering, AI features or competitive programming, my inbox is always
            open.
          </p>
          <ul className="mt-3.5 mb-2 grid gap-2">
            {details.map(({ label, value, href, icon, copy }) => (
              <li key={label} className="panel detail reveal">
                <span className="row-icon">{icon}</span>
                <div className="min-w-0 grow">
                  <p className="text-sm text-slate-400">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="detail-link"
                      {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      {/* A narrow screen may break an address after the @, not in the middle of a word */}
                      {value.split(/(?<=@)/).map((part, index) => (
                        <Fragment key={part}>
                          {index > 0 && <wbr />}
                          {part}
                        </Fragment>
                      ))}
                    </a>
                  ) : (
                    <p className="font-semibold text-white">{value}</p>
                  )}
                </div>
                {copy && <CopyButton text={value} />}
              </li>
            ))}
          </ul>
          <div className="panel contact reveal mt-auto p-4">
            <h3 className="text-base">Looking for my CV?</h3>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <a href={personalInfo.resumeUrl} download aria-label="Download resume" className="button button-primary button-small cv-button">
                <Download className="size-4.5" aria-hidden="true" />
                Download
              </a>
              <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="View resume" className="button button-small cv-button">
                <FileText className="size-4.5" aria-hidden="true" />
                View
              </a>
            </div>
          </div>
        </div>
        <ContactForm email={personalInfo.email} />
      </div>
    </Section>
  );
}
