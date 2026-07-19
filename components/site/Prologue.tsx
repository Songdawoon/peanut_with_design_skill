import Link from 'next/link'
import { Reveal } from './Reveal'

export function Prologue() {
  return (
    <section
      id="prologue"
      className="chapter relative bg-surface px-5 py-32 sm:px-8 sm:py-44"
    >
      <div className="mx-auto max-w-editorial">
        <Reveal>
          <p className="text-eyebrow text-peanut">Prologue — 편지</p>
        </Reveal>

        <div className="mt-16 grid gap-y-14 gap-x-16 lg:grid-cols-[1fr_1.1fr]">
          {/* Opening line — the manifesto */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal duration={1.1}>
              <p className="font-serifko text-display text-ink text-balance">
                우리는 잼을 만드는 것이 아니라,
                <br />
                <span className="text-peanut">매일 아침의 건강한 여유</span>를
                만듭니다.
              </p>
            </Reveal>
          </div>

          {/* Founder's letter */}
          <div className="max-w-prose">
            <Reveal as="p" className="drop-cap font-sans text-body text-ink-soft" index={1}>
              처음 땅콩을 갈던 날을 기억합니다. 특별한 비법 같은 건 없었습니다.
              그저 좋은 땅콩을, 서두르지 않고, 정직하게 갈았을 뿐입니다. 그런데
              이상하게도 그 담백한 한 스푼이 하루를 조금 더 다정하게 만들었습니다.
            </Reveal>

            <Reveal as="p" className="mt-7 font-sans text-body text-ink-soft" index={2}>
              그래서 우리는 더하는 대신 덜어내기로 했습니다. 설탕을 덜고, 팜유를
              덜고, 화려한 말들을 덜었습니다. 남은 것은 오직 땅콩과, 그것을 대하는
              태도뿐입니다.
            </Reveal>

            <Reveal as="p" className="mt-7 font-sans text-body text-ink-soft" index={3}>
              이 책은 제품 소개서가 아닙니다. 흙과 햇살, 사람의 손, 그리고 당신의
              식탁으로 이어지는 이야기입니다. 천천히 읽어주세요. 좋은 것은 늘 조금
              느리게 옵니다.
            </Reveal>

            <Reveal as="p" className="mt-10 font-display text-title italic text-peanut-deep" index={4}>
              — 오직땅콩 편집장 드림
            </Reveal>

            <Reveal className="mt-14" index={5}>
              <Link
                href="#origin"
                className="group inline-flex items-center gap-3 border-b border-line pb-1 font-sans text-title text-ink transition-colors hover:border-peanut hover:text-peanut"
              >
                Chapter 1. 흙과 햇살 읽어보기
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
