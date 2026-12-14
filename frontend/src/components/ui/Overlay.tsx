import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/cn';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

/**
 * Enter/exit presence.
 *
 * `mounted` and `visible` are separate pieces of state so the element survives
 * the whole exit transition instead of vanishing the instant `open` flips —
 * overlays that cut out mid-animation feel broken even when everything else
 * works.
 */
export function usePresence(active: boolean, duration = 240): { mounted: boolean; visible: boolean } {
  const [mounted, setMounted] = useState(active);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (active) {
      setMounted(true);
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    setVisible(false);
    const timer = setTimeout(() => setMounted(false), duration);
    return () => clearTimeout(timer);
  }, [active, duration]);

  return { mounted, visible };
}

export interface OverlayProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name for the surface. Required — a nameless modal is unusable. */
  label: string;
  children: ReactNode | ((visible: boolean) => ReactNode);
  panelRef: RefObject<HTMLDivElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  /**
   * Positioning + transition for the panel. Can be a function of `visible` so
   * the caller owns its own transform — Overlay deliberately applies none,
   * because a shared `translate-none` would cancel Dialog's centring.
   */
  panelClassName?: string | ((visible: boolean) => string);
  /**
   * Stacking layer. Drawers sit below dialogs so a confirmation opened from
   * inside a drawer paints above it rather than behind.
   */
  layer?: 'drawer' | 'dialog';
  modal?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
}

const layers = {
  drawer: 'var(--z-drawer)',
  dialog: 'var(--z-dialog)',
} as const;

/**
 * Shared modal shell: portal, backdrop, scroll lock, focus trap, Escape.
 *
 * `Dialog` and `Drawer` both route through this so accessibility behaviour is
 * defined once. Placement and motion differ; behaviour does not.
 */
export function Overlay({
  open,
  onClose,
  label,
  children,
  panelRef,
  initialFocusRef,
  panelClassName,
  layer = 'dialog',
  modal = true,
  closeOnBackdrop = true,
  closeOnEscape = true,
}: OverlayProps) {
  const { mounted, visible } = usePresence(open);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  useLockBodyScroll(open);

  // Gated on `mounted`, not just `open`: on the first render after `open`
  // flips true the panel is not in the DOM yet (presence mounts it in an
  // effect), so `panelRef.current` is null and the trap would bail out — and
  // never re-run, because `open` does not change again. Passing the compound
  // flag makes the effect fire on the render where the panel actually exists.
  useFocusTrap(panelRef, open && mounted, initialFocusRef);

  useEffect(() => {
    if (!open || !closeOnEscape) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, closeOnEscape, onClose]);

  if (!mounted) return null;

  const resolvedPanelClass = typeof panelClassName === 'function' ? panelClassName(visible) : panelClassName;

  return createPortal(
    <div className="fixed inset-0" style={{ zIndex: layers[layer] }}>
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={closeOnBackdrop ? onClose : undefined}
        className={cn(
          'absolute inset-0 bg-espresso/40 backdrop-blur-[2px]',
          'transition-opacity duration-base ease-out-quint',
          visible ? 'opacity-100' : 'opacity-0',
        )}
      />

      <div
        ref={panelRef}
        role={modal ? 'dialog' : undefined}
        aria-modal={modal || undefined}
        aria-label={label}
        tabIndex={-1}
        className={cn('absolute outline-none', resolvedPanelClass)}
      >
        {typeof children === 'function' ? children(visible) : children}
      </div>
    </div>,
    document.body,
  );
}
