"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useMounted } from "@/hooks/use-mounted";
import { colorTokens } from "@/lib/data/examples";

// 이전 스냅샷을 캐싱하여 값이 변하지 않으면 같은 참조 반환
let cachedSnapshot: Record<string, string> = {};

function getColorSnapshot(): Record<string, string> {
  const root = document.documentElement;
  const computed = getComputedStyle(root);
  const result: Record<string, string> = {};

  for (const token of colorTokens) {
    result[token.variable] = computed.getPropertyValue(token.variable).trim();
  }

  // 값이 변경되지 않았으면 이전 캐시 반환 (참조 동일성 유지)
  const isEqual = Object.keys(result).every(
    (key) => result[key] === cachedSnapshot[key]
  );

  if (isEqual && Object.keys(cachedSnapshot).length === Object.keys(result).length) {
    return cachedSnapshot;
  }

  // 값이 변경되었으면 새 객체 저장 및 반환
  cachedSnapshot = result;
  return result;
}

const serverSnapshot: Record<string, string> = {};

export function ColorPalette() {
  const mounted = useMounted();

  // MutationObserver로 DOM 변경 감지 (테마 전환 시 class 속성 변경 감지)
  const subscribe = useCallback((onStoreChange: () => void) => {
    const observer = new MutationObserver(onStoreChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
    return () => observer.disconnect();
  }, []); // 빈 의존성 배열: subscribe 함수는 재생성 불필요

  const colors = useSyncExternalStore(subscribe, getColorSnapshot, () => serverSnapshot);

  if (!mounted) {
    return <p className="text-sm text-muted-foreground">로딩 중...</p>;
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        현재 테마의 CSS 변수 색상입니다. 테마를 전환하면 실시간으로 갱신됩니다.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {colorTokens.map((token) => (
          <div
            key={token.variable}
            className="flex items-center gap-3 rounded-lg border p-3"
          >
            <div
              className="h-10 w-10 shrink-0 rounded-md border"
              style={{ backgroundColor: `var(${token.variable})` }}
            />
            <div className="min-w-0">
              <p className="text-sm font-medium">{token.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {token.variable}
              </p>
              <p className="text-xs text-muted-foreground">
                {colors[token.variable] || "-"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
