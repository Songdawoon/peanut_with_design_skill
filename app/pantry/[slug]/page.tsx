import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProduct, products } from '@/data/products'
import { ImageFrame } from '@/components/site/ImageFrame'
import { CompositionChart } from '@/components/site/CompositionChart'
import { PurchasePanel } from '@/components/site/PurchasePanel'
import { Reveal } from '@/components/site/Reveal'
import { Footer } from '@/components/site/Footer'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const product = getProduct(params.slug)
  if (!product) return { title: 'The Pantry — 오직땅콩' }
  return {
    title: `${product.name} · The Pantry — 오직땅콩`,
    description: product.description,
  }
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug)
  if (!product) notFound()

  const others = products.filter((p) => p.slug !== product.slug)

  return (
    <main className="bg-surface">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-editorial px-5 pt-32 sm:px-8 sm:pt-40">
        <Reveal>
          <nav className="flex items-center gap-2 text-caption text-ink-faint">
            <Link href="/pantry" className="hover:text-peanut">The Pantry</Link>
            <span>/</span>
            <span className="text-ink">{product.name}</span>
          </nav>
        </Reveal>
      </div>

      {/* Hero — image + buy */}
      <section className="mx-auto grid max-w-editorial gap-x-16 gap-y-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal duration={1.1}>
          <div className="bg-surface p-3 ring-1 ring-line">
            <ImageFrame
              src={product.image}
              alt={`${product.name} — ${product.tagline}`}
              ratio="4/5"
              tint={product.tint}
              priority
            />
          </div>
        </Reveal>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="font-display text-title italic text-ink-faint">
              {product.english}
            </p>
            <h1 className="mt-2 font-serifko text-display text-ink text-balance">
              {product.name}
            </h1>
            <p className="mt-4 font-sans text-lead text-peanut">{product.tagline}</p>
          </Reveal>

          <Reveal as="p" className="mt-8 max-w-prose font-sans text-body text-ink-soft" index={1}>
            {product.description}
          </Reveal>

          <Reveal className="mt-8" index={2}>
            <PurchasePanel product={product} />
          </Reveal>
        </div>
      </section>

      {/* Story strip */}
      <section className="bg-surface-alt px-5 py-28 sm:px-8">
        <div className="mx-auto max-w-editorial">
          <Reveal className="border-l-2 border-peanut pl-6 sm:pl-10">
            <p className="max-w-3xl font-serifko text-headline text-ink text-balance">
              {product.story}
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-6 sm:grid-cols-3">
            {product.notes.map((note, i) => (
              <Reveal key={note} index={i}>
                <li className="h-full rounded-2xl bg-surface p-6 ring-1 ring-line">
                  <span className="font-display text-sm italic text-peanut">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-3 font-sans text-body text-ink-soft">{note}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Composition */}
      <section className="bg-surface px-5 py-28 sm:px-8">
        <div className="mx-auto max-w-editorial">
          <Reveal>
            <p className="text-eyebrow text-peanut">Composition — 성분</p>
            <h2 className="mt-5 max-w-2xl font-serifko text-display text-ink text-balance">
              0% 설탕, 0% 팜유,
              <span className="text-peanut"> 100% 땅콩.</span>
            </h2>
          </Reveal>
          <Reveal className="mt-14" duration={1.1}>
            <CompositionChart product={product} />
          </Reveal>
        </div>
      </section>

      {/* More from the pantry */}
      <section className="bg-surface-alt px-5 py-28 sm:px-8">
        <div className="mx-auto max-w-editorial">
          <Reveal>
            <p className="text-eyebrow text-ink-faint">More from The Pantry</p>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {others.map((p, i) => (
              <Reveal key={p.slug} index={i}>
                <Link href={`/pantry/${p.slug}`} className="group flex items-center gap-6">
                  <div className="w-28 shrink-0 bg-surface p-2 ring-1 ring-line">
                    <ImageFrame
                      src={p.image}
                      alt={p.name}
                      ratio="4/5"
                      tint={p.tint}
                    />
                  </div>
                  <div>
                    <p className="font-display text-sm italic text-ink-faint">
                      {p.english}
                    </p>
                    <h3 className="mt-1 font-serifko text-title text-ink transition-colors group-hover:text-peanut">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-caption text-ink-faint">{p.tagline}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
