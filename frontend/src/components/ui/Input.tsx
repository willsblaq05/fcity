import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: string;
  /** Helper text shown under the field. Hidden from AT when `error` is set. */
  description?: string;
  /** Replaces `description` and puts the field into its invalid state. */
  error?: string;
  /** Static text before the value, e.g. a currency symbol. */
  prefix?: ReactNode;
  /** Static text after the value, e.g. a unit. */
  suffix?: ReactNode;
  size?: 'md' | 'lg';
  /** Visually hides the label but keeps it for screen readers. */
  hideLabel?: boolean;
}

const controlBase =
  'w-full rounded-md border bg-surface text-text ' +
  'placeholder:text-text-subtle ' +
  'transition-[border-color,box-shadow] duration-fast ' +
  'focus:border-action focus:outline-none focus:ring-2 focus:ring-action/20 ' +
  'disabled:bg-surface-sunken disabled:text-disabled-text disabled:cursor-not-allowed ' +
  'aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/20';

const sizes = {
  md: 'h-11 px-3.5 text-sm',
  lg: 'h-12 px-4 text-[0.9375rem]',
} as const;

/**
 * Text field with label, description and error states.
 *
 * The label is always present in the DOM — `hideLabel` only removes it
 * visually, so every control keeps an accessible name even when the design
 * calls for a placeholder-only look. `aria-describedby` is wired automatically
 * so description and error are announced, not just displayed.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    description,
    error,
    prefix,
    suffix,
    size = 'md',
    hideLabel = false,
    className,
    id: idProp,
    'aria-describedby': ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;

  const describedBy =
    [ariaDescribedBy, error ? errorId : description ? descriptionId : null].filter(Boolean).join(' ') ||
    undefined;

  const control = (
    <div className="relative">
      {prefix && (
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm text-text-subtle">
          {prefix}
        </span>
      )}
      <input
        ref={ref}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          controlBase,
          sizes[size],
          prefix ? 'pl-14' : undefined,
          suffix ? 'pr-14' : undefined,
          className,
        )}
        {...rest}
      />
      {suffix && (
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm text-text-subtle">
          {suffix}
        </span>
      )}
    </div>
  );

  if (!label && !description && !error) return control;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className={cn(
            'text-xs leading-tight font-medium tracking-[0.04em] text-text uppercase',
            hideLabel && 'sr-only',
          )}
        >
          {label}
        </label>
      )}

      {control}

      {error ? (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : (
        description && (
          <p id={descriptionId} className="text-xs text-text-muted">
            {description}
          </p>
        )
      )}
    </div>
  );
});
