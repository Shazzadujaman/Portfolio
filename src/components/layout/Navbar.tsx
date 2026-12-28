'use client';

import { useState } from 'react';
import Link from 'next/link';
import { navLinks, person } from '@/lib/data';

export default function Navbar({ resumeUrl }: { resumeUrl: string | null }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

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
                <Link href={link.href} onClick={close} className="flex min-h-11 items-center hover:text-accent">
                  {link.name}
                </Link>
              </li>
            ))}
            {resumeUrl && (
              <li>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex min-h-11 items-center hover:text-accent"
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
