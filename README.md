# 인플러스 (InPlus) — 글로벌 프리미엄 B2B 기업 웹사이트

> **장애인 채용의 시작부터 정착까지, 함께합니다.**
>
> 주식회사 인플러스 공식 웹사이트 리뉴얼 프로젝트입니다.
> 장애인과 기업을 연결하고, 채용 → 교육 → 정착 → 성장까지 전 과정을 지원하는 B2B 통합 고용 플랫폼입니다.

---

## 기술 스택

| 분류 | 기술 | 버전 |
|------|------|------|
| 프레임워크 | React + TypeScript | 18.2 / 5.3 |
| 빌드 도구 | Vite | 5.x |
| 스타일링 | TailwindCSS | 3.4 |
| 폰트 | Pretendard Variable + Inter | CDN |
| 백엔드 | Firebase Firestore | 10.7 |
| 라우팅 | React Router | 6.21 |
| 아이콘 | Lucide React | 0.309 |
| 배포 | Vercel | SPA 라우팅 지원 |

---

## 디자인 시스템

### 컬러 팔레트
- **Primary** — 인디고-바이올렛 (50~950), 그라데이션 텍스트/버튼/배경에 활용
- **Accent** — 앰버 골드 (50~700), 강조 포인트·통계 하이라이트
- **Success** — 에메랄드 (50~600), 체크 아이콘·성공 피드백

### 타이포그래피
- `text-display` (3.75rem), `text-display-sm` (3rem), `text-display-xs` (2.25rem)
- 레터스페이싱 −0.025em, 폰트웨이트 700

### 프리미엄 UI
- **글래스 헤더** — `bg-slate-900/70 backdrop-blur-md` + 히어로 자연 연결
- **그라데이션 배경** — Hero, Stats, CTA, 서브페이지 헤더에 다크 메시 적용
- **그라데이션 텍스트** — `.text-gradient` (인디고→퍼플→라벤더)
- **카드** — `rounded-2xl`, `shadow-card`, 호버 시 lift + 컬러 보더
- **버튼** — 그라데이션 primary + 컬러 shadow (`shadow-primary-500/25`)

---

## 설치 및 실행

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 설정 (.env.example → .env 복사 후 Firebase 키 입력)
cp .env.example .env

# 3. 개발 서버 실행 (기본 포트 3000)
npm run dev

# 4. 프로덕션 빌드
npm run build

# 5. 빌드 결과 로컬 미리보기
npm run preview
```

---

## 환경 변수

`.env.example` 파일을 `.env`로 복사한 뒤, [Firebase 콘솔](https://console.firebase.google.com)에서 프로젝트를 생성하고 아래 값을 채워 넣습니다.

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

> **참고:** 환경 변수가 없어도 데모 값으로 동작하므로 로컬 개발은 바로 가능합니다.

---

## 프로젝트 구조

```
src/
├── components/
│   ├── common/            # 공통 UI 컴포넌트
│   │   ├── Header.tsx         # 딥 인디고 글래스 헤더 + 유틸 바
│   │   ├── Footer.tsx         # 3열 푸터 (인디고 다크) + 맨 위로
│   │   ├── Button.tsx         # 다형성 버튼 (primary/secondary/ghost/accent)
│   │   ├── Card.tsx           # 범용 카드 (glass/accent 옵션)
│   │   ├── Section.tsx        # 섹션 래퍼 (white/light/brand/dark)
│   │   ├── SectionHeader.tsx  # 영문 라벨 + 제목 + 부제 공용 헤더
│   │   └── PageHead.tsx       # SEO meta / OG 태그 관리
│   └── home/              # 홈 페이지 전용 섹션
│       ├── Hero.tsx           # 다크 그라데이션 히어로 + 빛나는 오브 + 통계
│       ├── ValueProposition.tsx # 3 밸류 카드 (컬러 좌측 보더)
│       ├── ServicesOverview.tsx # 핵심 4대 서비스 카드
│       ├── Stats.tsx          # 실적 통계 (다크 그라데이션 배경)
│       ├── Process.tsx        # 5단계 프로세스 (가로 타임라인)
│       └── FinalCTA.tsx       # 최종 전환 유도 (그라데이션 다크)
├── pages/
│   ├── Home.tsx           # 메인 페이지 (6개 섹션 통합)
│   ├── About.tsx          # 회사소개 (인사말, 비전/미션, 원칙, 연혁)
│   ├── Services.tsx       # 서비스 안내 (6대 서비스, 프로세스, CTA)
│   ├── Support.tsx        # 고객지원 (채널, 카테고리 FAQ, 공지)
│   └── Contact.tsx        # 연락처 (상담 폼, 개인정보 동의, 지도)
├── data/
│   ├── company.ts         # 회사 정보, 밸류, 인사말, 비전/미션, 원칙
│   ├── services.ts        # 서비스 목록, 고충 포인트, 프로세스
│   └── timeline.ts        # 연혁, 통계, FAQ, 공지사항
├── lib/
│   └── firebase.ts        # Firebase 초기화 + submitContact 헬퍼
├── types/
│   └── index.ts           # 전체 TypeScript 타입 정의
├── App.tsx                # BrowserRouter + 라우트 + 레이아웃
├── main.tsx               # React 진입점
└── index.css              # TailwindCSS + 그라데이션 유틸 + 글래스 효과
```

---

## 페이지 구성 (IA)

| 경로 | 페이지 | 주요 내용 |
|------|--------|-----------|
| `/` | 홈 | 히어로 → 밸류 → 서비스 → 실적통계 → 프로세스 → CTA |
| `/about` | 회사소개 | 대표 인사말, 비전·미션, 운영 원칙 4가지, 회사 개요, 연혁 |
| `/services` | 서비스 안내 | 구직자 3 + 기업 3 서비스 상세, 5단계 프로세스, CTA |
| `/support` | 고객지원 | 연락 채널 3종, 카테고리별 FAQ, 공지사항 |
| `/contact` | 연락처 | 상담 신청 폼(Firebase 저장), 개인정보 동의, 구글 지도 |

---

## 주요 기능

### 프리미엄 UX
- **딥 인디고 글래스 헤더** — `bg-slate-900/70 backdrop-blur-md`, 히어로와 자연스러운 연결
- **그라데이션 디자인 시스템** — Hero, Stats, CTA에 인디고-퍼플 메시 그라데이션
- **반응형 디자인** — 모바일 → 태블릿 → 데스크탑 유연 대응
- **접근성** — `focus-visible` 링, `aria-current`, `prefers-reduced-motion` 대응
- **프리미엄 인터랙션** — 카드 lift 호버, 아이콘 스케일업, 그라데이션 텍스트

### 전환 최적화
- 3가지 **밸류 프로포지션** 카드로 차별점 어필 (컬러 좌측 보더)
- 5단계 **프로세스** 시각화 (가로 그라데이션 타임라인)
- 실적 통계 + 인증 뱃지로 **신뢰 확보** (다크 그라데이션 배경)
- 히어로 → 밸류 → 서비스 → 실적 → 프로세스 → CTA 자연스러운 **전환 흐름**

### SEO
- `PageHead` 컴포넌트로 페이지별 `<title>`, `meta description`, OG 태그 자동 설정
- Vercel SPA 라우팅 (`vercel.json` rewrites 설정 완료)

---

## Firebase Firestore 구조

### `contacts` 컬렉션

| 필드 | 타입 | 설명 |
|------|------|------|
| `name` | string | 이름 (필수) |
| `phone` | string | 연락처 (필수) |
| `email` | string | 이메일 |
| `company` | string | 회사명 / 소속 |
| `type` | `'individual'` \| `'company'` | 문의 유형 |
| `message` | string | 문의 내용 (필수) |
| `createdAt` | Timestamp | 서버 타임스탬프 (자동) |
| `status` | `'pending'` \| `'contacted'` \| `'completed'` | 처리 상태 (기본값: pending) |

---

## Vercel 배포

1. [Vercel](https://vercel.com)에 GitHub 저장소 연결
2. 빌드 명령어: `npm run build` / 출력 디렉토리: `dist`
3. 환경 변수에 Firebase 키 등록
4. `vercel.json`에 SPA fallback 라우팅이 이미 설정되어 있음

---

## 스크립트 명령어

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 시작 (HMR 지원) |
| `npm run build` | TypeScript 컴파일 + Vite 프로덕션 빌드 |
| `npm run preview` | 빌드 결과물 로컬 서버로 미리보기 |

---

## 라이선스

© 2026 주식회사 인플러스. All rights reserved.
