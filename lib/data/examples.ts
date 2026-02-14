import { type LucideIcon, Layers, FileText, Palette, Table2 } from "lucide-react";

// 예제 카드 타입
export interface ExampleCard {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

// 예제 인덱스 페이지 카드 데이터
export const exampleCards: ExampleCard[] = [
  {
    title: "UI 컴포넌트",
    description: "설치된 26개 shadcn/ui 컴포넌트를 직접 체험해보세요.",
    href: "/examples/ui",
    icon: Layers,
  },
  {
    title: "폼 검증",
    description: "React Hook Form + Zod를 활용한 실시간 폼 검증 데모입니다.",
    href: "/examples/forms",
    icon: FileText,
  },
  {
    title: "테마 & 스타일링",
    description: "색상 팔레트, 타이포그래피, 다크모드를 확인하세요.",
    href: "/examples/theme",
    icon: Palette,
  },
  {
    title: "데이터 테이블",
    description: "검색, 필터, 정렬, 선택 기능이 있는 테이블 데모입니다.",
    href: "/examples/data-table",
    icon: Table2,
  },
];

// 사용자 역할 타입
export type UserRole = "관리자" | "편집자" | "뷰어" | "작성자";

// 사용자 상태 타입
export type UserStatus = "활성" | "비활성" | "대기중" | "차단됨";

// 사용자 행 타입
export interface UserRow {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}

// 목 사용자 데이터 (10명)
export const mockUsers: UserRow[] = [
  { id: 1, name: "김민수", email: "minsu@example.com", role: "관리자", status: "활성", createdAt: "2024-01-15" },
  { id: 2, name: "이서연", email: "seoyeon@example.com", role: "편집자", status: "활성", createdAt: "2024-02-20" },
  { id: 3, name: "박지훈", email: "jihoon@example.com", role: "뷰어", status: "비활성", createdAt: "2024-03-10" },
  { id: 4, name: "최예진", email: "yejin@example.com", role: "작성자", status: "활성", createdAt: "2024-04-05" },
  { id: 5, name: "정우성", email: "woosung@example.com", role: "편집자", status: "대기중", createdAt: "2024-05-12" },
  { id: 6, name: "강하늘", email: "haneul@example.com", role: "뷰어", status: "활성", createdAt: "2024-06-18" },
  { id: 7, name: "윤소희", email: "sohee@example.com", role: "작성자", status: "차단됨", createdAt: "2024-07-22" },
  { id: 8, name: "임재현", email: "jaehyun@example.com", role: "관리자", status: "활성", createdAt: "2024-08-30" },
  { id: 9, name: "한지민", email: "jimin@example.com", role: "편집자", status: "비활성", createdAt: "2024-09-14" },
  { id: 10, name: "송다은", email: "daeun@example.com", role: "뷰어", status: "대기중", createdAt: "2024-10-01" },
];

// 색상 토큰 타입
export interface ColorToken {
  name: string;
  variable: string;
  description: string;
}

// CSS 변수 색상 토큰 (18개)
export const colorTokens: ColorToken[] = [
  { name: "Background", variable: "--background", description: "페이지 배경색" },
  { name: "Foreground", variable: "--foreground", description: "기본 텍스트색" },
  { name: "Card", variable: "--card", description: "카드 배경색" },
  { name: "Card Foreground", variable: "--card-foreground", description: "카드 텍스트색" },
  { name: "Popover", variable: "--popover", description: "팝오버 배경색" },
  { name: "Popover Foreground", variable: "--popover-foreground", description: "팝오버 텍스트색" },
  { name: "Primary", variable: "--primary", description: "주 강조색" },
  { name: "Primary Foreground", variable: "--primary-foreground", description: "주 강조 텍스트색" },
  { name: "Secondary", variable: "--secondary", description: "보조 강조색" },
  { name: "Secondary Foreground", variable: "--secondary-foreground", description: "보조 강조 텍스트색" },
  { name: "Muted", variable: "--muted", description: "비활성/약한 배경색" },
  { name: "Muted Foreground", variable: "--muted-foreground", description: "비활성/약한 텍스트색" },
  { name: "Accent", variable: "--accent", description: "액센트 배경색" },
  { name: "Accent Foreground", variable: "--accent-foreground", description: "액센트 텍스트색" },
  { name: "Destructive", variable: "--destructive", description: "위험/삭제 액션색" },
  { name: "Border", variable: "--border", description: "테두리색" },
  { name: "Input", variable: "--input", description: "입력 필드 테두리색" },
  { name: "Ring", variable: "--ring", description: "포커스 링 색상" },
];
