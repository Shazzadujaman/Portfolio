'use client';

import { useSteps } from './useSteps';

const leads = [
  { email: 'hello@bakery.example', valid: true },
  { email: 'old@studio.example', valid: false },
  { email: 'sales@tools.example', valid: true },
  { email: 'info@closed.example', valid: false },
];

export default function RevforgeDemo() {
  // Each lead is checked in turn, then the verified ones are sent together.
  const { ref, step, run, done } = useSteps(leads.length + 1, 700);

  return (
    <div ref={ref} className="flex h-full flex-col gap-5 bg-tint p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <p className="font-medium">Verification gate</p>
        <button type="button" onClick={run} className="chip border-accent bg-white text-accent hover:bg-accent hover:text-white">
          Run again
        </button>
      </div>
      <ul className="grid grow rounded-lg border border-line bg-white px-4 py-1 text-base">
        {leads.map(({ email, valid }, index) => {
          const checked = step > index;
          const status = !checked ? 'Found' : !valid ? 'Blocked' : done ? 'Sent' : 'Verified';
          return (
            <li key={email} className="flex items-center justify-between gap-3 border-b border-line py-2 last:border-0">
              <span className={`min-w-0 transition-colors duration-300 ${checked && !valid ? 'text-muted line-through' : ''}`}>
                {email.split('@')[0]}
                <wbr />@{email.split('@')[1]}
              </span>
              <span
                className={`w-20 shrink-0 rounded px-2 py-0.5 text-center transition-colors duration-300 ${
                  !checked ? 'text-muted' : valid ? 'bg-accent text-white' : 'bg-amber text-ink'
                }`}
              >
                {status}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="font-medium">{done ? 'Only verified addresses get an email.' : 'Checking each address…'}</p>
    </div>
  );
}
