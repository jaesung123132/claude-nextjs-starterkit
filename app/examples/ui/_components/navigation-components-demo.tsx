"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";

export function NavigationComponentsDemo() {
  return (
    <div className="space-y-8">
      {/* Tabs */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Tabs</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          탭으로 콘텐츠를 전환할 수 있습니다.
        </p>
        <Tabs defaultValue="overview" className="max-w-md">
          <TabsList>
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="features">기능</TabsTrigger>
            <TabsTrigger value="docs">문서</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="rounded-md border p-4">
            <p className="text-sm">
              프로젝트의 전반적인 개요를 확인할 수 있습니다.
            </p>
          </TabsContent>
          <TabsContent value="features" className="rounded-md border p-4">
            <p className="text-sm">
              주요 기능과 특징을 살펴보세요.
            </p>
          </TabsContent>
          <TabsContent value="docs" className="rounded-md border p-4">
            <p className="text-sm">
              상세 문서와 API 레퍼런스를 확인하세요.
            </p>
          </TabsContent>
        </Tabs>
      </section>

      <Separator />

      {/* Breadcrumb */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Breadcrumb</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          현재 페이지의 경로를 보여주는 브레드크럼 컴포넌트입니다.
        </p>
        <div className="space-y-3">
          <Breadcrumb>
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

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">홈</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/examples">설정</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/examples">프로필</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>보안</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      <Separator />

      {/* NavigationMenu */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">NavigationMenu</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          드롭다운 메뉴를 포함한 내비게이션 컴포넌트입니다.
        </p>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>시작하기</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[300px] gap-3 p-4">
                  <NavigationMenuLink
                    href="#"
                    className="block rounded-md p-2 hover:bg-accent"
                  >
                    <div className="text-sm font-medium">소개</div>
                    <p className="text-sm text-muted-foreground">
                      프로젝트에 대해 알아보세요.
                    </p>
                  </NavigationMenuLink>
                  <NavigationMenuLink
                    href="#"
                    className="block rounded-md p-2 hover:bg-accent"
                  >
                    <div className="text-sm font-medium">설치</div>
                    <p className="text-sm text-muted-foreground">
                      프로젝트 설치 방법을 확인하세요.
                    </p>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>컴포넌트</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[300px] gap-3 p-4">
                  <NavigationMenuLink
                    href="#"
                    className="block rounded-md p-2 hover:bg-accent"
                  >
                    <div className="text-sm font-medium">버튼</div>
                    <p className="text-sm text-muted-foreground">
                      다양한 스타일의 버튼 컴포넌트.
                    </p>
                  </NavigationMenuLink>
                  <NavigationMenuLink
                    href="#"
                    className="block rounded-md p-2 hover:bg-accent"
                  >
                    <div className="text-sm font-medium">카드</div>
                    <p className="text-sm text-muted-foreground">
                      콘텐츠를 그룹화하는 카드 컴포넌트.
                    </p>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </section>
    </div>
  );
}
