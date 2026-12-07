# NBPM 리조트 예약: UX Flow

> 이 문서가 결정하는 것: 각 과업을 어떤 화면과 데이터로 이루는가
> 입력: 01 4절 사용자·대상, 01 5절 과업 · 출력 대상: 03-visual-direction, /supabase-integration, /component-work (넘기는 항목은 이 문서 6절 표)

## 결정 현황

이 표의 확정 항목만 다음 문서가 그대로 인용한다. 잠정은 `(잠정)` 표시를 달고 인용하고, 미정은 인용하지 않는다.

| 섹션 | 상태 | 비고 |
|---|---|---|
| 1. UX-flow 시나리오 | 잠정 | 01 5절 과업 5 문구 변경 반영 |
| 2.1 페이지 리스트 | 잠정 | Home·ReserveComplete 목적 수정 |
| 2.2 계층 트리 | 잠정 | D-n 위치 추가, Home 첫 화면을 풍경 중심으로 |
| 3.1 대상 정의 | 확정 | |
| 3.2 이름 사전 | 잠정 | 서버 테이블 없음 |
| 3.3 객실 정보 노출 단계 | 잠정 | |
| 4. 인터랙션 원칙 | 잠정 | 01 3절 컨셉 재정의 반영 |
| 5. 컴포넌트 리스트 | 잠정 | StayCountdown 추가, 개발자 대응표 후 갱신 |

문서 상태: 잠정 승인 (하드 게이트 충족)
개정: 2026-12-07 v7 · 변경: 01 v12에 맞춰 Home 첫 화면과 리조트 선택을 풍경 중심으로, 표시값 "머물 수 있는 날" 반영

비고:
- 통합형 기준으로 설계한다. Gate 페이지만 독립형일 때 쓰고, 나머지 화면은 리조트 필터로 같은 구조를 공유한다 (01 3.3절 운영 형태, 잠정).
- 임원 차감 기준은 01 Q1 미정이라 인용하지 않는다. 임원 화면은 한도와 사용액만 보여주고 차감 미리보기 칸을 비워 둔다.
- 예약 오픈 방식 통일 여부(01 Q5)와 오픈 시각은 미정이다. 오픈 규칙을 리조트 데이터 값으로 두어 어느 쪽으로 정해도 화면이 바뀌지 않게 한다.
- 취소 시 한도 복원 여부(01 Q2)는 미정이다. 시나리오 4는 복원 여부를 표시하는 자리만 둔다.
- 프로토타입이므로 로그인은 가상 회원 2명(임직원, 임원) 전환으로 대신한다.
- 날짜로 찾기(날짜를 먼저 고르고 리조트를 비교)는 기본 흐름이 아닌 보조 입구 후보로만 둔다 (01 컨셉 논의).
- 360° 둘러보기는 실사 파노라마가 샘플 1세트(거실·침실·욕실)뿐이다. 객실별 사진이 없으면 "예시 이미지" 표시를 단다 (01 3.2절 명료함, 잠정).

---

## 1. UX-flow 시나리오 (01 5절 과업과 1:1)

### 1.1 올해 남은 한도와 횟수를 확인한다

- 사용자: 임직원, 임원 · 진입: 첫 화면 · 성공 조건: 3초 안에 남은 양을 읽는다 · 예외: 한도를 모두 쓴 경우 남은 양 0과 예약 가능 여부를 함께 표시

| 단계 | 화면 | 사용자 행동 | 다루는 대상 (R/W/D) | 결과 |
|---|---|---|---|---|
| 1 | Home | 첫 화면을 연다 | Member R, Allowance R, Resort R | 리조트 풍경 위에 회원 유형에 맞는 한도 요약이 함께 보인다 |
| 2 | Home | 한도 요약을 읽는다 | Allowance R | 임직원 2종(P, 박), 임원 1종(원) |
| 3 | Home | 한도 요약을 누른다 | Allowance R | My 한도 상세로 이동 |
| 4 | My | 사용 내역을 본다 | Allowance R, Reservation R | 어떤 예약이 얼마를 썼는지 보인다 |

### 1.2 원하는 날짜 범위에 묵을 수 있는 객실을 비교한다

- 사용자: 임직원, 임원 · 진입: Home 예약 버튼, GNB · 성공 조건: 페이지 이동 없이 객실 2개 이상을 비교 · 예외: 범위 안에 마감일이 있으면 선택 불가와 가까운 가능 날짜 안내

| 단계 | 화면 | 사용자 행동 | 다루는 대상 (R/W/D) | 결과 |
|---|---|---|---|---|
| 1 | Reserve | 리조트를 고른다 | Resort R, Allowance R | 풍경 사진, 오픈 규칙, 머물 수 있는 날이 함께 보인다 |
| 2 | Reserve | 체크인·체크아웃을 범위로 고른다 | RoomType R | 날짜별 가능·마감·오픈 예정 상태 표시 |
| 3 | Reserve | 오픈 예정 날짜를 누른다 | Resort R | 오픈 일시를 알려준다 |
| 4 | Reserve | 객실 목록을 훑는다 | RoomType R, Allowance R | 카드마다 요약 정보와 1박 차감량 |
| 5 | Reserve | 객실 상세를 펼친다 | RoomType R | 같은 화면 위 시트에 갤러리·침대·어메니티 |
| 6 | Reserve | 360° 둘러보기를 연다 (선택) | RoomType R | 공간 사이 이동, 실사 없으면 예시 표시 |
| 7 | Reserve | 객실을 고른다 (최대 2실) | RoomType R | 선택 객실과 합계 차감량 갱신 |

### 1.3 차감될 양을 확인하고 예약을 마친다

- 사용자: 임직원, 임원 · 진입: 1.2 객실 선택 후 · 성공 조건: 차감 전후 값을 보고 확정 · 예외: 스타빌·햄릿 남은 박 부족 시 확정 불가, 나인브릿지 포인트 부족 박은 전액 현장 지불 안내

| 단계 | 화면 | 사용자 행동 | 다루는 대상 (R/W/D) | 결과 |
|---|---|---|---|---|
| 1 | Reserve | 인원(성인·아동)을 입력한다 | RoomType R | 정원 초과 시 추가 요금 자동 계산 |
| 2 | Reserve | 차량 번호·요청 사항을 적는다 | Reservation W | 선택 입력 |
| 3 | Reserve | 요금·차감 요약을 확인한다 | Allowance R | 회사 지원, 포인트, 박, 현장 지불 |
| 4 | Reserve | 이용 규정과 위약금에 동의한다 | Resort R | 리조트별 규정 표시 |
| 5 | Reserve | 예약을 확정한다 | Reservation W, Allowance D | 예약 생성, 한도 차감 |
| 6 | ReserveComplete | 결과를 확인한다 | Reservation R, Allowance R | 예약 번호, 차감 후 남은 한도, 휴가까지 D-n |

### 1.4 내 예약을 확인하고 취소한다

- 사용자: 임직원, 임원 · 진입: GNB, ReserveComplete · 성공 조건: 위약금을 알고 취소 · 예외: 체크인 지난 예약은 취소 버튼 없음

| 단계 | 화면 | 사용자 행동 | 다루는 대상 (R/W/D) | 결과 |
|---|---|---|---|---|
| 1 | My | 예약 목록을 기간·리조트·상태로 거른다 | Reservation R | 예약 완료·취소 완료·이용 완료 구분, 다가오는 예약은 D-n |
| 2 | ReservationDetail | 예약 하나를 연다 | Reservation R, RoomType R | 체크인까지 D-n, 객실 요약, 요금, 무료 취소 기한 |
| 3 | ReservationDetail | 다이닝을 신청한다 (스타빌·햄릿) | Facility R, Reservation D | 신청 마감·최소 수량 안내 후 저장 |
| 4 | ReservationDetail | 취소를 누른다 | Resort R, Reservation R | 오늘 취소 시 위약금 미리보기 |
| 5 | ReservationDetail | 취소를 확정한다 | Reservation D | 상태가 취소 완료로 바뀐다 |

### 1.5 세 리조트의 풍경과 시설, 혜택, 공지를 둘러본다

- 사용자: 임직원, 임원 · 진입: Home 섹션, GNB · 성공 조건: 리조트를 바꿔 가며 같은 구조로 본다 · 예외: 나인브릿지 스페셜 오퍼 없음은 빈 상태 문구

| 단계 | 화면 | 사용자 행동 | 다루는 대상 (R/W/D) | 결과 |
|---|---|---|---|---|
| 1 | Home | 리조트 소개를 넘겨 본다 | Resort R | 리조트 3곳 소개 |
| 2 | Rooms | 리조트 필터로 객실을 본다 | RoomType R | 상세는 1.2와 같은 시트 |
| 3 | Facilities | 다이닝·액티비티·편의시설 탭을 오간다 | Facility R | 분류별 목록과 상세 |
| 4 | Offers | 혜택을 본다 | SpecialOffer R | 기간·조건·가격 |
| 5 | Guide | 이용 규정과 공지 탭을 본다 | Resort R, Notice R | 리조트별 규정, 공지 목록 |
| 6 | NoticeDetail | 공지 하나를 연다 | Notice R | 본문 |

---

## 2. 정보 구조

### 2.1 페이지 리스트

| 페이지 | 경로 | 한 줄 목적 | 다루는 대상 | 등장 시나리오 |
|---|---|---|---|---|
| Gate | `/select` | 독립형일 때만, 리조트 진입 선택 | Resort | (독립형) |
| Home | `/` | 리조트 풍경과 한도 요약, 둘러보기 | Allowance, Resort, SpecialOffer, Notice | 1, 5 |
| Reserve | `/reserve` | 날짜 범위, 객실 비교, 정보 입력 | Resort, RoomType, Allowance, Reservation | 2, 3 |
| ReserveComplete | `/reserve/complete` | 예약 결과, 휴가까지 D-n, 남은 한도 | Reservation, Allowance | 3 |
| Rooms | `/rooms` | 리조트별 객실 둘러보기 | RoomType | 5 |
| Facilities | `/facilities/:category` | 다이닝·액티비티·편의시설 | Facility | 5 |
| Offers | `/offers` | 스페셜 오퍼 목록과 상세 | SpecialOffer | 5 |
| Guide | `/guide` | 이용 규정, 공지 목록 | Resort, Notice | 5 |
| NoticeDetail | `/guide/notices/:id` | 공지 본문 | Notice | 5 |
| My | `/my` | 한도 상세, 예약 목록 | Allowance, Reservation | 1, 4 |
| ReservationDetail | `/my/:reservationId` | 예약 상세, 다이닝 신청, 취소 | Reservation, Facility | 4 |

비고:
- 객실 상세와 오퍼 상세는 페이지가 아니라 시트로 연다. 객실 정보를 2depth 페이지로 보내지 않는다는 01 2절 문제 정의를 따른다.
- 독립형이면 Gate가 `/`가 되고 이후 페이지는 고른 리조트로 고정된다.

### 2.2 계층 트리

```
전역: GNB(예약하기, 객실, 다이닝, 액티비티, 편의시설, 혜택, 이용안내, 마이), 회원 전환(프로토타입)
Gate: 리조트 3곳 선택
Home
├── 리조트 풍경 히어로 + 인사 + 한도 요약
├── 예약 바로가기
├── 리조트 소개 (세 리조트의 풍경)
├── 스페셜 오퍼
├── 객실 미리보기
├── 시설 미리보기
└── 공지 + 리조트 연락처
Reserve
├── 단계 표시 (날짜·객실 → 정보 입력)
├── 한도 요약 (전 단계 유지)
├── 리조트 선택 (풍경 사진 + 오픈 규칙 + 머물 수 있는 날)
├── 날짜 범위 달력 + 상태 범례
├── 객실 목록 (요약) → 객실 상세 시트
├── 인원·차량·요청 입력
├── 요금·차감 요약
└── 규정·위약금 동의 + 확정
ReserveComplete: 예약 요약, 휴가까지 D-n, 남은 한도, 다음 행동
Rooms: 리조트 필터, 객실 목록 → 객실 상세 시트
Facilities: 분류 탭, 리조트 필터, 시설 목록 → 시설 상세 시트
Offers: 리조트 필터, 오퍼 목록 → 오퍼 상세 시트
Guide: 탭(이용 규정, 공지) → 리조트 필터 → 규정 목록 / 공지 목록
NoticeDetail: 제목·날짜, 본문, 목록으로
My
├── 한도 상세 + 사용 내역
└── 예약 목록 (기간·리조트·상태 필터, 다가오는 예약 D-n)
ReservationDetail
├── 체크인까지 D-n + 예약 요약 + 객실 요약
├── 요금·차감 내역
├── 다이닝 신청 (스타빌·햄릿)
└── 취소 규정 + 위약금 미리보기 + 취소
```

---

## 3. 데이터 모델 (01 4.2절 이름 그대로)

### 3.1 대상 정의

정의와 영속성:

| 이름 | 식별자 | 주요 속성 (윤곽) | 영속성 |
|---|---|---|---|
| 리조트 | Resort | 이름, 위치, 소개, 오픈 규칙, 이용 규정, 위약금 | 정적 |
| 객실 타입 | RoomType | 요약·상세 필드(3.3절), 요금, 잔여, 360° 투어 | 정적 |
| 시설 | Facility | 분류, 설명, 운영시간, 갤러리, 다이닝 신청 조건 | 정적 |
| 회원 | Member | 이름, 회원 유형(임직원·임원) | 정적 |
| 이용 한도 | Allowance | 회원, 리조트 범위, 단위, 연간 한도, 사용량 | 브라우저 |
| 예약 | Reservation | 객실, 날짜 범위, 인원, 차감량, 상태, 다이닝 | 브라우저 |
| 공지 | Notice | 리조트, 분류, 제목, 게시일, 고정, 본문 | 정적 |
| 스페셜 오퍼 | SpecialOffer | 리조트, 제목, 기간, 조건, 가격, 이미지 | 정적 |

흐름과 관계:

| 이름 | 만드는 곳 | 보이는 페이지 | 관계 |
|---|---|---|---|
| 리조트 | 정적 데이터 | 전 페이지 | 나머지 대상이 참조 |
| 객실 타입 | 정적 데이터 | Reserve, Rooms, ReservationDetail | Resort 참조 |
| 시설 | 정적 데이터 | Home, Facilities, ReservationDetail | Resort 참조 |
| 회원 | 정적 데이터 | 전역, Home, My | Allowance가 참조 |
| 이용 한도 | 정적 초기값, Reserve가 갱신 | Home, Reserve, My | Member, Resort 참조 |
| 예약 | Reserve | ReserveComplete, My, ReservationDetail | Member, RoomType 참조 |
| 공지 | 정적 데이터 | Home, Guide, NoticeDetail | Resort 참조 |
| 스페셜 오퍼 | 정적 데이터 | Home, Offers | Resort 참조 |

비고:
- 날짜별 잔여 객실은 프로토타입에서 규칙으로 만든 가상 값이다.
- 요금·차감·위약금 값은 `appendix-research.md` 4절의 잠정 기준을 쓴다.

### 3.2 데이터 모델 활용 (이름 사전)

| 데이터명 | 한국어 | 코드 식별자 | 예상 테이블명 | 생성 책임 페이지 |
|---|---|---|---|---|
| `Resort` | 리조트 | `resort` | (정적) | (정적) |
| `RoomType` | 객실 타입 | `roomType` | (정적) | (정적) |
| `Facility` | 시설 | `facility` | (정적) | (정적) |
| `Member` | 회원 | `member` | (정적) | (정적) |
| `Allowance` | 이용 한도 | `allowance` | (클라이언트) | Reserve |
| `Reservation` | 예약 | `reservation` | (클라이언트) | Reserve |
| `Notice` | 공지 | `notice` | (정적) | (정적) |
| `SpecialOffer` | 스페셜 오퍼 | `specialOffer` | (정적) | (정적) |

비고:
- 파일 위치는 `src/data/nbpm-resort/{코드 식별자}.js`. 원천은 `02_research/prototype-1206/data-extract.json`.
- 실서비스 전환 시 예상 테이블명: resorts, room_types, facilities, members, allowances, reservations, notices, special_offers. `sql-reserved-words.md`와 대조해 충돌 없음(`user` 대신 `members`).

### 3.3 객실 정보 노출 단계

| 단계 | 어디서 | 보여주는 필드 |
|---|---|---|
| 요약 | 객실 카드 (Reserve, Rooms) | 대표 사진, 이름, 인원(기준~최대), 면적, 침대, 1박 차감량 |
| 상세 | 객실 상세 시트 | 갤러리, 평면도, 구성, 설비, 어메니티, 체크인·아웃 |
| 공간 | 360° 둘러보기 (시트에서 진입) | 장면(거실·침실·욕실), 장면 이동 지점 |
| 비교 | 선택 객실 요약 (Reserve) | 객실별 요금, 현장 지불, 차감량 합계 |

비고:
- 요약 필드가 비면(나인브릿지 56평형 침대) 칸을 지우지 않고 "확인 중"으로 둔다 (`appendix-content-inventory.md` D3).

---

## 4. 인터랙션 원칙 (최대 5)

| 원칙 | 근거 (01 3절) | 드러나는 곳 | 유도되는 컴포넌트 유형 |
|---|---|---|---|
| 한도는 늘 보이고, 확정 전에는 차감 전후까지 숫자로 | Abundance, 명료함 (잠정) | Home, Reserve 전 단계, 취소 확인 | 고정 한도 요약, 요금·차감 표 |
| 객실 정보는 페이지를 넘기지 않고 펼친다 | Anticipation (잠정) | Reserve 객실 목록, Rooms | 상세 시트 |
| 예약이 끝나도 휴가까지 남은 날을 함께 센다 | Anticipation (잠정) | ReserveComplete, My, ReservationDetail | 휴가 카운트다운 (D-n) |
| 고를 수 없는 날짜는 이유와 다음 시점을 말한다 | 명료함 (잠정) | Reserve 달력 | 날짜 상태 범례, 오픈 안내 |
| 구조는 하나로 두고 풍경은 리조트마다 다르게 | Scenery (잠정), 3.3 운영 형태 | Rooms, Facilities, Offers, Guide | 리조트 필터 |

---

## 5. 컴포넌트 리스트

| 컴포넌트 | 페이지/섹션 | 구분 | 카테고리 | 비고 |
|---|---|---|---|---|
| AppShell | 전역 | 재활용 | layout | |
| GNB | 전역 | 수정 | navigation | 회원 이름·전환 영역 추가 |
| PageContainer | 전 페이지 | 재활용 | layout | |
| SectionContainer | Home 섹션 | 재활용 | container | |
| CustomCard | 오퍼·시설·리조트 카드 | 재활용 | card | |
| ImageCard | Gate 리조트 선택 | 재활용 | card | |
| ImageCarousel | 객실·시설 상세 갤러리 | 재활용 | media | |
| AspectMedia | 카드 이미지 | 재활용 | media | |
| CategoryTab | Facilities, Guide 탭 | 재활용 | in-page-navigation | |
| FilterBar | 리조트 필터 | 재활용 | templates | |
| Button, TextField, Select, Checkbox | Reserve 입력 | 재활용 | input | MUI |
| Dialog | 취소 확인 | 재활용 | overlay-feedback | MUI |
| Table | 요금·위약금 표 | 재활용 | data-display | MUI |
| AllowanceSummary | Home, Reserve, My | 신규 | data-display | 원칙 1, 단위 3종 |
| DateRangeCalendar | Reserve 달력 | 신규 | input | 원칙 4, 날짜 상태 |
| RoomSummaryCard | Reserve, Rooms | 신규 | card | 3.3절 요약 |
| DetailSheet | 객실·시설·오퍼 상세 | 신규 | overlay-feedback | 원칙 2, 모바일 하단 |
| BookingSteps | Reserve 단계 표시 | 신규 | in-page-navigation | MUI Stepper 감쌈 |
| GuestCounter | Reserve 인원 | 신규 | input | 성인·아동 증감 |
| FeeBreakdown | Reserve, ReservationDetail | 신규 | data-display | 원칙 1 |
| StayCountdown | ReserveComplete, My, ReservationDetail | 신규 | data-display | 원칙 3, 체크인까지 D-n |
| ReservationCard | My 목록 | 신규 | card | 상태·위약금 표시 |
| NoticeList | Home, Guide | 신규 | data-display | 고정 공지, 분류 |
| PanoramaViewer | 객실 360° 둘러보기 | 신규 | media | 드래그·자이로·장면 이동 |

합계: 재활용 12행(MUI 입력 4종 포함) · 수정 1 · 신규 11

비고:
- 날짜 범위 선택은 MUI X의 범위 선택기가 유료(Pro)라서 DateRangeCalendar를 새로 만든다.
- 재활용 제외: HorizontalScrollContainer, GradientOverlay 등 스크롤·연출 계열. 예약 과업과 관계가 없다.

---

## 6. 다음 문서로 넘기는 것

| 받는 곳 | 가져가는 것 |
|---|---|
| 03-visual-direction | 2.1절 페이지 11개, 페이지별 콘텐츠 신호, 4절 원칙 |
| /supabase-integration | 해당 없음: 프로토타입은 서버 저장 없음 |
| /component-work | 5절 신규 11개, 수정 1개 |
