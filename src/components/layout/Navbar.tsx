'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { navLinks, person } from '@/lib/data';

export default function Navbar({ resumeUrl }: { resumeUrl: string | null }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const close = () => setOpen(false);

  // Marks the section crossing the upper part of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setCurrent((previous) => (isIntersecting ? target.id : previous === target.id ? '' : previous));
        }
      },
      { rootMargin: '-25% 0px -70% 0px' },
    );
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="sticky top-0 z-10 border-b border-line bg-paper"
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between px-5 md:px-8">
        <Link href="/" onClick={close} className="flex min-h-14 items-center font-semibold md:min-h-16">
          {person.name}
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
          className="-mr-3 min-h-11 px-3 font-medium text-accent md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} w-full pb-3 md:block md:w-auto md:pb-0`}
        >
          <ul className="flex flex-col md:flex-row md:gap-7">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={link.href === `/#${current}` ? 'location' : undefined}
                  className="flex min-h-11 items-center border-b-2 border-transparent transition-colors hover:text-accent aria-[current]:font-medium aria-[current]:text-accent md:min-h-16 md:aria-[current]:border-accent"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            {resumeUrl && (
              <li className="md:flex md:items-center md:pb-0.5">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex min-h-11 items-center transition-colors hover:text-accent md:rounded-md md:border md:border-ink md:px-4 md:hover:border-accent"
                >
                  Resume
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
