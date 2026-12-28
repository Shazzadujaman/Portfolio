'use client';

import { useState } from 'react';

export default function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [message, setMessage] = useState(label);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage('Copied');
    } catch {
      setMessage('Copying is blocked. Select the text instead.');
    }
    setTimeout(() => setMessage(label), 2500);
  };

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{message}</span>
    </button>
  );
}
