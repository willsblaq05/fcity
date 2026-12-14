import { forwardRef, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { IconButton } from './IconButton';

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Controlled query. */
  value: string;
  onValueChange: (value: string) => void;
  /** Fired after the debounce window elapses — the expensive reaction. */
  onDebouncedChange?: (value: string) => void;
  debounceMs?: number;
  /** Rendered inside the field on the trailing edge, e.g. a shortcut hint. */
  trailing?: ReactNode;
  size?: 'md' | 'lg';
}

/**
 * Search field with debouncing and a clear affordance.
 *
 * The debounce lives here rather than in each caller, so every search box on
 * the site behaves identically: typing is instant, the expensive work waits.
 * Escape clears the field, matching the convention people already know from
 * their browser's own search.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { value, onValueChange, onDebouncedChange, debounceMs = 200, trailing, size = 'md', className, onKeyDown, ...rest },
  ref,
) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const innerRef = useRef<HTMLInputElement | null>(null);

  const commit = (next: string) => {
    onValueChange(next);
    if (!onDebouncedChange) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => onDebouncedChange(next), debounceMs);
  };

  const clear = () => {
    commit('');
    innerRef.current?.focus();
  };

  return (
    <div
      className={cn(
        'group relative flex items-center rounded-md border bg-surface ' +
          'transition-[border-color,box-shadow] duration-fast ' +
          'focus-within:border-action focus-within:ring-2 focus-within:ring-action/20 ' +
          'hover:border-border-strong',
        size === 'lg' ? 'h-12' : 'h-11',
        className,
      )}
    >
      <Search
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-3.5 size-4 text-text-subtle ' +
            'transition-colors group-focus-within:text-action',
          size === 'lg' && 'left-4',
        )}
      />

      <input
        ref={(node) => {
          innerRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        type="search"
        role="searchbox"
        enterKeyHint="search"
        value={value}
        onChange={(event) => commit(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && value) {
            event.preventDefault();
            event.stopPropagation();
            clear();
          }
          onKeyDown?.(event);
        }}
        className={cn(
          'h-full w-full bg-transparent text-sm text-text outline-none ' +
            'placeholder:text-text-subtle ' +
            '[appearance:textfield] [&::-webkit-search-cancel-button]:hidden',
          size === 'lg' ? 'pl-11 pr-24' : 'pl-10 pr-20',
        )}
        {...rest}
      />

      <div className="absolute inset-y-0 right-1.5 flex items-center gap-1">
        {value && (
          <IconButton label="Clear search" size="sm" onClick={clear}>
            <X className="size-3.5" aria-hidden="true" />
          </IconButton>
        )}
        {trailing}
      </div>
    </div>
  );
});
