import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  centered?: boolean;
  children: ReactNode;
}

export default function Section({ id, title, intro, centered, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <div className="wrap">
        <div className={centered ? 'section-centered' : undefined}>
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          {intro && <p className="mt-2 text-slate-400">{intro}</p>}
        </div>
        <div className="mt-7 md:mt-9">{children}</div>
      </div>
    </section>
  );
}
