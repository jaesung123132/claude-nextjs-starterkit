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
import { FormComponentsDemo } from "./_components/form-components-demo";
import { FeedbackComponentsDemo } from "./_components/feedback-components-demo";
import { OverlayComponentsDemo } from "./_components/overlay-components-demo";
import { NavigationComponentsDemo } from "./_components/navigation-components-demo";
import { DataDisplayComponentsDemo } from "./_components/data-display-components-demo";

export default function UiExamplesPage() {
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
            <BreadcrumbPage>UI 컴포넌트</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <PageHeader
        title="UI 컴포넌트 쇼케이스"
        description="설치된 26개 shadcn/ui 컴포넌트를 직접 체험해보세요."
      />

      <Tabs defaultValue="form" className="pb-12">
        <TabsList className="mb-6 flex w-full flex-wrap justify-start gap-1">
          <TabsTrigger value="form">폼 입력</TabsTrigger>
          <TabsTrigger value="feedback">피드백</TabsTrigger>
          <TabsTrigger value="overlay">오버레이</TabsTrigger>
          <TabsTrigger value="navigation">탐색</TabsTrigger>
          <TabsTrigger value="data-display">데이터 표시</TabsTrigger>
        </TabsList>
        <TabsContent value="form">
          <FormComponentsDemo />
        </TabsContent>
        <TabsContent value="feedback">
          <FeedbackComponentsDemo />
        </TabsContent>
        <TabsContent value="overlay">
          <OverlayComponentsDemo />
        </TabsContent>
        <TabsContent value="navigation">
          <NavigationComponentsDemo />
        </TabsContent>
        <TabsContent value="data-display">
          <DataDisplayComponentsDemo />
        </TabsContent>
      </Tabs>
    </Container>
  );
}
