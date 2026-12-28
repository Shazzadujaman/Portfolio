'use client';

import { useState } from 'react';

const start = 10000;
const amounts = [500, 1500, 4000];
const money = (value: number) => `BDT ${value.toLocaleString('en-US')}`;

export default function BankDemo() {
  const [sent, setSent] = useState<number[]>([]);
  const [amount, setAmount] = useState(amounts[0]);
  const [code, setCode] = useState<string | null>(null);
  const balance = start - sent.reduce((total, value) => total + value, 0);
  const canSend = amount <= balance;

  const requestCode = () => setCode(String(Math.floor(1000 + Math.random() * 9000)));
  const confirm = () => {
    setSent([amount, ...sent]);
    setCode(null);
  };
  const reset = () => {
    setSent([]);
    setCode(null);
  };

  return (
    <div className="on-dark grid h-full gap-6 bg-forest p-5 text-white sm:p-7 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-mint">Balance</p>
          <p className="text-3xl font-semibold tabular-nums">{money(balance)}</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Amount to transfer">
          {amounts.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === amount}
              disabled={code !== null}
              onClick={() => setAmount(value)}
              className={`chip tabular-nums disabled:cursor-not-allowed ${value === amount ? 'bg-white text-forest' : 'border-white/40 enabled:hover:border-white'}`}
            >
              {value.toLocaleString('en-US')}
            </button>
          ))}
        </div>
        <div role="status" className="min-h-14">
          {code
            ? `Email received. Your one-time code is ${code}.`
            : canSend
              ? 'Pick an amount. Nothing moves until the emailed code is confirmed.'
              : 'Not enough balance for this transfer.'}
        </div>
        {code ? (
          <button type="button" onClick={confirm} className="chip w-fit border-amber bg-amber font-medium text-ink">
            Confirm with {code}
          </button>
        ) : (
          <button
            type="button"
            onClick={requestCode}
            disabled={!canSend}
            className="chip w-fit border-white bg-white font-medium text-forest disabled:cursor-not-allowed disabled:opacity-50"
          >
            Transfer {money(amount)}
          </button>
        )}
      </div>
      <div className="flex min-h-44 flex-col rounded-lg bg-white/10 p-4">
        <div className="flex min-h-11 items-center justify-between">
          <p className="font-medium">Transactions</p>
          {sent.length > 0 && (
            <button type="button" onClick={reset} className="min-h-11 px-2 text-base underline underline-offset-4">
              Reset
            </button>
          )}
        </div>
        {sent.length === 0 ? (
          <p className="text-mint">None yet. Make a transfer to see it recorded.</p>
        ) : (
          <ul className="text-base">
            {sent.slice(0, 4).map((value, index) => (
              <li key={sent.length - index} className="flex justify-between border-b border-white/15 py-1.5 last:border-0">
                <span>Transfer {sent.length - index}</span>
                <span className="tabular-nums">−{money(value)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
