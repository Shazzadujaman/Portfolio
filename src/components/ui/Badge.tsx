'use client';

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

type BadgeVariant = 'blue' | 'purple' | 'green' | 'neutral';

interface BadgeProps {
  /** Badge content — text or icon + text */
  children: ReactNode;
  /** Color variant */
  variant?: BadgeVariant;
  /** Additional CSS classes */
  className?: string;
  /** Optional leading icon */
  icon?: ReactNode;
}

// ─── Style Maps ──────────────────────────────────────────────────────────────

const variantStyles: Record<BadgeVariant, string> = {
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20',
  purple:
    'bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20',
  green:
    'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20',
  neutral:
    'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10',
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Small pill badge for tech stack items, tags, or status indicators.
 *
 * Features:
 * - Rounded-full pill shape
 * - Colour-coded with translucent backgrounds
 * - Subtle border matching the variant colour
 * - Hover brightness increase
 * - Framer Motion scale micro-interaction
 */
export default function Badge({
  children,
  variant = 'blue',
  className,
  icon,
}: BadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={cn(
        // Base styles
        'inline-flex items-center gap-1.5',
        'rounded-full border px-3 py-1',
        'text-xs font-medium',
        'transition-colors duration-200',
        'select-none cursor-default',
        // Variant colours
        variantStyles[variant],
        className
      )}
    >
      {/* Optional leading icon */}
      {icon && <span className="flex-shrink-0 w-3.5 h-3.5">{icon}</span>}

      {children}
    </motion.span>
  );
}
