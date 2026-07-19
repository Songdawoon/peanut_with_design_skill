# 오직땅콩 · The Pure Peanut — Issue No.1

땅콩버터 브랜드 **오직땅콩**의 매거진형 스크롤리텔링 웹사이트.
정적 쇼핑몰이 아닌, 한 권의 잡지처럼 읽어 내려가다 마지막에 조용히 구매로
이어지는 에디토리얼 경험을 목표로 합니다.

## 스택

- **Next.js 14** (App Router) · **TypeScript**
- **Tailwind CSS** — 웜 브라운 브랜드 컬러 시스템 (CSS Custom Properties)
- **Framer Motion** — 시를 읽듯 천천히 떠오르는 Fade-up 모션
- **폰트** — 고운 돋움(본문/UI) · Gowun Batang(한글 에디토리얼 헤드) · Playfair Display(영문 세리프 타이틀)

## 실행

```bash
npm install
npm run dev        # 개발 서버 (http://localhost:3000, 핫 리로드)
npm run build      # 정적 사이트 내보내기 → out/ 생성
npm run preview    # out/ 을 로컬에서 정적 서빙해 확인
```

> **백엔드 없음 / 100% 정적 프론트엔드**
> `next.config.mjs`의 `output: 'export'`로 `npm run build` 시 서버 없이
> 동작하는 정적 파일이 `out/`에 생성됩니다. 별도 API·서버 런타임이 없어
> GitHub Pages처럼 정적 호스팅에 그대로 올릴 수 있습니다.

## GitHub Pages 배포

`.github/workflows/deploy.yml`가 `main` 브랜치 push 시 자동 빌드·배포합니다.

1. GitHub 저장소 → **Settings → Pages → Source: GitHub Actions** 선택
2. `main`에 push (또는 Actions 탭에서 수동 실행)

프로젝트 페이지(`https://<아이디>.github.io/<저장소>/`)의 sub-path는
워크플로가 `NEXT_PUBLIC_BASE_PATH=/<저장소이름>`을 **자동 주입**하므로
저장소 이름이 무엇이든 별도 수정 없이 자산 경로가 맞춰집니다.

- **사용자/조직 페이지**(`<아이디>.github.io`) 또는 **커스텀 도메인**으로
  루트에서 서빙한다면 워크플로의 `NEXT_PUBLIC_BASE_PATH`를 빈 값으로 두세요.
- `public/.nojekyll`는 GitHub Pages가 `_next` 폴더를 무시하지 않도록 하는
  필수 파일입니다(삭제 금지).

## 구조

| 경로 | 내용 |
| --- | --- |
| `/` | 매거진 본편 — Cover → Prologue → Ch.1 Origin → Ch.2 Artisan → Ch.3 Lifestyle → Pantry 티저 |
| `/pantry` | The Pantry(스토어) — 갤러리형 제품 진열 |
| `/pantry/[slug]` | 제품 상세 — 성분 도넛 차트 + 정기구독 CTA |

챕터 이동은 우측 상단 **햄버거 → 풀스크린 목차**로도 가능합니다.

## 디자인 시스템

| 토큰 | 값 | 용도 |
| --- | --- | --- |
| `peanut` | `#8B5A2B` | 메인 웜 브라운 |
| `peanut-deep` | `#5E3A1A` | 진한 로스팅 / CTA |
| `cream` | `#F5DEB3` | 크림톤 서브 |
| `ivory` | `#FFF8DC` | 기본 배경(여백) |
| `forest` | `#4C7031` | 딥 그린 포인트 |

색상은 모두 `app/globals.css`의 CSS 변수 → `tailwind.config.ts`에서 매핑됩니다.
아이보리 여백이 무드의 핵심이라 **의도적으로 라이트 전용**으로 구성했습니다.

## 사진 교체 방법

지금은 톤에 맞는 Unsplash 임시 사진이 들어가 있고, URL이 깨져도
`ImageFrame` 컴포넌트가 **브랜드 톤 그라데이션 프레임**으로 자동 대체합니다
(레이아웃이 절대 무너지지 않음).

실제 에디토리얼 컷으로 교체하려면:

- **커버**: `components/site/Cover.tsx`의 `<img src=...>`
- **챕터 사진**: 각 `components/site/Chapter*.tsx`의 `ImageFrame src`
- **제품 사진**: `data/products.ts`의 `image` 필드

> 촬영 무드: 자연광(window light) · 얕은 심도 · 제품보다 사람과 자연에 집중.
