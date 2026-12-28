'use client';

import { useState } from 'react';

const questions = [
  {
    ask: 'What do you work on?',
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

export default function MeetingDemo() {
  const [active, setActive] = useState(0);
  const { source, answer } = questions[active];

  return (
    <div className="flex h-full flex-col gap-5 bg-tint p-5 sm:p-6">
      <div>
        <p className="font-medium">They ask</p>
        <div className="mt-2 flex flex-col gap-2">
          {questions.map(({ ask }, index) => (
            <button
              key={ask}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`chip justify-start ${index === active ? 'border-accent bg-accent text-white' : 'border-line bg-white hover:border-accent'}`}
            >
              {ask}
            </button>
          ))}
        </div>
      </div>
      <div role="status" className="grow rounded-lg border border-line bg-white p-4">
        <p className="text-base text-muted">Found in: {source}</p>
        <p className="mt-1 min-h-14">{answer}</p>
      </div>
    </div>
  );
}
