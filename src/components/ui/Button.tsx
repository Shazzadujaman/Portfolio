'use client';

import { useState, useCallback, type ReactNode, type MouseEvent } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface RippleState {
  x: number;
  y: number;
  id: number;
}

interface ButtonProps {
  /** Visual style variant */
  variant?: ButtonVariant;
  /** Button size */
  size?: ButtonSize;
  /** Button content */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** If provided, renders as a Next.js Link */
  href?: string;
  /** Click handler */
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  /** Disabled state */
  disabled?: boolean;
  /** Optional icon rendered before children */
  icon?: ReactNode;
  /** Loading state – shows spinner and disables interaction */
  isLoading?: boolean;
  /** HTML button type attribute */
  type?: 'button' | 'submit' | 'reset';
  /** If provided, enables download behavior with native anchor tag */
  download?: boolean | string;
}

// ─── Style Maps ──────────────────────────────────────────────────────────────

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-gradient-to-r from-blue-500 to-purple-500 text-white',
    'shadow-lg shadow-blue-500/25',
    'hover:shadow-xl hover:shadow-blue-500/40',
    'disabled:opacity-50 disabled:shadow-none',
  ].join(' '),
  secondary: [
    'border border-white/20 bg-white/5 text-white',
    'hover:bg-white/10 hover:border-white/30',
    'disabled:opacity-50',
  ].join(' '),
  ghost: [
    'bg-transparent text-slate-300',
    'hover:bg-white/5 hover:text-white',
    'disabled:opacity-50',
  ].join(' '),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-2.5 text-sm gap-2',
  lg: 'px-8 py-3 text-base gap-2.5',
};

const iconSizeStyles: Record<ButtonSize, string> = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

// ─── Framer Motion Variants ─────────────────────────────────────────────────

const motionConfig = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.97 },
  transition: {
    type: 'spring' as const,
    stiffness: 400,
    damping: 17,
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  href,
  onClick,
  disabled = false,
  icon,
  isLoading = false,
  type = 'button',
  download,
}: ButtonProps) {
  // Ripple effect state
  const [ripples, setRipples] = useState<RippleState[]>([]);

  /** Spawn a ripple circle at the click coordinates */
  const handleRipple = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now();

      setRipples((prev) => [...prev, { x, y, id }]);

      // Auto-remove ripple after animation completes
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 600);

      onClick?.(e);
    },
    [onClick]
  );

  // Shared class names across button / link rendering
  const sharedClasses = cn(
    // Base styles
    'relative inline-flex items-center justify-center',
    'font-medium rounded-xl overflow-hidden',
    'transition-all duration-300 ease-out',
    'cursor-pointer select-none',
    // Variant + size
    variantStyles[variant],
    sizeStyles[size],
    // Disabled / loading overrides
    (disabled || isLoading) && 'pointer-events-none',
    className
  );

  // Inner content (shared between <button> and <a>)
  const content = (
    <>
      {/* Ripple effects layer */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 animate-[ripple_600ms_ease-out_forwards] pointer-events-none"
          style={{
            left: ripple.x - 20,
            top: ripple.y - 20,
            width: 40,
            height: 40,
          }}
        />
      ))}

      {/* Loading spinner */}
      {isLoading && (
        <Loader2 className={cn('animate-spin', iconSizeStyles[size])} />
      )}

      {/* Leading icon */}
      {!isLoading && icon && (
        <span className={cn('flex-shrink-0', iconSizeStyles[size])}>
          {icon}
        </span>
      )}

      {/* Label */}
      <span className={cn(isLoading && 'opacity-0')}>{children}</span>
    </>
  );

  // ── Render as Next.js Link / standard Anchor tag ────────────────────────
  if (href) {
    if (download) {
      return (
        <motion.div {...motionConfig} className="inline-block">
          <a
            href={href}
            download={typeof download === 'string' ? download : true}
            className={sharedClasses}
          >
            {content}
          </a>
        </motion.div>
      );
    }
    return (
      <motion.div {...motionConfig} className="inline-block">
        <Link
          href={href}
          className={sharedClasses}
          {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  // ── Render as <button> ──────────────────────────────────────────────────
  return (
    <motion.button
      {...motionConfig}
      type={type}
      disabled={disabled || isLoading}
      onClick={handleRipple}
      className={sharedClasses}
    >
      {content}
    </motion.button>
  );
}
