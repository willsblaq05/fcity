import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * Scroll reset on route change.
 *
 * Without this, navigating from a scrolled homepage lands the visitor at the
 * *old* scroll offset clamped into the new, shorter document — which for
 * `/about`, `/inspiration` and `/contact` meant arriving below the page
 * title with only the footer in view. Reproduced in a headless browser:
 * 3597px down the homepage → `#/about` → `<h1>` at `top: -198px`.
 *
 * Two deliberate choices:
 *
 * 1. `useLayoutEffect`, not `useEffect` — it must run before paint, so there
 *    is no frame at the stale offset, and before the incoming page's own
 *    effects. That ordering is what lets Inspiration's `?space=` scroll to its
 *    section *after* this has cleared the page to the top.
 * 2. The first render is skipped, so a reload keeps the browser's own scroll
 *    restoration instead of being forced to the top.
 *
 * Query-only changes (`/shop?category=…`, `/inspiration?space=…`) do not
 * reset the scroll — they are in-page state belonging to the route, and the
 * page itself decides where the viewport should go.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();
  const lastPath = useRef<string | null>(null);

  useLayoutEffect(() => {
    if (lastPath.current === null) {
      lastPath.current = pathname;
      return;
    }
    if (lastPath.current === pathname) return;

    lastPath.current = pathname;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
