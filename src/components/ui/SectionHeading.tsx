'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

interface SectionHeadingProps {
  /** Main heading text */
  title: string;
  /** Supporting description */
  subtitle?: string;
  /** Small label displayed above the title */
  badge?: string;
  /** Text alignment */
  align?: 'left' | 'center';
  /** Additional CSS classes on the wrapper */
  className?: string;
}

// ─── Animation Variants ──────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12,
    },
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Reusable section heading with scroll-triggered entrance animation.
 *
 * Features:
 * - Animated gradient text on the title (blue → purple)
 * - Staggered fade-in + slide-up for badge → title → subtitle
 * - Intersection Observer triggers animation once when in viewport
 * - Configurable alignment (left / center)
 */
export default function SectionHeading({
  title,
  subtitle,
  badge,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Trigger animation once when 20% of the element enters the viewport
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center',
        className
      )}
    >
      {/* ── Badge / Label ──────────────────────────────────────────────── */}
      {badge && (
        <motion.div variants={childVariants} className="mb-4">
          <span
            className={cn(
              'inline-flex items-center gap-2',
              'rounded-full border border-blue-500/20',
              'bg-blue-500/10 px-4 py-1.5',
              'text-xs font-medium tracking-wider uppercase text-blue-400'
            )}
          >
            {/* Small accent dot */}
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            {badge}
          </span>
        </motion.div>
      )}

      {/* ── Title ──────────────────────────────────────────────────────── */}
      <motion.h2
        variants={childVariants}
        className={cn(
          // The bottom padding keeps letters like g and j from being cut off
          'pb-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight',
          // Animated gradient text
          'bg-gradient-to-r from-white via-blue-200 to-purple-400',
          'bg-clip-text text-transparent',
          // Subtle background-position animation for shimmer
          'bg-[length:200%_auto]',
          'animate-[gradient-shift_6s_ease-in-out_infinite]'
        )}
      >
        {title}
      </motion.h2>

      {/* ── Accent line ────────────────────────────────────────────────── */}
      <motion.div
        variants={childVariants}
        className={cn(
          'mt-4 h-1 w-16 rounded-full',
          'bg-gradient-to-r from-blue-500 to-purple-500',
          align === 'center' && 'mx-auto'
        )}
      />

      {/* ── Subtitle ───────────────────────────────────────────────────── */}
      {subtitle && (
        <motion.p
          variants={childVariants}
          className={cn(
            'mt-4 max-w-2xl text-base md:text-lg text-slate-400 leading-relaxed',
            align === 'center' && 'mx-auto'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
