"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

// hydration 안전 체크 훅 — SSR/CSR 불일치 방지
// useSyncExternalStore를 사용하여 서버에서는 false, 클라이언트에서는 true 반환
export function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
