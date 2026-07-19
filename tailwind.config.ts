import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand — The Pure Peanut
        peanut: 'rgb(var(--color-peanut) / <alpha-value>)',        // #8B5A2B warm brown (primary)
        'peanut-deep': 'rgb(var(--color-peanut-deep) / <alpha-value>)',
        cream: 'rgb(var(--color-cream) / <alpha-value>)',          // #F5DEB3
        ivory: 'rgb(var(--color-ivory) / <alpha-value>)',          // #FFF8DC base surface
        forest: 'rgb(var(--color-forest) / <alpha-value>)',        // #4C7031 deep green

        // Semantic surfaces & text (warm-toned, from CSS custom properties)
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-alt': 'rgb(var(--color-surface-alt) / <alpha-value>)',
        'surface-contrast': 'rgb(var(--color-surface-contrast) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        'ink-soft': 'rgb(var(--color-ink-soft) / <alpha-value>)',
        'ink-faint': 'rgb(var(--color-ink-faint) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
      },
      fontFamily: {
        // 고운 돋움 — main Korean / UI
        sans: ['var(--font-gowun)', 'system-ui', 'sans-serif'],
        // Gowun Batang — Korean editorial serif for large quotes/headings
        serifko: ['var(--font-batang)', 'serif'],
        // Playfair Display — elegant English magazine serif
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      maxWidth: {
        prose: '38rem',
        editorial: '72rem',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      transitionTimingFunction: {
        emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
      },
      keyframes: {
        'soft-blink': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'soft-blink': 'soft-blink 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
