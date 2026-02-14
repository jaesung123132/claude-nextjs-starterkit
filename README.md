# Next.js Starter Kit

프로덕션 준비가 완료된 Next.js 16 + TypeScript + Tailwind CSS v4 스타터 킷입니다.

## 🚀 기술 스택

### 코어
- **Next.js 16.1.6** - React 프레임워크 (App Router)
- **React 19.2.3** - UI 라이브러리
- **TypeScript 5** - 타입 안전성
- **Tailwind CSS v4** - 유틸리티 기반 CSS 프레임워크

### UI 컴포넌트
- **shadcn/ui** - 재사용 가능한 컴포넌트 라이브러리
- **Radix UI** - 접근성 우선 Headless UI 컴포넌트
- **Lucide React** - 아이콘 라이브러리
- **next-themes** - 다크모드 지원

### 폼 & 검증
- **React Hook Form** - 성능 최적화된 폼 관리
- **Zod 4** - TypeScript 우선 스키마 검증
- **@hookform/resolvers** - Zod와 React Hook Form 통합

### 개발 도구
- **ESLint** - 코드 품질 검사
- **Playwright** - E2E 테스트 프레임워크
- **Sonner** - Toast 알림

## ✨ 주요 기능

### 📄 페이지 구성
- **홈페이지** (`/`) - 랜딩 페이지
- **About** (`/about`) - 소개 페이지
- **인증 페이지**
  - 로그인 (`/login`) - 이메일/비밀번호 검증
  - 회원가입 (`/signup`) - 폼 검증 포함

### 🎨 예제 페이지 (`/examples`)
- **UI 컴포넌트 쇼케이스** (`/examples/ui`)
  - 버튼, 카드, 다이얼로그, 폼, 타이포그래피 등
  - 탭 기반 네비게이션

- **폼 예제** (`/examples/forms`)
  - React Hook Form + Zod 검증
  - 실시간 에러 피드백

- **테마 데모** (`/examples/theme`)
  - 라이트/다크 모드 전환
  - CSS 변수 색상 팔레트
  - 타이포그래피 스케일
  - 간격(Spacing) 시스템

- **데이터 테이블** (`/examples/data-table`)
  - 검색, 필터링, 정렬 기능
  - 페이지네이션
  - 반응형 디자인

### 🎯 핵심 기능
- ✅ **완전한 타입 안전성** - TypeScript + Zod
- ✅ **다크모드 지원** - next-themes
- ✅ **반응형 디자인** - Mobile First
- ✅ **접근성** - Radix UI 기반
- ✅ **폼 검증** - React Hook Form + Zod
- ✅ **에러 핸들링** - Error Boundaries
- ✅ **E2E 테스트** - Playwright

## 🎯 용도

### 1. **빠른 프로토타이핑**
- 사전 구성된 UI 컴포넌트로 즉시 개발 시작
- 인증 페이지, 폼, 테이블 등 기본 기능 제공

### 2. **학습 자료**
- Next.js 16 App Router 모범 사례
- React Hook Form + Zod 통합 예제
- Tailwind CSS v4 활용법
- shadcn/ui 컴포넌트 커스터마이징

### 3. **프로덕션 베이스**
- 타입 안전성 보장
- ESLint 설정 완료
- E2E 테스트 환경 구축
- 빌드 최적화 완료

### 4. **참고 프로젝트**
- 컴포넌트 아키텍처 패턴
- 폴더 구조 조직화
- 테마 시스템 구현
- 폼 검증 로직

## 📦 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint

# E2E 테스트
npx playwright test
```

서버 실행 후 [http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

## 📁 프로젝트 구조

```
├── app/                      # Next.js App Router
│   ├── (auth)/              # 인증 페이지 그룹
│   │   ├── login/
│   │   └── signup/
│   ├── about/               # About 페이지
│   ├── examples/            # 예제 페이지
│   │   ├── ui/             # UI 컴포넌트 데모
│   │   ├── forms/          # 폼 예제
│   │   ├── theme/          # 테마 데모
│   │   └── data-table/     # 데이터 테이블
│   ├── layout.tsx           # 루트 레이아웃
│   ├── page.tsx             # 홈페이지
│   ├── error.tsx            # 에러 페이지
│   ├── loading.tsx          # 로딩 페이지
│   └── not-found.tsx        # 404 페이지
├── components/              # 재사용 가능한 컴포넌트
│   ├── ui/                 # shadcn/ui 컴포넌트
│   ├── layout/             # 레이아웃 컴포넌트
│   └── providers/          # Context Providers
├── hooks/                   # 커스텀 Hooks
├── lib/                     # 유틸리티 함수
│   ├── data/               # Mock 데이터
│   └── validations/        # Zod 스키마
├── types/                   # TypeScript 타입 정의
├── config/                  # 설정 파일
└── tests/                   # Playwright 테스트
```

## 🧪 테스트

### E2E 테스트
```bash
# 전체 페이지 오류 스캔
npx playwright test

# 특정 테스트 실행
npx playwright test --grep "테마 데모"

# UI 모드로 실행
npx playwright test --ui
```

## 🎨 커스터마이징

### 테마 색상 변경
`app/globals.css` 파일에서 CSS 변수 수정:

```css
@theme {
  --color-primary: oklch(0.5 0.2 250);
  --color-secondary: oklch(0.7 0.15 200);
}
```

### 컴포넌트 추가
```bash
npx shadcn@latest add [component-name]
```

## 📊 품질 검증

- ✅ TypeScript 타입 체크 통과
- ✅ ESLint 오류 0개
- ✅ 브라우저 콘솔 오류 0개
- ✅ 프로덕션 빌드 성공
- ✅ E2E 테스트 통과

## 📄 라이선스

MIT

## 🤝 기여

이슈 및 풀 리퀘스트를 환영합니다!

---

**Built with ❤️ using Next.js 16, TypeScript, and Tailwind CSS v4**
