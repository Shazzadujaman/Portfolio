import { Fragment } from 'react';
import Image from 'next/image';
import { hero, person, proof } from '@/lib/data';
import { findImage, resumeUrl } from '@/lib/assets';
import ApiConsole from './ApiConsole';

export default function Hero() {
  const photo = findImage('shazzadujaman-photo');
  const links = [
    { name: 'GitHub', href: person.github },
    { name: 'LinkedIn', href: person.linkedin },
    ...(resumeUrl ? [{ name: 'Resume', href: resumeUrl }] : []),
  ];
  const columns = 'mx-auto grid max-w-page px-5 md:grid-cols-[1fr_17rem] md:gap-x-10 md:px-8 lg:grid-cols-[1fr_26rem] lg:gap-x-16';

  return (
    <section id="top">
      <div className={`${columns} items-end gap-y-8 pt-10 md:pt-14`}>
        <div className="md:pb-14">
          <h1 className="text-[2.75rem] font-semibold leading-[1.04] tracking-tight md:text-[3.25rem] lg:text-[4.5rem]">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed md:text-xl md:leading-relaxed">{hero.intro}</p>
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
        {photo && (
          // Hangs over the edge of the green band below.
          <Image
            src={photo}
            alt={`${person.name} in an office`}
            width={768}
            height={960}
            sizes="(max-width: 768px) 100vw, 416px"
            className="relative -mb-16 aspect-[4/5] w-full rounded-xl object-cover md:-mb-20 lg:aspect-[3/4]"
            preload
          />
        )}
      </div>
      <div className="on-dark bg-forest text-white">
        <div className={`${columns} gap-y-10 pb-12 md:pb-16 ${photo ? 'pt-28' : 'pt-12'} md:pt-14`}>
          <ApiConsole />
          <ul aria-label="At a glance" className={`divide-y divide-white/20 self-start ${photo ? 'md:mt-16' : ''}`}>
            {proof.map((item) => (
              <li key={item} className="py-3.5 text-lg leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
