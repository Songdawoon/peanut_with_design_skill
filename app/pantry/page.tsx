import type { Metadata } from 'next'
import { products } from '@/data/products'
import { ProductCard } from '@/components/site/ProductCard'
import { Reveal } from '@/components/site/Reveal'
import { Footer } from '@/components/site/Footer'

export const metadata: Metadata = {
  title: 'The Pantry — 오직땅콩',
  description: '정갈한 식료품 저장고. 몇 가지만, 액자처럼.',
}

export default function PantryPage() {
  return (
    <main>
      {/* Quiet header spacer over ivory */}
      <section className="bg-surface px-5 pt-36 pb-16 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-editorial">
          <Reveal>
            <p className="text-eyebrow text-peanut">The Pantry — 저장고</p>
          </Reveal>
          <Reveal className="mt-6 max-w-3xl" duration={1.1}>
            <h1 className="font-serifko text-display text-ink text-balance">
              정갈하게 둔
              <span className="text-peanut"> 몇 가지</span>
            </h1>
          </Reveal>
          <Reveal as="p" className="mt-6 max-w-prose font-sans text-lead text-ink-soft" index={1}>
            쇼핑몰이 아니라 저장고입니다. 복잡한 배너도, 서두르는 팝업도
            없습니다. 마음에 드는 하나를 천천히 골라보세요.
          </Reveal>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="bg-surface px-5 pb-32 sm:px-8 sm:pb-44">
        <div className="mx-auto grid max-w-editorial gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <ProductCard key={product.slug} product={product} index={i} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
