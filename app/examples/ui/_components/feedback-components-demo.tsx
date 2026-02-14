"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Info, AlertTriangle } from "lucide-react";

export function FeedbackComponentsDemo() {
  return (
    <div className="space-y-8">
      {/* Alert */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Alert</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          정보나 경고를 표시하는 알림 컴포넌트입니다.
        </p>
        <div className="space-y-3">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>안내</AlertTitle>
            <AlertDescription>
              이것은 기본 알림 메시지입니다. 중요한 정보를 전달합니다.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>경고</AlertTitle>
            <AlertDescription>
              이것은 위험 알림 메시지입니다. 주의가 필요한 상황을 알립니다.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      <Separator />

      {/* Toast */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Toast</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          일시적인 알림을 표시하는 토스트 컴포넌트입니다. 버튼을 클릭해보세요.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => toast("기본 토스트 메시지입니다.")}
          >
            기본 토스트
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.success("성공", {
                description: "작업이 성공적으로 완료되었습니다.",
              })
            }
          >
            성공 토스트
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error("오류", {
                description: "작업 중 오류가 발생했습니다.",
              })
            }
          >
            오류 토스트
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.warning("주의", {
                description: "이 작업은 되돌릴 수 없습니다.",
              })
            }
          >
            경고 토스트
          </Button>
        </div>
      </section>

      <Separator />

      {/* Skeleton */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Skeleton</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          콘텐츠 로딩 시 표시되는 스켈레톤 컴포넌트입니다.
        </p>
        <div className="space-y-4">
          {/* 카드 스켈레톤 */}
          <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[200px]" />
              <Skeleton className="h-4 w-[150px]" />
            </div>
          </div>
          {/* 텍스트 스켈레톤 */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        </div>
      </section>
    </div>
  );
}
