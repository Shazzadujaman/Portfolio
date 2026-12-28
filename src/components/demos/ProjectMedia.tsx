'use client';

import { useState } from 'react';
import Image from 'next/image';
import BankDemo from './BankDemo';
import MeetingDemo from './MeetingDemo';
import NoruvaDemo from './NoruvaDemo';
import PbaasDemo from './PbaasDemo';
import RevforgeDemo from './RevforgeDemo';
import ToriiDemo from './ToriiDemo';

const demos: Record<string, React.ComponentType> = {
  'noruva-ai': NoruvaDemo,
  torii: ToriiDemo,
  'revforge-os': RevforgeDemo,
  pbaas: PbaasDemo,
  'meeting-ai': MeetingDemo,
  'bank-system': BankDemo,
};

/** The demo, plus the real screenshot once its file exists in public/projects. */
export default function ProjectMedia({ slug, name, screenshot }: { slug: string; name: string; screenshot: string | null }) {
  const [view, setView] = useState<'screenshot' | 'demo'>(screenshot ? 'screenshot' : 'demo');
  const Demo = demos[slug];

  return (
    <div className="flex h-full flex-col">
      {screenshot && (
        <div className="flex border-b border-line" role="group" aria-label={`${name} preview`}>
          {(['screenshot', 'demo'] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => setView(option)}
              className={`min-h-11 grow border-b-2 px-4 text-base ${view === option ? 'border-accent font-medium text-accent' : 'border-transparent text-muted hover:text-ink'}`}
            >
              {option === 'screenshot' ? 'Screenshot' : 'Try a demo'}
            </button>
          ))}
        </div>
      )}
      {view === 'screenshot' && screenshot ? (
        <div className="relative aspect-video grow bg-tint">
          <Image
            src={screenshot}
            alt={`Screenshot of ${name}`}
            fill
            sizes="(max-width: 768px) 100vw, 620px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className="grow">
          <Demo />
        </div>
      )}
    </div>
  );
}
