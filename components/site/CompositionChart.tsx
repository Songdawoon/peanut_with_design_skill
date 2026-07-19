'use client'

import { motion } from 'framer-motion'
import type { Product } from '@/data/products'

const EMPHASIZED = [0.2, 0, 0, 1] as const

/**
 * Composition as an elegant donut + the brand's core promise typographically.
 * "0% 설탕, 0% 팜유, 100% 땅콩"
 */
export function CompositionChart({ product }: { product: Product }) {
  const radius = 84
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="grid items-center gap-10 sm:grid-cols-[auto_1fr]">
      <div className="relative mx-auto h-52 w-52">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="rgb(var(--color-line))"
            strokeWidth="14"
            opacity="0.4"
          />
          {product.composition.map((seg) => {
            const length = (seg.value / 100) * circumference
            const dash = `${length} ${circumference - length}`
            const el = (
              <motion.circle
                key={seg.label}
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={`rgb(${seg.color})`}
                strokeWidth="14"
                strokeLinecap="round"
                initial={{ strokeDasharray: `0 ${circumference}` }}
                whileInView={{ strokeDasharray: dash }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: EMPHASIZED }}
                style={{ strokeDashoffset: -offset }}
              />
            )
            offset += length
            return el
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-4xl italic text-peanut">100%</span>
          <span className="text-caption text-ink-faint">Peanut</span>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {[
            { big: '0%', label: '설탕' },
            { big: '0%', label: '팜유' },
            { big: '0%', label: '방부제' },
          ].map((x) => (
            <div key={x.label} className="flex flex-col">
              <span className="font-display text-3xl italic text-forest">
                {x.big}
              </span>
              <span className="text-caption text-ink-faint">{x.label}</span>
            </div>
          ))}
        </div>

        <ul className="mt-8 space-y-2 border-t border-line pt-6">
          {product.composition.map((seg) => (
            <li
              key={seg.label}
              className="flex items-center justify-between font-sans text-body text-ink-soft"
            >
              <span className="flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: `rgb(${seg.color})` }}
                />
                {seg.label}
              </span>
              <span className="font-display italic text-ink">{seg.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
