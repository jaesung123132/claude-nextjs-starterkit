"use client";

import { Badge } from "@/components/ui/badge";
import type { UserStatus } from "@/lib/data/examples";

const statusVariantMap: Record<UserStatus, "default" | "secondary" | "destructive" | "outline"> = {
  "활성": "default",
  "비활성": "outline",
  "대기중": "secondary",
  "차단됨": "destructive",
};

interface StatusBadgeProps {
  status: UserStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge variant={statusVariantMap[status]}>{status}</Badge>;
}
