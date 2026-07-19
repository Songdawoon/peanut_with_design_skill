import Link from 'next/link'
import { Reveal } from './Reveal'

export function PantryTeaser() {
  return (
    <section className="relative bg-cream px-5 py-32 text-center sm:px-8 sm:py-44">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="text-eyebrow text-peanut-deep">The Pantry</p>
        </Reveal>
        <Reveal className="mt-6" duration={1.1}>
          <p className="font-serifko text-display text-peanut-deep text-balance">
            이야기에 충분히 공감하셨다면,
            <br />
            이제 조용한 저장고로.
          </p>
        </Reveal>
        <Reveal as="p" className="mx-auto mt-8 max-w-prose font-sans text-lead text-peanut-deep/75" index={1}>
          복잡한 진열대가 아닌, 액자처럼 걸어둔 몇 가지. 당신의 속도에 맞춰
          천천히 골라보세요.
        </Reveal>
        <Reveal className="mt-12" index={2}>
          <Link
            href="/pantry"
            className="state-layer inline-flex items-center gap-3 rounded-full bg-peanut-deep px-9 py-4 font-sans text-title text-ivory"
          >
            The Pantry 둘러보기
            <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
