import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Reveal } from '../ui/Reveal';

export interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  supporting?: string;
  /** `center` is used sparingly — left-aligned reads more editorial. */
  align?: 'left' | 'center';
  /** For dark bands. */
  inverse?: boolean;
  /** Rendered on the right of the header row on wide screens. */
  action?: ReactNode;
  className?: string;
}

/**
 * The eyebrow → headline → supporting block every homepage section opens with.
 *
 * Extracted so the four sections that use it cannot drift apart in spacing or
 * type scale — a page where each heading is *almost* the same is what makes a
 * build feel unconsidered.
 *
 * It is revealed on scroll; the sections themselves are not. Animating every
 * card reads as a template rather than art direction.
 */
export function SectionHeader({
  eyebrow,
  title,
  supporting,
  align = 'left',
  inverse = false,
  action,
  className,
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <Reveal
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        centered && 'flex-col items-center text-center md:flex-row md:text-left',
        className,
      )}
    >
      <div className={cn('max-w-[36rem]', centered && 'mx-auto text-center')}>
        <p
          className={cn(
            'text-overline uppercase',
            inverse ? 'text-text-inverse/65' : 'text-text-subtle',
          )}
        >
          {eyebrow}
        </p>

        <h2
          className={cn(
            'mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal',
            'tracking-[var(--text-h2--letter-spacing)]',
            inverse ? 'text-text-inverse' : 'text-text',
          )}
        >
          {title}
        </h2>

        {supporting && (
          <p
            className={cn(
              'mt-4 max-w-[var(--wrap-prose)] text-lead',
              inverse ? 'text-text-inverse/75' : 'text-text-muted',
            )}
          >
            {supporting}
          </p>
        )}
      </div>

      {action && <div className="shrink-0 md:pb-1">{action}</div>}
    </Reveal>
  );
}
