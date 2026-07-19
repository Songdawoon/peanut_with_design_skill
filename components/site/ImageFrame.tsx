'use client'

import { useState } from 'react'

type ImageFrameProps = {
  src?: string
  alt: string
  /** aspect ratio, e.g. '3/4', '16/9', '1/1' */
  ratio?: string
  className?: string
  /** short editorial caption shown under/over the frame */
  caption?: string
  priority?: boolean
  /** placeholder tint variant if the photo is missing */
  tint?: 'peanut' | 'cream' | 'forest' | 'ivory'
}

const tints: Record<NonNullable<ImageFrameProps['tint']>, string> = {
  peanut:
    'from-[#8B5A2B] via-[#a06a34] to-[#5E3A1A]',
  cream:
    'from-[#F5DEB3] via-[#efd8a6] to-[#e0c48a]',
  forest:
    'from-[#4C7031] via-[#5c853c] to-[#334d21]',
  ivory:
    'from-[#FFF8DC] via-[#f6ecc9] to-[#eaddb6]',
}

/**
 * Editorial photo frame. Renders a real photograph when `src` loads; if it
 * fails (or is omitted) it falls back to an on-brand, film-grain gradient so
 * the layout always reads as intentional. Shallow-depth mood via soft vignette.
 */
export function ImageFrame({
  src,
  alt,
  ratio = '3/4',
  className = '',
  caption,
  priority = false,
  tint = 'peanut',
}: ImageFrameProps) {
  const [failed, setFailed] = useState(!src)

  return (
    <figure className={className}>
      <div
        className="relative overflow-hidden rounded-sm bg-cream"
        style={{ aspectRatio: ratio }}
      >
        {/* Brand-toned fallback / backdrop (always present, behind photo) */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${tints[tint]}`}
          aria-hidden
        >
          {/* subtle grain + vignette to evoke natural window light */}
          <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay [background-image:radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] [background-size:4px_4px]" />
          <div className="absolute inset-0 [background:radial-gradient(120%_90%_at_30%_20%,transparent_40%,rgba(0,0,0,0.35)_100%)]" />
          {failed && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
              <span className="font-display italic text-white/80 text-lg">
                The Pure Peanut
              </span>
              <span className="text-caption text-white/60 max-w-[16rem]">
                {alt}
              </span>
            </div>
          )}
        </div>

        {src && !failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
            className="relative z-10 h-full w-full object-cover"
          />
        )}

        {/* gentle top-light wash for editorial warmth */}
        <div
          className="pointer-events-none absolute inset-0 z-20 [background:linear-gradient(180deg,rgba(255,248,220,0.14),transparent_28%)]"
          aria-hidden
        />
      </div>

      {caption && (
        <figcaption className="mt-3 text-caption text-ink-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
