# 기본 토큰

당근 SEED의 구조(역할 토큰 = 속성 × 역할 × 변형, 4px 간격, 16px 본문)를 참고해 만든 **중립 시작 세트**다. 값은 이 스킬의 것이며 특정 회사 브랜드 값이 아니다. 브랜드 색 하나(`--brand-*`)만 바꿔 쓴다.

## 규칙
- 화면 코드에는 **역할 토큰만** 쓴다(`--fg-neutral`, `--bg-brand-solid`). 팔레트(`--gray-700`)는 역할 토큰으로 표현할 수 없는 예외에만.
- 간격·반경·글자 크기는 아래 단계 밖의 값을 만들지 않는다. 애매하면 가까운 단계로 맞춘다.
- 다크 모드는 역할 토큰의 값만 바꿔서 대응한다(팔레트를 직접 쓰면 다크 모드가 깨진다).
- 대비: 본문 텍스트 4.5:1 이상, 큰 글씨(24px 이상 또는 19px 굵게)와 아이콘·경계선 3:1 이상(WCAG 2.x AA). 브랜드 색 위의 흰 글씨가 4.5:1이 안 되면 브랜드 색을 진하게 한 `-solid` 값을 따로 둔다.

## CSS 시작 세트
```css
:root {
  /* 팔레트 — 중립 회색 (00=가장 밝음) */
  --gray-00: #ffffff; --gray-50: #f7f8fa; --gray-100: #f2f3f6; --gray-200: #e8eaee;
  --gray-300: #dcdfe4; --gray-400: #c4c8cf; --gray-500: #a3a8b1; --gray-600: #858b96;
  --gray-700: #5f6672; --gray-800: #434852; --gray-900: #2a2e35; --gray-1000: #16181c;

  /* 브랜드 — 프로젝트마다 이 4개만 바꾼다 (예: 파랑 계열) */
  --brand-50: #ebf2ff; --brand-500: #3b74f2; --brand-600: #2b62de; --brand-700: #1f4fbd;

  /* 상태 */
  --red-500: #e5484d; --red-50: #fff0f0;
  --green-600: #1c8a4e; --green-50: #eaf7ef;
  --yellow-600: #b26b00; --yellow-50: #fff6e0;

  /* 역할 — 전경(fg) */
  --fg-neutral: var(--gray-1000);        /* 제목·본문 */
  --fg-neutral-muted: var(--gray-800);   /* 보조 본문 */
  --fg-neutral-subtle: var(--gray-700);  /* 설명·캡션 */
  --fg-placeholder: var(--gray-600);
  --fg-disabled: var(--gray-500);
  --fg-brand: var(--brand-600);
  --fg-critical: var(--red-500);
  --fg-positive: var(--green-600);
  --fg-on-solid: #ffffff;                /* 진한 배경 위 글자 */

  /* 역할 — 배경(bg) */
  --bg-layer-default: var(--gray-00);    /* 화면 기본 */
  --bg-layer-basement: var(--gray-100);  /* 카드 뒤 바탕 */
  --bg-layer-floating: var(--gray-00);   /* 시트·팝오버 */
  --bg-neutral-weak: var(--gray-100);    /* 보조 버튼·칩 */
  --bg-brand-solid: var(--brand-600);    /* 주요 버튼 */
  --bg-brand-solid-pressed: var(--brand-700);
  --bg-brand-weak: var(--brand-50);
  --bg-critical-weak: var(--red-50);
  --bg-positive-weak: var(--green-50);
  --bg-warning-weak: var(--yellow-50);
  --bg-disabled: var(--gray-200);
  --bg-overlay: rgba(0, 0, 0, 0.45);

  /* 역할 — 선(stroke) */
  --stroke-neutral: var(--gray-300);       /* 입력창·아웃라인 버튼 외곽 */
  --stroke-neutral-muted: var(--gray-200); /* 내부 구분선 (외곽선으로 쓰지 않음) */
  --stroke-focus: var(--brand-500);

  /* 타이포 — 크기/줄높이 짝 (16px 본문 기준) */
  --font-sans: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif;
  --t-caption: 12px/16px;   /* 보조 라벨, 최소 크기 */
  --t-small: 13px/18px;     /* 캡션·메타 정보 */
  --t-body-s: 14px/20px;    /* 밀도 높은 목록 */
  --t-body: 16px/24px;      /* 기본 본문·입력 (모바일 입력은 16px 이상: iOS 확대 방지) */
  --t-subtitle: 18px/26px;  /* 리스트 제목·섹션 제목 */
  --t-title-s: 20px/28px;
  --t-title: 24px/32px;     /* 화면 제목 */
  --t-display: 28px/38px;   /* 결과·금액 강조 */
  --fw-regular: 400; --fw-medium: 500; --fw-semibold: 600; --fw-bold: 700;

  /* 간격 — 4px 단위 */
  --s-1: 4px; --s-1h: 6px; --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 20px;
  --s-6: 24px; --s-8: 32px; --s-10: 40px; --s-12: 48px; --s-14: 56px; --s-16: 64px;
  --gutter: var(--s-5);          /* 화면 좌우 여백: 모바일 20px (16~24 사이에서 선택해 고정) */
  --gap-component: var(--s-3);   /* 컴포넌트 내부·버튼 사이 */
  --gap-section: var(--s-8);     /* 섹션 사이 */
  --gap-text: var(--s-1h);       /* 제목과 설명 사이 */

  /* 반경 */
  --r-xs: 4px;  /* 배지 */
  --r-s: 8px;   /* 칩·작은 버튼 */
  --r-m: 12px;  /* 입력창·기본 버튼 */
  --r-l: 16px;  /* 카드·큰 버튼 */
  --r-xl: 24px; /* 바텀시트 위 모서리 */
  --r-full: 9999px;

  /* 크기 */
  --touch-min: 44px;       /* 터치 영역 최소 (iOS 44pt / Android 48dp) */
  --btn-h-l: 56px;         /* 하단 고정 CTA */
  --btn-h-m: 48px;         /* 기본 버튼 */
  --btn-h-s: 36px;         /* 인라인 작은 버튼 (터치 영역은 44 유지) */
  --field-h: 52px;
  --listrow-min-h: 56px;
  --icon-s: 20px; --icon-m: 24px;

  /* 그림자·모션 */
  --shadow-floating: 0 4px 16px rgba(0,0,0,.08), 0 1px 3px rgba(0,0,0,.06);
  --motion-fast: 120ms;    /* 눌림 */
  --motion-base: 200ms;    /* 시트·토스트 등장 */
  --ease-out: cubic-bezier(.2, .8, .2, 1);
}

@media (prefers-color-scheme: dark) {
  :root {
    --fg-neutral: #f2f3f5; --fg-neutral-muted: #cfd2d8; --fg-neutral-subtle: #a3a8b1;
    --fg-placeholder: #858b96; --fg-disabled: #5f6672; --fg-brand: #6d9bff;
    --bg-layer-default: #16181c; --bg-layer-basement: #0e0f12; --bg-layer-floating: #22252b;
    --bg-neutral-weak: #2a2e35; --bg-brand-weak: #1a2a4d; --bg-disabled: #2a2e35;
    --stroke-neutral: #434852; --stroke-neutral-muted: #2a2e35;
  }
}

@media (prefers-reduced-motion: reduce) {
  :root { --motion-fast: 0ms; --motion-base: 0ms; }
}
```

## 데스크톱·대시보드 조정
- 본문 기본을 14~15px로 낮춰 밀도를 올릴 수 있다(단 화면 공유·발표용 화면은 16px 이상 유지).
- 좌우 여백 대신 최대 너비(콘텐츠 720px, 대시보드 1280~1440px)와 그리드 간격 16~24px.
- 버튼 높이 36~40px, 리스트 행 44~48px.

## 브랜드 색 고르는 법
1. 서비스 성격에 맞는 색상(hue) 하나를 고른다. 금융·생산성 = 파랑 계열, 지역·커뮤니티 = 주황·초록, 음식 = 민트·빨강 등은 **관습**일 뿐 규칙은 아니다.
2. `-600`에서 흰 글자 대비 4.5:1 이상이 나오게 명도를 맞춘다.
3. 브랜드 색은 주요 버튼·선택 상태·링크에만. 배경이나 큰 면적에 깔지 않는다.
