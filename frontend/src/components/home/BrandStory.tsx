import { home } from '../../data/home';
import { anyImage } from '../../data/images';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { ButtonLink } from '../ui/ButtonLink';
import { Media } from '../media/Media';

/**
 * Brand story.
 *
 * A wide image band with the copy in a panel pulled up over its lower edge —
 * a different shape from the editorial split above it, so the two storytelling
 * sections do not read as one component flipped.
 *
 * The panel takes the page background rather than a card colour, so it reads
 * as the page cutting into the photograph rather than a box sitting on top of
 * it. That is what keeps it from looking like a generic overlay card.
 *
 * No founding date, history, awards or mission appear here — none of it is
 * known, and inventing it is exactly the kind of thing that would embarrass
 * this proposal in front of the business.
 */
export function BrandStory() {
  const { brand } = home;
  const image = anyImage(brand.image);

  return (
    <Section>
      <Container>
        <Media
          src={image ?? ''}
          alt={brand.imageAlt}
          ratio="auto"
          className="aspect-[3/2] rounded-sm md:aspect-[21/9]"
          sizes="(min-width: 1280px) 1280px, 100vw"
        />

        <div className="relative z-10 mx-auto -mt-10 max-w-[44rem] bg-bg px-6 pt-8 pb-2 text-center sm:px-10 md:-mt-24 md:px-14 md:pt-12">
          <p className="text-overline uppercase text-text-subtle">{brand.eyebrow}</p>

          <h2 className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]">
            {brand.title}
          </h2>

          <p className="mx-auto mt-4 max-w-[52ch] text-lead text-text-muted">
            {brand.supporting}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 pb-4">
            <ButtonLink to={brand.cta.to}>{brand.cta.label}</ButtonLink>
            <ButtonLink to={brand.secondaryCta.to} variant="outline">
              {brand.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
