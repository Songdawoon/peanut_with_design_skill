'use client'

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

const EMPHASIZED = [0.2, 0, 0, 1] as const

export function Cover() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-40%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2])

  return (
    <section
      id="cover"
      ref={ref}
      className="chapter relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-peanut-deep"
    >
      {/* Photograph layer */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#8B5A2B] via-[#6f4620] to-[#3a2411]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=1400&q=80"
          alt="빛이 스며드는 테이블 위에 무심하게 놓인 땅콩잼 병과 스푼"
          className="h-full w-full object-cover"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).style.display = 'none'
          }}
        />
      </motion.div>

      {/* Light + legibility wash */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 [background:linear-gradient(180deg,rgba(20,12,6,0.35),rgba(20,12,6,0.05)_35%,rgba(20,12,6,0.55))]"
        aria-hidden
      />
      {/* window-light warmth from top-left */}
      <div
        className="absolute inset-0 [background:radial-gradient(90%_60%_at_20%_10%,rgba(255,248,220,0.28),transparent_55%)]"
        aria-hidden
      />

      {/* Title */}
      <motion.div
        style={{ y: titleY }}
        className="relative z-10 flex h-full flex-col justify-center px-5 sm:px-8"
      >
        <div className="mx-auto w-full max-w-editorial">
          <motion.p
            className="text-eyebrow text-cream/80"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EMPHASIZED }}
          >
            Issue No.1 — The Pure Peanut
          </motion.p>

          <h1 className="mt-5 font-display text-cover font-black text-ivory text-balance">
            {['Nothing', 'But', 'Peanuts.'].map((word, i) => (
              <motion.span
                key={word}
                className="block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.35 + i * 0.14,
                  ease: EMPHASIZED,
                }}
              >
                {word === 'Peanuts.' ? <em className="italic">{word}</em> : word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-prose font-sans text-lead text-ivory/85"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: EMPHASIZED }}
          >
            오직 땅콩. 그 담백함을 오래 들여다본 한 권의 기록.
          </motion.p>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#prologue"
        className="absolute inset-x-0 bottom-8 z-10 mx-auto flex w-fit flex-col items-center gap-2 text-ivory/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        aria-label="이야기 읽기"
      >
        <span className="text-eyebrow animate-soft-blink">Read the story</span>
        <span className="block h-10 w-px bg-gradient-to-b from-ivory/70 to-transparent" />
      </motion.a>
    </section>
  )
}
