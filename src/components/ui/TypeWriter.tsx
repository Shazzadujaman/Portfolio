'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

interface TypeWriterProps {
  /** Array of strings to cycle through */
  words: string[];
  /** Milliseconds per character when typing */
  typingSpeed?: number;
  /** Milliseconds per character when deleting */
  deletingSpeed?: number;
  /** Milliseconds to pause after fully typing a word */
  pauseDuration?: number;
  /** Additional CSS classes on the wrapper */
  className?: string;
  /** CSS classes applied to the typed text */
  textClassName?: string;
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Typewriter effect that cycles through an array of words.
 *
 * Lifecycle per word:
 *   1. Type characters one-by-one → full word
 *   2. Pause for `pauseDuration`
 *   3. Delete characters one-by-one → empty
 *   4. Move to the next word in the array (wraps around)
 *
 * Features:
 * - Blinking cursor via CSS animation
 * - Configurable speeds for typing, deleting, and pausing
 * - Gradient-coloured text by default
 */
export default function TypeWriter({
  words,
  typingSpeed = 100,
  deletingSpeed = 60,
  pauseDuration = 1500,
  className,
  textClassName,
}: TypeWriterProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  /** Current target word */
  const currentWord = words[wordIndex] ?? '';

  const tick = useCallback(() => {
    if (isDeleting) {
      // Remove one character
      setDisplayText((prev) => prev.slice(0, -1));
    } else {
      // Add next character
      setDisplayText((prev) => currentWord.slice(0, prev.length + 1));
    }
  }, [currentWord, isDeleting]);

  useEffect(() => {
    // Bail out if there are no words to display
    if (words.length === 0) return;

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentWord) {
      // Fully typed → pause, then start deleting
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayText === '') {
      // Fully deleted → move to next word, start typing
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      // Typing or deleting — schedule next tick
      const speed = isDeleting ? deletingSpeed : typingSpeed;
      timeout = setTimeout(tick, speed);
    }

    return () => clearTimeout(timeout);
  }, [
    displayText,
    isDeleting,
    currentWord,
    words,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    tick,
  ]);

  return (
    <span className={cn('inline-flex items-center', className)}>
      {/* Typed text */}
      <span
        className={cn(
          'bg-gradient-to-r from-blue-400 to-purple-400',
          'bg-clip-text text-transparent',
          textClassName
        )}
      >
        {displayText}
      </span>

      {/* Blinking cursor */}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.05em] rounded-full bg-blue-400"
      />
    </span>
  );
}
