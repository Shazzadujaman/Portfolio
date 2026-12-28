'use client';

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

type PaddingSize = 'sm' | 'md' | 'lg';

interface CardProps {
  /** Card content */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Enable glow effect on hover */
  hoverGlow?: boolean;
  /** Inner padding size */
  padding?: PaddingSize;
  /** Optional click handler — adds cursor-pointer when provided */
  onClick?: () => void;
}

// ─── Style Maps ──────────────────────────────────────────────────────────────

const paddingStyles: Record<PaddingSize, string> = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Glassmorphism card with hover effects.
 *
 * Features:
 * - Frosted-glass background (bg-white/5 + backdrop-blur-xl)
 * - Subtle border that brightens on hover
 * - Optional blue-purple glow on hover
 * - Framer Motion translateY lift animation
 * - Gradient border overlay that fades in on hover
 */
export default function Card({
  children,
  className,
  hoverGlow = false,
  padding = 'md',
  onClick,
}: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={cn(
        // ── Glass base ────────────────────────────────────────────────
        'group relative rounded-2xl',
        'bg-white/5 backdrop-blur-xl',
        'border border-white/10',
        'transition-all duration-300 ease-out',

        // ── Hover states ──────────────────────────────────────────────
        'hover:border-white/20',
        hoverGlow && 'hover:shadow-lg hover:shadow-blue-500/10',

        // ── Padding ───────────────────────────────────────────────────
        paddingStyles[padding],

        // ── Clickable ─────────────────────────────────────────────────
        onClick && 'cursor-pointer',

        className
      )}
    >
      {/* ── Gradient border overlay ──────────────────────────────────── */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 rounded-2xl',
          'opacity-0 group-hover:opacity-100',
          'transition-opacity duration-500',
          // Gradient ring achieved via a masked pseudo-border
          'bg-gradient-to-r from-blue-500/20 to-purple-500/20',
          // Use a slightly transparent mask so only the edge glows
          '[mask-image:linear-gradient(black,black)_content-box,linear-gradient(black,black)]',
          '[mask-composite:exclude] p-[1px]'
        )}
      />

      {/* ── Content ──────────────────────────────────────────────────── */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
