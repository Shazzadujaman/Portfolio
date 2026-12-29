'use client';

import { useState } from 'react';
import { CalendarDays, MailCheck, Search, Send, UserRound, Video } from 'lucide-react';
import type { Step } from '@/lib/data';

const icons = {
  search: Search,
  mail: MailCheck,
  send: Send,
  video: Video,
  avatar: UserRound,
  calendar: CalendarDays,
};

/** How a private product works. Choosing a step explains it and fills the line up to it. */
export default function Steps({ title, steps }: { title: string; steps: Step[] }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="stage flow">
      <ol aria-label={`How ${title} works`} className="flow-steps">
        {steps.map((step, index) => {
          const Icon = icons[step.icon];
          return (
            <li key={step.label} data-done={index <= current}>
              <button
                type="button"
                aria-pressed={index === current}
                className="flow-step"
                onClick={() => setCurrent(index)}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setCurrent(index)}
              >
                <span className="flow-icon">
                  <Icon className="size-6 md:size-7" aria-hidden="true" />
                </span>
                {step.label}
              </button>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="flow-text">
        {steps[current].text}
      </p>
    </div>
  );
}
