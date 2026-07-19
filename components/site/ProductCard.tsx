'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ImageFrame } from './ImageFrame'
import { formatKRW, type Product } from '@/data/products'

const EMPHASIZED = [0.2, 0, 0, 1] as const

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: EMPHASIZED }}
    >
      <Link href={`/pantry/${product.slug}`} className="group block">
        {/* Framed like a gallery piece */}
        <div className="relative bg-surface p-3 shadow-[0_1px_0_rgb(var(--color-line))] ring-1 ring-line transition-transform duration-500 ease-emphasized group-hover:-translate-y-1.5">
          <ImageFrame
            src={product.image}
            alt={`${product.name} — ${product.tagline}`}
            ratio="4/5"
            tint={product.tint}
          />
        </div>
        <div className="mt-6 flex items-baseline justify-between gap-4">
          <div>
            <p className="font-display text-sm italic text-ink-faint">
              {product.english}
            </p>
            <h3 className="mt-1 font-serifko text-title text-ink transition-colors group-hover:text-peanut">
              {product.name}
            </h3>
          </div>
          <span className="shrink-0 font-sans text-body text-ink-soft">
            {formatKRW(product.price)}
          </span>
        </div>
        <p className="mt-2 font-sans text-caption text-ink-faint">
          {product.tagline} · {product.weight}
        </p>
      </Link>
    </motion.div>
  )
}
