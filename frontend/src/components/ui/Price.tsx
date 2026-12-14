import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { formatNaira } from '../../lib/naira';

export interface PriceProps extends HTMLAttributes<HTMLSpanElement> {
  /** Integer naira. */
  value: number;
  /** Original price — rendered struck through when present. */
  compareAt?: number;
  /** e.g. "from", "per set" — sits after the amount in a quieter weight. */
  note?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Show a computed percentage badge next to the price. */
  showDiscount?: boolean;
}

const sizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl',
} as const;

/**
 * The only place a price is rendered.
 *
 * Formats through `Intl` (never string concatenation), keeps the amount in
 * tabular numerals so a column of prices aligns, and pairs the struck-through
 * original with an accessible `<del>`/`<ins>` pair so the discount is
 * announced rather than merely implied by colour.
 */
export const Price = forwardRef<HTMLSpanElement, PriceProps>(function Price(
  { value, compareAt, note, size = 'md', showDiscount = false, className, ...rest },
  ref,
) {
  const discounted = typeof compareAt === 'number' && compareAt > value;
  const percent = discounted ? Math.round(((compareAt - value) / compareAt) * 100) : 0;

  return (
    <span ref={ref} className={cn('inline-flex flex-wrap items-baseline gap-x-2 gap-y-1', className)} {...rest}>
      {discounted ? (
        <span className="inline-flex items-baseline gap-2">
          <del className="font-normal text-text-subtle no-underline">
            <span className="sr-only">Original price </span>
            {formatNaira(compareAt)}
          </del>
          <ins className="font-medium text-text no-underline">
            <span className="sr-only">Sale price </span>
            {formatNaira(value)}
          </ins>
        </span>
      ) : (
        <span className={cn('font-medium text-text tabular-nums', sizes[size])}>
          {formatNaira(value)}
        </span>
      )}

      {note && <span className="text-xs text-text-subtle">{note}</span>}

      {showDiscount && discounted && (
        <span className="rounded-sm bg-action-muted px-1.5 py-0.5 text-[0.6875rem] leading-none font-semibold tracking-wide text-clay-dark tabular-nums">
          −{percent}%
        </span>
      )}
    </span>
  );
});
