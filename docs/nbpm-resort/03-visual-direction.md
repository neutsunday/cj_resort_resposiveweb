# NBPM 리조트 예약: Visual Direction

> 이 문서가 결정하는 것: 정체성과 화면이 어떻게 보이는가
> 입력: 01 3절 정체성, 02 2.1절 페이지, 02 4절 원칙 · 출력 대상: theme.js, /component-work, /layout-composer, /visual-asset-prompt (넘기는 항목은 이 문서 6절 표)

## 결정 현황

이 표의 확정 항목만 다음 문서가 그대로 인용한다. 잠정은 `(잠정)` 표시를 달고 인용하고, 미정은 인용하지 않는다.

| 섹션 | 상태 | 비고 |
|---|---|---|
| 1. 무드 | 확정 | |
| 2. 레이아웃 전략 | 확정 | |
| 3.1 색 | 확정 | 이름·역할 확정. 값은 셀 끝 (잠정) 표기를 따른다 |
| 3.2 타이포 | 잠정 | 현재 테마 유지 |
| 3.3 형태·표면·모션 | 잠정 | 현재 테마 유지 |
| 3.4 색 단계 (Primitive) | 잠정 | 50~900, 10단계 |
| 4. 이미지·에셋 방향 | 잠정 | 실사 추출본만, 히어로를 Reserve 리조트 선택에도 |
| 5. 변경 토큰 요약 | 확정 | 토큰 경로·근거 확정. 변경값은 (잠정), 개발자 테마 대조 전 |

문서 상태: 잠정 승인 (하드 게이트 충족)
개정: 2026-12-09 v11 · 변경: 3.3절 아이콘 선 굵기 2에서 1.5로

비고:
- 색은 사용자 승인으로 통합안 HTML의 값을 따른다. 서체·레이아웃·컴포넌트 모양은 HTML을 참고하지 않는다 (01 6절 제약).
- 기본은 라이트 화면이고, 사진 위에 글자가 놓이는 영역만 어둡게 한다.
- 리조트 3곳은 통합 톤 하나에 리조트 악센트 색만 다르게 둔다. 피그마 Variables에서는 Resort 모드 3개가 된다.
- 토큰 이름과 경로는 개발자 스토리북 테마를 받으면 그 이름에 맞춰 다시 정렬한다.
- 색은 두 층이다. 3.4절 Primitive(단계값)를 3.1절 Semantic(역할)이 참조한다. 컴포넌트는 Semantic만 쓴다.

---

## 1. 무드

- 키워드 (01 3.1·3.2절에서 파생): Photo-led Calm(여유·품격·프라이빗, Scenery) · Quiet Monochrome(정돈) · Numbers Forward(명료함, Abundance)
- 태도 선언: 머물 풍경이 화면을 이끌고, 분위기는 각 리조트의 사진이 만든다. 숫자는 그 아래에서 정확하게 받친다. 색은 무채색이 말하고 리조트 색은 표시로만 쓴다. 한 화면에 많이 담지 않고 붐비지 않게 비워 둔다.
- 하지 않는 것: 그라디언트, 글래스모피즘, 장식용 스크롤 연출, 큰 면적의 색 배경, 겹겹이 쌓은 그림자

---

## 2. 레이아웃 전략

구조:

| 페이지 (02 2.1절) | 공간 모델 | 아키타입 | 구분 언어 |
|---|---|---|---|
| Gate | 유동 | full-bleed-content + uniform-card-grid | 면 |
| Home | 혼합 | full-bleed-hero + stat-band + sectioned-stack | 여백 |
| Reserve | 혼합 | wizard-stepper + supporting-pane | 선 |
| ReserveComplete | 고정 | centered-form | 여백 |
| Rooms | 유동 | uniform-card-grid | 여백 |
| Facilities | 유동 | card-grid | 여백 |
| Offers | 유동 | card-grid | 여백 |
| Guide | 고정 | single-column-feed | 선 |
| NoticeDetail | 고정 | article-longread | 선 |
| My | 혼합 | stat-band + single-column-feed | 선 |
| ReservationDetail | 혼합 | supporting-pane + sectioned-stack | 선 |

콘텐츠 신호 (/layout-composer 입력):

| 페이지 | 밀도 | text / media / repeat / hierarchy |
|---|---|---|
| Gate | airy | micro / dominant / few / flat |
| Home | balanced | short / dominant / many / two-tier |
| Reserve | compact | mixed / accent / many / deep |
| ReserveComplete | airy | short / none / single / flat |
| Rooms | balanced | short / dominant / few / two-tier |
| Facilities | balanced | short / dominant / many / two-tier |
| Offers | balanced | short / dominant / few / two-tier |
| Guide | compact | long / none / many / two-tier |
| NoticeDetail | airy | long / accent / single / flat |
| My | compact | short / accent / many / two-tier |
| ReservationDetail | compact | mixed / accent / single / deep |

- 전역 리듬: 모바일 우선(mobile-first-stack)으로 짜고 데스크톱에서 열을 늘린다. 섹션 사이 수직 간격은 일정한 단계 하나로 통일한다.
- Reserve의 단계 안 상세는 progressive-disclosure로 펼친다. 데스크톱의 supporting-pane(요금·한도 요약)은 모바일에서 하단 고정 바로 바뀐다.
- 좌우 여백: 모바일은 화면 가장자리에서 같은 폭, 데스크톱은 최대 폭 고정 후 가운데 정렬.

---

## 3. 토큰 방향

### 3.1 색 (역할 팔레트)

| 역할 | 이름 | 값 | MUI 토큰 | 근거 (01 3절) |
|---|---|---|---|---|
| 주요 버튼, 강조 숫자 | Key Black | grey.900 (잠정) | `palette.primary.main` | Abundance |
| 본문 글자 | Ink | grey.800 (잠정) | `palette.text.primary` | 명료함 |
| 보조 글자, 캡션 | Sub Gray | grey.600 (잠정) | `palette.text.secondary` | 정돈 |
| 비활성 글자 | Muted Gray | grey.400 (잠정) | `palette.text.disabled` | 정돈 |
| 구분선 | Line | grey.100 (잠정) | `palette.divider` | 정돈 |
| 사진 위 어두운 면 | Panel Teal | `#0E2A33` (잠정) | `palette.secondary.main` | Scenery |
| 경고, 일요일, 확인 필요 | Alert Red | `#C0392B` (잠정) | `palette.error.main` | 명료함 |
| 무료 취소, 토요일 | Free Blue | `#1F5FA8` (잠정) | `palette.info.main` | 명료함 |
| 나인브릿지 표시 | Nine Bridges Green | nb.700 (잠정) | `palette.resort.nb` | Scenery |
| 스타빌 표시 | Starville Sand | sv.400 (잠정) | `palette.resort.sv` | Scenery |
| 해슬리 햄릿 표시 | Hamlet Brown | hm.800 (잠정) | `palette.resort.hm` | Scenery |

흰 배경 대비 (WCAG 계산값):

| 이름 | 대비 | 사용 제한 |
|---|---|---|
| Key Black, Ink, Panel Teal | 15:1 이상 | 없음 |
| Sub Gray | 7.46:1 | 없음, 캡션도 이 색 |
| Muted Gray | 3.54:1 | 비활성 글자에만. 일반 글자 금지 |
| Alert Red, Free Blue | 5.44:1, 6.44:1 | 없음 |
| Nine Bridges Green, Hamlet Brown | 9.7:1, 12.28:1 | 없음 |
| Starville Sand | 2.62:1 | 면으로만. 위 글자는 Key Black, 스타빌 글자색은 sv.600 |

비고:
- 리조트 악센트는 리조트 라벨, 필터 선택 표시, 카드의 리조트 표식에만 쓴다. 색만으로 리조트를 구분하지 않고 리조트 이름을 늘 함께 둔다.
- Starville Sand 위 Key Black 글자는 7.2:1, 스타빌 이름을 색 글자로 쓸 때는 sv.600(6.31:1)을 쓴다.
- Panel Teal, Alert Red, Free Blue는 단계 없이 단일 값으로 둔다.
- 통합안 HTML에 정의만 되고 쓰이지 않은 gold, beige는 넣지 않는다.

### 3.2 타이포

| 역할 | 서체 | 방향 (웨이트·크기·자간) | MUI variant | 근거 (01 3절) |
|---|---|---|---|---|
| 제목 (한글) | Pretendard Variable | 800~900, 행간 1.2~1.4 | h1~h6 | 품격 |
| 리조트명 (영문) | Outfit | 700~900 | h1~h6 영문 부분 | Scenery |
| 본문 | Pretendard Variable | 400, 16px, 행간 1.6 | body1 | 명료함 |
| 보조 | Pretendard Variable | 400, 14px, 행간 1.6 | body2 | 정돈 |
| 한도·요금 숫자 | Pretendard Variable | 600 이상, 고정폭 숫자 | numeric (신규) | Abundance |

비고:
- 서체는 현재 테마를 그대로 쓴다. 바뀌는 것은 숫자용 variant 하나뿐이다.
- 고정폭 숫자는 `font-variant-numeric: tabular-nums`로 낸다. 차감 전후 값이 위아래로 줄을 맞춘다 (02 4절 원칙 1).

### 3.3 형태·표면·모션

| 축 | 방향 | 값 (잠정 가능) | 근거 (01 3절·02 4절) |
|---|---|---|---|
| radius | 전부 각지게 | `shape.borderRadius: 0` (유지) | 정돈 |
| elevation | 블러만 쓰는 은은한 그림자 | 현재 shadows (유지) | 여유 |
| 그림자 쓰는 곳 | 시트, 하단 고정 바만 | 카드·버튼에는 없음 | 02 4절 원칙 2 |
| 시트 전환 | 짧게 올라오고 내려감 | 225ms / 195ms (유지) | 02 4절 원칙 2 |
| 상태 표현 | 색과 글자·기호를 같이 | 마감·오픈 예정에 문구 병기 | 명료함 |
| 아이콘 | 선 아이콘 한 세트, Lucide | `lucide-react` 24px, 선 1.5 (잠정), 색은 글자색을 따름. 앱과 스토리북 최상단 `LucideProvider`에서 한 번에 지정 | 정돈, 사진 위 헤더에서 가볍게 |

### 3.4 색 단계 (Primitive)

Grey (무채색, HTML에서 쓰인 회색 값으로 구성):

| 단계 | 값 | 흰 배경 대비 | 연결된 역할 (3.1절) |
|---|---|---|---|
| 50 | `#F6F6F6` | 1.08:1 | 옅은 면 |
| 100 | `#E5E5E5` | 1.26:1 | Line |
| 200 | `#CCCCCC` | 1.61:1 | |
| 300 | `#AAAAAA` | 2.32:1 | |
| 400 | `#888888` | 3.54:1 | Muted Gray |
| 500 | `#666666` | 5.74:1 | |
| 600 | `#555555` | 7.46:1 | Sub Gray |
| 700 | `#333333` | 12.63:1 | |
| 800 | `#222222` | 15.91:1 | Ink |
| 900 | `#111111` | 18.88:1 | Key Black |

리조트 브랜드 (굵게 표시한 값이 HTML 원래 값):

| 단계 | nb (나인브릿지) | sv (스타빌) | hm (해슬리 햄릿) |
|---|---|---|---|
| 50 | `#F2F6F4` | `#F8F5F0` | `#F8F4F3` |
| 100 | `#E2EAE6` | `#EFE7DA` | `#EDE6E4` |
| 200 | `#C7D5CE` | `#E0CEB5` | `#D9CECA` |
| 300 | `#A5BAB0` | `#CCB083` | `#C0B1AA` |
| 400 | `#809D90` | **`#C09A5D`** | `#A59088` |
| 500 | `#5F8474` | `#95743E` | `#8D746A` |
| 600 | `#3F6B59` | `#785B2A` | `#76594D` |
| 700 | **`#0C4E39`** | `#5F4519` | `#624234` |
| 800 | `#02402D` | `#473107` | **`#4F2C1D`** |
| 900 | `#01291C` | `#2F1E00` | `#37180A` |

비고:
- 생성 방식: OKLCH 색공간에서 단계별 명도를 고정하고 기준색의 색상(hue)을 유지했다. 기준색의 명도에 가장 가까운 단계에는 HTML 원래 값을 그대로 둔다.
- 기준 단계가 리조트마다 다른 이유(nb 700, sv 400, hm 800): 기준색을 500에 맞추면 같은 번호라도 리조트마다 명도와 대비가 달라져 대비 규칙과 Resort 모드 전환에 예외가 생긴다. 컴포넌트는 번호 대신 `main`으로 부른다.
- 리조트 색 값은 잠정이라 바뀔 수 있다. 바뀌면 같은 방식으로 단계를 다시 만들고, 기준 단계와 대비 표도 함께 고친다.
- 흰 배경 위 글자로 쓸 수 있는 단계(4.5:1 이상): grey 500 이상, nb 600 이상, sv 500 이상, hm 500 이상.
- 단계 이름 50~900은 MUI `palette.grey`와 피그마 변수 경로(`grey/50`, `resort/nb/50`)에 그대로 쓴다.

---

## 4. 이미지·에셋 방향

| 에셋 유형 | 쓰이는 곳 | LOOK 키워드 (1~2) |
|---|---|---|
| 리조트 히어로 | Home 첫 화면, Gate, Reserve 리조트 선택 | as-shot resort photo |
| 객실 사진 | RoomSummaryCard, 객실 상세 시트 | as-shot resort photo |
| 시설·오퍼 썸네일 | Facilities, Offers, Home 카드 | as-shot resort photo |
| 360° 파노라마 | PanoramaViewer | equirectangular photo |
| 리조트 로고 | GNB, Gate, 리조트 라벨 | brand mark |

에셋별 방향:

- **리조트 히어로**
  - FORMAT: 2400×1250 원본, 글자가 놓이는 쪽에만 Panel Teal 반투명 면
  - LOOK: as-shot resort photo, 색 보정·필터 없음
  - SUBJECT: 리조트 3곳 대표 풍경 한 장씩 (`hero-nb`, `hero-sv`, `hero-hm`)
  - 하지 않는 것: 그라디언트 덮개, 흐림 처리
  - 근거: 01 3.1 Scenery, 03 1절 Photo-led Calm, 03 3.1 Panel Teal
- **객실 사진**
  - FORMAT: 4:3, 카드에는 대표 1장, 시트에는 갤러리
  - LOOK: as-shot resort photo, 원본 비율 유지
  - SUBJECT: 객실 6개 타입의 내부
  - 하지 않는 것: 다른 객실 사진 대체, 생성 이미지
  - 근거: 01 3.2 명료함, 02 3.3절 요약·상세 단계
- **시설·오퍼 썸네일**
  - FORMAT: 1:1, 카드 폭 이하로만 표시 (원본 480px)
  - LOOK: as-shot resort photo
  - SUBJECT: 시설, 액티비티, 다이닝, 오퍼 각 1장
  - 하지 않는 것: 원본보다 크게 늘린 표시
  - 근거: 01 3.2 명료함, `appendix-content-inventory.md` 3절
- **360° 파노라마**
  - FORMAT: 2:1 등장방형, 2048×1024
  - LOOK: equirectangular photo
  - SUBJECT: 거실·침실·욕실 샘플 1세트, 화면에 "예시" 표시
  - 하지 않는 것: 예시 표시 없이 다른 객실처럼 보여주기
  - 근거: 01 3.2 명료함, 02 3.3절 공간 단계
- **리조트 로고**
  - FORMAT: SVG, 단색 또는 원색 그대로
  - LOOK: brand mark
  - SUBJECT: 나인브릿지, 스타빌, 해슬리 햄릿 (사용자 보유)
  - 하지 않는 것: 로고 변형, 리조트 악센트로 다시 칠하기
  - 근거: 01 3.1 Scenery, 03 3.1 리조트 악센트

### 4.1 레퍼런스 (사용자 제공만)

해당 없음: 사용자 제공 레퍼런스 없음. `02_research/` 자료는 사용자가 제외했다.

### 4.2 생성 재료

해당 없음: 통합안에서 추출한 실사(`04_assets/prototype-1206/`)만 쓰고 이미지를 생성하지 않는다. 저해상도 업스케일은 보류 중이다.

---

## 5. 변경 토큰 요약 (theme.js 입력)

| 토큰 경로 | 현재값 | 변경값 | 적용 대상 | 근거 (3절 행) |
|---|---|---|---|---|
| `palette.primary.main` | `#0000FF` | grey.900 (잠정) | 주요 버튼, 강조 숫자 | 3.1 Key Black |
| `palette.primary.light`, `.dark` | `#6666FF`, `#0000B2` | MUI 자동 계산 (잠정) | 버튼 상태 | 3.1 Key Black |
| `palette.text.primary` | `rgba(0, 0, 0, 0.87)` | grey.800 (잠정) | 본문 | 3.1 Ink |
| `palette.text.secondary` | `rgba(0, 0, 0, 0.6)` | grey.600 (잠정) | 보조 글자 | 3.1 Sub Gray |
| `palette.text.disabled` | `rgba(0, 0, 0, 0.38)` | grey.400 (잠정) | 비활성 글자 | 3.1 Muted Gray |
| `palette.divider` | `rgba(0, 0, 0, 0.12)` | grey.100 (잠정) | 구분선 | 3.1 Line |
| `palette.secondary.main` | `blueGrey[900]` | `#0E2A33` (잠정) | 사진 위 면 | 3.1 Panel Teal |
| `palette.error.main` | `#d32f2f` | `#C0392B` (잠정) | 경고, 일요일 | 3.1 Alert Red |
| `palette.info.main` | `#0288d1` | `#1F5FA8` (잠정) | 무료 취소, 토요일 | 3.1 Free Blue |
| `palette.secondary`, `.error`, `.info`의 `.light`, `.dark` | MUI 기본 고정값 | MUI 자동 계산 (잠정) | 상태 변화 | 3.1 Panel Teal, Alert Red, Free Blue |
| `palette.grey[50~900]` | MUI 기본 grey | 3.4 Grey 표 (잠정) | Semantic 색의 원천 | 3.4 Grey |
| `palette.resort.nb[50~900]` | (없음) | 3.4 nb 열, main=700 (잠정) | 리조트 표시 | 3.1 Nine Bridges Green |
| `palette.resort.sv[50~900]` | (없음) | 3.4 sv 열, main=400 (잠정) | 리조트 표시 | 3.1 Starville Sand |
| `palette.resort.hm[50~900]` | (없음) | 3.4 hm 열, main=800 (잠정) | 리조트 표시 | 3.1 Hamlet Brown |
| `typography.h1`~`h6`, `body1`, `body2` | 현재값 | (유지) | 전역 | 3.2 제목·본문·보조 |
| `typography.numeric` | (없음) | 600, tabular-nums (잠정) | 한도·요금 숫자 | 3.2 한도·요금 숫자 |
| `shape.borderRadius` | `0` | (유지) | 전역 | 3.3 radius |
| `shadows` | 블러만 | (유지) | 시트, 하단 바 | 3.3 elevation |
| `transitions.duration` | 225 / 195 | (유지) | 시트 | 3.3 시트 전환 |

- 근거 칸은 3절 행 이름을 그대로 쓴다. theme 파일의 상수 이름도 3.1절 이름을 따른다 (`keyBlack`, `ink`, `starvilleSand` 등).
- `palette.resort`는 MUI 기본에 없는 키라서 theme에 새로 추가한다. 각 리조트 색은 단계 10개와 `main`(기준 단계)을 갖는다.
- Semantic 토큰은 원값을 쓰지 않고 `palette.grey`·`palette.resort` 단계를 참조한다.

---

## 6. 다음 문서로 넘기는 것

| 받는 곳 | 가져가는 것 |
|---|---|
| theme.js 수정 | 5절 표 (03 승인과 개발자 테마 대조 후) |
| /component-work | 3절 토큰 방향, 3.1절 대비 제한, 5절 표 |
| /layout-composer | 2절 표의 아키타입·콘텐츠 신호 |
| /visual-asset-prompt | 해당 없음: 생성 이미지 없음 |
| 피그마 Variables Primitives | 3.4절 `grey/50~900`, `resort/{nb,sv,hm}/50~900` |
| 피그마 Variables Semantic | 3.1절 역할(Primitives 참조), Resort 모드 3개 |
