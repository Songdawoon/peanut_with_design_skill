import Link from 'next/link'
import { Reveal } from './Reveal'
import { ImageFrame } from './ImageFrame'

export function ChapterOrigin() {
  return (
    <section
      id="origin"
      className="chapter relative bg-surface-alt px-5 py-32 sm:px-8 sm:py-44"
    >
      <div className="mx-auto max-w-editorial">
        {/* Chapter marker */}
        <Reveal className="flex items-baseline gap-5">
          <span className="font-display text-title italic text-forest">Ch.1</span>
          <span className="text-eyebrow text-ink-faint">Origin — 흙과 햇살</span>
        </Reveal>

        {/* Wide landscape image spanning the view */}
        <Reveal className="mt-12" duration={1.1}>
          <ImageFrame
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80"
            alt="비료 없이 자라나는 유기농 땅콩밭, 낮게 깔린 햇살"
            ratio="16/7"
            tint="forest"
            caption="비료 없이, 흙과 햇살만으로 — 유기농 땅콩밭의 아침"
          />
        </Reveal>

        {/* Title + two-column body */}
        <div className="mt-20 grid gap-y-10 gap-x-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h2 className="font-serifko text-display text-ink text-balance">
              땅이 빚어낸
              <br />
              <span className="text-forest">순수한 단맛</span>
            </h2>
          </Reveal>

          <div className="columns-1 gap-12 sm:columns-2 [&>p]:mb-6 [&>p]:break-inside-avoid">
            <Reveal as="p" className="font-sans text-body text-ink-soft" index={1}>
              달다는 것은 설탕의 몫이라고 흔히 생각합니다. 하지만 잘 자란 땅콩은
              그 자체로 은은한 단맛을 품고 있습니다. 비결은 화려한 재료가 아니라,
              건강한 흙에 있습니다.
            </Reveal>
            <Reveal as="p" className="font-sans text-body text-ink-soft" index={2}>
              비료와 농약을 걷어낸 밭에서 땅콩은 더디게, 그러나 단단하게 여뭅니다.
              뿌리가 스스로 양분을 찾아 깊이 내려가는 동안, 알맹이 안에는 흙과
              햇살의 시간이 차곡차곡 쌓입니다.
            </Reveal>
            <Reveal as="p" className="font-sans text-body text-ink-soft" index={3}>
              그래서 우리는 첨가물이나 설탕을 넣을 이유가 없습니다. 좋은 땅에서
              온전히 자란 땅콩은, 아무것도 더하지 않아도 충분히 고소하고 충분히
              답니다.
            </Reveal>
            <Reveal as="p" className="font-sans text-body text-ink-soft" index={4}>
              우리가 지키는 건 재배의 속도이고, 지켜보는 건 땅의 정직함입니다.
            </Reveal>
          </div>
        </div>

        {/* Pull quote */}
        <Reveal className="mt-24 border-l-2 border-forest pl-6 sm:pl-10" duration={1.1}>
          <p className="max-w-3xl font-serifko text-headline text-ink text-balance">
            “좋은 단맛은 만들어지는 것이 아니라, 기다려지는 것입니다.”
          </p>
        </Reveal>

        <Reveal className="mt-16">
          <Link
            href="#artisan"
            className="group inline-flex items-center gap-3 border-b border-line pb-1 font-sans text-title text-ink transition-colors hover:border-peanut hover:text-peanut"
          >
            Chapter 2. 깎고 갈아내는 시간
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
