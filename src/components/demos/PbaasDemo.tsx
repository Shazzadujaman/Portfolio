'use client';

import { useState } from 'react';

const max = 12;

export default function PbaasDemo() {
  const [weeks, setWeeks] = useState(5);

  return (
    <div className="on-dark flex h-full flex-col gap-5 bg-accent p-5 text-white sm:p-6">
      <p className="font-medium">
        1 uploaded video, {weeks} {weeks === 1 ? 'week' : 'weeks'} of posts
      </p>
      <div className="grid grow grid-cols-4 gap-2" aria-hidden="true">
        {Array.from({ length: max }, (_, index) => (
          <span
            key={index}
            className={`flex min-h-12 items-center justify-center rounded-md text-base transition-colors duration-200 ${
              index < weeks ? 'bg-white text-accent' : 'border border-white/30 text-transparent'
            }`}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
              <path d="M7 4.5v15l12-7.5z" />
            </svg>
          </span>
        ))}
      </div>
      <label className="block">
        <span className="block">Drag to choose the number of weeks</span>
        <input
          type="range"
          min={1}
          max={max}
          value={weeks}
          onChange={(event) => setWeeks(Number(event.target.value))}
          aria-valuetext={`${weeks} weeks`}
          className="mt-1 h-11 w-full cursor-pointer accent-amber"
        />
      </label>
    </div>
  );
}
