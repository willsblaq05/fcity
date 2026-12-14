import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { Skeleton } from '../ui/Skeleton';

export interface VideoMediaProps {
  src: string;
  /** Shown before playback and used as the reduced-motion / error fallback. */
  poster?: string;
  /**
   * Describes the footage. Omit only when the video is purely decorative —
   * in that case pass `decorative` so it is hidden from assistive tech.
   */
  label?: string;
  decorative?: boolean;
  /** Keep the poster without mounting video on constrained layouts. */
  enabled?: boolean;
  /** Slot framing. Source is 9:16; wide slots crop, never stretch. */
  ratio?: 'wide' | 'landscape' | 'video' | 'auto';
  /** `none` for below-the-fold footage; the hero uses `auto`. */
  preload?: 'none' | 'metadata' | 'auto';
  className?: string;
}

const ratios = {
  wide: 'aspect-video',
  landscape: 'aspect-[3/2]',
  video: 'aspect-[9/16]',
  auto: '',
} as const;

/**
 * Background / feature video.
 *
 * The hero footage is a vertical showroom reel re-encoded to 16:9, so this
 * component owns four things a plain `<video>` does not:
 *
 * 1. **Reduced motion** — users who asked for less motion get the poster
 *    frame instead of autoplaying footage. This is a hard requirement, not a
 *    nicety.
 * 2. **No layout shift** — the slot is sized by `ratio` before a frame decodes.
 * 3. **Graceful failure** — a missing or unsupported source degrades to the
 *    poster rather than an empty black rectangle.
 * 4. **Silence** — the source has no audio track, and `muted` + `playsInline`
 *    are set explicitly because iOS refuses to autoplay otherwise.
 */
export function VideoMedia({
  src,
  poster,
  label,
  decorative = false,
  enabled = true,
  ratio = 'wide',
  preload = 'auto',
  className,
}: VideoMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
      video.currentTime = 0;
      return;
    }

    // Autoplay can be rejected even when muted (e.g. data-saver mode), so the
    // attempt is made explicitly and failure is tolerated.
    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => undefined);
  }, [reducedMotion, ready]);

  const showVideo = enabled && !failed && !reducedMotion;

  return (
    <div
      className={cn('relative overflow-hidden bg-espresso', ratios[ratio], className)}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    >
      {!ready && !failed && <Skeleton className="absolute inset-0 h-full w-full" />}

      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-slow',
            ready && showVideo ? 'opacity-0' : 'opacity-100',
          )}
        />
      )}

      {showVideo && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload={preload}
          tabIndex={-1}
          onCanPlay={() => setReady(true)}
          onError={() => setFailed(true)}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-slow',
            ready ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}

      {/* Reduced motion keeps the poster but still needs a readable surface
          for overlaid copy — a light scrim guarantees contrast either way. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/15 to-transparent"
      />
    </div>
  );
}
