import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/cn';
import { categories, exploreNav } from '../data/navigation';

/**
 * Category dropdown for the desktop header.
 *
 * Deliberately an anchored panel rather than a full-bleed mega menu: five
 * categories do not need a full viewport, and a large overlay that opens on
 * every click makes the header feel heavy. Two short groups and a closing
 * link row are enough to orient without obstructing the page.
 *
 * Dismissal is handled here rather than in `Overlay` because this surface is
 * not modal — it must not lock scroll, trap focus or paint a backdrop. It is
 * a disclosure, so it follows disclosure semantics: `aria-expanded`, Escape
 * returning focus to the trigger, and closing when focus leaves.
 */
export function CategoryMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const location = useLocation();

  // Any navigation means the user has moved on — leave the menu closed rather
  // than stranded over the new page.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      // Escape on a disclosure returns focus to its trigger — without this the
      // keyboard user is left on a button that no longer exists.
      buttonRef.current?.focus();
    };

    const onFocusOut = (event: FocusEvent) => {
      // Wait a tick: `relatedTarget` is null mid-transition when focus moves
      // between children of the panel, which would close it while tabbing.
      const next = event.relatedTarget as Node | null;
      if (next && rootRef.current?.contains(next)) return;
      setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    rootRef.current?.addEventListener('focusout', onFocusOut);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      rootRef.current?.removeEventListener('focusout', onFocusOut);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="category-menu"
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'inline-flex h-11 items-center gap-1 rounded-sm px-3 text-sm font-medium tracking-tight',
          'transition-colors duration-fast ease-out-quint',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
          open ? 'text-text' : 'text-text-muted hover:text-text',
        )}
      >
        Categories
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-3.5 transition-transform duration-fast ease-out-quint',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <div
          id="category-menu"
          className="absolute top-full left-0 z-[var(--z-raised)] mt-1 w-[min(22rem,88vw)] rounded-lg border border-border bg-surface py-2 shadow-card"
        >
          <p className="px-4 pt-1 pb-2 text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase">
            Shop by room
          </p>

          <ul className="px-2">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={category.to}
                  className="block rounded-md px-2.5 py-2 transition-colors duration-fast hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span className="block text-sm font-medium text-text">{category.label}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-text-subtle">
                    {category.blurb}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-2 border-t border-border px-4 pt-3 pb-1">
            <p className="text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase">
              Explore
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
              {exploreNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="rounded-sm text-sm text-text underline-offset-4 transition-colors hover:text-clay hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
