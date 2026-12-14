import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

export interface RevealProps {
  children: ReactNode;
  /** Pixels the element starts below its resting position. */
  offset?: number;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article';
}

/**
 * Scroll-in reveal.
 *
 * Used sparingly — hero, section headers, closing CTA only. Animating every
 * card reads as a template, not as art direction. Skipped entirely when the
 * user prefers reduced motion, and rendered visible if `IntersectionObserver`
 * is unavailable so content can never be stranded off-screen.
 */
export function Reveal({ children, offset = 24, delay = 0, className, as: Tag = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setShown(true);
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <Tag
      ref={ref as never}
      style={{
        // Inline rather than a `translate-y-${offset}` utility: Tailwind scans
        // source text, so a concatenated class name is never generated and the
        // prop would silently do nothing.
        transform: shown ? 'none' : `translateY(${offset}px)`,
        opacity: shown ? 1 : 0,
        transitionDelay: shown && delay ? `${delay}ms` : undefined,
      }}
      className={cn(
        'transition-[opacity,transform] duration-slow ease-out-quint',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
