'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// ─── Cursor sizing ──────────────────────────────────────────────────────────
const DOT_SIZE = 8;
const RING_SIZE = 36;
const RING_SIZE_HOVER = 56;

/** Selectors for interactive elements that trigger the hover state */
const INTERACTIVE_SELECTORS = 'a, button, [role="button"], input, textarea, select, [data-cursor-hover]';

/**
 * CustomCursor
 *
 * Renders a small dot that follows the cursor immediately and a larger
 * ring that follows with a spring delay. The ring expands when hovering
 * over interactive elements (links, buttons, inputs).
 *
 * Automatically hidden on touch/mobile devices via matchMedia.
 */
export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Raw cursor position (dot follows these directly)
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring-delayed position for the ring
  const ringX = useSpring(cursorX, { stiffness: 300, damping: 28 });
  const ringY = useSpring(cursorY, { stiffness: 300, damping: 28 });

  useEffect(() => {
    // ── Detect desktop (non-touch) devices ──
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsDesktop(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
    };
    mediaQuery.addEventListener('change', handleMediaChange);

    if (!mediaQuery.matches) return;

    // ── Track mouse movement ──
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    // ── Hide cursor when it leaves the window ──
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // ── Detect hover over interactive elements ──
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(INTERACTIVE_SELECTORS)) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(INTERACTIVE_SELECTORS)) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [cursorX, cursorY]);

  // Don't render on touch devices
  if (!isDesktop) return null;

  const currentRingSize = isHovering ? RING_SIZE_HOVER : RING_SIZE;

  return (
    <>
      {/* ── Inner dot: follows cursor immediately ── */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-blue-400 mix-blend-difference"
        style={{
          width: DOT_SIZE,
          height: DOT_SIZE,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        aria-hidden="true"
      />

      {/* ── Outer ring: follows with spring delay ── */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border-2 border-white/60"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: currentRingSize,
          height: currentRingSize,
          opacity: isVisible ? 1 : 0,
          borderColor: isHovering
            ? 'rgba(96, 165, 250, 0.8)' // blue-400
            : 'rgba(255, 255, 255, 0.6)',
        }}
        transition={{
          width: { type: 'spring', stiffness: 300, damping: 20 },
          height: { type: 'spring', stiffness: 300, damping: 20 },
          opacity: { duration: 0.15 },
          borderColor: { duration: 0.2 },
        }}
        aria-hidden="true"
      />
    </>
  );
}
