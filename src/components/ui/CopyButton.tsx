'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';

const messages = {
  ready: 'Copy email',
  copied: 'Copied',
  blocked: 'Copying is blocked, select the text',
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
    <button type="button" onClick={copy} className="button min-w-40">
      <Icon className="size-4.5" aria-hidden="true" />
      <span aria-live="polite">{messages[state]}</span>
    </button>
  );
}
