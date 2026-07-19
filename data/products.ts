export type Product = {
  slug: string
  name: string
  english: string
  tagline: string
  price: number
  weight: string
  description: string
  story: string
  notes: string[]
  composition: { label: string; value: number; color: string }[]
  image?: string
  tint: 'peanut' | 'cream' | 'forest' | 'ivory'
}

// Photos: drop real editorial shots into `image`. Missing/broken URLs fall back
// to an on-brand gradient frame automatically (see ImageFrame).
export const products: Product[] = [
  {
    slug: 'original-smooth',
    name: '100% 오리지널 스무디',
    english: 'Original Smooth',
    tagline: '가장 순수한 한 스푼',
    price: 12000,
    weight: '340g',
    description:
      '갓 볶은 유기농 땅콩을 맷돌 방식으로 곱게 갈아낸, 가장 담백한 기본. 빵에 바르면 실크처럼 퍼집니다.',
    story:
      '오직 땅콩과 아주 약간의 천일염. 설탕도, 팜유도 넣지 않았습니다. 병을 열면 볶은 땅콩의 온기가 먼저 인사합니다.',
    notes: ['맷돌 제분 · 부드러운 텍스처', '천일염 한 꼬집', '무가당 · 무팜유'],
    composition: [
      { label: '유기농 땅콩', value: 99, color: 'var(--color-peanut)' },
      { label: '천일염', value: 1, color: 'var(--color-forest)' },
    ],
    // Awaiting final editorial photo — uses on-brand cream gradient frame for now.
    image: undefined,
    tint: 'cream',
  },
  {
    slug: 'crunch',
    name: '식감이 살아있는 크런치',
    english: 'Living Crunch',
    tagline: '씹을수록 고소한 시간',
    price: 13000,
    weight: '340g',
    description:
      '굵게 부순 땅콩 조각을 그대로 살렸습니다. 한 입마다 톡톡 터지는 식감이 아침을 깨웁니다.',
    story:
      '기계가 아니라 사람이 굵기를 정합니다. 너무 곱지도, 너무 거칠지도 않게 — 땅콩의 결이 느껴지는 그 지점에서 멈춥니다.',
    notes: ['굵게 부순 땅콩 조각', '풍부한 씹는 맛', '무가당 · 무팜유'],
    composition: [
      { label: '유기농 땅콩', value: 99, color: 'var(--color-peanut)' },
      { label: '천일염', value: 1, color: 'var(--color-forest)' },
    ],
    image:
      'https://images.unsplash.com/photo-1567892737950-30c4db37cd89?auto=format&fit=crop&w=1200&q=80',
    tint: 'cream',
  },
  {
    slug: 'gift-set',
    name: '선물용 패키지',
    english: 'The Gift Pantry',
    tagline: '마음을 담는 저장고',
    price: 32000,
    weight: '340g × 2',
    description:
      '오리지널과 크런치를 리넨 보자기에 곱게 싸 담았습니다. 손편지 카드를 더해 소중한 이에게.',
    story:
      '건강한 아침을 선물한다는 것. 화려한 포장 대신, 오래 두고 싶은 담백한 정성을 담았습니다.',
    notes: ['오리지널 + 크런치 구성', '리넨 보자기 · 손편지 카드', '선물 메시지 각인 가능'],
    composition: [
      { label: '유기농 땅콩', value: 99, color: 'var(--color-peanut)' },
      { label: '천일염', value: 1, color: 'var(--color-forest)' },
    ],
    image:
      'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1200&q=80',
    tint: 'forest',
  },
]

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function formatKRW(n: number) {
  return `₩${n.toLocaleString('ko-KR')}`
}
