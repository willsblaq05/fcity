import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  /** Outline that reads on espresso/photographic bands — hero and editorial CTAs. */
  | 'outline-inverse'
  | 'ghost'
  | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Swaps the label for a spinner and blocks activation. */
  loading?: boolean;
  /** Renders leading content — an icon, never both an icon and more text. */
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** Stretches to the width of its container (mobile CTAs, sheets). */
  fullWidth?: boolean;
}

/**
 * Style tokens shared with `ButtonLink` so navigation controls render as
 * links without duplicating styles or nesting interactive elements.
 */
export const buttonBase =
  'relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ' +
  'font-medium tracking-tight transition-[background-color,border-color,color,box-shadow,transform] ' +
  'duration-fast ease-out-quint ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ' +
  'disabled:pointer-events-none disabled:opacity-100 ' +
  'active:translate-y-px select-none';

export const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    'bg-action text-action-text shadow-[0_1px_2px_0_rgb(27_23_20/0.12)] ' +
    'hover:bg-action-hover disabled:bg-disabled-bg disabled:text-disabled-text ' +
    'disabled:shadow-none',
  secondary:
    'bg-espresso text-text-inverse hover:bg-ink ' +
    'disabled:bg-disabled-bg disabled:text-disabled-text',
  outline:
    'border border-border-strong bg-transparent text-text ' +
    'hover:border-text hover:bg-surface-muted ' +
    'disabled:border-border disabled:text-disabled-text disabled:hover:bg-transparent',
  'outline-inverse':
    'border border-text-inverse/40 bg-transparent text-text-inverse ' +
    'hover:border-text-inverse hover:bg-text-inverse/10 ' +
    'disabled:border-text-inverse/25 disabled:text-text-inverse/40 disabled:hover:bg-transparent',
  ghost:
    'bg-transparent text-text hover:bg-surface-sunken ' +
    'disabled:text-disabled-text disabled:hover:bg-transparent',
  danger:
    'bg-danger text-text-inverse hover:brightness-95 ' +
    'disabled:bg-disabled-bg disabled:text-disabled-text',
};

export const buttonSizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm rounded-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[0.9375rem]',
};

/**
 * The single button primitive.
 *
 * Loading state keeps the button's width stable (the label stays mounted and
 * is visually hidden) so the layout never jumps mid-interaction — a small
 * detail that matters when a CTA sits in a sticky bar.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    iconStart,
    iconEnd,
    fullWidth = false,
    className,
    children,
    disabled,
    type = 'button',
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      className={cn(buttonBase, buttonVariants[variant], buttonSizes[size], fullWidth && 'w-full', className)}
      {...rest}
    >
      {loading && (
        <Loader2
          aria-hidden="true"
          className="absolute size-4 animate-spin motion-reduce:animate-none"
        />
      )}
      <span className={cn('inline-flex items-center gap-2', loading && 'invisible')}>
        {iconStart}
        {children}
        {iconEnd}
      </span>
    </button>
  );
});
