"use client";

import { Separator } from "@/components/ui/separator";

const spacingScale = [
  { name: "1", size: "0.25rem (4px)", className: "w-1" },
  { name: "2", size: "0.5rem (8px)", className: "w-2" },
  { name: "3", size: "0.75rem (12px)", className: "w-3" },
  { name: "4", size: "1rem (16px)", className: "w-4" },
  { name: "6", size: "1.5rem (24px)", className: "w-6" },
  { name: "8", size: "2rem (32px)", className: "w-8" },
  { name: "10", size: "2.5rem (40px)", className: "w-10" },
  { name: "12", size: "3rem (48px)", className: "w-12" },
  { name: "16", size: "4rem (64px)", className: "w-16" },
  { name: "20", size: "5rem (80px)", className: "w-20" },
  { name: "24", size: "6rem (96px)", className: "w-24" },
];

const radiusScale = [
  { name: "rounded-none", className: "rounded-none" },
  { name: "rounded-sm", className: "rounded-sm" },
  { name: "rounded", className: "rounded" },
  { name: "rounded-md", className: "rounded-md" },
  { name: "rounded-lg", className: "rounded-lg" },
  { name: "rounded-xl", className: "rounded-xl" },
  { name: "rounded-2xl", className: "rounded-2xl" },
  { name: "rounded-full", className: "rounded-full" },
];

export function SpacingDemo() {
  return (
    <div className="space-y-8">
      <p className="text-sm text-muted-foreground">
        Tailwind CSS의 spacing 스케일과 border-radius 값을 시각적으로 확인합니다.
      </p>

      {/* Spacing */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Spacing 스케일</h3>
        <div className="space-y-2">
          {spacingScale.map((item) => (
            <div key={item.name} className="flex items-center gap-4">
              <span className="w-8 text-right text-sm text-muted-foreground">
                {item.name}
              </span>
              <div
                className={`h-4 bg-primary ${item.className}`}
              />
              <span className="text-xs text-muted-foreground">
                {item.size}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Border Radius */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Border Radius</h3>
        <div className="flex flex-wrap gap-4">
          {radiusScale.map((item) => (
            <div key={item.name} className="text-center">
              <div
                className={`h-16 w-16 border-2 border-primary bg-primary/10 ${item.className}`}
              />
              <p className="mt-2 text-xs text-muted-foreground">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
