'use client';

import { useState } from 'react';

const documents = ['Passport', 'Photo', 'Work contract'];
const fields = [
  { label: 'Full name', needs: 'Passport' },
  { label: 'Passport number', needs: 'Passport' },
  { label: 'Portrait', needs: 'Photo' },
  { label: 'Employer', needs: 'Work contract' },
];

export default function ToriiDemo() {
  const [added, setAdded] = useState<string[]>(['Passport']);
  const missing = documents.filter((name) => !added.includes(name));
  const toggle = (name: string) =>
    setAdded(added.includes(name) ? added.filter((other) => other !== name) : [...added, name]);

  return (
    <div className="flex h-full flex-col gap-5 bg-tint p-5 sm:p-6">
      <fieldset>
        <legend className="font-medium">Add documents</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {documents.map((name) => (
            <label
              key={name}
              className="chip cursor-pointer gap-2 border-line bg-white has-checked:border-accent has-checked:bg-accent has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input type="checkbox" className="sr-only" checked={added.includes(name)} onChange={() => toggle(name)} />
              <span aria-hidden="true">{added.includes(name) ? '✓' : '+'}</span>
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <dl className="grid grow rounded-lg border border-line bg-white px-4 py-1 text-base">
        {fields.map(({ label, needs }) => (
          <div key={label} className="flex items-center justify-between gap-4 border-b border-line py-2 last:border-0">
            <dt>{label}</dt>
            <dd className={added.includes(needs) ? 'font-medium text-accent' : 'text-muted'}>
              {added.includes(needs) ? 'Filled' : 'Waiting'}
            </dd>
          </div>
        ))}
      </dl>
      <p role="status" className="font-medium">
        {missing.length ? `Still needed: ${missing.join(', ').toLowerCase()}` : 'Everything is here. The form is ready.'}
      </p>
    </div>
  );
}
