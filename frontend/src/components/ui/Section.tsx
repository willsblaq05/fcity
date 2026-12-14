import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export type SectionTone = 'default' | 'muted' | 'sunken' | 'dark';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  tone?: SectionTone;
  /** Tightens vertical rhythm for closely related blocks. */
  density?: 'compact' | 'normal' | 'generous';
}

const tones: Record<SectionTone, string> = {
  default: 'bg-bg text-text',
  muted: 'bg-surface-muted text-text',
  sunken: 'bg-surface-sunken text-text',
  dark: 'bg-espresso text-text-inverse',
};

const densities = {
  compact: 'py-[calc(var(--section-y)*0.5)]',
  normal: 'py-[var(--section-y)]',
  generous: 'py-[calc(var(--section-y)*1.25)]',
} as const;

/**
 * Vertical rhythm comes from the `-section-y` token, which itself scales at
 * breakpoints. Sections therefore breathe more on large screens without a
 * single `md:py-24 lg:py-32` chain to maintain.
 */
export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { as: Tag = 'section', tone = 'default', density = 'normal', className, ...rest },
  ref,
) {
  return (
    <Tag ref={ref} className={cn('relative', tones[tone], densities[density], className)} {...rest} />
  );
});
