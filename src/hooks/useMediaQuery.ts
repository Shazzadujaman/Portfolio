'use client';

import { useEffect, useState, useCallback } from 'react';

/**
 * useMediaQuery
 *
 * A SSR-safe hook that evaluates a CSS media query string and returns
 * whether it currently matches. Automatically updates on viewport
 * changes (resize, orientation change, etc.).
 *
 * @param query - A valid CSS media query string, e.g., "(min-width: 768px)"
 * @returns `true` if the media query matches, `false` otherwise (or on server)
 *
 * @example
 * const isMobile = useMediaQuery('(max-width: 767px)');
 * const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
 * const isDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
 */
export function useMediaQuery(query: string): boolean {
  // Default to false on the server (SSR safe)
  const [matches, setMatches] = useState(false);

  const handleChange = useCallback((event: MediaQueryListEvent) => {
    setMatches(event.matches);
  }, []);

  useEffect(() => {
    // Guard against SSR – window is only available in the browser
    if (typeof window === 'undefined') return;

    const mediaQueryList = window.matchMedia(query);

    // Set the initial value
    setMatches(mediaQueryList.matches);

    // Modern browsers support addEventListener on MediaQueryList
    mediaQueryList.addEventListener('change', handleChange);

    return () => {
      mediaQueryList.removeEventListener('change', handleChange);
    };
  }, [query, handleChange]);

  return matches;
}

export default useMediaQuery;
