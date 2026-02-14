# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Next.js 16 + TypeScript + Tailwind CSS v4 기반 프로덕션 준비 완료 스타터킷입니다. shadcn/ui 컴포넌트, React Hook Form + Zod 검증, 다크모드 지원을 포함합니다.

## 개발 명령어

```bash
# 개발 서버 실행 (http://localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint

# 타입 체크
npx tsc --noEmit

# E2E 테스트
npx playwright test

# 특정 테스트 실행
npx playwright test --grep "테스트명"

# UI 모드로 테스트
npx playwright test --ui
```

## 코드 아키텍처

### Next.js 16 App Router 구조

- **Route Groups**: `app/(auth)/` - 인증 페이지 그룹 (공통 레이아웃 공유 가능)
- **Private Folders**: `app/examples/ui/_components/` - 언더스코어로 시작하는 폴더는 라우팅에서 제외
- **Path Alias**: `@/*` → 프로젝트 루트 (`tsconfig.json`에 정의)

### shadcn/ui 컴포넌트 패턴

모든 UI 컴포넌트는 `components/ui/`에 위치하며, Radix UI 기반으로 작성되어 있습니다.

**새 컴포넌트 추가:**
```bash
npx shadcn@latest add [component-name]
```

컴포넌트는 자동으로 `components/ui/`에 생성되며, Tailwind CSS 클래스 병합을 위해 `cn()` 유틸리티를 사용합니다.

### 폼 검증 패턴 (React Hook Form + Zod)

**필수 구조:**

1. **Zod 스키마 정의** (`lib/validations/`)
```typescript
export const loginSchema = z.object({
  email: z.string().email("유효한 이메일을 입력하세요"),
  password: z.string().min(8, "비밀번호는 최소 8자 이상이어야 합니다"),
});
```

2. **Form 컴포넌트 사용** (`components/ui/form.tsx`)
```typescript
const form = useForm<z.infer<typeof loginSchema>>({
  resolver: zodResolver(loginSchema),
  defaultValues: { email: "", password: "" },
});
```

3. **FormField 패턴**
```typescript
<FormField
  control={form.control}
  name="email"
  render={({ field }) => (
    <FormItem>
      <FormLabel>이메일</FormLabel>
      <FormControl>
        <Input {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

**중요:** `FormMessage`는 자동으로 Zod 검증 오류를 표시합니다.

### 테마 시스템 (Tailwind CSS v4 + next-themes)

**CSS 변수 기반 테마:**
- 색상은 `app/globals.css`에서 `:root` (라이트) 및 `.dark` (다크) 선택자로 정의
- `oklch()` 색상 공간 사용 (더 나은 색상 인식)
- `@theme inline` 블록에서 Tailwind 변수로 매핑

**테마 전환:**
```typescript
import { useTheme } from "next-themes";

const { theme, setTheme } = useTheme();
setTheme("dark"); // "light" | "dark" | "system"
```

**새 색상 추가 시:**
1. `app/globals.css`의 `:root`와 `.dark`에 CSS 변수 추가
2. `@theme inline` 블록에 `--color-*` 매핑 추가

### 클라이언트 컴포넌트 SSR 대응

**Hydration Mismatch 방지:**

`useMounted` 훅 사용 (`hooks/use-mounted.ts`):
```typescript
const mounted = useMounted();
if (!mounted) return <Skeleton />; // 또는 null
```

**이유:** 클라이언트 전용 데이터(localStorage, window 객체 등)는 SSR 시 접근 불가.

### useSyncExternalStore 패턴 (중요)

**ColorPalette 컴포넌트 참고** (`app/examples/theme/_components/color-palette.tsx`)

`useSyncExternalStore`를 사용할 때 **무한 루프 방지를 위해 getSnapshot 결과를 캐싱**해야 합니다:

```typescript
let cachedSnapshot: Record<string, string> = {};

function getSnapshot(): Record<string, string> {
  const result = computeNewSnapshot();

  // 값이 변경되지 않았으면 이전 캐시 반환 (참조 동일성 유지)
  if (isEqual(result, cachedSnapshot)) {
    return cachedSnapshot;
  }

  cachedSnapshot = result;
  return result;
}
```

**핵심:** 같은 값이면 같은 참조를 반환해야 합니다. 매번 새 객체를 반환하면 무한 루프 발생.

## Playwright E2E 테스트

**테스트 파일 위치:** `tests/`

**현재 구현된 테스트:**
- `e2e-error-scan.spec.ts`: 전체 9개 페이지의 콘솔 오류, 네트워크 오류, UI 렌더링 검사

**테스트 작성 시 주의사항:**
- `playwright.config.ts`에서 `baseURL: 'http://localhost:3000'` 설정됨
- 개발 서버가 실행 중이어야 테스트 가능
- 스크린샷은 자동으로 `screenshots/` 디렉토리에 저장
- 테스트 결과는 `test-results/`에 저장 (gitignore됨)

## 주요 규칙

### 파일 명명 규칙
- 페이지: `page.tsx`
- 레이아웃: `layout.tsx`
- 로딩: `loading.tsx`
- 에러: `error.tsx`
- Not Found: `not-found.tsx`

### 컴포넌트 규칙
- `"use client"` 필요 조건:
  - useState, useEffect 등 React 훅 사용
  - 브라우저 API (window, document) 접근
  - 이벤트 핸들러 (onClick, onChange 등)
- 서버 컴포넌트 우선 사용 (기본값)
- 클라이언트 컴포넌트는 가능한 한 말단(leaf)에 배치

### Import 순서 (자동 정렬 안 됨)
1. React 및 Next.js 코어
2. 외부 라이브러리
3. `@/` 경로 별칭 (내부 모듈)
4. 상대 경로
5. CSS/스타일

### 코드 스타일
- 들여쓰기: 2칸 (스페이스)
- 네이밍: camelCase (함수, 변수), PascalCase (컴포넌트, 타입)
- 주석: 한국어
- 커밋 메시지: 한국어 (Conventional Commits 형식)

## 알려진 이슈 및 해결 방법

### React Hook Form + shadcn/ui Form 통합 시
- `control` prop을 반드시 전달해야 함
- `FormProvider`(= `Form`)로 전체 폼을 감싸야 함

### Zod 4.x 마이그레이션
- `.nonempty()` 대신 `.min(1)` 사용
- `.refine()` 사용 시 두 번째 인자에 메시지 객체 전달

### Tailwind CSS v4
- `tailwind.config.ts` 파일 없음 (CSS 기반 설정)
- `@theme` 블록을 `app/globals.css`에서 직접 사용
- `@import "tailwindcss"`를 CSS 최상단에 배치

## 프로젝트 구조 하이라이트

```
app/
├── (auth)/              # Route Group - 인증 페이지
├── examples/            # 예제 페이지
│   └── ui/
│       └── _components/ # Private Folder - 라우팅 제외
components/
├── ui/                  # shadcn/ui 컴포넌트
├── layout/              # 레이아웃 컴포넌트 (Header, Footer 등)
└── providers/           # Context Providers
lib/
├── validations/         # Zod 스키마
├── data/                # Mock 데이터
└── utils.ts             # cn() 유틸리티
```

## 디버깅

### 프로덕션 빌드 오류
```bash
npm run build
```
오류가 발생하면 TypeScript와 ESLint를 먼저 확인:
```bash
npx tsc --noEmit
npm run lint
```

### 브라우저 콘솔 오류 스캔
```bash
npx playwright test tests/e2e-error-scan.spec.ts
```
결과는 `test-results/error-scan-report.json`에 저장됩니다.
