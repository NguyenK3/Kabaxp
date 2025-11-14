"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Item hiển thị trong 2 cột */
export type LayoutItem = { key: string; label: string };

type Props = {
  onClose?: () => void;
  left: LayoutItem[];
  right: LayoutItem[];
  onChange: (leftKeys: string[], rightKeys: string[]) => void;
};

// so sánh theo thứ tự keys
function sameByKeys(a: LayoutItem[], b: LayoutItem[]) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i].key !== b[i].key) return false;
  return true;
}

export default function LayoutPanel({ onClose, left, right, onChange }: Props) {
  const [leftState, setLeft] = useState(left);
  const [rightState, setRight] = useState(right);

  // đánh dấu cập nhật nội bộ (do drag) để tránh loop khi parent setState
  const internalUpdateRef = useRef(false);

  // chỉ đồng bộ ra ngoài nếu là cập nhật nội bộ
  useEffect(() => {
    if (!internalUpdateRef.current) return;
    internalUpdateRef.current = false;
    onChange(
      leftState.map((i) => i.key),
      rightState.map((i) => i.key)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leftState, rightState]);

  // đồng bộ khi props đổi, chỉ khi keys khác thực sự
  useEffect(() => {
    if (!sameByKeys(leftState, left)) setLeft(left);
  }, [left]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!sameByKeys(rightState, right)) setRight(right);
  }, [right]); // eslint-disable-line react-hooks/exhaustive-deps

  // wrapper đặt cờ nội bộ
  const setLeftInternal = (next: LayoutItem[]) => {
    internalUpdateRef.current = true;
    setLeft(next);
  };
  const setRightInternal = (next: LayoutItem[]) => {
    internalUpdateRef.current = true;
    setRight(next);
  };

  return (
    <Card className="rounded-2xl bg-white p-0 shadow-sm ring-1 ring-black/5">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h2 className="text-[18px] font-semibold">Bố cục CV</h2>
        <button
          onClick={onClose}
          className="hover:bg-muted/70 rounded-full p-1 transition"
          aria-label="Đóng"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="px-4 py-3">
        <button
          type="button"
          className="mb-3 text-[15px] font-medium text-emerald-600"
        >
          Xem hướng dẫn Tùy chỉnh bố cục &gt;&gt;
        </button>

        {/* Khay 2 cột */}
        <div className="rounded-2xl bg-[#f6f7f9] p-3 ring-1 ring-black/5">
          <div className="relative grid grid-cols-2 gap-3">
            {/* đường chia dọc */}
            <div className="pointer-events-none absolute bottom-2 left-1/2 top-2 -translate-x-1/2 border-l border-neutral-300" />

            <Column
              side="left"
              items={leftState}
              setItems={setLeftInternal}
              ariaLabel="Cột trái"
            />
            <Column
              side="right"
              items={rightState}
              setItems={setRightInternal}
              ariaLabel="Cột phải"
            />
          </div>
        </div>

        {/* Mục chưa sử dụng */}
        <div className="mt-5 rounded-2xl border-2 border-dashed bg-[#f6f7f9] p-4">
          <div className="mb-2 text-center text-xs font-semibold tracking-wider text-neutral-500">
            MỤC CHƯA SỬ DỤNG
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            <span className="rounded-lg bg-white px-4 py-3 text-center text-sm font-medium shadow-sm ring-1 ring-neutral-200">
              Thông tin thêm
            </span>
          </div>
        </div>
      </div>

      {/* scrollbar + hiệu ứng drag */}
      <style>{`
        .lp-scroll::-webkit-scrollbar{width:8px}
        .lp-scroll::-webkit-scrollbar-thumb{background:#d7d7d7;border-radius:999px}
        .lp-scroll::-webkit-scrollbar-track{background:transparent}
        .lp-dragging { opacity: .6; }
        .lp-swap-target { outline: 2px dashed rgba(16,185,129,.9); outline-offset: 2px; }
      `}</style>
    </Card>
  );
}

function Column({
  side,
  items,
  setItems,
  ariaLabel,
}: {
  side: "left" | "right";
  items: LayoutItem[];
  setItems: (next: LayoutItem[]) => void;
  ariaLabel: string;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  function swapAt(list: LayoutItem[], i: number, j: number) {
    const a = list.slice();
    [a[i], a[j]] = [a[j], a[i]];
    return a;
  }

  // bắt đầu kéo trong cột này
  function handleDragStart(e: React.DragEvent, index: number) {
    setDragIndex(index);
    setOverIndex(index);
    e.dataTransfer.effectAllowed = "move";
    // đánh dấu cột nguồn để cột kia từ chối
    e.dataTransfer.setData("application/x-cv-side", side);
    // ẩn ghost mặc định
    const crt = document.createElement("div");
    crt.style.width = "0px";
    crt.style.height = "0px";
    document.body.appendChild(crt);
    e.dataTransfer.setDragImage(crt, 0, 0);
    setTimeout(() => document.body.removeChild(crt), 0);
  }

  function handleDragOver(e: React.DragEvent, index: number) {
    e.preventDefault(); // cho phép drop
    e.stopPropagation(); // không nổi bọt lên container
    setOverIndex(index); // chỉ cần index mục đang hover để swap
  }

  // kéo vào khoảng trống container -> không làm gì (tránh rơi cuối)
  function handleDragOverContainer(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    if (e.target === e.currentTarget) {
      setOverIndex(null);
    }
  }

  // chỉ chấp nhận drop nếu cùng cột; thả lên item -> SWAP
  function handleDrop(e: React.DragEvent) {
    const payloadSide = e.dataTransfer.getData("application/x-cv-side");
    if (payloadSide !== side || dragIndex === null || overIndex === null) {
      resetDragState();
      return;
    }
    if (dragIndex !== overIndex) {
      setItems(swapAt(items, dragIndex, overIndex));
    }
    resetDragState();
  }

  function resetDragState() {
    setDragIndex(null);
    setOverIndex(null);
  }

  return (
    <div
      aria-label={ariaLabel}
      className="lp-scroll max-h-[420px] overflow-y-auto rounded-xl bg-transparent p-1"
      onDragOver={handleDragOverContainer}
      onDrop={handleDrop}
    >
      <div className="grid gap-2">
        {items.map((it, i) => {
          const dragging = dragIndex === i;
          const isTarget = overIndex === i && dragIndex !== i;

          return (
            <div
              key={it.key}
              draggable
              onDragStart={(e) => handleDragStart(e, i)}
              onDragOver={(e) => handleDragOver(e, i)}
              onDragEnd={resetDragState}
              className={cn(
                "fonts-medium h-12 w-full cursor-grab select-none truncate rounded-xl px-4 text-left text-[15px] shadow-sm ring-1 ring-inset transition active:cursor-grabbing",
                "text-foreground bg-white ring-neutral-200 hover:bg-neutral-50",
                dragging && "lp-dragging",
                isTarget && "lp-swap-target"
              )}
              title={it.label}
            >
              <span className="block truncate leading-[48px]">{it.label}</span>
            </div>
          );
        })}
        {items.length === 0 && (
          <div className="rounded-lg border border-dashed p-8 text-center text-sm text-neutral-500">
            (Chưa có mục)
          </div>
        )}
      </div>
    </div>
  );
}
