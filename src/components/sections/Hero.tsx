import { Fragment } from 'react';
import Image from 'next/image';
import { hero, person } from '@/lib/data';
import { findImage, resumeUrl } from '@/lib/assets';

const photoFrame = 'aspect-[4/5] w-44 shrink-0 rounded-lg md:w-72';

function Photo() {
  const src = findImage('images/profile');

  if (src) {
    return (
      <Image
        src={src}
        alt={person.name}
        width={576}
        height={720}
        sizes="(max-width: 768px) 176px, 288px"
        className={`${photoFrame} object-cover object-top`}
        preload
      />
    );
  }

  // Reserves the space while working locally. Never shown on the live site.
  if (process.env.NODE_ENV === 'development') {
    return (
      <div className={`${photoFrame} flex items-end bg-neutral-200 p-4 text-base leading-snug text-neutral-700`}>
        Office photo goes here
      </div>
    );
  }

  return null;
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
