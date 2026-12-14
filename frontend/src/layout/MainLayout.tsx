import { AnnouncementBar } from './AnnouncementBar';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

/**
 * The single layout for every route.
 *
 * No nested layouts — there is no authenticated area to warrant one. Header
 * and Footer mount once above the router outlet, so overlay badge updates in
 * later phases will never remount the page beneath them.
 *
 * Announcement bar, header and footer are shell: none of them contain
 * page-specific content.
 */
export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[var(--z-toast)] focus:rounded-md focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:text-text-inverse"
      >
        Skip to content
      </a>

      <AnnouncementBar />

      <Header />

      {/* Before the outlet on purpose: its layout effect must run ahead of
          the incoming page's effects, so a route that scrolls to an anchor
          still gets the last word. */}
      <ScrollToTop />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer />
    </div>
  );
}
