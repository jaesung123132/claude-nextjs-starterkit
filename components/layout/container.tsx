import { cn } from "@/lib/utils";

// 반응형 max-width 래퍼 — 모든 페이지에서 일관된 너비와 패딩 보장
export function Container({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-screen-xl px-4 md:px-6 lg:px-8", className)}
      {...props}
    >
      {children}
    </div>
  );
}
