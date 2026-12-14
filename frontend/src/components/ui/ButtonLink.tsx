import type { ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cn } from '../../lib/cn';
import {
  buttonBase,
  buttonSizes,
  buttonVariants,
  type ButtonSize,
  type ButtonVariant,
} from './Button';

export interface ButtonLinkProps extends Omit<LinkProps, 'className'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** Stretches to the width of its container (mobile CTAs). */
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * A router `<Link>` that looks and behaves exactly like `Button`.
 *
 * Exists because the natural alternative — wrapping a `<Button>` in a `<Link>` —
 * puts a `<button>` inside an `<a>`, which the HTML content model forbids and
 * which assistive tech announces as two overlapping controls. Every CTA that
 * navigates uses this instead.
 *
 * Styling is imported from `Button`, not copied, so a variant change can never
 * leave the two out of step.
 */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  iconStart,
  iconEnd,
  fullWidth = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      {...rest}
      className={cn(
        buttonBase,
        buttonVariants[variant],
        buttonSizes[size],
        fullWidth && 'w-full',
        className,
      )}
    >
      <span className="inline-flex items-center gap-2">
        {iconStart}
        {children}
        {iconEnd}
      </span>
    </Link>
  );
}
