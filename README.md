# 오직땅콩 · The Pure Peanut — Issue No.1

에디토리얼 매거진형 브랜드 사이트. **순수 정적 프론트엔드**(빌드 없음, 프레임워크 없음, `node_modules` 없음)로 작성되어 GitHub Pages가 파일을 그대로 서빙합니다.

> 우리는 잼을 만드는 것이 아니라, 매일 아침의 건강한 여유를 만듭니다. — 0% 설탕, 0% 팜유, 100% 땅콩.

## 구성

```
index.html                  표지 → 프롤로그 → Ch.1~3 → Pantry 티저 → Footer
pantry/index.html           스토어 (제품 3종 갤러리)
pantry/original-smooth.html 제품 상세 — 오리지널 스무디
pantry/crunch.html          제품 상세 — 크런치
pantry/gift-set.html        제품 상세 — 선물 패키지
styles.css                  전체 디자인 시스템 (CSS 변수 기반)
script.js                   메뉴 · 스크롤 fade-up · 커버 패럴럭스 · 성분 도넛 · 구매 패널
404.html                    브랜드 톤 not-found (자기완결형)
.nojekyll                   Jekyll 처리 비활성화
```

의존성이 전혀 없으므로 별도 설치·빌드가 필요 없습니다.

## 로컬에서 보기

파일을 브라우저로 바로 열거나(`index.html`), 정적 서버를 띄웁니다:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## 배포 (GitHub Pages)

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 저장소 루트를 그대로 Pages에 게시합니다.
최초 1회만 저장소 **Settings → Pages → Source**를 **`GitHub Actions`**로 지정하세요.

- 공개 주소: `https://songdawoon.github.io/peanut_with_design_skill/`

## 디자인

Google Stitch(Material You 3) 기반 **Material Vivid** 프로토콜 적용.

- 컬러: 웜브라운 `#8B5A2B` · 크림 `#F5DEB3` · 아이보리 `#FFF8DC` · 딥그린 `#4C7031`
- 타이포: 고운 돋움(본문) + Gowun Batang(국문 세리프) + Playfair Display(영문 세리프)
- 모션: 스크롤 fade-up, 풀스크린 목차 메뉴, 커버 패럴럭스, 성분 도넛 애니메이션
- 이미지: 로드 실패 시 브랜드 그라디언트 프레임으로 자동 대체
