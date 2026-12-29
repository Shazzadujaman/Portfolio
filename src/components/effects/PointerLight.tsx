'use client';

import { useEffect, useRef } from 'react';

/** A soft light behind the page that follows the mouse. CSS hides it on touch screens and with reduced motion. */
export default function PointerLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || getComputedStyle(element).display === 'none') return;

    let frame = 0;
    const follow = ({ clientX, clientY }: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.transform = `translate(${clientX}px, ${clientY}px)`;
        element.style.opacity = '1';
      });
    };
    window.addEventListener('pointermove', follow, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', follow);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="pointer-light" />;
}
