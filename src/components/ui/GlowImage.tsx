'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

type GlowImageSize = 'sm' | 'md' | 'lg' | 'xl';

interface GlowImageProps {
  /** Image source path or URL */
  src: string;
  /** Accessible alt text */
  alt: string;
  /** Predefined responsive size */
  size?: GlowImageSize;
  /** Additional CSS classes on the outermost wrapper */
  className?: string;
  /** Render as a circle (default) or rounded rectangle */
  rounded?: 'full' | 'xl' | '2xl';
}

// ─── Style Maps ──────────────────────────────────────────────────────────────

/**
 * Each size maps to pixel dimensions.
 * The outer wrapper is slightly larger to accommodate the glow ring.
 */
const sizeMap: Record<GlowImageSize, { wrapper: string; image: number }> = {
  sm: { wrapper: 'w-24 h-24', image: 96 },
  md: { wrapper: 'w-36 h-36', image: 144 },
  lg: { wrapper: 'w-48 h-48', image: 192 },
  xl: { wrapper: 'w-64 h-64', image: 256 },
};

const roundedMap: Record<string, string> = {
  full: 'rounded-full',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Profile / avatar image wrapped in a glowing gradient border.
 *
 * Features:
 * - Animated gradient border ring (blue ↔ purple), rotates continuously
 * - Subtle pulse glow behind the image
 * - Responsive predefined sizes (sm → xl)
 * - Uses Next.js `<Image>` for automatic optimisation
 * - Configurable border-radius (circle, rounded-xl, rounded-2xl)
 */
export default function GlowImage({
  src,
  alt,
  size = 'lg',
  className,
  rounded = 'full',
}: GlowImageProps) {
  const { wrapper, image } = sizeMap[size];
  const borderRadius = roundedMap[rounded];

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
    >
      {/* ── Pulse glow (behind everything) ─────────────────────────── */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={cn(
          'absolute inset-0',
          borderRadius,
          'bg-gradient-to-r from-blue-500/30 to-purple-500/30',
          'blur-xl'
        )}
      />

      {/* ── Rotating gradient ring ─────────────────────────────────── */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
        className={cn(
          wrapper,
          borderRadius,
          'p-[3px]',
          'bg-[conic-gradient(from_0deg,theme(colors.blue.500),theme(colors.purple.500),theme(colors.blue.500))]'
        )}
      >
        {/* ── Inner container (masks the gradient so only the ring shows) */}
        <div
          className={cn(
            'h-full w-full',
            borderRadius,
            'bg-slate-950 p-[3px]'
          )}
        >
          {/* ── The image itself ──────────────────────────────────── */}
          <div className={cn('relative h-full w-full overflow-hidden', borderRadius)}>
            <Image
              src={src}
              alt={alt}
              width={image}
              height={image}
              className={cn('h-full w-full object-cover', borderRadius)}
              priority
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
