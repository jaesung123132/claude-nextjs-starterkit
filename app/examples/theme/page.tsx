"use client";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ColorPalette } from "./_components/color-palette";
import { TypographyScale } from "./_components/typography-scale";
import { SpacingDemo } from "./_components/spacing-demo";
import { ThemePreview } from "./_components/theme-preview";

export default function ThemeExamplesPage() {
  return (
    <Container>
      <Breadcrumb className="pt-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">홈</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/examples">예제</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>테마 & 스타일링</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <PageHeader
        title="테마 & 스타일링 데모"
        description="색상 팔레트, 타이포그래피, 간격, 다크모드를 확인하세요."
      />

      <Tabs defaultValue="colors" className="pb-12">
        <TabsList className="mb-6">
          <TabsTrigger value="colors">색상 팔레트</TabsTrigger>
          <TabsTrigger value="typography">타이포그래피</TabsTrigger>
          <TabsTrigger value="spacing">간격 & 크기</TabsTrigger>
          <TabsTrigger value="darkmode">다크모드 미리보기</TabsTrigger>
        </TabsList>
        <TabsContent value="colors">
          <ColorPalette />
        </TabsContent>
        <TabsContent value="typography">
          <TypographyScale />
        </TabsContent>
        <TabsContent value="spacing">
          <SpacingDemo />
        </TabsContent>
        <TabsContent value="darkmode">
          <ThemePreview />
        </TabsContent>
      </Tabs>
    </Container>
  );
}
