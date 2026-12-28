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

  return (
    <section id="top">
      <div className="mx-auto grid max-w-page items-center gap-x-10 gap-y-8 px-5 pt-10 md:grid-cols-[1fr_17rem] md:px-8 md:pt-12 lg:grid-cols-[1fr_26rem] lg:gap-x-16">
        <div className="pb-2 md:pb-12">
          <h1 className="text-[2.625rem] font-semibold leading-[1.06] tracking-tight md:text-5xl lg:text-[4rem]">
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed md:text-xl md:leading-relaxed">{hero.intro}</p>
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
            className="relative -mb-12 aspect-[4/5] w-full self-end rounded-xl object-cover"
            preload
          />
        )}
      </div>
      <div className="on-dark bg-forest text-white">
        <div className={`mx-auto max-w-page px-5 pb-12 md:px-8 md:pb-14 ${photo ? 'pt-18 md:pt-22' : 'pt-10'}`}>
          <ul aria-label="At a glance" className="divide-y divide-white/20 border-b border-white/20 md:flex md:divide-x md:divide-y-0 md:pb-8">
            {proof.map((item) => (
              <li key={item} className="py-3.5 text-lg leading-snug md:px-6 md:py-1 md:first:pl-0 lg:px-9">
                {item}
              </li>
            ))}
          </ul>
          <ApiConsole />
        </div>
      </div>
    </section>
  );
}
