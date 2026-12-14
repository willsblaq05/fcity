import { forwardRef, useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  description?: string;
  error?: string;
  /** Shows `n / max` under the field once `maxLength` is meaningful. */
  showCount?: boolean;
}

/**
 * Multiline field — used by the enquiry composer.
 *
 * Follows the same label/description/error contract as `Input` so form
 * markup stays uniform across the site.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, description, error, showCount = false, className, id: idProp, rows = 5, maxLength, value, ...rest },
  ref,
) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;

  const describedBy = error ? errorId : description ? descriptionId : undefined;
  const length = typeof value === 'string' ? value.length : 0;

  const control = (
    <textarea
      ref={ref}
      id={id}
      rows={rows}
      maxLength={maxLength}
      value={value}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      className={cn(
        'w-full rounded-md border bg-surface px-3.5 py-3 text-sm text-text ' +
          'placeholder:text-text-subtle ' +
          'transition-[border-color,box-shadow] duration-fast ' +
          'focus:border-action focus:outline-none focus:ring-2 focus:ring-action/20 ' +
          'disabled:bg-surface-sunken disabled:cursor-not-allowed ' +
          'aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/20 ' +
          'resize-y',
        className,
      )}
      {...rest}
    />
  );

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs leading-tight font-medium tracking-[0.04em] text-text uppercase">
          {label}
        </label>
      )}

      {control}

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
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

        {showCount && maxLength && (
          <span className="shrink-0 text-xs text-text-subtle tabular-nums">
            {length} / {maxLength}
          </span>
        )}
      </div>
    </div>
  );
});
