'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Plays a demo as numbered steps, once, when it scrolls into view. It renders the last
 * step on the server and for people who prefer reduced motion, so nothing is ever hidden.
 */
export function useSteps(last: number, stepMs = 900) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const [step, setStep] = useState(last);

  const run = useCallback(() => {
    clearInterval(timer.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(last);
      return;
    }
    let next = 0;
    setStep(0);
    timer.current = setInterval(() => {
      next += 1;
      setStep(next);
      if (next >= last) clearInterval(timer.current);
    }, stepMs);
  }, [last, stepMs]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearInterval(timer.current);
    };
  }, [run]);

  return { ref, step, run, done: step >= last };
}
