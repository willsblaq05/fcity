import { home } from '../../data/home';
import { anyImage } from '../../data/images';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { ButtonLink } from '../ui/ButtonLink';
import { Reveal } from '../ui/Reveal';
import { Media } from '../media/Media';

/**
 * Editorial lifestyle feature.
 *
 * An asymmetric 5/7 split on a dark band — chosen over the two alternatives
 * the brief offers. Full-bleed would break the container alignment every other
 * section shares, and a plain half-and-half split is the same shape as the
 * brand-story block further down.
 *
 * The image leads in the DOM so mobile opens on the photograph; `order` swaps
 * it to the right only where there is room for two columns. The dark tone is
 * what separates this from the brand story, which sits on a light band.
 */
export function EditorialFeature() {
  const { editorial } = home;
  const image = anyImage(editorial.image);

  return (
    <Section tone="dark">
      <Container>
        <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
          <div className="order-1 md:order-2 md:col-span-7">
            <Media
              src={image ?? ''}
              alt={editorial.imageAlt}
              ratio="landscape"
              sizes="(min-width: 768px) 58vw, 100vw"
              className="rounded-sm"
            />
          </div>

          <div className="order-2 md:order-1 md:col-span-5">
            <Reveal>
              <p className="text-overline uppercase text-text-inverse/65">{editorial.eyebrow}</p>

              <h2 className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)] text-text-inverse">
                {editorial.title}
              </h2>

              <p className="mt-4 text-lead text-text-inverse/75">{editorial.supporting}</p>

              <ButtonLink
                to={editorial.cta.to}
                variant="outline-inverse"
                className="mt-7"
              >
                {editorial.cta.label}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
