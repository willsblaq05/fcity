import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE =
  'a[href], area[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex]:not([tabindex="-1"]), [contenteditable="true"], audio[controls], video[controls], summary';

function focusableWithin(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    // `getClientRects().length` rather than `offsetParent`: offsetParent is
    // null for any element that is itself `position: fixed`, which would
    // silently skip focusable children living inside a fixed overlay.
    (el) => el.getClientRects().length > 0 || el === document.activeElement,
  );
}

/**
 * Trap Tab focus inside `containerRef` while `active`, move focus in on open
 * and restore it to the previously focused element on close.
 *
 * Generic over the element type so `RefObject<HTMLDivElement | null>` (what a
 * panel ref actually is) is accepted without a cast — `RefObject` is invariant,
 * so a non-generic `HTMLElement` parameter would reject it.
 *
 * Shared by Drawer and Dialog so the two overlays cannot drift apart in
 * behaviour — a screen reader user should get the same treatment either way.
 */
export function useFocusTrap<T extends HTMLElement>(
  containerRef: RefObject<T | null>,
  active: boolean,
  initialFocusRef?: RefObject<HTMLElement | null>,
): void {
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;

    restoreRef.current = document.activeElement as HTMLElement | null;
    const container = containerRef.current;
    if (!container) return;

    // Defer so the element exists and any entry transition has begun.
    const focusTarget = () => {
      const target = initialFocusRef?.current ?? focusableWithin(container)[0] ?? container;
      target.focus({ preventScroll: true });
    };

    // Focus immediately AND on the next frame. The synchronous pass removes
    // any dependence on rAF actually firing (it is throttled for off-screen
    // content and unreliable under headless virtual time); the rAF pass
    // re-asserts after the entry transition paints, in case something grabbed
    // focus in between. `preventScroll` keeps both from moving the page.
    focusTarget();
    const raf = requestAnimationFrame(focusTarget);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = focusableWithin(container);
      if (items.length === 0) {
        event.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && (current === first || current === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKeyDown);
      restoreRef.current?.focus({ preventScroll: true });
    };
  }, [active, containerRef, initialFocusRef]);
}
