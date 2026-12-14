import { useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Overlay } from './Overlay';
import { IconButton } from './IconButton';

export type DialogSize = 'sm' | 'md' | 'lg';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  size?: DialogSize;
  title?: string;
  description?: string;
  hideClose?: boolean;
  /** Off for flows that demand an explicit choice instead of a dismissal. */
  dismissible?: boolean;
  className?: string;
}

const sizes: Record<DialogSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

/**
 * Centre-anchored modal for confirmations and the enquiry composer.
 *
 * Centring uses `translate` while the entrance uses `scale` — separate CSS
 * properties in Tailwind v4, so the two compose instead of one clobbering the
 * other. Shares `Overlay` with `Drawer` for identical focus and dismissal
 * behaviour.
 */
export function Dialog({
  open,
  onClose,
  label,
  children,
  size = 'md',
  title,
  description,
  hideClose = false,
  dismissible = true,
  className,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  return (
    <Overlay
      open={open}
      onClose={onClose}
      label={label}
      panelRef={panelRef}
      closeOnBackdrop={dismissible}
      closeOnEscape={dismissible}
      panelClassName={(visible) =>
        cn(
          'left-1/2 top-1/2 w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2',
          'transition-[opacity,scale] duration-slow ease-out-quint',
          visible ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-0',
          'rounded-xl border border-border bg-surface shadow-overlay',
          sizes[size],
          className,
        )
      }
    >
      <div className="flex max-h-[min(85vh,44rem)] flex-col">
        {(title || !hideClose) && (
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-6 py-4">
            <div className="min-w-0">
              {title && (
                <h2 className="font-display text-lg leading-snug font-medium text-text">{title}</h2>
              )}
              {description && <p className="mt-1 text-sm text-text-muted">{description}</p>}
            </div>
            {!hideClose && (
              <IconButton label="Close dialog" size="sm" className="-mr-1.5 -mt-0.5" onClick={onClose}>
                <X className="size-4" aria-hidden="true" />
              </IconButton>
            )}
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </Overlay>
  );
}
