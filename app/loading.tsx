import { Skeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/layout/container";

// 전역 로딩 상태 (Skeleton 기반)
export default function Loading() {
  return (
    <Container className="py-10">
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-5 w-96" />
        <div className="grid grid-cols-1 gap-6 pt-8 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-4 rounded-lg border p-6">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
