import Link from 'next/link'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { ImageFrame } from './ImageFrame'

const timeline = [
  {
    time: 'AM 06:00',
    title: '첫 로스팅',
    body: '아직 어스름한 새벽, 공방의 불이 먼저 켜집니다. 그날의 습도와 땅콩의 상태를 손끝으로 가늠하며 첫 불을 올립니다.',
    img: 'https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&w=1100&q=80',
    tint: 'peanut' as const,
    ratio: '4/5',
  },
  {
    time: 'AM 06:40',
    title: '색으로 읽는 온도',
    body: '온도계보다 먼저 믿는 건 눈입니다. 옅은 밀빛에서 진한 갈색으로 넘어가는 그 찰나, 고소함이 가장 깊어지는 지점에서 불을 내립니다.',
    img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1100&q=80',
    tint: 'cream' as const,
    ratio: '4/5',
  },
  {
    time: 'AM 07:20',
    title: '맷돌로 갈아내는 결',
    body: '고속의 칼날 대신 느린 맷돌입니다. 열을 덜 받아 향이 날아가지 않고, 알맹이의 결이 그대로 텍스처로 남습니다.',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=80',
    tint: 'forest' as const,
    ratio: '4/5',
  },
]

export function ChapterArtisan() {
  return (
    <section
      id="artisan"
      className="chapter relative overflow-hidden bg-surface-contrast px-5 py-32 text-ivory sm:px-8 sm:py-44"
    >
      <div className="mx-auto max-w-editorial">
        <Reveal className="flex items-baseline gap-5">
          <span className="font-display text-title italic text-cream">Ch.2</span>
          <span className="text-eyebrow text-cream/60">The Artisan — 깎고 갈아내는 시간</span>
        </Reveal>

        {/* Portrait-led opening */}
        <div className="mt-14 grid items-end gap-y-12 gap-x-16 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal duration={1.1}>
            <ImageFrame
              src="https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=1200&q=80"
              alt="로스팅 온도를 살피는 작업자의 눈빛, 얕은 심도의 포트레이트"
              ratio="4/5"
              tint="peanut"
              caption="온도를 살피는 눈빛 — 얕은 심도로 담은 손의 시간"
            />
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-serifko text-display text-ivory text-balance">
                기계가 아니라,
                <br />
                <span className="text-cream">사람이 만듭니다.</span>
              </h2>
            </Reveal>
            <Reveal as="p" className="mt-8 max-w-prose font-sans text-body text-ivory/75" index={1}>
              대량 생산 설비의 균일함으로는 담을 수 없는 것이 있습니다. 땅콩을
              한 알씩 골라내는 눈, 로스팅의 색을 읽는 감각, 그리고 서두르지 않는
              손. 이 투박하지만 섬세한 시간이 한 병에 오롯이 담깁니다.
            </Reveal>
          </div>
        </div>

        {/* Documentary timeline — vertical scroll */}
        <div className="mt-28">
          <Stagger className="space-y-24" gap={0}>
            {timeline.map((step, i) => (
              <StaggerItem key={step.time}>
                <div
                  className={`grid items-center gap-y-8 gap-x-14 lg:grid-cols-2 ${
                    i % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
                  }`}
                >
                  <ImageFrame
                    src={step.img}
                    alt={`${step.title} — ${step.body}`}
                    ratio={step.ratio}
                    tint={step.tint}
                  />
                  <div>
                    <span className="font-display text-sm tracking-[0.3em] text-cream/60">
                      {step.time}
                    </span>
                    <h3 className="mt-4 font-serifko text-headline text-ivory">
                      {step.title}
                    </h3>
                    <p className="mt-5 max-w-prose font-sans text-body text-ivory/75">
                      {step.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mt-28 border-t border-white/10 pt-14">
          <p className="max-w-3xl font-serifko text-headline text-cream text-balance">
            이 오랜 기다림 끝에, 비로소 식탁에 오릅니다.
          </p>
          <Link
            href="#lifestyle"
            className="group mt-8 inline-flex items-center gap-3 border-b border-white/20 pb-1 font-sans text-title text-ivory transition-colors hover:border-cream hover:text-cream"
          >
            Chapter 3. 식탁 위 작은 여유
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
