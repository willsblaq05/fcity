import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'danger' | 'dark';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** Uppercase, tracked treatment for status labels ("IN STOCK", "NEW"). */
  uppercase?: boolean;
}

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-surface-sunken text-text-muted border-border',
  accent: 'bg-action-muted text-clay-dark border-transparent',
  success: 'bg-[#e7efe9] text-success border-transparent',
  danger: 'bg-[#f6e6e2] text-danger border-transparent',
  dark: 'bg-espresso text-text-inverse border-transparent',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = 'neutral', uppercase = false, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 ' +
          'text-xs leading-tight font-medium tabular-nums',
        uppercase && 'tracking-[0.08em] uppercase text-[0.6875rem]',
        tones[tone],
        className,
      )}
      {...rest}
    />
  );
});
