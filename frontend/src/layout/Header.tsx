import { Fragment, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Instagram, Search, Heart, ShoppingBag, Menu } from 'lucide-react';
import { cn } from '../lib/cn';
import { Container } from '../components/ui/Container';
import { IconButton } from '../components/ui/IconButton';
import { SearchOverlay } from '../components/search/SearchOverlay';
import { CartDrawer } from '../components/cart/CartDrawer';
import { WishlistDrawer } from '../components/wishlist/WishlistDrawer';
import { MobileNav } from './MobileNav';
import { CategoryMenu } from './CategoryMenu';
import { site } from '../data/site';
import { primaryNav } from '../data/navigation';
import { anyImage } from '../data/images';
import { useCommerce } from '../state/CommerceContext';
import wordmark from '../assets/brand/wordmark.webp';

const navLink =
  'relative inline-flex h-11 items-center px-3 rounded-sm text-sm font-medium tracking-tight ' +
  'transition-colors duration-fast ease-out-quint ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

/**
 * Sticky site header, and the coordinator for every site-wide surface.
 *
 * The header owns the open/closed state of the four overlays because they are
 * opened *from* here and must never coexist — opening one closes the others so
 * two backdrops, two focus traps and two scroll locks can never overlap.
 *
 * Each overlay additionally dismisses itself on navigation, so this component
 * contains no route logic at all.
 *
 * The scroll state is pre-rendered — transparent border at rest, solid once
 * scrolled — so nothing reflows when it engages. A header that jumps on first
 * scroll is one of the most visible signs of an unpolished build.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    cartLines,
    cartCount,
    cartSubtotal,
    wishlistProducts,
    wishlistCount,
    setCartQuantity,
    removeFromCart,
    clearCart,
    removeFromWishlist,
  } = useCommerce();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Only one surface at a time. `useLockBodyScroll` is ref-counted so an
  // overlap would be safe, but visually two stacked modals read as a bug.
  const openSearch = () => {
    setCartOpen(false);
    setWishlistOpen(false);
    setMenuOpen(false);
    setSearchOpen(true);
  };
  const openCart = () => {
    setSearchOpen(false);
    setWishlistOpen(false);
    setMenuOpen(false);
    setCartOpen(true);
  };
  const openWishlist = () => {
    setSearchOpen(false);
    setCartOpen(false);
    setMenuOpen(false);
    setWishlistOpen(true);
  };
  const openMenu = () => {
    setSearchOpen(false);
    setCartOpen(false);
    setWishlistOpen(false);
    setMenuOpen(true);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-[var(--z-header)] w-full transition-colors duration-base',
        scrolled
          ? 'border-b border-border bg-bg/95 backdrop-blur-md'
          : 'border-b border-transparent bg-bg',
      )}
    >
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link
          to="/"
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          aria-label={`${site.name} — home`}
        >
          {/* Alpha channel, not a blend mode: the wordmark is cut from video
              footage whose "white" is not pure #FFF, so `mix-blend-multiply`
              always left a visible box against the bone background. */}
          <img
            src={wordmark}
            alt=""
            aria-hidden="true"
            className="h-9 w-auto sm:h-10"
            width={480}
            height={225}
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {primaryNav.map((item) => (
            <Fragment key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    navLink,
                    // Underline as well as colour — the active item must not be
                    // signalled by hue alone.
                    isActive
                      ? 'text-text after:absolute after:inset-x-3 after:bottom-2.5 after:h-px after:bg-current'
                      : 'text-text-muted hover:text-text',
                  )
                }
              >
                {item.label}
              </NavLink>
              {item.to === '/shop' && <CategoryMenu />}
            </Fragment>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <IconButton label="Search" onClick={openSearch}>
            <Search className="size-[1.15rem]" aria-hidden="true" />
          </IconButton>
          <IconButton
            label={`Saved pieces${wishlistCount ? `, ${wishlistCount} saved` : ''}`}
            onClick={openWishlist}
            className="relative"
          >
            <Heart className="size-[1.15rem]" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex min-w-4 items-center justify-center rounded-full bg-clay px-1 text-[0.625rem] leading-4 text-white">
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </IconButton>
          <IconButton
            label={`Enquiry list${cartCount ? `, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}` : ''}`}
            onClick={openCart}
            className="relative"
          >
            <ShoppingBag className="size-[1.15rem]" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex min-w-4 items-center justify-center rounded-full bg-clay px-1 text-[0.625rem] leading-4 text-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </IconButton>

          {/* Desktop-only: the handle is one tap away inside the mobile menu,
              and a fourth bordered control does not fit beside it at 320px. */}
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${site.name} on Instagram — opens in a new tab`}
            className="ml-1 hidden size-10 shrink-0 items-center justify-center rounded-md border border-border-strong text-text transition-colors duration-fast hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:inline-flex"
          >
            <Instagram className="size-[1.15rem]" aria-hidden="true" />
          </a>

          <IconButton label="Open menu" className="lg:hidden" onClick={openMenu}>
            <Menu className="size-[1.15rem]" aria-hidden="true" />
          </IconButton>
        </div>
      </Container>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lines={cartLines.map(({ product, quantity }) => ({
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          quantity,
          image: product.images[0] ? anyImage(product.images[0]) : undefined,
        }))}
        subtotal={cartSubtotal}
        onQuantityChange={setCartQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
      />
      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        items={wishlistProducts.map((product) => ({
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.images[0] ? anyImage(product.images[0]) : undefined,
        }))}
        onRemove={removeFromWishlist}
      />
      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenSearch={openSearch}
        onOpenCart={openCart}
        onOpenWishlist={openWishlist}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
      />
    </header>
  );
}
