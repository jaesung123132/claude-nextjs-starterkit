import Link from "next/link";
import { Zap, Palette, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Container } from "@/components/layout/container";

const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description: "Next.js 16 + TypeScript + Tailwind CSS v4로 즉시 개발을 시작하세요.",
  },
  {
    icon: Palette,
    title: "모던 UI",
    description: "shadcn/ui 컴포넌트와 다크모드로 아름다운 인터페이스를 구축하세요.",
  },
  {
    icon: Shield,
    title: "타입 안전",
    description: "TypeScript + Zod 스키마 검증으로 런타임 에러를 사전에 방지하세요.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 히어로 섹션 */}
      <section className="py-20 md:py-32">
        <Container className="flex flex-col items-center text-center">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            모던 웹 프로젝트를{" "}
            <span className="text-primary">빠르게</span> 시작하세요
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui가 사전 구성된 스타터킷으로
            아이디어에만 집중하세요.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/signup">
              <Button size="lg">시작하기</Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg">
                자세히 보기
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* 피처 카드 섹션 */}
      <section className="border-t bg-muted/50 py-20">
        <Container>
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">
            주요 특징
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
