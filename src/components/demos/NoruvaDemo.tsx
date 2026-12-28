'use client';

import { useSteps } from './useSteps';

const bars = [38, 62, 90, 54, 100, 70, 44, 82, 58, 96, 48, 74, 36, 66, 88, 50];
const path = ['Speech', 'WebSocket', 'FastAPI', 'AI', 'Answer'];

export default function NoruvaDemo() {
  const { ref, step, run, done } = useSteps(5, 850);
  const listening = step < 2;

  return (
    <div ref={ref} className="on-dark flex h-full flex-col justify-between gap-6 bg-forest p-5 text-white sm:p-7">
      <div className="flex h-14 items-center gap-1.5" aria-hidden="true">
        {bars.map((height, index) => (
          <span
            key={index}
            className={`w-1.5 rounded-full ${listening ? 'bg-amber' : 'bg-mint/50'}`}
            style={{
              height: `${height}%`,
              animation: listening ? `voice 420ms ${index * 45}ms ease-in-out infinite alternate` : undefined,
              transform: listening ? undefined : 'scaleY(0.35)',
              transition: 'transform 300ms, background-color 300ms',
            }}
          />
        ))}
      </div>

      <div className="min-h-44 space-y-3 sm:min-h-32">
        <p className={`ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-accent px-4 py-2.5 transition-opacity duration-300 ${step >= 1 ? '' : 'opacity-0'}`}>
          Who works on your backend?
        </p>
        <p className={`w-fit max-w-[85%] rounded-xl rounded-bl-sm bg-white px-4 py-2.5 text-ink transition-opacity duration-300 ${done ? '' : 'opacity-0'}`}>
          Shazzadujaman does: the APIs, the database and the AI features.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <ol className="flex flex-wrap gap-x-4 gap-y-1 text-base" aria-label="Path of one question">
          {path.map((name, index) => (
            <li
              key={name}
              className={`border-b-2 pb-0.5 transition-colors duration-300 ${step > index ? 'border-amber text-white' : 'border-white/20 text-mint/80'}`}
            >
              {name}
            </li>
          ))}
        </ol>
        <button type="button" onClick={run} className="chip hover:bg-white hover:text-forest">
          Ask again
        </button>
      </div>
    </div>
  );
}
