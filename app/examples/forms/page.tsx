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
import { ContactForm } from "./_components/contact-form";
import { SettingsForm } from "./_components/settings-form";

export default function FormsExamplesPage() {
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
            <BreadcrumbPage>폼 검증</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <PageHeader
        title="폼 검증 데모"
        description="React Hook Form + Zod를 활용한 실시간 폼 검증을 체험해보세요."
      />

      <Tabs defaultValue="contact" className="pb-12">
        <TabsList className="mb-6">
          <TabsTrigger value="contact">문의 폼</TabsTrigger>
          <TabsTrigger value="settings">설정 폼</TabsTrigger>
        </TabsList>
        <TabsContent value="contact">
          <ContactForm />
        </TabsContent>
        <TabsContent value="settings">
          <SettingsForm />
        </TabsContent>
      </Tabs>
    </Container>
  );
}
