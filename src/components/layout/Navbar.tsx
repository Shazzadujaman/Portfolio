'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { FileText, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Icons';
import { navLinks, personalInfo } from '@/lib/data';

/** The id of the section being read. Empty on the first screen. */
function useCurrentSection(pathname: string) {
  const [section, setSection] = useState('');
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    // One section at a time crosses a thin line in the upper part of the screen
    const reading = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setSection(current.target.id);
      },
      { rootMargin: '-30% 0px -69% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((element) => reading.observe(element));

    // Contact, the last section, is too short to reach that line, so the footer marks it
    const end = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), { threshold: 0.6 });
    const footer = document.querySelector('footer');
    if (footer && document.getElementById('contact')) end.observe(footer);

    return () => {
      reading.disconnect();
      end.disconnect();
    };
  }, [pathname]);

  return atEnd ? 'contact' : section;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const current = useCurrentSection(pathname);

  // On the home page the links scroll. From any other page they lead back to it.
  const isHome = pathname === '/';
  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  // Escape or a tap outside closes the phone menu
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus({ preventScroll: true });
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menu.current?.contains(target) && !menuButton.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const resume = (
    <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="button button-small">
      <FileText className="size-4.5" aria-hidden="true" />
      Resume
    </a>
  );

  return (
    <header className={`site-header ${open ? 'menu-open' : ''}`}>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href={isHome ? '#top' : '/'} className="flex min-h-11 items-center gap-2.5 text-lg font-bold tracking-tight text-white">
          <Logo className="size-8" />
          {personalInfo.shortName}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={sectionHref(link.id)}
              aria-current={current === link.id ? 'true' : undefined}
              className="nav-link"
            >
              {link.name}
            </a>
          ))}
          {resume}
        </nav>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="icon-link lg:hidden"
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      <nav ref={menu} id="menu" aria-label="Main" className="mobile-menu lg:hidden">
        <div className="wrap grid gap-1 pt-2 pb-5">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={sectionHref(link.id)}
              onClick={() => setOpen(false)}
              aria-current={current === link.id ? 'true' : undefined}
              className="mobile-link"
            >
              {link.name}
            </a>
          ))}
          <div className="mt-2 grid">{resume}</div>
        </div>
      </nav>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
