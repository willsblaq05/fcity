import { useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Overlay } from './Overlay';
import { IconButton } from './IconButton';

export type DrawerSide = 'right' | 'left' | 'bottom';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  side?: DrawerSide;
  /** Extra classes for the scrolling body region. */
  className?: string;
}

const sideClasses: Record<DrawerSide, string> = {
  right: 'inset-y-0 right-0 h-full w-full max-w-[min(26rem,92vw)] border-l border-border',
  left: 'inset-y-0 left-0 h-full w-full max-w-[min(26rem,92vw)] border-r border-border',
  bottom: 'inset-x-0 bottom-0 max-h-[88vh] w-full rounded-t-xl border-t border-border',
};

const offscreen: Record<DrawerSide, string> = {
  right: 'translate-x-full',
  left: '-translate-x-full',
  bottom: 'translate-y-full',
};

/**
 * Slide-in panel for mobile navigation, filter sheets and quick views.
 *
 * The slide lives on an inner column rather than the panel itself, so the
 * panel keeps a single job (positioning) and the two transitions — fade on the
 * panel, translate inside — never fight over the same CSS property.
 * Behaviour (focus trap, Escape, scroll lock) is inherited from `Overlay`.
 */
export function Drawer({ open, onClose, label, children, side = 'right', className }: DrawerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  return (
    <Overlay
      open={open}
      onClose={onClose}
      label={label}
      layer="drawer"
      panelRef={panelRef}
      panelClassName={cn(
        'flex flex-col overflow-hidden bg-surface shadow-overlay',
        sideClasses[side],
      )}
    >
      {(visible) => (
        <div
          className={cn(
            'flex h-full min-h-0 flex-col transition-transform duration-slow ease-out-quint',
            visible ? 'translate-none' : offscreen[side],
          )}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4">
            <span className="font-display text-base leading-tight font-medium text-text">{label}</span>
            <IconButton label="Close" size="sm" className="-mr-1.5" onClick={onClose}>
              <X className="size-4" aria-hidden="true" />
            </IconButton>
          </div>

          <div className={cn('min-h-0 flex-1 overflow-y-auto overscroll-contain', className)}>{children}</div>
        </div>
      )}
    </Overlay>
  );
}
