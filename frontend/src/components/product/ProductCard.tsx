import { Link } from 'react-router';
import { Heart } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Media } from '../media/Media';
import { Price } from '../ui/Price';
import { IconButton } from '../ui/IconButton';
import { anyImage } from '../../data/images';
import { categories } from '../../data/navigation';
import { useCommerce } from '../../state/CommerceContext';
import { useToast } from '../ui/Toast';
import type { Product } from '../../types';

export interface ProductCardProps {
  product: Product;
  /**
   * The Featured Collection shows the one-line description; the denser
   * Popular Picks grid hides it. One card component, two rhythms — this is
   * how the two product sections stay consistent without being the same
   * block twice.
   */
  showDescription?: boolean;
  /** Above-the-fold cards opt in; everything else stays lazy. */
  priority?: boolean;
  className?: string;
}

/**
 * The single product card.
 *
 * Deliberately not a card in the "rounded box with a shadow" sense: the
 * photograph is the card, and the text sits under it on the page background.
 * A border or a raised surface around every product turns a showroom into a
 * dashboard.
 *
 * The image, name and price share one link. The wishlist control sits beside
 * it rather than inside it, keeping both actions valid and independently usable.
 */
export function ProductCard({
  product,
  showDescription = true,
  priority = false,
  className,
}: ProductCardProps) {
  const image = product.images[0] ? anyImage(product.images[0]) : undefined;
  const category = categories.find((entry) => entry.slug === product.category);
  const { isWishlisted, toggleWishlist } = useCommerce();
  const { toast } = useToast();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className={cn('group relative', className)}>
      <Link
        to={`/product/${product.slug}`}
        className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <Media
          src={image ?? ''}
          alt={product.name}
          ratio="portrait"
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          imgClassName="group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
        />

        <div className="mt-4">
          {category && (
            <p className="text-overline uppercase text-text-subtle">{category.label}</p>
          )}

          <h3
            className={cn(
              'mt-1.5 font-display text-h4 leading-[var(--text-h4--line-height)] font-normal',
              'tracking-[var(--text-h4--letter-spacing)] text-text',
              'transition-colors duration-fast group-hover:text-clay',
            )}
          >
            {product.name}
          </h3>

          {showDescription && (
            <p className="mt-1.5 text-sm text-text-muted line-clamp-2-safe">
              {product.shortDescription}
            </p>
          )}

          <div className="mt-2.5">
            <Price value={product.price} note={product.priceNote} size="sm" />
          </div>
        </div>
      </Link>

      <IconButton
        label={wishlisted ? `Remove ${product.name} from saved pieces` : `Save ${product.name}`}
        variant="filled"
        className="absolute top-3 right-3 z-10 shadow-card"
        aria-pressed={wishlisted}
        onClick={() => {
          toggleWishlist(product);
          toast({
            title: wishlisted ? 'Removed from saved pieces' : 'Saved for later',
            description: product.name,
            tone: 'success',
          });
        }}
      >
        <Heart
          className="size-4"
          fill={wishlisted ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      </IconButton>
    </article>
  );
}
