import type { ReactNode } from 'react';

/**
 * Available to assistive technology, invisible on screen.
 *
 * Used for context that sighted users get from surrounding visuals — the
 * product name in a price, a section's purpose before a heading — so the
 * screen-reader experience is not a stripped-down version of the visual one.
 */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className="sr-only">{children}</span>;
}
