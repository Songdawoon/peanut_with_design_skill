'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { formatKRW, type Product } from '@/data/products'

const EMPHASIZED = [0.2, 0, 0, 1] as const

type Mode = 'once' | 'subscribe'

const cadences = [
  { key: '2w', label: '2주마다' },
  { key: '4w', label: '4주마다' },
  { key: '8w', label: '8주마다' },
] as const

export function PurchasePanel({ product }: { product: Product }) {
  const [mode, setMode] = useState<Mode>('once')
  const [cadence, setCadence] = useState<(typeof cadences)[number]['key']>('4w')
  const [qty, setQty] = useState(1)

  const subDiscount = 0.1
  const unit =
    mode === 'subscribe'
      ? Math.round(product.price * (1 - subDiscount))
      : product.price
  const total = unit * qty

  return (
    <div className="rounded-2xl bg-surface-alt p-6 ring-1 ring-line sm:p-8">
      {/* Mode toggle */}
      <div className="grid grid-cols-2 gap-2 rounded-full bg-surface p-1 ring-1 ring-line">
        {(['once', 'subscribe'] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`relative rounded-full px-4 py-2.5 text-sm transition-colors ${
              mode === m ? 'text-ivory' : 'text-ink-soft'
            }`}
          >
            {mode === m && (
              <motion.span
                layoutId="mode-pill"
                className="absolute inset-0 -z-0 rounded-full bg-peanut"
                transition={{ duration: 0.35, ease: EMPHASIZED }}
              />
            )}
            <span className="relative z-10">
              {m === 'once' ? '한 번만 구매' : '정기구독 −10%'}
            </span>
          </button>
        ))}
      </div>

      {/* Subscription cadence */}
      <AnimatePresence initial={false}>
        {mode === 'subscribe' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EMPHASIZED }}
            className="overflow-hidden"
          >
            <p className="mt-6 text-caption text-ink-faint">나만의 속도로</p>
            <div className="mt-3 flex gap-2">
              {cadences.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setCadence(c.key)}
                  className={`flex-1 rounded-full border px-3 py-2.5 text-sm transition-colors ${
                    cadence === c.key
                      ? 'border-peanut bg-peanut/10 text-peanut'
                      : 'border-line text-ink-soft hover:border-peanut/50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quantity */}
      <div className="mt-6 flex items-center justify-between">
        <span className="font-sans text-body text-ink-soft">수량</span>
        <div className="flex items-center gap-4 rounded-full border border-line px-2 py-1">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="state-layer h-9 w-9 rounded-full text-lg text-ink"
            aria-label="수량 줄이기"
          >
            −
          </button>
          <span className="w-6 text-center font-display italic text-ink">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(9, q + 1))}
            className="state-layer h-9 w-9 rounded-full text-lg text-ink"
            aria-label="수량 늘리기"
          >
            +
          </button>
        </div>
      </div>

      {/* Total */}
      <div className="mt-6 flex items-baseline justify-between border-t border-line pt-6">
        <span className="text-caption text-ink-faint">
          {mode === 'subscribe' ? `${cadences.find((c) => c.key === cadence)?.label} 배송` : '단품'}
        </span>
        <span className="font-display text-2xl italic text-ink">
          {formatKRW(total)}
        </span>
      </div>

      {/* CTA */}
      <button
        type="button"
        className="state-layer mt-5 w-full rounded-full bg-peanut-deep py-4 font-sans text-title text-ivory"
      >
        {mode === 'subscribe'
          ? '나만의 속도로 즐기는 정기구독 신청하기'
          : '장바구니에 담기'}
      </button>

      <p className="mt-4 text-center text-caption text-ink-faint">
        {mode === 'subscribe'
          ? '언제든 일시정지·해지 가능 · 첫 배송 무료'
          : '3만원 이상 무료배송 · 새벽 로스팅 후 발송'}
      </p>
    </div>
  )
}
