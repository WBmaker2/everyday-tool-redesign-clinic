# 생활도구 리디자인 클리닉 MVP 구현 계획

**목표:** 초등 1~2학년 학생이 생활도구를 사용하는 가상의 장면에서 불편의 근거를 발견하고, 도구의 모양·기능·재료와 표면을 바꾼 뒤 같은 조건으로 전후를 시험하여 자신의 설계 이유를 그림과 짧은 문장으로 설명하도록 돕는 서버 없는 창의 활동 웹앱을 구현합니다.

**아키텍처:** 별도 저장소 `everyday-tool-redesign-clinic`에 Vite, React, TypeScript 기반 정적 앱을 구성합니다. 학생은 자유 그리기나 드래그 대신 큰 선택 버튼으로 부품 카드를 조립하고, 로컬 SVG 레이어로 즉시 바뀐 모습을 확인합니다. 호환 규칙·시험 결과·문장 생성은 UI와 분리된 순수 함수로 구현하여 입력이 같으면 항상 같은 교육적 피드백을 제공합니다.

**기술 스택:** Vite, React, TypeScript, CSS, SVG, Vitest, React Testing Library, Playwright, Node.js

**현재 상태:** 이 문서는 구현 계획만 정의합니다. 승인 전에는 새 저장소 생성, 패키지 설치, 코드 작성, 테스트 실행, 커밋, 배포, HVC 등록을 하지 않습니다.

## 1. 근거 자료와 교육과정 연결

### 확인 자료

- 기존 앱 비교: [`docs/vibehong-webapp-catalog.md`](../../vibehong-webapp-catalog.md), 2026-07-11 기준 56개
- 성취기준 원문: `★(초)2022개정교육과정교과별성취수준(1~2학년군).pdf`
- 페이지 번호는 PDF 뷰어에 표시되는 파일 쪽수를 기준으로 합니다.

### 관련 성취기준

| 역할 | 성취기준 | 이 앱에서 지원하는 활동 | 원문 위치 |
|---|---|---|---|
| 핵심 | `[2슬04-01] 생활도구의 모양이나 기능을 탐색하고 바꾸어본다.` | 생활도구의 모양·기능·쓰임을 살펴보고 불편을 줄이도록 일부를 바꿉니다. | PDF 73쪽 |
| 보조 | `[2슬04-02] 상상한 것을 다양한 매체와 재료로 구현한다.` | 상상한 변화를 SVG 조립 결과와 리디자인 처방전으로 표현합니다. | PDF 73쪽 |
| 보조 | `[2바04-01] 모두를 위한 생활환경을 만드는 데 참여한다.` | 가상의 사용자가 겪는 어려움에 공감하고 더 편리한 도구를 제안합니다. | PDF 60쪽 |
| 보조 | `[2국06-02] 일상의 경험과 생각을 글과 그림으로 표현한다.` | 바꾸기 전·후 그림과 선택형 문장으로 설계 생각을 나타냅니다. | PDF 24쪽 |
| 보조 | `[2국01-04] 자신의 경험이나 생각을 바른 자세로 발표한다.` | 완성된 처방전을 보며 짝이나 학급에 말로 설명합니다. | PDF 21쪽 |

### 연결 원칙

- `[2슬04-01]`을 중심 성취기준으로 삼고, 나머지는 활동을 보완하는 연결 근거로 사용합니다.
- 앱 하나로 위 성취기준 전체를 충족한다고 표현하지 않습니다.
- 디지털 조립은 상상을 빠르게 시험하는 매체입니다. 실제 재료로 만들고 만져 보는 활동을 완전히 대신한다고 설명하지 않습니다.
- 성취수준 A·B·C를 학생용 점수나 등급으로 노출하지 않습니다. 여러 관점을 살피고 수정하는 경험을 제공하는 교사용 설계 근거로만 활용합니다.
- 그림 솜씨, 글의 길이, 읽기 속도는 평가하지 않습니다.
- 실제 학생의 신체적 어려움이나 개인정보를 묻지 않습니다. 모든 사용 장면은 앱에 포함된 가상의 상황으로 제시합니다.

## 2. 기술·상호작용 접근 비교와 결정

| 접근 | 방식 | 장점 | 위험 | 결정 |
|---|---|---|---|---|
| 자유 캔버스 | 학생이 도구를 직접 그리거나 도형을 끌어 놓음 | 표현의 자유가 큼 | 저학년의 조작 부담, 그림 실력 중심 평가, 접근성·저장 구조 복잡도 증가 | MVP 제외 |
| 고정 정답 카드 | 문제마다 하나의 정답 부품을 고름 | 구현이 가장 단순함 | 디자인을 정답 찾기로 오해하고 여러 해법과 절충을 배우기 어려움 | 채택하지 않음 |
| 조립 카드와 단계형 안내의 혼합 | 불편의 근거를 찾고, 모양·기능·재료·표면 부품을 버튼으로 붙인 뒤 시험함 | 큰 버튼, 여러 타당한 해법, 즉시 비교, 결정적 테스트가 가능 | 부품 조합과 피드백 규칙의 사전 검수가 필요함 | **MVP 채택** |

### 선택 이유

- 저학년에게 빈 화면을 주는 대신 관찰할 장면과 바꿀 수 있는 부품을 명확히 제공합니다.
- 드래그 전용 UI를 쓰지 않고 실제 `button` 요소로 선택하여 터치·키보드·보조기기에서 같은 활동을 할 수 있습니다.
- 하나의 불편마다 적어도 두 가지 안전한 해결안을 허용하여 “정답 모양은 하나”라는 오개념을 막습니다.
- 로컬 SVG 레이어는 캔버스보다 선명하고, 확대·반응형·자동 테스트·접근 가능한 대체 설명을 다루기 쉽습니다.
- 실제 AI 이미지 생성, 외부 API, 업로드 없이 교실의 느린 네트워크에서도 최초 로딩 후 활동할 수 있습니다.

## 3. 기존 56개 앱과의 차별화

카탈로그 56개에는 생활도구의 불편 근거를 찾아 모양·기능·재료·표면을 바꾸고 같은 조건으로 다시 시험하는 직접 중복 앱이 없습니다. 다만 아래 앱과 시각 표현이나 일부 조작 방식이 비슷해지지 않도록 경계를 둡니다.

| 기존 앱·유형 | 겹칠 수 있는 요소 | 본 앱의 차별화 기준 |
|---|---|---|
| 요리조리 도형 변신 마법사 | 모양을 바꾸는 조작 | 도형의 각·변·성질이 아니라 구체적인 사용 불편을 해결하기 위해 생활도구의 일부를 바꿉니다. |
| 대칭 아트 스튜디오·도형 코딩 미술관 | 시각 결과와 창작물 | 장식이나 작품 전시가 아니라 `불편 → 설계 목표 → 시험 → 수정`의 근거를 남깁니다. |
| 디지털 팔레트 | 색·재료 선택 | 색칠이 아니라 부드러움, 단단함, 미끄럼 방지처럼 기능에 영향을 주는 재료·표면 특성을 선택합니다. |
| 오늘의 날씨 코디네이터 | 상황에 맞는 물건 선택 | 준비된 정답 물건을 고르지 않고 같은 생활도구를 바꾼 뒤 다시 시험합니다. |
| LinkEffect | 원인과 결과 연결 | 카드 연결에서 끝나지 않고 바꾸기 전·후 사용 시험과 새로 생긴 불편까지 비교합니다. |
| 디지털 수평잡기 실험실 | 균형 시험 시각화 | 물리 법칙 탐구가 아니라 가상의 사용자 장면에서 안정성과 편의성을 함께 판단합니다. |
| 뚝딱뚝딱 문장 만들기 공장 | 카드형 문장 완성 | 기차·단어 블록 표현을 피하고, 학생의 설계 선택으로 리디자인 설명문이 만들어집니다. |
| 용돈·경제 활동 앱 | 도구의 가치 판단 | 가격, 예산, 구매, 상점 요소 없이 사용성과 포용적 설계에 집중합니다. |

### 차별화 검수 규칙

- 핵심 순환은 항상 `사용 장면 관찰 → 누가·언제·어디가 불편한지 근거 찾기 → 설계 목표 → 모양·기능·재료·표면 변경 → 전후 시험 → 이유 설명`입니다.
- “클리닉”에서 진료받는 대상은 생활도구이며, 학생이나 가상의 사용자를 환자로 표현하지 않습니다.
- 모든 불편에 복수의 타당한 해결안을 두고 장점과 절충을 함께 보여 줍니다.
- 갤러리, 좋아요, 랭킹, 타이머, 랜덤 뽑기, 상점, 점수판을 넣지 않습니다.
- 학생의 자유 그림·사진·음성·이름을 입력하거나 업로드하지 않습니다.

## 4. MVP 제품 계약

### 기본 정보

| 항목 | 결정 |
|---|---|
| 앱 이름 | 생활도구 리디자인 클리닉 |
| 대상 | 초등 1~2학년, 교사 안내 또는 읽기 가능한 2인 짝과 함께하는 활동 |
| 1회 활동 시간 | 15~20분 |
| 한 세션 범위 | 세 생활도구 중 하나를 골라 한 번의 리디자인 순환 완료 |
| 핵심 도구 | 굴러가는 풀뚜껑, 잡기 힘든 가방 지퍼, 넘어지는 연필꽂이 |
| 입력 방식 | 큰 선택 버튼과 카드 조립, 자유 입력 없음 |
| 시각 결과 | 로컬 SVG의 바꾸기 전·후 레이어 비교 |
| 시험 | 도구마다 고정된 두 가지 사용 조건 |
| 수정 기회 | 시험 후 적어도 한 번 보장 |
| 최종 산출물 | 그림과 한 문장으로 된 `리디자인 처방전` |
| 저장 | 메모리에서만 유지하며 새로고침 시 초기화 |
| 네트워크 | 초기 정적 파일 외 API·동적 서버 요청 없음 |
| 평가 | 점수·등급 없이 해결 정도, 설계 이유, 새 불편을 요약 |

### 학습 목표

학생은 활동 후 다음을 할 수 있어야 합니다.

1. 생활도구의 모양, 기능, 재료·표면, 쓰임을 관찰합니다.
2. 가상의 사용 장면에서 어떤 순간이 불편한지 고릅니다.
3. 불편을 줄이기 위해 도구의 일부를 두 가지 이상의 방식으로 바꿀 수 있음을 압니다.
4. 같은 조건에서 바꾸기 전과 후를 시험합니다.
5. 편리해진 점과 새로 생긴 불편을 함께 살핍니다.
6. 자신이 무엇을 왜 바꾸었는지 그림과 짧은 문장으로 설명합니다.

### 학생 활동 흐름

1. **도구 접수:** 세 도구 중 하나를 선택합니다.
2. **불편 관찰:** 가상의 사용 장면에서 부분을 살피고 `누가·언제·무슨 일이 생겼는지` 그림 근거를 연결합니다.
3. **바꾸기 처방:** `모양`, `기능`, `재료·표면` 중 한 방향과 부품 카드를 선택합니다. 선택 전에 같은 두 시험과 장소 제약을 그림으로 확인합니다.
4. **모습 확인:** 바뀐 도구를 SVG 미리보기로 확인합니다.
5. **같은 조건 시험:** 바꾸기 전과 같은 두 조건으로 시험합니다.
6. **결과 살피기:** `이 시험에서는 불편이 줄었어요`, `조금 나아졌어요`, `새 불편이 생겼어요`를 확인합니다.
7. **한 번 더 고치기:** 필요하면 다른 부품으로 교체하고 다시 시험합니다.
8. **처방전 완성:** 바꾸기 전·후 그림과 설계 이유 문장을 확인하고 말로 발표합니다.

### MVP에서 제외

- 로그인, 학급 코드, 교사 대시보드, 클라우드 저장, 분석 로그
- 실제 학생의 특성·장애·불편 경험 수집
- 자유 캔버스, 사진 업로드, 음성 녹음, AI 이미지 생성
- 학생이 직접 생활도구나 부품 데이터를 추가하는 제작 도구
- 칼, 불, 전기, 약, 교통안전처럼 잘못된 모방이 위험한 소재
- 실제 브랜드와 상품 비교, 가격·구매·예산 활동
- 정답 점수, 별점, 배지, 시간 제한, 친구 간 순위
- 앱 안에서 실제 제작 가능성이나 제품 안전을 보증하는 표현
- 배포, HVC 관리자 등록, 정적 갤러리 동기화

## 5. 세 가지 생활도구 시나리오

### 공통 시나리오 규칙

- 실제 학생이 아닌 가상의 사용 장면을 사용합니다.
- 도구마다 불편 두 가지, 바꿀 수 있는 부품 네 가지, 시험 조건 두 가지를 제공합니다.
- 불편 하나당 내부 판정 `solved`에 도달할 수 있는 안전한 부품을 적어도 두 개 둡니다.
- 일부 부품은 한 시험에서는 좋아지지만 다른 시험에서는 `조금 나아짐` 또는 `새 불편이 생김`이 될 수 있습니다.
- 학생에게 숨은 정답 번호나 성공 점수를 보여 주지 않습니다.
- 위험하거나 실제 제작을 권하는 문구 대신 “화면 속 생각 실험”임을 시작·결과 화면에 표시합니다.

### 시나리오 A: 굴러가는 풀뚜껑

| 항목 | 내용 |
|---|---|
| 가상 장면 | 약간 기울어진 책상에서 풀을 쓰며 한 손으로 종이를 잡고 있습니다. |
| 불편 1 | 둥근 뚜껑이 굴러가 책상 아래로 떨어집니다. |
| 불편 2 | 뚜껑 표면이 매끈하고 작아 한 손으로 열기 어렵습니다. |
| 시험 1 | `기울어진 책상 시험`: 뚜껑을 놓았을 때 멈추는지 봅니다. |
| 시험 2 | `한 손 열기 시험`: 종이를 잡은 채 뚜껑을 열기 쉬운지 봅니다. |
| 장소 제약 | 너무 큰 부품은 필통에 들어가기 어렵습니다. |

| 부품 ID | 학생용 이름 | 방향 | 주로 좋아지는 점 | 절충·새 불편 |
|---|---|---|---|---|
| `hex-cap` | 육각 뚜껑 | 모양 | 평평한 면이 굴러감을 막고 모서리를 잡기 쉽게 함 | 둥근 뚜껑보다 손에 닿는 느낌이 달라짐 |
| `small-wing` | 작은 잡기 날개 | 기능 | 굴러감을 막고 손가락을 걸어 열 수 있음 | 날개가 있는 쪽으로 놓아야 효과가 큼 |
| `grip-ridges` | 오돌토돌 미끄럼 방지 | 재료·표면 | 미끄러짐을 줄여 한 손으로 열기 쉬움 | 굴러가는 모양 자체는 일부만 개선 |
| `large-wing` | 아주 큰 잡기 날개 | 기능 | 잡고 여는 일은 쉬워짐 | 필통에 걸리거나 들어가지 않는 새 불편이 생김 |

### 시나리오 B: 잡기 힘든 가방 지퍼

| 항목 | 내용 |
|---|---|
| 가상 장면 | 장갑을 낀 사람이 운동장에서 가방을 열려고 합니다. |
| 불편 1 | 지퍼 손잡이가 너무 작아 손가락으로 잡기 어렵습니다. |
| 불편 2 | 매끈한 금속 손잡이가 장갑에서 미끄러집니다. |
| 시험 1 | `맨손 잡기 시험`: 작은 손으로 쉽게 잡을 수 있는지 봅니다. |
| 시험 2 | `장갑 잡기 시험`: 장갑을 낀 상태에서도 당길 수 있는지 봅니다. |
| 주변 제약 | 너무 긴 손잡이는 걸을 때 주변 물건에 걸릴 수 있습니다. |

| 부품 ID | 학생용 이름 | 방향 | 주로 좋아지는 점 | 절충·새 불편 |
|---|---|---|---|---|
| `large-loop` | 넓은 고리 | 모양 | 손가락을 넣어 맨손과 장갑으로 잡기 쉬움 | 원래 손잡이보다 공간을 더 차지함 |
| `textured-tab` | 말랑한 미끄럼 방지 손잡이 | 재료·표면 | 눌러 잡기 쉽고 장갑에서도 덜 미끄러움 | 고리처럼 손가락을 넣을 수는 없음 |
| `short-ribbon` | 짧은 천 끈 | 기능 | 손 전체로 잡아당길 수 있고 차갑지 않음 | 젖으면 마르는 시간이 필요함 |
| `extra-long-ribbon` | 아주 긴 천 끈 | 기능 | 멀리서도 잡기 쉬움 | 다른 물건에 걸리는 새 불편이 생김 |

### 시나리오 C: 넘어지는 연필꽂이

| 항목 | 내용 |
|---|---|
| 가상 장면 | 좁은 책상에서 긴 연필을 꺼내고 옆에서 책을 움직이고 있습니다. |
| 불편 1 | 긴 연필 하나를 꺼낼 때 연필꽂이가 함께 기울어집니다. |
| 불편 2 | 책상이 살짝 흔들리면 연필꽂이가 미끄러지거나 넘어집니다. |
| 시험 1 | `긴 연필 꺼내기 시험`: 한쪽의 긴 연필을 꺼내도 서 있는지 봅니다. |
| 시험 2 | `책상 살짝 흔들기 시험`: 작은 흔들림에도 자리를 지키는지 봅니다. |
| 장소 제약 | 바닥이 너무 넓으면 좁은 책상에서 책을 놓을 자리가 줄어듭니다. |

| 부품 ID | 학생용 이름 | 방향 | 주로 좋아지는 점 | 절충·새 불편 |
|---|---|---|---|---|
| `wide-base` | 넓은 받침 | 모양 | 기울어져도 버틸 수 있는 면을 넓힘 | 책상 공간을 조금 더 사용함 |
| `weighted-base` | 아래쪽 무게추 | 기능 | 무게 중심을 낮춰 꺼내기와 흔들림에 안정적임 | 들고 옮길 때 조금 무거움 |
| `non-slip-pad` | 미끄럼 방지 깔개 | 재료·표면 | 작은 흔들림에서 밀리지 않도록 함 | 한쪽 연필을 뺄 때 기울어짐은 일부만 개선 |
| `extra-wide-base` | 아주 넓은 받침 | 모양 | 넘어짐을 크게 줄임 | 책을 놓을 자리가 줄어드는 새 불편이 생김 |

## 6. 시험 결과와 피드백 계약

### 학생에게 보이는 세 결과

| 내부 값 | 학생 표현 | 표시 원칙 | 다음 행동 |
|---|---|---|---|
| `solved` | 이 시험에서는 불편이 줄었어요 | 체크 아이콘, 시험 조건, 조건부 문장을 함께 표시 | 다른 시험도 확인하거나 처방전으로 이동 |
| `improved` | 한 가지는 조금 나아졌어요 | 반원 아이콘과 좋아진 점·남은 점을 함께 표시 | 다른 부품을 비교해 볼 수 있음 |
| `new-tradeoff` | 이 시험에서 새 불편이 생겼어요 | 느낌표 아이콘과 새로 생긴 불편을 구체적으로 표시 | 부품 크기나 종류를 바꾸어 다시 시험 |

### 결정적 판정 계약

1. 각 시험에는 원래 도구에서 관찰되는 현상을 가리키는 `baselineObservationId`를 둡니다. 시험 카드에는 바꾸기 전 관찰을 먼저 보여 줍니다.
2. `문제 × 부품 × 시험` 48개 조합마다 검수된 `CompatibilityRule` 하나를 두고, 이 규칙의 `outcome`을 결과의 유일한 원천으로 사용합니다.
3. 부품에 별도의 해결·개선·절충 태그를 중복 저장하지 않습니다. 관련성 힌트와 안전한 해법 수는 `CompatibilityRule`에서 파생합니다.
4. 학생에게 제시하는 모든 부품은 선택한 불편이나 두 시험 중 하나를 적어도 일부 개선해야 합니다. 아무 효과도 없는 조합은 콘텐츠 검증 오류로 처리합니다.
5. 한 시험보다 다른 시험에 더 잘 맞는 부품에는 “이 부품은 어느 시험에서 더 도움이 될까요?”라는 낮은 강도의 힌트를 주되 선택을 막지 않습니다.
6. 일치하는 기준 관찰, 결과 규칙, 피드백이 없거나 둘 이상이면 추측하지 않고 개발·테스트 단계에서 오류를 냅니다.

### 판정 해석 원칙

- `solved`는 내부 판정 이름일 뿐이며 학생 화면에는 반드시 `이 시험에서는 불편이 줄었어요`라는 조건부 문장으로 표시합니다. 실제 제품 안전이나 완벽한 해결을 뜻하지 않습니다.
- 두 시험 중 하나가 해결되어도 다른 시험의 새 불편을 숨기지 않습니다.
- “틀렸어요”, “실패”, 감점, 경고음은 사용하지 않습니다.
- 시험 결과마다 `바뀐 부분 → 나타난 효과 → 남은 점` 순서로 한두 문장을 제공합니다.
- 두 시험을 모두 확인한 뒤 `그대로 처방전 만들기`와 `한 번 더 고치기`를 모두 제공합니다. 수정은 실패한 학생에게만 요구하는 벌이 아닙니다.
- 이미 좋은 결과가 나와도 다른 해법을 비교하기 위해 한 번 더 고칠 수 있습니다.

### 리디자인 처방전 문장

최종 문장은 자유 타이핑 없이 선택한 데이터의 검수된 문장 조각으로 만듭니다.

> `___할 때 ___가 불편해서, ___을/를 ___로 바꾸었습니다. 시험해 보니 ___해졌습니다.`

처방전에는 다음을 포함합니다.

- 도구 이름과 가상의 사용 장면
- 바꾸기 전 SVG와 바꾼 후 SVG
- 발견한 불편 한 가지
- 선택한 방향과 부품
- 두 시험의 결과
- 좋아진 점 한 가지와 절충 또는 남은 점 한 가지
- 위 템플릿으로 만든 한 문장
- `그림을 보며 친구에게 설명해 보세요` 발표 안내

## 7. 반드시 막을 오개념과 안전 원칙

| 오개념·위험 | 앱에서 막는 방법 |
|---|---|
| 리디자인은 예쁘게 꾸미는 일이다. | 색상 꾸미기 대신 불편과 기능에 연결된 모양·기능·재료·표면만 선택합니다. |
| 정답 모양은 하나뿐이다. | 불편마다 적어도 두 가지 `solved` 해법을 제공하고 결과에서 다른 방법도 보여 줍니다. |
| 크게 만들고 기능을 많이 넣으면 항상 좋다. | 아주 큰 부품은 공간·걸림이라는 새 불편을 만들도록 시험합니다. |
| 불편은 사용하는 사람의 잘못이다. | 피드백의 주어를 도구와 환경으로 두고 사람을 탓하는 표현을 금지합니다. |
| 한 사람에게 편하면 모두에게 편하다. | 맨손·장갑, 기울어진 책상·좁은 책상처럼 조건을 바꾸어 두 번 시험합니다. |
| 그림을 잘 그려야 좋은 디자인이다. | 자유 그림 점수 없이 선택 이유와 시험 비교만 다룹니다. |
| 화면에서 되면 실제로 만들어도 안전하다. | 시작·결과에 `화면 속 생각 실험`임을 표시하고 실제 제작 안전을 보증하지 않습니다. |
| 디지털 활동만으로 재료의 성질을 완전히 알 수 있다. | 후속 수업에서는 교사가 안전한 실제 재료로 확인할 수 있음을 안내하되 MVP에는 제작 지시를 넣지 않습니다. |

### 콘텐츠 금지 기준

- 칼날, 화상, 감전, 약 복용, 교통사고처럼 모방 위험이 있는 문제 상황을 만들지 않습니다.
- 실제 브랜드명, 실제 상품 사진, 실제 학생 이름·사진·음성을 사용하지 않습니다.
- 장애나 어려움을 웃음, 벌점, 결함으로 표현하지 않습니다.
- 성별·문화·가정 형편에 따라 특정 역할을 고정하지 않습니다.
- 깜박이는 효과, 갑작스러운 큰 소리, 빠른 제한 시간, 실패 애니메이션을 사용하지 않습니다.

## 8. 화면과 상호작용 설계

### 공통 앱 셸

- 상단 왼쪽에 앱 이름과 현재 단계, 오른쪽에 작은 `업데이트 내역` 버튼을 둡니다.
- `업데이트 내역` 버튼은 모든 화면에서 보이며 실제 터치 영역은 최소 44×44px입니다.
- 진행 표시는 `1. 살펴보기 → 2. 바꾸기 → 3. 시험하기 → 4. 설명하기` 네 구간으로 단순화합니다.
- 현재 단계는 색뿐 아니라 번호, 굵기, `aria-current="step"`으로 표시합니다.
- 본문에는 한 번에 하나의 핵심 질문과 최대 네 개의 선택 카드만 보여 줍니다.
- 하단에는 `이 활동은 화면 속 생각 실험이에요.`라는 짧은 안내를 둡니다.
- 브라우저 뒤로가기가 앱 상태를 깨뜨리지 않도록 단일 화면 상태 전환으로 구현하고 별도 라우터는 사용하지 않습니다.

### 화면별 계약

| 화면 | 핵심 콘텐츠 | 학생 행동 | 완료 조건 |
|---|---|---|---|
| 시작 | 앱 목적, 생각 실험 안내, 교사·짝과 함께 읽기 안내, `업데이트 내역` | `도구 접수하기` 선택 | 안내 확인 |
| 도구 접수 | 도구 세 개의 큰 그림과 한 줄 상황 | 한 도구 선택 | 시나리오 한 개 선택 |
| 사용 장면 | 가상 장면, 전 상태 SVG, `누가·언제·어느 부분·무슨 일이` 그림 근거 카드 | 도구 부분을 살핀 뒤 불편 근거 연결 | 부분과 근거를 연결한 문제 한 개 선택 |
| 바꾸기 | 두 시험과 장소 제약을 먼저 보여 주는 `시험 약속`, 모양·기능·재료·표면 탭, 최대 네 부품 카드, 전후 미리보기 | 조건을 확인하고 방향과 부품 선택 | 시험 약속 확인과 부품 한 개 선택 |
| 시험대 | 각 시험의 바꾸기 전 기준 관찰과 바꾼 후 결과 | 각 시험의 `같은 조건으로 시험해 보기` 실행 | 두 전후 결과 확인 |
| 다시 고치기 | 결과·절충 요약, 다른 부품 카드 | 유지 또는 한 번 수정 | 최종 부품 확정 |
| 처방전 | 전후 그림, 두 결과, 생성 문장 | 그림을 보고 발표하거나 다시 시작 | 세션 완료 |
| 업데이트 내역 | 개발·개선 날짜와 요약 | 닫기 | 이전 화면으로 초점 복귀 |

### 저학년 상호작용 규칙

- 모든 선택은 `button` 또는 라디오 그룹으로 구현하고 드래그를 필수로 사용하지 않습니다.
- 필수 안내는 한 화면 한 문장, 쉬운 낱말, 상황 그림을 함께 사용하며 1학년의 독립 읽기를 완료 조건으로 삼지 않습니다.
- 시작 화면에 `선생님이나 짝과 함께 읽어 보세요`를 표시하고, 교사 안내 또는 읽기 가능한 짝 없이 혼자 사용하는 흐름은 MVP 검증 범위에서 제외합니다.
- 부품 카드는 아이콘, 쉬운 이름, 한 줄 기능을 함께 표시합니다.
- 선택 상태는 색뿐 아니라 테두리, 체크 표시, `선택됨` 텍스트, `aria-pressed`로 알립니다.
- 기본 본문 글자는 모바일에서 18px 이상, 주요 버튼은 20px 안팎을 목표로 합니다.
- 터치 대상은 최소 44×44px, 카드 사이 간격은 최소 8px로 둡니다.
- `다음`보다 `이 부품으로 시험하기`처럼 행동을 구체적으로 적습니다.
- 부품을 고르기 전에 두 시험과 필통·걸림·책상 공간 제약을 그림과 짧은 문장으로 모두 공개하여 숨은 함정이 되지 않게 합니다.
- 결과 변화는 `aria-live="polite"`로 알리고 초점을 결과 제목으로 옮기지 않아 사용자의 위치를 빼앗지 않습니다.
- 작은 화면에서는 전후 그림을 위아래로, 태블릿 이상에서는 나란히 배치합니다.
- 320px 화면과 200% 확대에서도 가로 스크롤이나 잘린 버튼이 없어야 합니다.
- 애니메이션은 400ms 이하의 짧은 이동으로 제한하고 `prefers-reduced-motion`에서는 즉시 상태를 바꿉니다.

### 시각 방향

- 밝은 작업대와 진료 기록판을 결합한 친근한 `도구 클리닉` 분위기를 사용합니다.
- 빨강은 오류·벌점 대신 새 불편 안내에만 제한적으로 사용하고, 아이콘과 문장을 반드시 함께 둡니다.
- 생활도구 본체는 중성색, 새 부품은 높은 대비의 강조색으로 보여 바뀐 위치를 한눈에 알 수 있게 합니다.
- 의사·환자 역할놀이보다 돋보기, 공구 상자, 시험대, 처방전 같은 사물 중심 이미지를 사용합니다.
- SVG의 의미 있는 요소에는 텍스트 대체 설명을 제공하고 장식 요소는 보조기기에서 숨깁니다.

## 9. 상태·데이터·도메인 계약

### 주요 타입

```ts
type ToolId = 'glue-cap' | 'bag-zipper' | 'pencil-cup';
type PartId =
  | 'hex-cap'
  | 'small-wing'
  | 'grip-ridges'
  | 'large-wing'
  | 'large-loop'
  | 'textured-tab'
  | 'short-ribbon'
  | 'extra-long-ribbon'
  | 'wide-base'
  | 'weighted-base'
  | 'non-slip-pad'
  | 'extra-wide-base';
type HotspotId =
  | 'cap-shape'
  | 'cap-surface'
  | 'zipper-pull-size'
  | 'zipper-pull-surface'
  | 'cup-base-balance'
  | 'cup-base-grip';
type TestId =
  | 'tilted-desk'
  | 'one-hand-open'
  | 'bare-hand-grip'
  | 'glove-grip'
  | 'long-pencil-removal'
  | 'desk-bump';
type DesignAxis = 'shape' | 'function' | 'surface-material';
type TestOutcome = 'solved' | 'improved' | 'new-tradeoff';
type AppStage =
  | 'start'
  | 'tool-pick'
  | 'observe'
  | 'redesign'
  | 'test'
  | 'revise'
  | 'prescription';

interface ToolScenario {
  id: ToolId;
  title: string;
  useScene: string;
  fictionalUserNeed: string;
  problems: ProblemOption[];
  tests: TestCondition[];
  constraints: string[];
}

interface ProblemOption {
  id: string;
  hotspotId: HotspotId;
  primaryTestId: TestId;
  whoPhrase: string;
  whenPhrase: string;
  evidencePhrase: string;
  prescriptionProblemPhrase: string;
}

interface TestCondition {
  id: TestId;
  label: string;
  instruction: string;
  baselineObservationId: string;
  constraintIds: string[];
}

interface PartOption {
  id: PartId;
  toolId: ToolId;
  axis: DesignAxis;
  slot: string;
  shortLabel: string;
  ariaLabel: string;
  changePhrase: string;
}

interface CompatibilityRule {
  scenarioId: ToolId;
  problemId: string;
  partId: PartId;
  testId: TestId;
  outcome: TestOutcome;
  feedbackId: string;
  tradeoffId?: string;
}

interface TestResultRecord {
  testId: TestId;
  baselineObservationId: string;
  outcome: TestOutcome;
  feedbackId: string;
  tradeoffId?: string;
}

interface DesignAttempt {
  problemId: string;
  partId: PartId;
  results: readonly [TestResultRecord, TestResultRecord];
}

interface DesignState {
  stage: AppStage;
  scenarioId: ToolId | null;
  selectedHotspotId: HotspotId | null;
  problemId: string | null;
  selectedPartId: PartId | null;
  currentTestRuns: Partial<Record<TestId, TestResultRecord>>;
  attempts: readonly DesignAttempt[];
  hintVisible: boolean;
}
```

### 데이터 검증 규칙

- 도구 ID, 문제 ID, 부품 ID, 시험 ID, 기준 관찰 ID, 피드백 ID는 각 계약 범위에서 고유해야 합니다.
- 도구마다 문제 2개, 부품 4개, 시험 2개가 정확히 있어야 합니다.
- 각 문제는 `누가·언제·어느 부분·무슨 일이`의 검수된 근거 구절과 주 시험 ID를 가져야 합니다.
- 각 시험은 바꾸기 전 현상을 설명하는 기준 관찰과 선택 전에 공개할 장소 제약을 가져야 합니다.
- 각 문제에는 해당 도구의 부품 4개가 모두 연결되고, `문제 × 부품 × 시험` 48개 조합마다 `CompatibilityRule`이 정확히 하나 있어야 합니다.
- 각 문제에는 주된 불편을 `solved`로 줄이면서 다른 시험에서 `new-tradeoff`가 생기지 않는 부품이 적어도 2개 있어야 합니다.
- 각 문제에는 복수 해법 비교를 위해 `improved` 또는 `new-tradeoff` 사례가 적어도 1개 있어야 합니다.
- 각 도구에는 `new-tradeoff`를 설명할 수 있는 부품이 정확히 1개 이상 있어야 합니다.
- `CompatibilityRule`만 시험 결과를 저장하며 부품 데이터에 중복 결과 태그를 두지 않습니다.
- 모든 부품에는 학생용 이름, 스크린리더용 이름, 문장 조각이 있어야 합니다.
- `src/assets/tools/registry.ts`는 `satisfies Record<ToolId, ToolArtwork>`로 도구 본체를 연결하고, 12개 `PartId`와 6개 `HotspotId`를 실제 SVG 레이어에 빠짐없이 연결해야 합니다. 문자열 SVG 경로 ID는 데이터에 저장하지 않습니다.
- 모든 피드백 문장은 바뀐 부분과 효과를 연결하며 사람을 탓하는 표현을 포함하지 않아야 합니다.
- 처방전용 문장 조각은 조사까지 포함한 완성 구절로 저장하여 런타임에서 어색한 조사를 추측하지 않습니다.
- 데이터 검증기는 개발·테스트 단계에서 오류를 던지고, 배포 빌드에는 검수된 정적 데이터만 포함합니다.

### 상태 전이 규칙

- `RESET`만 어느 단계에서든 `start`로 돌아갈 수 있습니다.
- 시나리오를 고르기 전에는 관찰 지점을, 관찰 근거를 연결하기 전에는 부품을 선택할 수 없습니다.
- 부품을 바꾸면 현재 시도의 `currentTestRuns`만 지우고 완료된 `attempts` 스냅샷은 보존합니다.
- 시험 두 개를 모두 실행하기 전에는 `revise`나 `prescription`으로 이동할 수 없습니다.
- 두 시험을 완료해 시도를 확정할 때 `{ problemId, partId, results }`를 불변 스냅샷으로 `attempts`에 추가합니다.
- `attempts`는 최대 2개이며 수정 횟수는 배열 길이에서 파생합니다. 두 번째 시도를 완료하면 최종 처방전으로 이동합니다.
- 이미 실행한 시험 버튼을 다시 눌러도 결과가 중복 기록되거나 단계가 건너뛰지 않습니다.
- 뒤로 가서 시나리오·관찰 지점·문제를 바꾸면 그 아래 선택, 현재 시험, 완료 시도를 안전하게 초기화합니다.
- 상태는 React 메모리에만 두고 `localStorage`, `sessionStorage`, 쿠키, 서버 전송을 사용하지 않습니다.

## 10. 예정 파일 구조

구현 승인 후 아래 독립 저장소를 새 Codex 작업공간으로 열어 작성합니다.

```text
everyday-tool-redesign-clinic/
├── .gitignore
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── playwright.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── scripts/
│   └── check-file-lengths.mjs
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── app/
│   │   ├── design-reducer.ts
│   │   └── design-selectors.ts
│   ├── assets/
│   │   └── tools/
│   │       ├── BagZipperSvg.tsx
│   │       ├── GlueCapSvg.tsx
│   │       ├── PencilCupSvg.tsx
│   │       └── registry.ts
│   ├── components/
│   │   ├── AppErrorBoundary.tsx
│   │   ├── AppHeader.tsx
│   │   ├── ObservationScreen.tsx
│   │   ├── PartPalette.tsx
│   │   ├── PrescriptionCard.tsx
│   │   ├── RedesignScreen.tsx
│   │   ├── RevisionScreen.tsx
│   │   ├── StartScreen.tsx
│   │   ├── StepProgress.tsx
│   │   ├── TestBench.tsx
│   │   ├── ToolPicker.tsx
│   │   ├── ToolPreview.tsx
│   │   └── UpdateHistoryDialog.tsx
│   ├── data/
│   │   ├── changelog.ts
│   │   ├── compatibility-rules.ts
│   │   ├── parts.ts
│   │   ├── test-feedback.ts
│   │   └── tool-scenarios.ts
│   ├── domain/
│   │   ├── compatibility.ts
│   │   ├── content-validator.ts
│   │   ├── result-description.ts
│   │   ├── test-engine.ts
│   │   └── types.ts
│   ├── styles/
│   │   ├── components.css
│   │   ├── layout.css
│   │   └── tokens.css
│   └── test/
│       └── setup.ts
├── tests/
│   ├── components/
│   │   ├── AppHeader.test.tsx
│   │   ├── ArtworkRegistry.test.tsx
│   │   ├── ObservationScreen.test.tsx
│   │   ├── PartPalette.test.tsx
│   │   ├── PrescriptionCard.test.tsx
│   │   └── TestBench.test.tsx
│   ├── domain/
│   │   ├── compatibility.test.ts
│   │   ├── content-validator.test.ts
│   │   ├── result-description.test.ts
│   │   └── test-engine.test.ts
│   └── state/
│       └── design-reducer.test.ts
└── e2e/
    └── redesign-flow.spec.ts
```

### 파일 크기 원칙

- TypeScript, TSX, CSS, MJS 코드 파일은 모두 500줄 미만으로 유지합니다.
- 컴포넌트는 250~300줄을 넘기기 전에 화면, 데이터, SVG, 상태 로직을 분리합니다.
- `App.tsx`는 화면 전환 조립만 담당하고 200줄 미만을 목표로 합니다.
- SVG 하나가 길어지면 도구별 파일로 분리하고 장식 경로를 단순화합니다.
- `scripts/check-file-lengths.mjs`가 코드 파일의 500줄 이상을 CI 전에 실패 처리하도록 합니다.

## 11. 구현 작업 계획

아래 명령과 변경은 모두 **구현 승인을 받은 뒤** 독립 저장소에서 실행합니다.

### Task 1: 정적 앱 뼈대와 품질 기준 구성

**Files:**

- Create: `/Users/kimhongnyeon/Dev/codex/everyday-tool-redesign-clinic/package.json`
- Create: `/Users/kimhongnyeon/Dev/codex/everyday-tool-redesign-clinic/vite.config.ts`
- Create: `/Users/kimhongnyeon/Dev/codex/everyday-tool-redesign-clinic/vitest.config.ts`
- Create: `/Users/kimhongnyeon/Dev/codex/everyday-tool-redesign-clinic/playwright.config.ts`
- Create: `/Users/kimhongnyeon/Dev/codex/everyday-tool-redesign-clinic/scripts/check-file-lengths.mjs`
- Create: `/Users/kimhongnyeon/Dev/codex/everyday-tool-redesign-clinic/src/test/setup.ts`

- [ ] **1.1 별도 작업공간에서 Vite React TypeScript 앱을 생성하고 Git 저장소를 초기화합니다.**

```bash
cd /Users/kimhongnyeon/Dev/codex
npm create vite@latest everyday-tool-redesign-clinic -- --template react-ts
cd everyday-tool-redesign-clinic
git init
```

- [ ] **1.2 Vitest, React Testing Library, Playwright, ESLint 개발 의존성을 설치합니다. `test`는 `vitest run`, `test:watch`는 `vitest`, `pretest:e2e`는 `npm run build`, `test:e2e`는 `playwright test`, `preview`는 `vite preview`로 고정하고 `dev`, `build`, `lint`, `typecheck`, `check:lines`, `check`도 정의합니다.**
- [ ] **1.3 `jsdom` 테스트 환경과 공통 정리를 설정합니다. Playwright `webServer`는 HMR이 있는 개발 서버가 아니라 빌드 후 `npm run preview -- --host 127.0.0.1 --port 4173`을 실행하고 `reuseExistingServer: false`로 실제 정적 결과를 검사합니다.**
- [ ] **1.4 `check-file-lengths.mjs`가 `src`, `tests`, `e2e`, `scripts`의 코드 파일에서 500줄 이상을 발견하면 파일명과 줄 수를 출력하고 실패하도록 작성합니다.**
- [ ] **1.5 생성된 예제 카운터·로고·스타일을 제거하고 빈 앱 셸이 빌드되는지 확인합니다.**
- [ ] **1.6 초기 품질 명령을 실행하고 첫 커밋을 만듭니다.**

Run: `npm run lint && npm run typecheck && npm run build && npm run check:lines`

Expected: 모든 명령이 종료 코드 0이고 코드 파일이 500줄 미만입니다.

Commit: `chore: scaffold tool redesign clinic`

### Task 2: 타입, 시나리오, 부품 데이터 계약

**Files:**

- Create: `src/domain/types.ts`
- Create: `src/domain/content-validator.ts`
- Create: `src/data/tool-scenarios.ts`
- Create: `src/data/parts.ts`
- Create: `src/data/compatibility-rules.ts`
- Create: `src/data/test-feedback.ts`
- Test: `tests/domain/content-validator.test.ts`

- [ ] **2.1 도구, 문제, 부품, 시험, 결과, 상태 타입을 먼저 정의합니다.**
- [ ] **2.2 콘텐츠 검증 실패 테스트를 작성합니다.**

필수 테스트 이름:

1. `contains exactly three unique tool scenarios`
2. `contains two problems and two tests for every tool`
3. `contains four complete part options for every tool`
4. `connects who when hotspot and evidence for every problem`
5. `provides a baseline observation and visible constraints for every test`
6. `contains exactly 48 unique compatibility rules`
7. `provides at least two safe solutions for every problem`
8. `provides a tradeoff case for every tool`
9. `rejects duplicate ids missing references and person-blaming feedback`

- [ ] **2.3 테스트가 `content-validator.ts`와 데이터가 없어 실패하는지 확인합니다.**

Run: `npm test -- content-validator`

Expected: 모듈 또는 검증 대상 부재로 실패합니다.

- [ ] **2.4 5절의 세 시나리오, 여섯 불편 근거, 열두 부품, 여섯 시험, 여섯 기준 관찰, 48개 결과 규칙을 검수된 상수 데이터로 작성합니다. 부품 데이터에는 결과 태그를 중복 저장하지 않습니다.**
- [ ] **2.5 `validateContent`가 수량, 고유 ID, 48개 조합의 완전성, 기준 관찰·피드백 참조, 선택 전 제약, 복수 안전 해법, 사람 비난 문구, 문장 조각을 검사하도록 최소 구현합니다.**
- [ ] **2.6 테스트와 타입 검사를 통과시키고 데이터 계약 커밋을 만듭니다.**

Run: `npm test -- content-validator && npm run typecheck`

Expected: 9 tests pass, 0 fail.

Commit: `feat: define redesign scenarios and parts`

### Task 3: 호환 규칙과 결정적 시험 엔진

**Files:**

- Create: `src/domain/compatibility.ts`
- Create: `src/domain/test-engine.ts`
- Test: `tests/domain/compatibility.test.ts`
- Test: `tests/domain/test-engine.test.ts`

- [ ] **3.1 48개 결과 규칙에서 문제별 부품, 복수 안전 해법, 관련성 힌트를 파생하는 실패 테스트 4개를 작성합니다.**
- [ ] **3.2 시험 엔진의 실패 테스트를 작성합니다.**

필수 사례:

1. 육각 뚜껑과 작은 날개가 `굴러감` 문제의 기울어진 책상 시험을 해결합니다.
2. 미끄럼 방지는 풀뚜껑 한 손 열기를 해결하지만 굴러감을 일부만 개선합니다.
3. 아주 큰 날개는 열기에는 도움이 되지만 필통 제약에서 새 불편을 만듭니다.
4. 넓은 고리와 말랑 손잡이가 장갑 잡기 문제를 해결합니다.
5. 아주 긴 천 끈은 걸림이라는 새 불편을 만듭니다.
6. 넓은 받침과 아래쪽 무게추는 긴 연필 꺼내기 문제를 해결합니다.
7. 미끄럼 방지 깔개는 책상 흔들기를 해결하고 긴 연필 꺼내기는 일부만 개선합니다.
8. 아주 넓은 받침은 좁은 책상 공간이라는 새 불편을 만듭니다.
9. 모든 시험 결과에 같은 조건의 바꾸기 전 기준 관찰이 포함됩니다.
10. 같은 입력을 여러 번 평가하면 같은 기준 관찰, 결과, 피드백 ID가 나옵니다.
11. 규칙이 없거나 중복되면 임의 판정 대신 오류를 냅니다.
12. 원본 시나리오, 규칙, 선택 객체를 변경하지 않습니다.

- [ ] **3.3 실패를 확인합니다.**

Run: `npm test -- compatibility test-engine`

Expected: 공개 함수가 없어 실패합니다.

- [ ] **3.4 `getPartsForProblem`, `getSafeSolutions`, `getRelevanceHint`, `evaluateTest`, `evaluateDesign`을 순수 함수로 구현합니다. `evaluateTest`는 기준 관찰과 바꾼 후 결과를 한 레코드로 반환합니다.**
- [ ] **3.5 시험 엔진은 검증된 `CompatibilityRule`을 정확히 하나 조회하는 역할만 맡깁니다. 태그 휴리스틱, 난수, 시간, 브라우저 상태로 결과를 다시 계산하지 않습니다.**
- [ ] **3.6 전체 도메인 테스트를 통과시키고 커밋합니다.**

Run: `npm test -- tests/domain && npm run typecheck`

Expected: 도메인 테스트가 모두 통과하고 결과 스냅샷이 결정적입니다.

Commit: `feat: add deterministic redesign test engine`

### Task 4: 학습 흐름 리듀서와 선택자

**Files:**

- Create: `src/app/design-reducer.ts`
- Create: `src/app/design-selectors.ts`
- Test: `tests/state/design-reducer.test.ts`

- [ ] **4.1 초기 상태와 단계 전이를 검증하는 실패 테스트를 작성합니다.**

필수 테스트 이름:

1. `starts without student data or a selected tool`
2. `prevents skipping hotspot evidence and redesign stages`
3. `clears lower selections when the tool hotspot or problem changes`
4. `requires both tests before revision or prescription`
5. `does not duplicate repeated test runs`
6. `clears current test runs but keeps completed attempts when the part changes`
7. `stores the first attempt as an immutable result snapshot`
8. `derives one revision from at most two attempts`
9. `resets the full session without browser storage`

- [ ] **4.2 실패를 확인한 뒤 판별 가능한 액션 유니언과 순수 리듀서를 구현합니다.**
- [ ] **4.3 `canContinue`, `completedTestCount`, `currentScenario`, `currentPart`, `revisionCount`, `attemptComparison`, `prescriptionData` 선택자를 구현합니다.**
- [ ] **4.4 잘못된 액션 순서는 상태를 바꾸지 않고 개발 환경에서 원인을 확인할 수 있게 합니다.**
- [ ] **4.5 상태·도메인 테스트와 타입 검사를 통과시키고 커밋합니다.**

Run: `npm test -- design-reducer && npm run typecheck`

Expected: 9 tests pass, 0 fail.

Commit: `feat: add redesign activity state flow`

### Task 5: 앱 셸, 시작, 도구 접수, 불편 관찰

**Files:**

- Create: `src/App.tsx`
- Create: `src/components/AppErrorBoundary.tsx`
- Create: `src/components/AppHeader.tsx`
- Create: `src/components/StartScreen.tsx`
- Create: `src/components/StepProgress.tsx`
- Create: `src/components/ToolPicker.tsx`
- Create: `src/components/ObservationScreen.tsx`
- Create: `src/styles/tokens.css`
- Create: `src/styles/layout.css`
- Create: `src/styles/components.css`
- Test: `tests/components/AppHeader.test.tsx`
- Test: `tests/components/ObservationScreen.test.tsx`

- [ ] **5.1 앱 이름, 생각 실험 안내, 교사·짝과 함께 읽기 안내, 단계 표시, 업데이트 버튼을 역할 기반 쿼리로 찾는 실패 테스트를 작성합니다.**
- [ ] **5.2 앱 셸과 오류 경계를 구현하되 `App.tsx`에는 콘텐츠 데이터나 판정 로직을 넣지 않습니다.**
- [ ] **5.3 세 도구 카드에 그림 대체 설명, 한 줄 장면, 44×44px 이상의 선택 버튼을 제공합니다.**
- [ ] **5.4 관찰 화면에서 먼저 도구 부분을 살핀 뒤 `누가·언제·무슨 일이 생겼는지` 그림 근거를 선택해 한 문장으로 연결하도록 구현합니다. 선택 상태는 색·체크·텍스트로 함께 표시하고 중립 지점을 눌러도 감점하지 않습니다.**
- [ ] **5.5 320px부터 1280px까지 단일 열과 두 열 레이아웃이 자연스럽게 바뀌도록 CSS 토큰과 컨테이너를 구성합니다.**
- [ ] **5.6 키보드의 Tab, Shift+Tab, Enter, Space로 모든 선택이 가능한지 컴포넌트 테스트와 수동 검사로 확인합니다.**
- [ ] **5.7 테스트·린트·타입 검사를 통과시키고 커밋합니다.**

Run: `npm test -- AppHeader && npm run lint && npm run typecheck`

Expected: 공통 셸 테스트가 통과하고 접근 가능한 이름 없는 버튼이 없습니다.

Commit: `feat: add clinic intake and observation screens`

### Task 6: 부품 카드 조립과 SVG 전후 미리보기

**Files:**

- Create: `src/components/PartPalette.tsx`
- Create: `src/components/RedesignScreen.tsx`
- Create: `src/components/ToolPreview.tsx`
- Create: `src/assets/tools/GlueCapSvg.tsx`
- Create: `src/assets/tools/BagZipperSvg.tsx`
- Create: `src/assets/tools/PencilCupSvg.tsx`
- Create: `src/assets/tools/registry.ts`
- Test: `tests/components/PartPalette.test.tsx`
- Test: `tests/components/ArtworkRegistry.test.tsx`

- [ ] **6.1 방향별 부품 표시, 선택 상태, 관련성 힌트의 실패 테스트를 작성합니다.**

필수 사례:

1. 현재 도구의 부품만 표시합니다.
2. `모양`, `기능`, `재료·표면` 필터를 눌러도 선택 가능한 부품 수를 숨은 정답처럼 왜곡하지 않습니다.
3. 선택 버튼은 `aria-pressed`와 화면 텍스트를 함께 갱신합니다.
4. 낮은 관련성 부품에는 비난 없이 다시 생각하는 힌트를 표시합니다.
5. 마우스 드래그 없이 키보드로 부품을 적용할 수 있습니다.

- [ ] **6.2 실패를 확인하고 `PartPalette`와 `RedesignScreen`을 구현합니다.**
- [ ] **6.3 각 도구의 본체, 여섯 관찰 지점, 열두 부품을 독립 SVG 레이어로 작성합니다.**
- [ ] **6.4 `registry.ts`에 `satisfies Record<ToolId, ToolArtwork>` 기반 레지스트리를 만들고 모든 `ToolId`, `PartId`, `HotspotId`가 실제 레이어에 연결되는지 12개 조합 렌더링 테스트로 확인합니다.**
- [ ] **6.5 `RedesignScreen`은 부품 카드보다 먼저 두 시험과 필통·걸림·책상 공간 제약을 그림으로 공개하고 학생이 `시험 약속을 살펴봤어요`를 확인하게 합니다.**
- [ ] **6.6 `ToolPreview`가 같은 크기와 시점의 바꾸기 전·후 그림을 제공하고 새 부품 위치에 텍스트 대체 설명을 연결하도록 합니다.**
- [ ] **6.7 SVG에 임의 HTML 삽입, 문자열 레이어 ID, 외부 이미지 URL을 사용하지 않고 타입이 확인된 로컬 컴포넌트만 렌더링합니다.**
- [ ] **6.8 작은 화면에서는 전후를 세로로, 768px 이상에서는 가로로 비교하고 200% 확대에서도 잘리지 않는지 확인합니다.**
- [ ] **6.9 컴포넌트 테스트와 앱 내부 세 시나리오 수동 확인을 마친 뒤 커밋합니다.**

Run: `npm test -- PartPalette && npm run check:lines && npm run build`

Expected: 부품 선택 5개와 레지스트리 전체 조합 테스트가 통과하고, 모든 SVG·컴포넌트가 500줄 미만이며 빌드가 성공합니다.

Commit: `feat: add accessible part assembly preview`

### Task 7: 전후 시험대와 수정 순환

**Files:**

- Create: `src/components/TestBench.tsx`
- Create: `src/components/RevisionScreen.tsx`
- Test: `tests/components/TestBench.test.tsx`

- [ ] **7.1 두 시험 실행, 결과 설명, 중복 실행, 수정 흐름의 실패 테스트를 작성합니다.**

필수 테스트 이름:

1. `reveals each test result only after the student runs it`
2. `announces solved as a conditional in-this-test sentence with an icon`
3. `explains the remaining issue for improved outcomes`
4. `names the concrete new inconvenience for tradeoff outcomes`
5. `does not count the same test twice`
6. `requires both conditions before showing revision choices`
7. `allows a successful design to be revised for comparison`
8. `preserves the first attempt results while running the revised design`

- [ ] **7.2 `TestBench`에서 `baselineObservationId`의 바꾸기 전 관찰과 선택 부품의 바꾼 후 결과를 같은 시험 카드 안에 비교합니다. 그림만 나란히 두고 기준 문장을 생략하지 않습니다.**
- [ ] **7.3 결과 영역을 `aria-live="polite"`로 알리고 효과음·진동·자동 초점 이동을 사용하지 않습니다.**
- [ ] **7.4 `RevisionScreen`은 첫 `DesignAttempt` 스냅샷과 새 시도를 나란히 설명합니다. 첫 결과를 엔진으로 다시 계산하지 않고 보존된 기준 관찰·결과·피드백을 사용하며, 한 번 수정하면 두 시험을 다시 실행하도록 합니다.**
- [ ] **7.5 짧은 움직임은 CSS 상태 클래스로만 구현하고 감소된 움직임 설정에서는 전환을 제거합니다.**
- [ ] **7.6 세 도구에서 `solved`, `improved`, `new-tradeoff`가 각각 실제 UI로 도달 가능한지 테스트합니다.**
- [ ] **7.7 전체 테스트를 통과시키고 커밋합니다.**

Run: `npm test -- TestBench && npm test`

Expected: 8개 컴포넌트 사례와 전체 단위 테스트가 통과합니다.

Commit: `feat: add before-after tests and revision loop`

### Task 8: 리디자인 처방전과 업데이트 내역

**Files:**

- Create: `src/domain/result-description.ts`
- Create: `src/components/PrescriptionCard.tsx`
- Create: `src/components/UpdateHistoryDialog.tsx`
- Create: `src/data/changelog.ts`
- Test: `tests/domain/result-description.test.ts`
- Test: `tests/components/PrescriptionCard.test.tsx`

- [ ] **8.1 조사까지 검수된 문장 조각으로 처방전 한 문장을 만드는 실패 테스트를 작성합니다.**
- [ ] **8.2 세 도구와 세 결과가 모두 자연스러운 한국어 문장이 되는 표 기반 테스트를 작성합니다.**
- [ ] **8.3 `PrescriptionCard`가 전후 그림, 문제, 부품, 두 시험, 좋아진 점, 남은 점, 발표 안내를 표시하도록 구현합니다.**
- [ ] **8.4 저장·공유·인쇄 버튼은 MVP에 넣지 않고 `다른 도구 접수하기`로 메모리 상태만 초기화합니다.**
- [ ] **8.5 `업데이트 내역` 버튼과 모달을 구현합니다. 모달은 제목, 실제 개발 날짜, 간단한 변경 내역을 최신순으로 표시합니다.**
- [ ] **8.6 첫 구현 날짜는 구현 당일의 KST 날짜로 확정하여 `첫 공개: 세 생활도구의 관찰·리디자인·전후 시험·처방전 흐름 추가`로 기록합니다. 이후 개선 때마다 같은 데이터 파일 맨 앞에 날짜와 요약을 추가합니다.**
- [ ] **8.7 모달은 `dialog` 의미, 이름, 닫기 버튼, Escape 닫기, 초점 가두기, 닫은 뒤 호출 버튼으로 초점 복귀를 지원합니다.**
- [ ] **8.8 결과·모달 테스트와 접근성 확인을 통과시키고 커밋합니다.**

Run: `npm test -- result-description PrescriptionCard AppHeader && npm run typecheck`

Expected: 생성 문장과 업데이트 내역 동작이 모두 통과합니다.

Commit: `feat: add redesign prescription and changelog`

### Task 9: 전체 흐름·반응형·접근성 검증과 문서화

**Files:**

- Create: `e2e/redesign-flow.spec.ts`
- Update: `README.md`
- Update: 필요 시 앞 단계의 테스트·스타일 파일

- [ ] **9.1 Playwright로 다음 전체 흐름 테스트를 작성합니다.**

필수 E2E 사례:

1. 풀뚜껑에서 `누가·언제·어느 부분·무슨 일이` 근거를 연결하고, 두 시험·필통 제약이 부품 선택 전에 보이는지 확인한 뒤 육각 뚜껑으로 처방전을 완료합니다.
2. 가방 지퍼에서 아주 긴 끈의 새 불편을 확인하고 넓은 고리로 수정합니다.
3. 연필꽂이에서 미끄럼 방지 깔개의 부분 개선을 확인하고 아래쪽 무게추와 비교합니다.
4. 세 도구 각각에서 서로 다른 두 해결안이 완료 가능한지 데이터 기반으로 확인합니다.
5. 키보드만으로 시작부터 처방전까지 완료합니다.
6. 업데이트 내역을 열고 Escape로 닫으면 호출 버튼으로 초점이 돌아옵니다.
7. 375×812과 320×568 화면에서 가로 스크롤과 겹친 버튼이 없습니다.
8. 200% 확대와 감소된 움직임에서 내용 손실이나 필수 애니메이션 의존이 없습니다.
9. 정적 문서·스크립트·스타일·SVG의 동일 출처 요청만 허용하고 외부 출처 요청과 API형 `fetch`, XHR, WebSocket이 발생하지 않습니다.
10. 시작 화면에 교사 또는 읽기 가능한 짝과 함께하는 15~20분 활동 안내가 보입니다.

- [ ] **9.2 README에 학습 목표, 교사·짝과 함께하는 15~20분 운영 방식, 교육과정 연결 범위, 실행 명령, 테스트 명령, 개인정보 비수집, 생각 실험 한계, 파일 크기 규칙을 기록합니다.**
- [ ] **9.3 실제 Chrome 계열 브라우저에서 320px, 375px, 768px, 1280px 화면을 수동 확인합니다.**
- [ ] **9.4 키보드 순서, 초점 표시, 스크린리더 이름, 대비, 색상 외 구분, 모달 초점 복귀를 수동 점검합니다.**
- [ ] **9.5 세 시나리오의 문장과 피드백을 교사용 관점에서 다시 읽어 사람 비난, 단일 정답, 실제 안전 보증 표현이 없고 `solved`가 항상 `이 시험에서는 불편이 줄었어요`로 조건부 표시되는지 확인합니다.**
- [ ] **9.6 전체 품질 게이트를 실행합니다.**

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run check:lines
git diff --check
git status --short
```

Expected:

- 린트·타입·단위·컴포넌트·E2E·빌드가 모두 통과합니다.
- 단위·컴포넌트 테스트는 35개 이상, E2E는 10개 이상입니다.
- 모든 코드 파일이 500줄 미만입니다.
- 외부 네트워크 요청, 저장된 학생 데이터, 콘솔 오류가 없습니다.
- 계획과 구현에 필요한 파일만 변경되어 있습니다.

- [ ] **9.7 최종 검수 결과와 알려진 제한을 README에 반영하고 구현 완료 커밋을 만듭니다.**

Commit: `docs: complete clinic quality checks`

## 12. 구현 역할과 진행 규칙

- `gpt-5.6-sol`은 계획 확정, 작업 분할, 위험 판단, 최종 오케스트레이션에만 사용합니다.
- 실제 코드 작성, 테스트 실행, 구현 리뷰는 `gpt-5.6-terra`가 담당합니다.
- 구현·리뷰 과정에서 하위 에이전트를 구성하면 `gpt-5.6-luna`를 사용합니다.
- 구현자는 Task 1부터 순서대로 진행하며 한 Task의 테스트와 품질 확인이 끝나기 전 다음 Task로 넘어가지 않습니다.
- 기존 `vibecoding-lab`의 변경 사항은 건드리지 않고 독립 저장소에서 구현합니다.
- 현재 작업공간의 쓰기 범위 밖에 새 저장소를 만들기 전, 해당 경로를 별도 Codex 작업공간으로 열거나 명시적 권한을 확보합니다.
- 구현 중 제품 범위가 달라지는 결정이 생기면 계획 문서를 먼저 갱신하고 사용자 확인을 받습니다.
- 각 커밋 전 `git diff --check`, 관련 테스트, `npm run check:lines`를 실행합니다.
- 배포와 HVC 등록은 구현 완료와 별도의 승인 단계로 남깁니다.

## 13. 완료 조건

### 기능

- [ ] 교사 안내 또는 읽기 가능한 짝과 함께 세 생활도구 중 하나를 골라 15~20분 안에 한 순환을 완료할 수 있습니다.
- [ ] 각 도구에 불편 2개, 부품 4개, 시험 2개가 정확히 제공됩니다.
- [ ] 학생이 도구 부분과 `누가·언제·무슨 일이` 근거를 연결한 뒤에만 리디자인으로 이동합니다.
- [ ] 두 시험과 장소 제약이 부품 선택 전에 모두 공개됩니다.
- [ ] 불편마다 적어도 두 개의 타당한 해결안이 실제 UI에서 완료 가능합니다.
- [ ] 바꾸기 전 기준 관찰과 바꾼 후 결과를 같은 조건으로 시험하고 세 결과 중 하나를 조건부 문장으로 설명합니다.
- [ ] 시험 후 한 번의 수정 기회와 재시험이 보장됩니다.
- [ ] 처방전에 전후 그림, 설계 이유, 좋아진 점, 남은 점이 나타납니다.

### 교육·안전

- [ ] `[2슬04-01]` 중심의 관찰·변경 활동이 분명하고 장식 활동으로 흐르지 않습니다.
- [ ] `모양·기능·재료·표면`은 변경 축으로, `쓰임`은 관찰·설명 항목으로 구분됩니다.
- [ ] 실제 학생 정보를 묻거나 저장하지 않고 가상의 사용 장면만 사용합니다.
- [ ] 사람을 탓하거나 장애를 결함으로 표현하는 문장이 없습니다.
- [ ] 단일 정답, 점수, 순위, 실제 제품 안전 보증 표현이 없습니다.
- [ ] 위험한 생활도구, 실제 브랜드, 외부 생성형 AI 자료가 없습니다.

### 사용성·접근성

- [ ] 드래그 없이 터치와 키보드로 모든 활동을 완료할 수 있습니다.
- [ ] 모든 버튼이 44×44px 이상이며 선택·결과 상태가 색상 외 방식으로도 구분됩니다.
- [ ] 320px, 375px, 768px, 1280px, 200% 확대에서 내용 손실이나 가로 스크롤이 없습니다.
- [ ] 감소된 움직임 설정에서 모든 핵심 정보가 그대로 제공됩니다.
- [ ] 업데이트 내역 모달의 키보드와 초점 흐름이 올바릅니다.

### 기술·운영

- [ ] 서버, 외부 API, 런타임 CDN, 브라우저 저장소 없이 정적 빌드로 동작합니다.
- [ ] 단위·컴포넌트 테스트 35개 이상과 E2E 10개 이상이 통과합니다.
- [ ] TypeScript, ESLint, 빌드, 파일 길이 검사, `git diff --check`가 통과합니다.
- [ ] 모든 코드 파일이 500줄 미만입니다.
- [ ] `업데이트 내역`에 실제 개발 날짜와 첫 공개 내용을 기록하고 이후 개선은 최신순으로 추가할 수 있습니다.

## 14. 후속 확장 후보

아래 항목은 MVP 완료 후 별도 검토하며 현재 구현 범위에 넣지 않습니다.

1. **실물 제작 연계 카드:** 종이, 골판지, 점토처럼 교사가 안전을 확인한 재료로 모형을 만드는 오프라인 수업 안내
2. **새 조건 비교:** 젖은 손, 어두운 곳, 책상 크기처럼 같은 도구를 다른 환경에서 다시 시험하는 활동
3. **두 부품 조합:** 한 부품씩의 효과를 익힌 뒤 모양과 재료를 함께 바꾸고 절충을 비교하는 심화 모드
4. **교사용 인쇄 카드:** 개인정보 없이 빈 리디자인 처방전과 관찰 질문만 인쇄하는 기능
5. **추가 도구 팩:** 단추, 책갈피, 물병 뚜껑처럼 위험성이 낮고 수업 검수가 끝난 소재

후속 확장도 `불편 발견 → 변경 → 같은 조건 시험 → 근거 설명`의 핵심 순환과 복수 해법 원칙을 유지해야 합니다.
