import type { Metadata } from 'next'
import { Gowun_Dodum, Gowun_Batang, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/site/Header'

const gowunDodum = Gowun_Dodum({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-gowun',
  display: 'swap',
})

const gowunBatang = Gowun_Batang({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-batang',
  display: 'swap',
})

const playfair = Playfair_Display({
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '오직땅콩 · The Pure Peanut — Issue No.1',
  description:
    '우리는 잼을 만드는 것이 아니라, 매일 아침의 건강한 여유를 만듭니다. 0% 설탕, 0% 팜유, 100% 땅콩.',
  keywords: ['오직땅콩', '땅콩버터', '유기농', '수제', 'The Pure Peanut'],
  openGraph: {
    title: '오직땅콩 · The Pure Peanut — Issue No.1',
    description: '0% 설탕, 0% 팜유, 100% 땅콩. 매일 아침의 건강한 여유.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ko"
      className={`${gowunDodum.variable} ${gowunBatang.variable} ${playfair.variable}`}
    >
      <body className="font-sans bg-surface text-ink antialiased">
        <Header />
        {children}
      </body>
    </html>
  )
}
