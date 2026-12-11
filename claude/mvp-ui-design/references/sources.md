# 출처와 근거 수준

조사일: 2026-12-10. 공개 문서에서 확인한 것만 "기준", 관찰·일반화는 "경향"으로 표시했다. 결정에 쓰기 전에 원문을 다시 확인할 것.

## 토스
- [앱인토스 소비자 UX 가이드](https://developers-apps-in-toss.toss.im/landing-page/landing-page-en/design/consumer-ux-guide) — 기준: 그래픽 절제(핵심 그래픽 1개, 아이콘·이모지 한 번에 하나, 아이콘 24~40px), 탭바 2~5개, 브랜드 색은 버튼 등 진입점, CTA 규칙(결과 예측 가능, 위 설명 반복 금지), 다크패턴 금지 목록, 라이팅(해요체, 능동형, 긍정형, 과한 존칭 금지, 명사 덩어리 풀기). 앱인토스 미니앱 대상 가이드라 해상도·탭바 형태 등은 그 환경 전용.
- [앱인토스 TDS 컴포넌트](https://developers-apps-in-toss.toss.im/design/components) — 기준: 핵심 컴포넌트 구성(Badge, Border, BottomCTA, Button, Asset, ListRow, ListHeader, Navigation, Paragraph, Tab, Top). TDS는 앱인토스 서비스 범위에서만 쓸 수 있는 라이선스 — 코드·에셋은 가져오지 말고 구성 방식만 참고.
- [토스 UX 라이터 인터뷰](https://toss.im/tossfeed/article/UXwriter-interview) — 기준: 잡초 뽑기, 라이팅 규칙을 컴포넌트에 심기, 버튼 문구 패턴("~하기", "확인/다음", 버튼 2개면 "닫기/다음에"), 바텀시트 제목 한 줄, 과장 문구 지양.
- 토스 디자인 관련 기사 — 경향: TDS가 플랫폼별로 확장되고 "AI-Native Design System"을 지향.
- 경향(관찰): 한 화면 한 질문의 입력 단계형 흐름, 큰 제목 + 하단 고정 CTA. 공식 문서에 같은 문장으로 적힌 규칙은 아님.

## 당근 SEED
- [color](https://seed-design.io/llms/foundations/color.txt), [color role](https://seed-design.io/llms/foundations/color/color-role.txt) — 기준: 속성(fg/bg/stroke) × 역할(brand, neutral, positive, warning, critical, informative) × 변형 × 상태의 역할 토큰, 팔레트는 예외용, 라이트/다크 대응, 의도된 조합의 대비 보장(APCA), 외곽선용 stroke와 내부 구분선용 stroke 구분.
- [typography](https://seed-design.io/llms/foundations/typography.txt) — 기준: 크기 11~48px의 14단계와 짝 줄높이(예: 16/22, 24/32), 두께 400/500/700, 시스템 폰트(Windows는 Pretendard).
- [spacing](https://seed-design.io/llms/foundations/spacing.txt) — 기준: 2px·4px 단위 토큰, 화면 여백 16px, 컴포넌트 내부 12px, 내비-제목 20px, 화면 하단 56px, 텍스트 사이 6px, 안전영역 기준 여백.
- [radius](https://seed-design.io/llms/foundations/radius.txt) — 기준: 2~24px 단계 + full.
- [GitHub daangn/seed-design](https://github.com/daangn/seed-design) — 경향: 단일 토큰 소스에서 웹·iOS·Android로 배포, LLM 문서·MCP 제공.

## 이 스킬의 값
- `tokens.md`의 값(회색 팔레트, 예시 브랜드 파랑, 버튼·입력 높이, 화면 여백 20px 등)은 위 구조를 참고해 이 스킬이 정한 **중립 시작값**이다. 특정 회사의 실제 값이 아니다.
- UX 이론(`ux-laws.md`)은 닐슨 노먼 그룹의 휴리스틱, 잘 알려진 인지심리 법칙(Laws of UX로 정리된 것들), WCAG 2.x에서 가져왔다.

## 아직 확인하지 못한 것
- 토스 TDS의 버튼·바텀시트·리스트 행 실제 수치, 토스 타이포·간격 수치
- 카카오·네이버·배민·라인의 공개 디자인 시스템 문서 — 다음에 보강할 것
