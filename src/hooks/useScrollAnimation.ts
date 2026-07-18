'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface UseScrollAnimationOptions {
  /** Visibility threshold (0-1) before triggering. Default: 0.1 */
  threshold?: number;
  /** If true, the animation only triggers once. Default: true */
  triggerOnce?: boolean;
  /** Root margin for the observer (e.g., "0px 0px -50px 0px"). Default: "0px" */
  rootMargin?: string;
}

/**
 * useScrollAnimation
 *
 * A custom hook that uses IntersectionObserver to detect when an element
 * enters the viewport. Returns a ref to attach to the target element
 * and a boolean `isInView` that becomes true when visible.
 *
 * @example
 * const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });
 *
 * return (
 *   <motion.div
 *     ref={ref}
 *     initial={{ opacity: 0, y: 30 }}
 *     animate={isInView ? { opacity: 1, y: 0 } : {}}
 *   >
 *     Content
 *   </motion.div>
 * );
 */
export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.1,
  triggerOnce = true,
  rootMargin = '0px',
}: UseScrollAnimationOptions = {}) {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  // Track whether the observer has already been disconnected
  const hasTriggered = useRef(false);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      const [entry] = entries;

      if (entry.isIntersecting) {
        setIsInView(true);

        // Disconnect after first trigger if triggerOnce is true
        if (triggerOnce) {
          hasTriggered.current = true;
          observer.disconnect();
        }
      } else if (!triggerOnce) {
        // Allow toggling back to false when element leaves viewport
        setIsInView(false);
      }
    },
    [triggerOnce]
  );

  useEffect(() => {
    const element = ref.current;
    if (!element || hasTriggered.current) return;

    const observer = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin,
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, handleIntersection]);

  return { ref, isInView };
}

export default useScrollAnimation;
