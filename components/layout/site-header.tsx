import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

// sticky 헤더 — 데스크톱 nav + 모바일 nav + 테마 토글
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container className="flex h-14 items-center">
        {/* 모바일 햄버거 */}
        <MobileNav />

        {/* 로고 */}
        <Link href="/" className="mr-6 flex items-center gap-2 font-bold">
          {siteConfig.name}
        </Link>

        {/* 데스크톱 네비게이션 */}
        <MainNav />

        {/* 오른쪽 액션 */}
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden md:flex md:items-center md:gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                로그인
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">회원가입</Button>
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}
