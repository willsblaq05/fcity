import { Link, useLocation } from 'react-router';
import { Search, Heart, ShoppingBag, Instagram, ChevronRight } from 'lucide-react';
import { Drawer } from '../components/ui/Drawer';
import { site } from '../data/site';
import { categories, primaryNav } from '../data/navigation';
import { useCloseOnNavigate } from '../hooks/useCloseOnNavigate';

export interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  /** Opening another surface must close this one — two overlays never coexist. */
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  cartCount: number;
  wishlistCount: number;
}

const actionRow =
  'flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-medium ' +
  'text-text transition-colors duration-fast hover:bg-surface-muted ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

/**
 * Mobile navigation.
 *
 * Deliberately not a shrunken desktop bar. The desktop header is optimised for
 * a wide viewport with room for parallel groups; a phone needs a single
 * vertical column where the primary links come first, categories sit directly
 * beneath them, and the header actions (search, saved, enquiry list) are
 * reachable without hunting — mobile is the dominant traffic source here.
 *
 * Built on `Drawer`, which supplies the focus trap, Escape handling, scroll
 * lock and close control, so this component only decides *what* is shown.
 */
export function MobileNav({
  open,
  onClose,
  onOpenSearch,
  onOpenCart,
  onOpenWishlist,
  cartCount,
  wishlistCount,
}: MobileNavProps) {
  const location = useLocation();

  // Navigation always wins: a drawer left open over the destination page is a
  // stuck overlay. The explicit `onClick` on each link covers links that
  // resolve to the route already on screen, where `location` never changes.
  useCloseOnNavigate(onClose);

  return (
    <Drawer open={open} onClose={onClose} label="Menu" side="left">
      <nav aria-label="Mobile" className="px-4 py-5">
        <ul className="space-y-1">
          {primaryNav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={onClose}
                className="flex items-center justify-between rounded-md px-3 py-3 font-display text-xl leading-snug font-medium text-text transition-colors duration-fast hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                aria-current={
                  location.pathname === item.to.split('?')[0] ? 'page' : undefined
                }
              >
                {item.label}
                <ChevronRight className="size-4 text-text-subtle" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-7 border-t border-border pt-5 px-3 text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase">
          Shop by room
        </p>
        <ul className="mt-2 space-y-0.5">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                to={category.to}
                onClick={onClose}
                className="block rounded-md px-3 py-2.5 text-sm text-text-muted transition-colors duration-fast hover:bg-surface-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {category.label}
                <span className="mt-0.5 block text-xs text-text-subtle">{category.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-7 space-y-1 border-t border-border pt-5">
          <button type="button" className={actionRow} onClick={onOpenSearch}>
            <Search className="size-4 text-stone" aria-hidden="true" />
            Search the catalogue
          </button>
          <button type="button" className={actionRow} onClick={onOpenWishlist}>
            <Heart className="size-4 text-stone" aria-hidden="true" />
            Saved pieces{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
          </button>
          <button type="button" className={actionRow} onClick={onOpenCart}>
            <ShoppingBag className="size-4 text-stone" aria-hidden="true" />
            Enquiry list{cartCount > 0 ? ` (${cartCount})` : ''}
          </button>
        </div>

        <div className="mt-7 border-t border-border pt-5">
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2.5 rounded-sm text-sm text-text underline-offset-4 transition-colors hover:text-clay hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <Instagram className="size-4 text-stone" aria-hidden="true" />
            {site.instagram.handle}
          </a>
          <p className="mt-4 px-3 text-xs leading-relaxed text-text-subtle">{site.tagline}</p>
        </div>
      </nav>
    </Drawer>
  );
}
