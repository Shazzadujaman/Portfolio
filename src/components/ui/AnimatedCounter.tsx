'use client';

import { useRef, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from 'framer-motion';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

interface AnimatedCounterProps {
  /** Target number to count up to */
  value: number;
  /** Digits after the decimal point */
  decimals?: number;
  /** Text appended after the number (e.g. "+" or "%") */
  suffix?: string;
  /** Descriptive label rendered below the number */
  label?: string;
  /** Animation duration in seconds */
  duration?: number;
  /** Additional CSS classes */
  className?: string;
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Animated counter that counts from 0 → `value` when it enters the viewport.
 *
 * Uses Framer Motion's `useMotionValue` + `animate` for a silky-smooth
 * spring animation, and `useInView` so it only triggers once on scroll.
 */
export default function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  label = '',
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  // Starts at the real number, so the page is correct before anyone scrolls
  const motionVal = useMotionValue(value);
  // Transform the float into a rounded string
  const rounded = useTransform(motionVal, (latest) => latest.toFixed(decimals));

  // Kick off the counting animation when the element scrolls into view
  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionVal, [0, value], {
      duration,
      ease: 'easeOut',
    });

    // Clean up on unmount
    return () => controls.stop();
  }, [isInView, value, duration, motionVal]);

  return (
    <div ref={ref} className={cn('text-center', className)}>
      {/* ── Animated number ──────────────────────────────────────────── */}
      <div className="flex items-baseline justify-center gap-0.5">
        <motion.span
          className={cn(
            'text-4xl md:text-5xl font-bold',
            'bg-gradient-to-r from-blue-400 to-purple-400',
            'bg-clip-text text-transparent'
          )}
        >
          {rounded}
        </motion.span>

        {/* Suffix ("+", "%", etc.) */}
        {suffix && (
          <span className="text-2xl md:text-3xl font-bold text-blue-400">
            {suffix}
          </span>
        )}
      </div>

      {/* ── Label ────────────────────────────────────────────────────── */}
      {label && <p className="mt-1 text-sm text-slate-400">{label}</p>}
    </div>
  );
}
