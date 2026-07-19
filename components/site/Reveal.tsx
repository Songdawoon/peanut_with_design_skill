'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const EMPHASIZED = [0.2, 0, 0, 1] as const

type RevealProps = {
  children: ReactNode
  /** stagger index for sequential lines (each step adds 0.12s) */
  index?: number
  delay?: number
  /** distance to travel upward, px */
  y?: number
  duration?: number
  className?: string
  as?: 'div' | 'span' | 'li' | 'section' | 'p' | 'h1' | 'h2' | 'h3'
}

/**
 * Poetic fade-up. Text rises slowly as it scrolls into view — like reading a
 * verse. Honors reduced-motion. Triggers once, slightly before fully in view.
 */
export function Reveal({
  children,
  index = 0,
  delay = 0,
  y = 26,
  duration = 0.9,
  className,
  as = 'div',
}: RevealProps) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] as typeof motion.div

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : duration,
        delay: reduce ? 0 : delay + index * 0.12,
        ease: EMPHASIZED,
      },
    },
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    >
      {children}
    </MotionTag>
  )
}

/**
 * A container that staggers its direct <Reveal>-like children.
 * Use with StaggerItem for controlled sequential reveals.
 */
export function Stagger({
  children,
  className,
  gap = 0.12,
}: {
  children: ReactNode
  className?: string
  gap?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: reduce ? 0 : gap },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
  y = 26,
}: {
  children: ReactNode
  className?: string
  y?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduce ? 0 : 0.9, ease: EMPHASIZED },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
