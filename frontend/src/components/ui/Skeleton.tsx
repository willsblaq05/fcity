import { cn } from '../../lib/cn';

export type SkeletonShape = 'text' | 'rect' | 'circle';

export interface SkeletonProps {
  shape?: SkeletonShape;
  /** Any Tailwind width utility, or a literal like `'70%'`. */
  width?: string;
  /** Any Tailwind height utility. Ignored for `text`. */
  height?: string;
  className?: string;
}

/**
 * Shimmering placeholder for content that has not resolved yet.
 *
 * Static mock data loads synchronously, so this is reserved for *images* —
 * it is not used to fake a network delay, which would only make the demo
 * feel slower than it is.
 *
 * The shimmer is opacity-only and respects `prefers-reduced-motion` via the
 * global base rule, so users who opted out get a plain block.
 */
export function Skeleton({ shape = 'rect', width, height, className }: SkeletonProps) {
  const shapeClass =
    shape === 'text'
      ? 'h-[0.85em] w-full rounded-xs'
      : shape === 'circle'
        ? 'aspect-square rounded-pill'
        : 'rounded-md';

  return (
    <span
      aria-hidden="true"
      data-skeleton=""
      style={{
        ...(width ? { width } : undefined),
        ...(height ? { height } : undefined),
      }}
      className={cn(
        'block animate-pulse bg-sand motion-reduce:animate-none',
        shapeClass,
        className,
      )}
    />
  );
}

/**
 * Skeleton block matching the media aspect ratios used across the site.
 * Keeps CLS at zero while an image decodes.
 */
export function SkeletonMedia({
  ratio = 'aspect-[4/5]',
  className,
}: {
  ratio?: string;
  className?: string;
}) {
  return <Skeleton shape="rect" className={cn('h-full w-full', ratio, className)} />;
}
