'use client';

import { type PointerEvent, type ReactNode, useRef } from 'react';

/** Tells the CSS where the mouse is (-0.5 to 0.5), so the content can lean a little towards it. */
export default function Tilt({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const lean = (x: number, y: number) => {
    ref.current?.style.setProperty('--x', x.toFixed(3));
    ref.current?.style.setProperty('--y', y.toFixed(3));
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    lean((event.clientX - box.left) / box.width - 0.5, (event.clientY - box.top) / box.height - 0.5);
  };

  return (
    <div ref={ref} className={className} onPointerMove={onMove} onPointerLeave={() => lean(0, 0)}>
      {children}
    </div>
  );
}
