"use client";

import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Sun, Moon, Monitor } from "lucide-react";

export function ThemePreview() {
  const mounted = useMounted();
  const { theme, setTheme } = useTheme();

  if (!mounted) {
    return <p className="text-sm text-muted-foreground">로딩 중...</p>;
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        현재 테마: <Badge variant="outline">{theme}</Badge> — 버튼을 클릭하여 테마를 전환해보세요.
      </p>

      {/* 테마 전환 버튼 */}
      <div className="flex gap-3">
        <Button
          variant={theme === "light" ? "default" : "outline"}
          onClick={() => setTheme("light")}
        >
          <Sun className="mr-2 h-4 w-4" />
          라이트
        </Button>
        <Button
          variant={theme === "dark" ? "default" : "outline"}
          onClick={() => setTheme("dark")}
        >
          <Moon className="mr-2 h-4 w-4" />
          다크
        </Button>
        <Button
          variant={theme === "system" ? "default" : "outline"}
          onClick={() => setTheme("system")}
        >
          <Monitor className="mr-2 h-4 w-4" />
          시스템
        </Button>
      </div>

      {/* 미리보기 카드 */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* 라이트 모드 카드 */}
        <div className="rounded-lg border bg-white p-6 text-gray-900">
          <h3 className="mb-2 text-lg font-semibold">라이트 모드</h3>
          <p className="mb-4 text-sm text-gray-500">
            밝은 배경에 어두운 텍스트를 사용합니다.
          </p>
          <Card className="border-gray-200 bg-gray-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-gray-900">카드 제목</CardTitle>
              <CardDescription className="text-gray-500">
                카드 설명 텍스트
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                placeholder="입력 필드"
                className="border-gray-300 bg-white text-gray-900"
                readOnly
              />
              <div className="flex gap-2">
                <Badge className="bg-gray-900 text-white">기본</Badge>
                <Badge className="border-gray-300 bg-gray-100 text-gray-700">
                  보조
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 다크 모드 카드 */}
        <div className="rounded-lg border bg-gray-950 p-6 text-gray-100">
          <h3 className="mb-2 text-lg font-semibold">다크 모드</h3>
          <p className="mb-4 text-sm text-gray-400">
            어두운 배경에 밝은 텍스트를 사용합니다.
          </p>
          <Card className="border-gray-800 bg-gray-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-gray-100">카드 제목</CardTitle>
              <CardDescription className="text-gray-400">
                카드 설명 텍스트
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                placeholder="입력 필드"
                className="border-gray-700 bg-gray-800 text-gray-100"
                readOnly
              />
              <div className="flex gap-2">
                <Badge className="bg-gray-100 text-gray-900">기본</Badge>
                <Badge className="border-gray-700 bg-gray-800 text-gray-300">
                  보조
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
