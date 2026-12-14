import { useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Skeleton } from '../ui/Skeleton';

export type MediaRatio =
  | 'square'
  | 'portrait' /* 4:5 — default for product cards   */
  | 'tall' /* 3:4 — category cards             */
  | 'landscape' /* 3:2 — editorial bands            */
  | 'wide' /* 16:9 — hero / banners            */
  | 'video' /* 9:16 — matches the source footage */
  | 'auto';

const ratios: Record<MediaRatio, string> = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  tall: 'aspect-[3/4]',
  landscape: 'aspect-[3/2]',
  wide: 'aspect-video',
  video: 'aspect-[9/16]',
  auto: '',
};

export interface MediaProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  src: string;
  alt: string;
  /** Framing of the slot. The source is never distorted — only cropped. */
  ratio?: MediaRatio;
  fit?: 'cover' | 'contain';
  /** Which part of the image survives the crop. Product shots centre; lifestyle shots often bias low. */
  position?: string;
  /** Above-the-fold media should be eager + high priority. */
  priority?: boolean;
  /** Intrinsic widths for `srcset` when the caller supplies them. */
  sizes?: string;
  /** Classes for the outer slot — controls the crop window. */
  className?: string;
  /**
   * Classes for the inner `<img>`, for effects that belong to the picture
   * rather than the slot — typically a hover zoom. Kept separate from
   * `className` because `className` sizes and clips the crop window, and a
   * transform applied there would move the whole card.
   */
  imgClassName?: string;
}

/**
 * The single image primitive.
 *
 * Responsibilities, in order of importance:
 *
 * 1. **Never shift layout** — the slot is sized by `ratio` before the image
 *    decodes, so CLS stays at zero.
 * 2. **Never distort** — `object-fit` is always set; a 9:16 showroom still is
 *    cropped, never stretched into a 16:9 banner.
 * 3. **Never show a broken box** — a shimmering skeleton while loading, a
 *    designed fallback if the source fails.
 * 4. **Never load eagerly by accident** — below-fold media is lazy; the hero
 *    opts in with `priority`.
 *
 * Source material here is vertical (9:16) video stills, so `position` matters:
 * `object-position: center 60%` keeps furniture in frame when a wide slot crops
 * the top and bottom away.
 */
export function Media({
  src,
  alt,
  ratio = 'portrait',
  fit = 'cover',
  position = 'center',
  priority = false,
  sizes,
  className,
  imgClassName,
  ...rest
}: MediaProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-sand',
        ratios[ratio],
        ratio === 'auto' && 'min-h-40',
        className,
      )}
    >
      {status === 'loading' && <Skeleton className="absolute inset-0 h-full w-full" />}

      {status === 'error' ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface-sunken px-4 text-center"
        >
          <ImageOff className="size-5 text-text-subtle" aria-hidden="true" />
          <span className="text-xs leading-snug text-text-subtle">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={cn(
            // `transition-[opacity,transform]` rather than `transition-opacity`
            // so a hover zoom added via `imgClassName` eases instead of
            // snapping; opacity still fades in on decode exactly as before.
            'h-full w-full transition-[opacity,transform] duration-slow ease-out-quint',
            fit === 'cover' ? 'object-cover' : 'object-contain',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
          style={{ objectPosition: position }}
          {...rest}
        />
      )}
    </div>
  );
}
