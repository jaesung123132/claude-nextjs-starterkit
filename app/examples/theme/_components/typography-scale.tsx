"use client";

import { Separator } from "@/components/ui/separator";

const headings = [
  { tag: "h1", className: "text-4xl font-bold tracking-tight", label: "Heading 1 — text-4xl" },
  { tag: "h2", className: "text-3xl font-bold tracking-tight", label: "Heading 2 — text-3xl" },
  { tag: "h3", className: "text-2xl font-bold tracking-tight", label: "Heading 3 — text-2xl" },
  { tag: "h4", className: "text-xl font-semibold", label: "Heading 4 — text-xl" },
  { tag: "h5", className: "text-lg font-semibold", label: "Heading 5 — text-lg" },
  { tag: "h6", className: "text-base font-semibold", label: "Heading 6 — text-base" },
];

const bodyStyles = [
  { className: "text-lg", label: "본문 (Large) — text-lg" },
  { className: "text-base", label: "본문 (Base) — text-base" },
  { className: "text-sm", label: "본문 (Small) — text-sm" },
  { className: "text-xs", label: "본문 (Extra Small) — text-xs" },
];

export function TypographyScale() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Geist Sans와 Geist Mono 폰트를 사용하며, Tailwind CSS의 타이포그래피 스케일을 보여줍니다.
      </p>

      {/* 제목 */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">제목 스타일</h3>
        {headings.map((h) => (
          <div key={h.tag} className="space-y-1">
            <p className={h.className}>
              {h.tag.toUpperCase()}: 다람쥐 헌 쳇바퀴에 타고파
            </p>
            <p className="text-xs text-muted-foreground">{h.label}</p>
            <Separator />
          </div>
        ))}
      </div>

      {/* 본문 */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">본문 스타일</h3>
        {bodyStyles.map((style) => (
          <div key={style.label} className="space-y-1">
            <p className={style.className}>
              모든 인간은 태어날 때부터 자유로우며 존엄과 권리에 있어 동등하다.
            </p>
            <p className="text-xs text-muted-foreground">{style.label}</p>
            <Separator />
          </div>
        ))}
      </div>

      {/* 폰트 패밀리 */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">폰트 패밀리</h3>
        <div className="space-y-3">
          <div className="rounded-lg border p-4">
            <p className="mb-1 font-[family-name:var(--font-geist-sans)]">
              Geist Sans — 기본 본문 폰트
            </p>
            <p className="text-xs text-muted-foreground">
              font-family: var(--font-geist-sans)
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="mb-1 font-[family-name:var(--font-geist-mono)]">
              Geist Mono — 코드 및 고정폭 폰트
            </p>
            <p className="text-xs text-muted-foreground">
              font-family: var(--font-geist-mono)
            </p>
          </div>
        </div>
      </div>

      {/* 폰트 Weight */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">폰트 Weight</h3>
        <div className="space-y-2">
          {[
            { weight: "font-light", label: "Light (300)" },
            { weight: "font-normal", label: "Normal (400)" },
            { weight: "font-medium", label: "Medium (500)" },
            { weight: "font-semibold", label: "Semibold (600)" },
            { weight: "font-bold", label: "Bold (700)" },
          ].map((item) => (
            <div key={item.label} className="flex items-baseline gap-4">
              <span className={`${item.weight} text-base`}>
                다람쥐 헌 쳇바퀴에 타고파
              </span>
              <span className="text-xs text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
