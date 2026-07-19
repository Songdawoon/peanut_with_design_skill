'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'

const EMPHASIZED = [0.2, 0, 0, 1] as const

const chapters = [
  { no: '00', label: 'Cover', ko: '표지', href: '/#cover' },
  { no: '01', label: 'Prologue', ko: '프롤로그 · 편지', href: '/#prologue' },
  { no: '02', label: 'Origin', ko: '흙과 햇살', href: '/#origin' },
  { no: '03', label: 'The Artisan', ko: '깎고 갈아내는 시간', href: '/#artisan' },
  { no: '04', label: 'Lifestyle', ko: '식탁 위 작은 여유', href: '/#lifestyle' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // Home starts over the dark magazine cover; other routes start on ivory.
  const isHome = pathname === '/'

  // close on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // lock scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // track scroll to fade in the header bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Should header content be light-colored?
  //  - menu open → over dark fullscreen menu → light
  //  - home & at top → over dark cover → light
  //  - otherwise (scrolled, or light-hero page at top) → dark
  const light = open || (isHome && !scrolled)
  // Show the frosted bar once scrolled (but not while the menu is open)
  const showBar = scrolled && !open

  const lineColor = light ? 'bg-ivory' : 'bg-ink'

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Frosted bar that fades in on scroll */}
        <div
          className={`absolute inset-0 border-b border-line/60 bg-surface/80 shadow-[0_1px_24px_-12px_rgba(42,30,20,0.5)] backdrop-blur-md transition-opacity duration-500 ease-emphasized ${
            showBar ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden
        />

        <div
          className={`relative mx-auto flex max-w-editorial items-center justify-between px-5 transition-[padding] duration-500 ease-emphasized sm:px-8 ${
            showBar ? 'py-3.5' : 'py-5'
          }`}
        >
          {/* Left — logo + issue tag */}
          <Link
            href="/#cover"
            className={`group flex items-center gap-3 transition-colors duration-500 ${
              light ? 'text-ivory' : 'text-ink'
            }`}
            aria-label="오직땅콩 홈으로"
          >
            <span
              className={`grid h-8 w-8 place-items-center rounded-full border font-display text-sm italic leading-none transition-colors duration-500 ${
                light ? 'border-ivory/70' : 'border-peanut/50'
              }`}
            >
              P
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-sm tracking-wide">
                오직땅콩
              </span>
              <span
                className={`text-[10px] uppercase tracking-[0.28em] transition-colors duration-500 ${
                  light ? 'text-ivory/70' : 'text-ink-faint'
                }`}
              >
                Issue No.1 — The Pure Peanut
              </span>
            </span>
          </Link>

          {/* Right — hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            className={`flex items-center gap-3 transition-colors duration-500 ${
              light ? 'text-ivory' : 'text-ink'
            }`}
          >
            <span
              className={`hidden text-[10px] uppercase tracking-[0.28em] transition-colors duration-500 sm:inline ${
                light ? 'text-ivory/70' : 'text-ink-faint'
              }`}
            >
              {open ? 'Close' : 'Menu'}
            </span>
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 block h-[1.5px] w-6 transition-all duration-300 ${lineColor} ${
                  open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-[1.5px] w-6 transition-all duration-300 ${lineColor} ${
                  open ? 'bottom-1/2 translate-y-1/2 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            key="fullscreen-menu"
            className="fixed inset-0 z-40 flex flex-col bg-surface-contrast text-ivory"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EMPHASIZED }}
            aria-label="전체 목차"
          >
            <div className="mx-auto flex w-full max-w-editorial flex-1 flex-col justify-center px-5 pt-24 pb-12 sm:px-8">
              <p className="text-eyebrow text-cream/70">Contents</p>

              <ul className="mt-8 flex flex-col divide-y divide-white/10">
                {chapters.map((c, i) => (
                  <motion.li
                    key={c.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.15 + i * 0.06,
                      ease: EMPHASIZED,
                    }}
                  >
                    <Link
                      href={c.href}
                      className="group flex items-baseline gap-5 py-4 sm:py-5"
                    >
                      <span className="w-8 shrink-0 font-display text-sm text-cream/50">
                        {c.no}
                      </span>
                      <span className="flex flex-1 flex-col sm:flex-row sm:items-baseline sm:gap-4">
                        <span className="font-display text-3xl italic transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                          {c.label}
                        </span>
                        <span className="text-cream/60">{c.ko}</span>
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                className="mt-12 flex flex-wrap items-center gap-4 border-t border-white/10 pt-8"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease: EMPHASIZED }}
              >
                <Link
                  href="/pantry"
                  className="state-layer rounded-full bg-cream px-7 py-3 font-sans text-sm text-peanut-deep"
                >
                  The Pantry · 스토어 →
                </Link>
                <Link
                  href="/pantry"
                  className="state-layer rounded-full border border-white/25 px-7 py-3 text-sm text-ivory"
                >
                  장바구니 (0)
                </Link>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
