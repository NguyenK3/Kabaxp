"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Palette, Plus, Grid2X2, Copy, PenLine, BookOpen } from "lucide-react";

const items = [
  { icon: Palette, label: "Thiết kế & Font" },
  { icon: Plus, label: "Thêm mục" },
  { icon: Grid2X2, label: "Bố cục" },
  { icon: Copy, label: "Đổi mẫu CV" },
  { icon: PenLine, label: "Gợi ý viết CV" },
  { icon: BookOpen, label: "Thư viện CV" },
];

type Props = {
  onSelect?: (label: string) => void;
};

export default function ControlPanel({ onSelect }: Props) {
  return (
    <Card className="rounded-xl bg-white p-3 shadow-sm">
      <nav className="flex flex-col gap-2">
        {items.map(({ icon: Icon, label }) => (
          <button
            key={label}
            onClick={() => onSelect?.(label)}
            className={cn(
              "hover:bg-muted/60 flex items-center gap-3 rounded-lg px-3 py-3 text-left transition"
            )}
          >
            <Icon className="text-foreground/80 size-5" />
            <span className="font-medium">{label}</span>
          </button>
        ))}
      </nav>
    </Card>
  );
}
