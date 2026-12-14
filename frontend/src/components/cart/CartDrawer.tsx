import { Link } from 'react-router';
import { Package, Trash2 } from 'lucide-react';
import { Drawer } from '../ui/Drawer';
import { ButtonLink } from '../ui/ButtonLink';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { Media } from '../media/Media';
import { Price } from '../ui/Price';
import { QuantitySelector } from '../product/QuantitySelector';
import { useCloseOnNavigate } from '../../hooks/useCloseOnNavigate';

export interface CartDisplayLine {
  id: string;
  slug: string;
  name: string;
  /** Integer naira. */
  price: number;
  quantity: number;
  image?: string;
}

export interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  lines?: readonly CartDisplayLine[];
  subtotal?: number;
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
  onClear?: () => void;
  /** Called by the empty-state CTA; the shell closes itself on navigation. */
  browseTo?: string;
}

export function CartDrawer({
  open,
  onClose,
  lines = [],
  subtotal = 0,
  onQuantityChange,
  onRemove,
  onClear,
  browseTo = '/shop',
}: CartDrawerProps) {
  useCloseOnNavigate(onClose);

  const empty = lines.length === 0;
  const itemCount = lines.reduce((count, item) => count + item.quantity, 0);

  return (
    <Drawer open={open} onClose={onClose} label="Your enquiry list">
      {empty ? (
        <div className="flex h-full flex-col items-center justify-center px-7 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-surface-sunken">
            <Package className="size-6 text-stone" aria-hidden="true" />
          </span>

          <p className="mt-5 font-display text-lg leading-snug font-medium text-text">
            Your enquiry list is empty
          </p>
          <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-text-muted">
            Add pieces as you browse to keep the items you may want to enquire about together.
          </p>

          <ButtonLink to={browseTo} variant="secondary" className="mt-6">
            Browse the collection
          </ButtonLink>

          <p className="mt-5 max-w-[34ch] text-xs leading-relaxed text-text-subtle">
            No payment is taken online — every order starts with a conversation.
          </p>
        </div>
      ) : (
        <div className="flex min-h-full flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <p className="text-xs text-text-subtle">
              {lines.length} {lines.length === 1 ? 'piece' : 'pieces'} · {itemCount}{' '}
              {itemCount === 1 ? 'item' : 'items'}
            </p>
            <button
              type="button"
              onClick={onClear}
              className="rounded-sm px-2 py-1 text-xs text-text-muted underline-offset-4 hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Clear list
            </button>
          </div>

          <ul className="flex-1 divide-y divide-border px-5">
            {lines.map((line) => (
              <li key={line.id} className="flex gap-3 py-4">
                <Link
                  to={`/product/${line.slug}`}
                  onClick={onClose}
                  aria-label={`View ${line.name}`}
                  className="w-20 shrink-0 self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <Media
                    src={line.image ?? ''}
                    alt=""
                    ratio="square"
                    sizes="80px"
                    aria-hidden="true"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/product/${line.slug}`}
                        onClick={onClose}
                        className="line-clamp-2-safe text-sm font-medium text-text hover:text-clay"
                      >
                        {line.name}
                      </Link>
                      <p className="mt-1 text-xs text-text-subtle">
                        <Price value={line.price} size="sm" />
                      </p>
                    </div>
                    <IconButton
                      label={`Remove ${line.name} from enquiry list`}
                      size="sm"
                      onClick={() => onRemove?.(line.id)}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </IconButton>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <QuantitySelector
                      value={line.quantity}
                      onChange={(quantity) => onQuantityChange?.(line.id, quantity)}
                      label={`Quantity for ${line.name}`}
                    />
                    <Price value={line.price * line.quantity} size="sm" />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-border bg-surface px-5 py-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-text">Subtotal</p>
              <Price value={subtotal} size="md" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-text-subtle">
              Product subtotal only. No delivery fees, taxes or payment are included.
            </p>
            <ButtonLink to="/enquiry" size="lg" fullWidth className="mt-5">
              Continue to enquiry
            </ButtonLink>
            <ButtonLink to={browseTo} variant="outline" fullWidth className="mt-2">
              Continue shopping
            </ButtonLink>
            <Button
              variant="ghost"
              size="sm"
              fullWidth
              className="mt-2"
              onClick={onClose}
            >
              Close list
            </Button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
