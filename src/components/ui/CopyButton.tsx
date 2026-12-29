'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';

const messages = {
  ready: 'Copy',
  copied: 'Copied',
  blocked: 'Blocked',
};

export default function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<keyof typeof messages>('ready');

  useEffect(() => {
    if (state === 'ready') return;
    const timer = setTimeout(() => setState('ready'), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('blocked');
    }
  };

  const Icon = state === 'copied' ? Check : Copy;

  return (
    <button type="button" onClick={copy} aria-label={state === 'ready' ? 'Copy email' : undefined} className="button button-small copy-button">
      <Icon className="size-4.5" aria-hidden="true" />
      <span aria-live="polite" className="max-lg:sr-only">{messages[state]}</span>
    </button>
  );
}
