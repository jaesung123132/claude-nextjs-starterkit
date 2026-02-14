import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "소개",
  description: "Next.js 16 모던 웹 스타터킷 소개 및 기술 스택",
};

const techStack = [
  {
    name: "Next.js 16",
    description: "React 기반 풀스택 프레임워크. App Router, Server Components 지원.",
  },
  {
    name: "TypeScript",
    description: "정적 타입 검사로 안정적인 코드 작성과 IDE 자동완성 지원.",
  },
  {
    name: "Tailwind CSS v4",
    description: "유틸리티 퍼스트 CSS 프레임워크. 빠른 스타일링과 일관된 디자인.",
  },
  {
    name: "shadcn/ui",
    description: "Radix UI 기반의 접근성 높은 컴포넌트 라이브러리.",
  },
  {
    name: "React Hook Form + Zod",
    description: "성능 최적화된 폼 관리와 타입 안전한 스키마 검증.",
  },
  {
    name: "next-themes",
    description: "다크모드 지원. 라이트/다크/시스템 테마 자동 전환.",
  },
];

export default function AboutPage() {
  return (
    <Container>
      <PageHeader
        title="소개"
        description="이 스타터킷은 모던 웹 프로젝트를 빠르게 시작할 수 있도록 사전 구성된 템플릿입니다."
      />

      <section className="pb-12">
        <h2 className="mb-6 text-2xl font-bold tracking-tight">기술 스택</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {techStack.map((tech) => (
            <Card key={tech.name}>
              <CardHeader>
                <CardTitle className="text-lg">{tech.name}</CardTitle>
                <CardDescription>{tech.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </Container>
  );
}
