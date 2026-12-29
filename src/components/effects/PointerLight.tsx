'use client';

import { useEffect, useRef } from 'react';

/**
 * A soft light behind the page that follows the mouse, and the same light on the card under it.
 * CSS hides both on touch screens and with reduced motion.
 */
export default function PointerLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || getComputedStyle(element).display === 'none') return;

    let frame = 0;
    let lit: HTMLElement | null = null;
    const follow = ({ clientX, clientY, target }: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.transform = `translate(${clientX}px, ${clientY}px)`;
        element.style.opacity = '1';

        const card = target instanceof Element ? target.closest<HTMLElement>('.panel') : null;
        // Set here and not with :hover, so cards that only pass under a resting mouse while scrolling stay calm
        if (card !== lit) {
          lit?.removeAttribute('data-lit');
          card?.setAttribute('data-lit', '');
          lit = card;
        }
        if (!card) return;
        const box = card.getBoundingClientRect();
        card.style.setProperty('--light-x', `${Math.round(clientX - box.left)}px`);
        card.style.setProperty('--light-y', `${Math.round(clientY - box.top)}px`);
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
