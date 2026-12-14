import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * Close a surface when the route changes.
 *
 * The caller's `onClose` is read through a ref rather than listed as an effect
 * dependency. Callers almost always pass an inline arrow — `onClose={() => setOpen(false)}` —
 * which is a fresh identity on every render, so listing it makes the effect
 * re-run every time the parent re-renders. Because these surfaces are opened by
 * a state change in that same parent, the effect fires on the very render that
 * opens them and immediately closes them again: the overlay flashes and never
 * settles, and focus is restored straight back to the trigger.
 *
 * Keying only on the location keeps the behaviour correct without requiring
 * every caller to memoise its handler.
 */
export function useCloseOnNavigate(onClose: () => void): void {
  const location = useLocation();
  const closeRef = useRef(onClose);

  // Ref updated in an effect with no dependency array so it is always current
  // by the time the location effect below can read it.
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    closeRef.current();
  }, [location.pathname, location.search]);
}
