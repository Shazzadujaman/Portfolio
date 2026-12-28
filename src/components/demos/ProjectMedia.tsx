'use client';

import { useState } from 'react';
import Image from 'next/image';
import MeetingDemo from './MeetingDemo';
import NoruvaDemo from './NoruvaDemo';
import PbaasDemo from './PbaasDemo';
import RevforgeDemo from './RevforgeDemo';
import ToriiDemo from './ToriiDemo';

// `bar` matches the bar with the project name to the background of its demo.
const demos: Record<string, { Demo: React.ComponentType; bar: string }> = {
  'noruva-ai': { Demo: NoruvaDemo, bar: 'border-white/15 bg-forest text-white' },
  torii: { Demo: ToriiDemo, bar: 'border-line bg-tint' },
  'revforge-os': { Demo: RevforgeDemo, bar: 'border-line bg-tint' },
  pbaas: { Demo: PbaasDemo, bar: 'border-white/20 bg-accent text-white' },
  'meeting-ai': { Demo: MeetingDemo, bar: 'border-line bg-tint' },
};

/** The demo under a bar with the project name, or the real screenshot plus the demo once its file exists. */
export default function ProjectMedia({ slug, name, screenshot }: { slug: string; name: string; screenshot: string | null }) {
  const [view, setView] = useState<'screenshot' | 'demo'>(screenshot ? 'screenshot' : 'demo');
  const { Demo, bar } = demos[slug];

  return (
    <div className="flex h-full flex-col">
      {screenshot ? (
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
      ) : (
        <p className={`flex min-h-12 items-center border-b px-5 text-base font-medium sm:px-6 ${bar}`}>{name} demo</p>
      )}
      {view === 'screenshot' && screenshot ? (
        <div className="relative aspect-video grow bg-tint">
          <Image
            src={screenshot}
            alt={`Screenshot of ${name}`}
            fill
            sizes="(max-width: 768px) 100vw, 620px"
            className="object-cover object-top-left"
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
