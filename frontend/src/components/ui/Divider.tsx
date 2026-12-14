import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds a label centred on the rule ("or continue with…"). */
  label?: string;
  spacing?: 'tight' | 'normal' | 'loose';
}

/** Named `spacingScale` so it does not shadow the destructured `spacing` prop. */
const spacingScale = {
  tight: 'my-3',
  normal: 'my-6',
  loose: 'my-10',
} as const;

export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { label, spacing = 'normal', className, ...rest },
  ref,
) {
  const gap = spacingScale[spacing];

  if (label) {
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation="horizontal"
        className={cn('flex items-center gap-4', gap, className)}
        {...rest}
      >
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs tracking-[0.08em] text-text-subtle uppercase">{label}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      role="separator"
      aria-orientation="horizontal"
      className={cn('h-px w-full bg-border', gap, className)}
      {...rest}
    />
  );
});
