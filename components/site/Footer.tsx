import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-surface-contrast text-ivory">
      <div className="mx-auto max-w-editorial px-5 py-20 sm:px-8">
        <p className="font-display text-4xl italic sm:text-6xl">
          Nothing but peanuts.
        </p>
        <p className="mt-6 max-w-prose text-cream/70">
          매일 아침의 건강한 여유를 만듭니다. 0% 설탕, 0% 팜유, 100% 땅콩.
        </p>

        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-3">
          <div className="flex flex-col gap-2 text-caption text-cream/60">
            <span className="text-eyebrow text-cream/50">Read</span>
            <Link href="/#prologue" className="hover:text-ivory">프롤로그</Link>
            <Link href="/#origin" className="hover:text-ivory">Ch.1 흙과 햇살</Link>
            <Link href="/#artisan" className="hover:text-ivory">Ch.2 깎고 갈아내는 시간</Link>
            <Link href="/#lifestyle" className="hover:text-ivory">Ch.3 식탁 위 작은 여유</Link>
          </div>
          <div className="flex flex-col gap-2 text-caption text-cream/60">
            <span className="text-eyebrow text-cream/50">Shop</span>
            <Link href="/pantry" className="hover:text-ivory">The Pantry</Link>
            <Link href="/pantry/original-smooth" className="hover:text-ivory">오리지널 스무디</Link>
            <Link href="/pantry/crunch" className="hover:text-ivory">크런치</Link>
            <Link href="/pantry/gift-set" className="hover:text-ivory">선물 패키지</Link>
          </div>
          <div className="flex flex-col gap-2 text-caption text-cream/60">
            <span className="text-eyebrow text-cream/50">Studio</span>
            <span>서울특별시 어딘가의 작은 공방</span>
            <span>매일 새벽 6시 첫 로스팅</span>
            <span>hello@thepurepeanut.kr</span>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-caption text-cream/40 sm:flex-row">
          <span>© 2026 오직땅콩 · The Pure Peanut. Issue No.1</span>
          <span>Made slowly, with window light.</span>
        </div>
      </div>
    </footer>
  )
}
