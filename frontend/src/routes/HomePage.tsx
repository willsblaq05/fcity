import { Hero } from '../components/home/Hero';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { FeaturedCollection } from '../components/home/FeaturedCollection';
import { EditorialFeature } from '../components/home/EditorialFeature';
import { PopularPicks } from '../components/home/PopularPicks';
import { BrandStory } from '../components/home/BrandStory';
import { StyledSpaces } from '../components/home/StyledSpaces';
import { EnquirySection } from '../components/home/EnquirySection';

/**
 * Homepage — seven sections in a deliberate sequence.
 *
 * The order alternates tone and shape so no two adjacent blocks are the same:
 *
 *   1. Hero              dark, full-bleed media, text overlaid
 *   2. Categories        light, five image panels with labels on the photo
 *   3. Featured          tinted band, three large product cards
 *   4. Editorial         dark band, asymmetric split, text left
 *   5. Popular Picks     light band, four dense cards, bordered header
 *   6. Brand story       light band, wide image with copy cut into it
 *   7. Styled spaces     tinted band, four numbered looks
 *
 * Each section is its own component rather than inline JSX: seven blocks with
 * different internal grids do not benefit from being one long file, and the
 * shared pieces (`SectionHeader`, `ProductCard`) are where consistency is
 * actually enforced.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedCollection />
      <EditorialFeature />
      <PopularPicks />
      <BrandStory />
      <StyledSpaces />
      <EnquirySection />
    </>
  );
}
