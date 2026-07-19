import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-surface px-6 text-center">
      <p className="font-display text-cover font-black text-cream">404</p>
      <p className="mt-4 font-serifko text-headline text-ink">
        이 페이지는 아직 볶지 않았습니다.
      </p>
      <p className="mt-3 max-w-prose font-sans text-body text-ink-soft">
        찾으시는 이야기가 저장고에 없네요. 표지로 돌아가 다시 시작해볼까요.
      </p>
      <Link
        href="/"
        className="state-layer mt-10 rounded-full bg-peanut-deep px-8 py-3.5 font-sans text-title text-ivory"
      >
        표지로 돌아가기 →
      </Link>
    </main>
  )
}
