import { useEffect } from 'react';

/**
 * Module-level lock state.
 *
 * Ref-counted rather than per-instance: this phase mounts four overlays (menu,
 * search, cart, wishlist) and closing one while another opens is normal. With a
 * naive save/restore per hook, the second overlay captures `overflow: hidden`
 * as its "previous" value — so the first to release unlocks the page early,
 * and the last to release writes `hidden` back permanently. The page then
 * cannot be scrolled at all, with nothing in the console to explain it.
 *
 * Counting makes the original value saved exactly once, on the first lock, and
 * restored exactly once, on the last release — in either order.
 */
let lockCount = 0;
let savedOverflow = '';
let savedPaddingRight = '';

/**
 * Freeze body scroll while an overlay is open, without the layout jump that
 * `overflow: hidden` causes when a scrollbar disappears.
 *
 * Compensates for the scrollbar width on Windows/Linux; macOS overlay
 * scrollbars correctly get 0px compensation.
 */
export function useLockBodyScroll(active: boolean): void {
  useEffect(() => {
    if (!active) return;

    const { body, documentElement } = document;

    if (lockCount === 0) {
      savedOverflow = body.style.overflow;
      savedPaddingRight = body.style.paddingRight;

      const scrollBarWidth = window.innerWidth - documentElement.clientWidth;
      body.style.overflow = 'hidden';
      if (scrollBarWidth > 0) body.style.paddingRight = `${scrollBarWidth}px`;
    }

    lockCount += 1;

    return () => {
      lockCount -= 1;
      if (lockCount > 0) return;
      body.style.overflow = savedOverflow;
      body.style.paddingRight = savedPaddingRight;
    };
  }, [active]);
}
