import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export type IconButtonVariant = 'plain' | 'outline' | 'filled';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required: icon-only controls are invisible to screen readers without it. */
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
}

const variants: Record<IconButtonVariant, string> = {
  plain: 'bg-transparent hover:bg-surface-sunken text-text',
  outline:
    'border border-border-strong bg-transparent hover:bg-surface-muted text-text',
  filled: 'bg-espresso text-text-inverse hover:bg-ink',
};

const sizes: Record<IconButtonSize, string> = {
  sm: 'size-8 rounded-sm',
  md: 'size-10 rounded-md',
  lg: 'size-12 rounded-md',
};

/**
 * Square icon-only control. Always requires `label`, which is applied as the
 * accessible name *and* the native tooltip — one source of truth, so the two
 * can never disagree.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, variant = 'plain', size = 'md', className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex shrink-0 items-center justify-center transition-colors ' +
          'duration-fast ease-out-quint ' +
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ' +
          'disabled:pointer-events-none disabled:opacity-40',
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {rest.children}
    </button>
  );
});
