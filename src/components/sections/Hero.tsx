import { Fragment } from 'react';
import Image from 'next/image';
import { hero, person } from '@/lib/data';
import { findImage, resumeUrl } from '@/lib/assets';

function Photo() {
  const src = findImage('shazzadujaman-photo');
  if (!src) return null;

  return (
    <Image
      src={src}
      alt={person.name}
      width={576}
      height={720}
      sizes="(max-width: 768px) 176px, 288px"
      className="aspect-[4/5] w-44 shrink-0 rounded-lg object-cover object-top md:w-72"
      preload
    />
  );
}

export default function Hero() {
  const links = [
    { name: 'GitHub', href: person.github },
    { name: 'LinkedIn', href: person.linkedin },
    ...(resumeUrl ? [{ name: 'Resume', href: resumeUrl }] : []),
  ];

  return (
    <section
      id="top"
      className="mx-auto flex max-w-page flex-col-reverse gap-7 px-5 py-8 md:flex-row md:items-center md:justify-between md:gap-12 md:px-8 md:py-12"
    >
      <div className="max-w-xl">
        <h1 className="text-[2.125rem] font-semibold leading-[1.12] tracking-tight md:text-[2.75rem]">{hero.headline}</h1>
        <p className="mt-5 leading-relaxed md:text-item md:leading-relaxed">{hero.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="button button-primary">
            See projects
          </a>
          <a href={`mailto:${person.email}`} className="button">
            Email me
          </a>
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-x-3">
          {links.map((link, index) => (
            <Fragment key={link.name}>
              {index > 0 && <span aria-hidden="true">·</span>}
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                {link.name}
              </a>
            </Fragment>
          ))}
        </p>
      </div>
      <Photo />
    </section>
  );
}
