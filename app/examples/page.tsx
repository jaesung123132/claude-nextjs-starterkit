import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { exampleCards } from "@/lib/data/examples";

export const metadata: Metadata = {
  title: "예제",
  description: "인터랙티브 예제를 통해 스타터킷의 기술 스택을 직접 체험해보세요.",
};

export default function ExamplesPage() {
  return (
    <Container>
      <Breadcrumb className="pt-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">홈</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>예제</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <PageHeader
        title="예제"
        description="인터랙티브 예제를 통해 스타터킷의 기술 스택을 직접 체험해보세요."
      />

      <div className="grid grid-cols-1 gap-6 pb-12 md:grid-cols-2">
        {exampleCards.map((card) => (
          <Link key={card.href} href={card.href}>
            <Card className="h-full transition-colors hover:border-primary">
              <CardHeader>
                <card.icon className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  );
}
