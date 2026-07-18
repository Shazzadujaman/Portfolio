'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * ScrollProgress
 *
 * A thin gradient progress bar fixed at the very top of the page.
 * Uses Framer Motion's useScroll for scroll tracking and useSpring
 * for buttery-smooth width transitions.
 */
export default function ScrollProgress() {
  // Track overall page scroll progress (0 → 1)
  const { scrollYProgress } = useScroll();

  // Apply spring physics for smooth, non-jittery animation
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-blue-500 to-purple-500"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
