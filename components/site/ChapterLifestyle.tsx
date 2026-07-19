import Link from 'next/link'
import { Reveal } from './Reveal'
import { ImageFrame } from './ImageFrame'

const stories = [
  {
    kicker: '평일 아침 · 07:30',
    title: '통밀빵과 무가당 땅콩잼',
    essay:
      '바쁜 출근길, 토스터에서 막 나온 통밀빵 한 조각. 서두르는 아침에도 이 한 스푼만큼은 서두르지 않습니다. 담백함이 하루의 균형을 먼저 잡아줍니다.',
    recipe: [
      '통밀빵을 노릇하게 굽는다.',
      '오리지널 스무디를 넉넉히 바른다.',
      '따뜻할 때, 창가에서 한 입.',
    ],
    product: { name: '오직땅콩 · 오리지널 스무디', slug: 'original-smooth' },
    img: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=80',
    tint: 'cream' as const,
    ratio: '4/5',
    align: 'left' as const,
  },
  {
    kicker: '주말 오후 · 15:00',
    title: '바나나 땅콩버터 롤',
    essay:
      '느긋한 주말 오후, 아이들의 간식 시간. 얇게 편 또띠아에 크런치를 바르고 바나나를 돌돌 말면 끝. 설탕 없이도 아이들의 눈이 먼저 반짝입니다.',
    recipe: [
      '또띠아에 크런치를 고루 바른다.',
      '바나나를 올리고 단단히 만다.',
      '한 입 크기로 썰어 접시에.',
    ],
    product: { name: '오직땅콩 · 크런치', slug: 'crunch' },
    img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=80',
    tint: 'peanut' as const,
    ratio: '5/4',
    align: 'right' as const,
  },
]

export function ChapterLifestyle() {
  return (
    <section
      id="lifestyle"
      className="chapter relative bg-surface px-5 py-32 sm:px-8 sm:py-44"
    >
      <div className="mx-auto max-w-editorial">
        <Reveal className="flex items-baseline gap-5">
          <span className="font-display text-title italic text-peanut">Ch.3</span>
          <span className="text-eyebrow text-ink-faint">Lifestyle — 식탁 위 작은 여유</span>
        </Reveal>

        <Reveal className="mt-10 max-w-3xl">
          <h2 className="font-serifko text-display text-ink text-balance">
            한 스푼이 스며드는
            <br />
            <span className="text-peanut">평범한 하루</span>
          </h2>
        </Reveal>

        <div className="mt-24 space-y-32">
          {stories.map((s) => (
            <article
              key={s.title}
              className="grid items-center gap-y-10 gap-x-16 lg:grid-cols-2"
            >
              {/* Image — zigzag placement */}
              <Reveal
                duration={1.1}
                className={s.align === 'right' ? 'lg:order-2' : ''}
              >
                <ImageFrame
                  src={s.img}
                  alt={`${s.title} — ${s.essay}`}
                  ratio={s.ratio}
                  tint={s.tint}
                />
              </Reveal>

              {/* Copy */}
              <div className={s.align === 'right' ? 'lg:order-1' : ''}>
                <Reveal>
                  <p className="text-eyebrow text-peanut">{s.kicker}</p>
                </Reveal>
                <Reveal index={1}>
                  <h3 className="mt-5 font-serifko text-headline text-ink">
                    {s.title}
                  </h3>
                </Reveal>
                <Reveal as="p" className="mt-6 max-w-prose font-sans text-lead text-ink-soft" index={2}>
                  {s.essay}
                </Reveal>

                <Reveal className="mt-8" index={3}>
                  <ol className="max-w-prose space-y-3 border-t border-line pt-6">
                    {s.recipe.map((step, i) => (
                      <li
                        key={i}
                        className="flex gap-4 font-sans text-body text-ink-soft"
                      >
                        <span className="font-display text-sm italic text-peanut">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </Reveal>

                {/* subtle commerce hook */}
                <Reveal className="mt-8" index={4}>
                  <Link
                    href={`/pantry/${s.product.slug}`}
                    className="group inline-flex items-center gap-2 font-display text-sm italic text-ink-faint transition-colors hover:text-peanut"
                  >
                    이 레시피에 사용된 ‘{s.product.name}’ 보러가기
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
