import { home } from '../../data/home';
import { popularProducts } from '../../data/products';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { ButtonLink } from '../ui/ButtonLink';
import { ProductCard } from '../product/ProductCard';

/**
 * Popular Picks.
 *
 * Structurally the counterpart to Featured Collection, and deliberately not a
 * repeat of it:
 *
 *   • tinted band vs. plain band          (muted → default)
 *   • four columns vs. three
 *   • description hidden vs. shown        → shorter, denser cards
 *   • a bordered header with the copy and CTA split right, vs. a single
 *     left-aligned header row
 *
 * The name is the brief's own concession: there is no sales data in this
 * project, so the section is framed as an editorial pick in both its heading
 * copy and its data tag, and never as a ranking.
 */
export function PopularPicks() {
  const { popular } = home;

  return (
    <Section>
      <Container>
        <div className="flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <p className="text-overline uppercase text-text-subtle">{popular.eyebrow}</p>
            <h2 className="mt-3 max-w-[20ch] font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]">
              {popular.title}
            </h2>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <p className="max-w-[40ch] text-sm text-text-muted md:text-right">
              {popular.supporting}
            </p>
            <ButtonLink to={popular.cta.to} variant="outline">
              {popular.cta.label}
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} showDescription={false} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
