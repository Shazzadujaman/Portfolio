'use client';

import { useState } from 'react';
import { useSteps } from './useSteps';

const bars = [38, 62, 90, 54, 100, 70, 44, 82, 58, 96, 48, 74, 36, 66, 88, 50];
const path = ['Speech', 'WebSocket', 'FastAPI', 'AI', 'Answer'];
// The answers come from the sections of this page named in `source`.
const questions = [
  {
    ask: 'What do you do?',
    source: 'Experience',
    answer: 'Mostly the backend at NoruvaLabs: APIs, databases and AI features.',
  },
  {
    ask: 'Which databases do you use?',
    source: 'Skills',
    answer: 'PostgreSQL and Redis, with SQLAlchemy or Prisma on top.',
  },
  {
    ask: 'When do you graduate?',
    source: 'Education',
    answer: 'I expect to finish my BSc at Islamic University in 2027.',
  },
];

export default function NoruvaDemo() {
  const { ref, step, run, done } = useSteps(path.length, 600);
  const [active, setActive] = useState(0);
  const { ask, source, answer } = questions[active];
  const listening = step < 2;

  return (
    <div ref={ref} className="on-dark flex h-full flex-col justify-between gap-5 bg-forest p-5 text-white sm:p-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Ask a question">
        {questions.map((question, index) => (
          <button
            key={question.ask}
            type="button"
            aria-pressed={index === active}
            onClick={() => {
              setActive(index);
              run();
            }}
            className={`chip ${index === active ? 'border-white bg-white text-forest' : 'border-white/40 hover:border-white'}`}
          >
            {question.ask}
          </button>
        ))}
      </div>

      <div className="flex h-12 items-center gap-1.5" aria-hidden="true">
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

      <div className="min-h-48 space-y-3 sm:min-h-36" role="status">
        <p className={`ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-accent px-4 py-2 transition-opacity duration-300 ${step >= 1 ? '' : 'opacity-0'}`}>
          {ask}
        </p>
        <p className={`w-fit max-w-[90%] rounded-xl rounded-bl-sm bg-white px-4 py-2 text-ink transition-opacity duration-300 ${done ? '' : 'opacity-0'}`}>
          {answer} <span className="block text-base text-muted">Found in: {source}</span>
        </p>
      </div>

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
    </div>
  );
}
