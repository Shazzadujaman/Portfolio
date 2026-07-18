'use client';

import { motion } from 'framer-motion';

/**
 * Blob configuration – each blob has its own color, size, position,
 * and unique animation keyframes for organic floating movement.
 */
const blobs = [
  {
    color: 'bg-blue-500/20',
    size: 'w-[500px] h-[500px]',
    initialPosition: 'top-[10%] left-[15%]',
    animation: {
      x: [0, 80, -40, 60, 0],
      y: [0, -60, 40, -30, 0],
      scale: [1, 1.1, 0.95, 1.05, 1],
    },
    duration: 25,
  },
  {
    color: 'bg-purple-500/20',
    size: 'w-[600px] h-[600px]',
    initialPosition: 'top-[40%] right-[10%]',
    animation: {
      x: [0, -70, 50, -30, 0],
      y: [0, 50, -70, 40, 0],
      scale: [1, 0.95, 1.1, 0.98, 1],
    },
    duration: 30,
  },
  {
    color: 'bg-cyan-500/10',
    size: 'w-[450px] h-[450px]',
    initialPosition: 'bottom-[15%] left-[30%]',
    animation: {
      x: [0, 60, -80, 40, 0],
      y: [0, -40, 60, -50, 0],
      scale: [1, 1.05, 0.9, 1.08, 1],
    },
    duration: 22,
  },
  {
    color: 'bg-blue-500/15',
    size: 'w-[400px] h-[400px]',
    initialPosition: 'top-[60%] left-[60%]',
    animation: {
      x: [0, -50, 70, -60, 0],
      y: [0, 70, -50, 30, 0],
      scale: [1, 1.08, 0.92, 1.03, 1],
    },
    duration: 28,
  },
];

/**
 * AnimatedBackground
 *
 * Renders 3-4 large, soft gradient blobs that float slowly behind content.
 * Use this inside a section with `position: relative` and `overflow: hidden`
 * for best results (e.g., Hero section).
 *
 * @example
 * <section className="relative overflow-hidden">
 *   <AnimatedBackground />
 *   <div className="relative z-10">...content...</div>
 * </section>
 */
export default function AnimatedBackground({
  className = '',
}: {
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {blobs.map((blob, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full blur-3xl ${blob.color} ${blob.size} ${blob.initialPosition}`}
          animate={blob.animation}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
