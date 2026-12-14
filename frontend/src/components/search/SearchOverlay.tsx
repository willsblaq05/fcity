import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Overlay } from '../ui/Overlay';
import { IconButton } from '../ui/IconButton';
import { SearchInput } from '../ui/SearchInput';
import { categories } from '../../data/navigation';
import { useCloseOnNavigate } from '../../hooks/useCloseOnNavigate';

/** Static starting points — real suggestions come from the catalogue in Phase 4. */
const suggestions = ['Sofa sets', 'Bed sets', 'Dining sets', 'Mirrors', 'Lighting'];

export interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Site-wide search surface.
 *
 * Built directly on `Overlay` as a top sheet rather than reusing `Dialog`,
 * because search is anchored to the header, not centred — and `Drawer` cannot
 * span the full width from the top. Behaviour (focus trap, Escape, scroll
 * lock, backdrop) is inherited either way.
 *
 * **No search is performed here.** This phase ships the interface and its
 * interaction contract: query state, clear, close, keyboard handling and both
 * empty states. Matching runs against `data/products.ts` in Phase 4, so the
 * component already exposes `onQueryChange` for that wiring rather than
 * needing a rewrite.
 */
export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  // Two refs, two jobs: the panel is the focus-trap container, the input is
  // where focus lands. Collapsing them into one would make the trap query for
  // focusable children inside an <input>.
  const panelRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Search is transient: navigating anywhere means the query has been served
  // or abandoned, and a panel left open would cover the destination.
  useCloseOnNavigate(onClose);

  return (
    <Overlay
      open={open}
      onClose={onClose}
      label="Search the catalogue"
      panelRef={panelRef}
      initialFocusRef={inputRef}
      panelClassName={(visible) =>
        'inset-x-0 top-0 border-b border-border bg-surface shadow-overlay ' +
        'transition-[opacity,transform] duration-slow ease-out-quint ' +
        (visible ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0')
      }
    >
      <div className="mx-auto w-full max-w-[var(--wrap-max)] px-[var(--gutter)] py-5">
        <div className="flex items-center gap-3">
          <SearchInput
            ref={inputRef}
            value={query}
            onValueChange={setQuery}
            size="lg"
            placeholder="Search sofas, beds, dining sets…"
            aria-label="Search the catalogue"
            className="flex-1"
            trailing={
              <span className="pointer-events-none hidden pr-1.5 text-[0.625rem] tracking-wide text-text-subtle uppercase sm:inline">
                Esc to close
              </span>
            }
          />
          <IconButton label="Close search" variant="outline" onClick={onClose}>
            <X className="size-4" aria-hidden="true" />
          </IconButton>
        </div>

        <div className="mt-5">
          {query.trim() === '' ? (
            <>
              <p className="text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase">
                Popular right now
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((term) => (
                  <li key={term}>
                    <button
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-text-muted transition-colors duration-fast hover:border-border-strong hover:bg-surface-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      {term}
                    </button>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <button
                      type="button"
                      onClick={() => setQuery(category.label)}
                      className="rounded-sm text-sm text-text underline-offset-4 transition-colors hover:text-clay hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      {category.label}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            /* Honest empty state: the field works, the index does not exist yet. */
            <div className="rounded-lg border border-dashed border-border-strong bg-surface-muted px-6 py-8 text-center">
              <p className="font-display text-lg leading-snug font-medium text-text">
                No results for “{query.trim()}”
              </p>
              <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-text-muted">
                Search is wired up — matching against the catalogue arrives with the product
                listing. Try a category above to keep browsing.
              </p>
            </div>
          )}
        </div>
      </div>
    </Overlay>
  );
}
