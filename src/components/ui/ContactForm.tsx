'use client';

import { type FormEvent, useState } from 'react';
import { Send } from 'lucide-react';

/**
 * Opens the visitor's own email app with the message filled in. The site has no server, so it
 * cannot send by itself, and it never claims that it did.
 */
export default function ContactForm({ email }: { email: string }) {
  const [gmail, setGmail] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (name: string) => String(data.get(name) ?? '').trim();
    const subject = encodeURIComponent(get('subject') || `Message from ${get('name')}`);
    const body = encodeURIComponent(`${get('message')}\n\n${get('name')}\n${get('email')}`.replace(/\r?\n/g, '\r\n'));

    setGmail(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}&body=${body}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      method="dialog" // without scripts the button does nothing, instead of putting the message in the address bar
      onSubmit={submit}
      className="panel reveal flex flex-col gap-3 p-4 md:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
        <label className="field">
          Your name
          <input name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label className="field">
          Your email
          <input name="email" type="email" autoComplete="email" placeholder="name@example.com" required maxLength={120} />
        </label>
      </div>
      <label className="field">
        Subject
        <input name="subject" placeholder="What is it about?" maxLength={120} />
      </label>
      <label className="field grow">
        Message
        <textarea name="message" rows={3} placeholder="Write your message here" required maxLength={1000} className="grow" />
      </label>
      <button type="submit" className="button button-primary button-small">
        <Send className="size-4.5" aria-hidden="true" />
        Send message
      </button>
      <p aria-live="polite" className="text-sm leading-normal text-slate-400">
        {gmail ? (
          <>
            Your email app should open now, press send there. Nothing opened?{' '}
            <a href={gmail} target="_blank" rel="noopener noreferrer" className="text-link">
              Write it in Gmail
            </a>
          </>
        ) : (
          'Opens your email app with the message ready to send.'
        )}
      </p>
    </form>
  );
}
