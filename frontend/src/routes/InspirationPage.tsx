import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import { inspiration } from '../data/inspiration';
import { getProductBySlug } from '../data/products';
import { anyImage } from '../data/images';
import { categories } from '../data/navigation';
import type { Product } from '../types';
import { cn } from '../lib/cn';
import { PageShell } from '../layout/PageShell';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Reveal } from '../components/ui/Reveal';
import { Media } from '../components/media/Media';
import { ProductCard } from '../components/product/ProductCard';

const isProduct = (product: Product | undefined): product is Product => product !== undefined;

/**
 * Inspiration — the four styled spaces, each with the pieces it is built from.
 *
 * One page, four sections, rather than four routes: the looks are a browsing
 * surface, not destinations, and a single document keeps the "borrow this
 * arrangement" idea intact. `?space=<slug>` (the deep links the homepage
 * cards already emit) scrolls to that section and puts it in the URL, so a
 * look can be shared.
 *
 * The scroll target carries `scroll-mt-*` because the header is sticky —
 * without it, `scrollIntoView` parks the section title underneath it.
 */
export function InspirationPage() {
  const [searchParams] = useSearchParams();
  const activeSpace = searchParams.get('space');

  useEffect(() => {
    if (!activeSpace) return;

    const target = document.getElementById(`space-${activeSpace}`);
    if (!target) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }, [activeSpace]);

  return (
    <>
      <PageShell eyebrow={inspiration.eyebrow} title={inspiration.title} intro={inspiration.supporting}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[var(--wrap-prose)] text-sm leading-relaxed text-text-muted">
            {inspiration.note}
          </p>

          <nav aria-label="Jump to a look" className="shrink-0">
            <ul className="flex flex-wrap gap-2">
              {inspiration.spaces.map((space) => (
                <li key={space.slug}>
                  <ButtonLink
                    to={space.to}
                    size="sm"
                    variant={activeSpace === space.slug ? 'primary' : 'outline'}
                    aria-current={activeSpace === space.slug ? 'true' : undefined}
                  >
                    {space.name}
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </PageShell>

      {inspiration.spaces.map((space, index) => {
        const picks = space.picks.map(getProductBySlug).filter(isProduct);
        const category = categories.find((entry) => entry.slug === space.shopCategory);
        const image = anyImage(space.image);
        const isLast = index === inspiration.spaces.length - 1;

        return (
          <Section
            key={space.slug}
            id={`space-${space.slug}`}
            tone={index % 2 === 1 ? 'muted' : 'default'}
            className={cn('scroll-mt-24 md:scroll-mt-28', !isLast && 'border-b border-border')}
            aria-labelledby={`space-heading-${space.slug}`}
          >
            <Container>
              <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
                <div className={cn('md:col-span-7', index % 2 === 1 && 'md:order-2')}>
                  <Media
                    src={image ?? ''}
                    alt={space.imageAlt}
                    ratio="landscape"
                    priority={index === 0}
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="rounded-sm"
                  />
                </div>

                <div className={cn('md:col-span-5', index % 2 === 1 && 'md:order-1')}>
                  <Reveal>
                    <span className="text-overline text-clay tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <h2
                      id={`space-heading-${space.slug}`}
                      className="mt-1.5 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]"
                    >
                      {space.name}
                    </h2>

                    <p className="mt-4 max-w-[46ch] text-lead text-text-muted">{space.note}</p>

                    <p className="mt-4 text-sm text-text-subtle">{space.blurb}</p>

                    {category && (
                      <ButtonLink to={category.to} variant="outline" className="mt-6">
                        Shop the {category.label.toLowerCase()}
                      </ButtonLink>
                    )}
                  </Reveal>
                </div>
              </div>

              {picks.length > 0 && (
                <div className="mt-10 border-t border-border pt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                    <h3 className="text-overline uppercase text-text-subtle">
                      Pieces to build it with
                    </h3>

                    <Link
                      to="/shop"
                      className="rounded-sm text-xs text-text-muted underline-offset-4 transition-colors hover:text-clay hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      View all furniture
                    </Link>
                  </div>

                  <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-3">
                    {picks.map((product, pickIndex) => (
                      <li key={product.id}>
                        <ProductCard
                          product={product}
                          showDescription={false}
                          priority={index === 0 && pickIndex < 2}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Container>
          </Section>
        );
      })}

      <Section tone="dark" aria-labelledby="inspiration-cta-heading">
        <Container>
          <Reveal className="flex flex-col gap-6 py-2 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="max-w-[40rem]">
              <p className="text-overline uppercase text-text-inverse/65">
                {inspiration.cta.eyebrow}
              </p>

              <h2
                id="inspiration-cta-heading"
                className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)] text-text-inverse"
              >
                {inspiration.cta.title}
              </h2>

              <p className="mt-4 max-w-[52ch] text-lead text-text-inverse/75">
                {inspiration.cta.supporting}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink to={inspiration.cta.primary.to} variant="outline-inverse" size="lg">
                {inspiration.cta.primary.label}
              </ButtonLink>
              <ButtonLink to={inspiration.cta.secondary.to} variant="outline-inverse" size="lg">
                {inspiration.cta.secondary.label}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
