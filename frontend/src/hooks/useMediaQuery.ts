import { useEffect, useState } from 'react';

/**
 * Subscribe to a CSS media query.
 *
 * Initial value is resolved synchronously so the first paint is correct —
 * no flash of the wrong layout on mobile.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const list = window.matchMedia(query);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);

    setMatches(list.matches);
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/** Tailwind's `lg` breakpoint — matches the point where the filter sidebar replaces the sheet. */
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)');

/** Users who asked for less motion get none. */
export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');
