import { home } from '../../data/home';
import { featuredProducts } from '../../data/products';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { ButtonLink } from '../ui/ButtonLink';
import { ProductCard } from '../product/ProductCard';
import { SectionHeader } from './SectionHeader';

/**
 * Featured Collection.
 *
 * Three large cards on a tinted band, with the supporting copy and the
 * collection CTA sharing one header row. Deliberately the *opposite* rhythm to
 * Popular Picks below it — larger images, description shown, fewer items — so
 * the two product sections never read as the same block repeated.
 *
 * The sample-content note sits directly under the first price a visitor sees.
 * A disclaimer belongs next to the claim it qualifies, not only in the footer.
 */
export function FeaturedCollection() {
  return (
    <Section tone="muted">
      <Container>
        <SectionHeader
          eyebrow={home.featured.eyebrow}
          title={home.featured.title}
          supporting={home.featured.supporting}
          action={
            <ButtonLink to={home.featured.cta.to} variant="outline">
              {home.featured.cta.label}
            </ButtonLink>
          }
        />

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <p className="mt-9 max-w-[62ch] border-t border-border pt-5 text-xs leading-relaxed text-text-subtle">
          {home.featured.sampleNote}
        </p>
      </Container>
    </Section>
  );
}
