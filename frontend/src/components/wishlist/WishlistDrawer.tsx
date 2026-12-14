import { Link } from 'react-router';
import { Heart, Trash2 } from 'lucide-react';
import { Drawer } from '../ui/Drawer';
import { ButtonLink } from '../ui/ButtonLink';
import { IconButton } from '../ui/IconButton';
import { Media } from '../media/Media';
import { Price } from '../ui/Price';
import { useCloseOnNavigate } from '../../hooks/useCloseOnNavigate';

export interface WishlistDisplayLine {
  id: string;
  slug: string;
  name: string;
  /** Integer naira. */
  price: number;
  image?: string;
}

export interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  /** Omitted or empty renders the empty state. */
  items?: readonly WishlistDisplayLine[];
  onRemove?: (id: string) => void;
  browseTo?: string;
}

/**
 * Wishlist drawer — the shortlist counterpart to the enquiry list.
 *
 * The shared store owns wishlist state and persistence; this component only
 * renders the supplied items and removal action.
 */
export function WishlistDrawer({
  open,
  onClose,
  items = [],
  onRemove,
  browseTo = '/shop',
}: WishlistDrawerProps) {
  useCloseOnNavigate(onClose);

  const empty = items.length === 0;

  return (
    <Drawer open={open} onClose={onClose} label="Saved pieces">
      {empty ? (
        <div className="flex h-full flex-col items-center justify-center px-7 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-surface-sunken">
            <Heart className="size-6 text-stone" aria-hidden="true" />
          </span>

          <p className="mt-5 font-display text-lg leading-snug font-medium text-text">
            Nothing saved yet
          </p>
          <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-text-muted">
            Tap the heart on a product to save it here. Saved pieces are kept in this browser.
          </p>

          <ButtonLink to={browseTo} variant="outline" className="mt-6">
            Find something to save
          </ButtonLink>
        </div>
      ) : (
        <ul className="divide-y divide-border px-5">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-4">
              <Link
                to={`/product/${item.slug}`}
                onClick={onClose}
                aria-label={`View ${item.name}`}
                className="w-20 shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <Media
                  src={item.image ?? ''}
                  alt=""
                  ratio="square"
                  sizes="80px"
                  aria-hidden="true"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  to={`/product/${item.slug}`}
                  onClick={onClose}
                  className="line-clamp-2-safe text-sm font-medium text-text hover:text-clay"
                >
                  {item.name}
                </Link>
                <Price value={item.price} size="sm" className="mt-1" />
              </div>
              <IconButton
                label={`Remove ${item.name} from saved pieces`}
                size="sm"
                onClick={() => onRemove?.(item.id)}
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </IconButton>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
