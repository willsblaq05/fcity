import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/cn';
import { categories } from '../../data/navigation';
import { anyImage } from '../../data/images';
import { home } from '../../data/home';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { Media } from '../media/Media';
import { SectionHeader } from './SectionHeader';

/**
 * Shop by Category.
 *
 * Five categories, so the grid cannot be a plain N-across row at every width.
 * The last tile spans two columns on small and medium screens to keep every
 * row full, then relaxes to one column each at `lg` where there is room for
 * all five side by side. No empty slot at any breakpoint.
 *
 * Labels sit **on** the photograph rather than beneath it — this is the one
 * section the brief asks to read as an editorial image panel rather than a
 * tile, and the scrim is purely for text contrast over photography, not
 * decoration.
 */
export function CategoryGrid() {
  const last = categories.length - 1;

  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow={home.categories.eyebrow}
          title={home.categories.title}
          supporting={home.categories.supporting}
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category, index) => {
            const image = anyImage(category.image);

            return (
              <Link
                key={category.slug}
                to={category.to}
                className={cn(
                  'group relative block overflow-hidden rounded-sm bg-surface-sunken',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
                  // Fill the row at every breakpoint (see note above).
                  index === last && 'col-span-2 sm:col-span-2 lg:col-span-1',
                )}
              >
                <Media
                  src={image ?? ''}
                  alt={category.label}
                  ratio="tall"
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  imgClassName="group-hover:scale-[1.05] motion-reduce:group-hover:scale-100"
                />

                {/* Legibility scrim over photography — not decoration. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 md:p-5">
                  <h3 className="font-display text-[1.0625rem] leading-snug font-normal text-text-inverse md:text-h4">
                    {category.label}
                  </h3>

                  <p className="mt-1 hidden text-xs leading-snug text-text-inverse/80 sm:block">
                    {category.blurb}
                  </p>

                  <span className="mt-2.5 inline-flex items-center gap-1 text-[0.6875rem] tracking-[0.16em] text-text-inverse/70 uppercase transition-colors duration-fast group-hover:text-text-inverse">
                    Shop
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
