'use client';

import { useRef, useState } from 'react';
import { resourceNames, resources, type ResourceName } from '@/lib/api';
import { siteUrl } from '@/lib/data';
import CopyButton from '@/components/ui/CopyButton';

type Result = { body: unknown; status: string; failed?: boolean };

async function request(name: ResourceName): Promise<Result> {
  const started = performance.now();
  try {
    const response = await fetch(`/api/${name}`);
    if (!response.ok) throw new Error(String(response.status));
    const body = await response.json();
    return { body, status: `200 OK in ${Math.max(1, Math.round(performance.now() - started))} ms` };
  } catch {
    return { body: null, status: 'The request failed. Check your connection and try again.', failed: true };
  }
}

/** Colors keys and strings in formatted JSON. */
function Json({ value }: { value: unknown }) {
  const parts = JSON.stringify(value, null, 2).split(/("(?:[^"\\]|\\.)*"(?:\s*:)?)/);
  return parts.map((part, index) => {
    if (!part.startsWith('"')) return <span key={index}>{part}</span>;
    return (
      <span key={index} className={part.endsWith(':') ? 'text-mint' : 'text-amber'}>
        {part}
      </span>
    );
  });
}

export default function ApiConsole() {
  const [active, setActive] = useState<ResourceName>('me');
  const latest = useRef<ResourceName>('me');
  const [result, setResult] = useState<Result>({ body: resources.me, status: 'Pick an endpoint to send a request' });

  const send = async (name: ResourceName) => {
    setActive(name);
    latest.current = name;
    const next = await request(name);
    // A slower, earlier request must not replace the newest one.
    if (latest.current === name) setResult(next);
  };

  return (
    <div className="min-w-0">
      <h2 className="text-title font-semibold leading-tight">This site has an API. Try it.</h2>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Endpoints">
        {resourceNames.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === active}
            onClick={() => send(name)}
            className={`chip font-mono ${name === active ? 'border-white bg-white text-forest' : 'border-white/40 hover:border-white'}`}
          >
            /{name}
          </button>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-xl bg-black/30">
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 border-b border-white/15 px-4 py-1 text-base">
          <p className="font-mono">GET /api/{active}</p>
          <p role="status" className={result.failed ? 'text-amber' : 'text-mint'}>
            {result.status}
          </p>
        </div>
        <pre
          tabIndex={0}
          aria-label="Response"
          className="h-[23.5rem] overflow-auto whitespace-pre-wrap p-4 font-mono text-[0.9375rem] leading-relaxed [overflow-wrap:anywhere]"
        >
          {result.body !== null && <Json value={result.body} />}
        </pre>
      </div>
      <CopyButton
        key={active}
        text={`curl ${siteUrl}/api/${active}`}
        label="Copy as curl"
        className="mt-2 min-h-11 underline underline-offset-4 hover:text-amber"
      />
    </div>
  );
}
