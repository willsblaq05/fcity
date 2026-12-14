import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export type ContainerWidth = 'default' | 'content' | 'prose' | 'narrow';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  width?: ContainerWidth;
}

const widths: Record<ContainerWidth, string> = {
  default: 'wrap',
  content: 'wrap-content',
  prose: 'wrap-prose',
  narrow: 'wrap-narrow',
};

/**
 * Horizontal page frame. Every centred block on the site goes through this —
 * gutters come from `-gutter`, which changes at breakpoints in the token
 * file, so spacing stays consistent without per-component media queries.
 */
export const Container = forwardRef<HTMLElement, ContainerProps>(function Container(
  { as: Tag = 'div', width = 'default', className, ...rest },
  ref,
) {
  return <Tag ref={ref} className={cn(widths[width], className)} {...rest} />;
});
