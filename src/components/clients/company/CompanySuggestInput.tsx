// CompanySuggestInput.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { api } from "@/components/clients/company/api";

export function CompanySuggestInput({
  onSelectAction = () => {}, // ✅ default noop
}: {
  onSelectAction?: (id: number, name: string) => void; // ✅ optional + *Action
}) {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<Array<{ id: number; name: string }>>([]);
  const tRef = useRef<number | null>(null);

  useEffect(() => {
    if (!q) {
      setItems([]);
      return;
    }
    if (tRef.current) window.clearTimeout(tRef.current);
    tRef.current = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.suggestCompanies(q, 5);
        setItems(res.companies);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => {
      if (tRef.current) window.clearTimeout(tRef.current);
    };
  }, [q]);

  return (
    <div className="relative w-full">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Tìm công ty..."
        className="w-full rounded-xl border px-4 py-2"
      />
      {q && (
        <div className="absolute z-20 mt-1 w-full rounded-xl border bg-white shadow">
          {loading && <div className="p-3 text-sm opacity-60">Đang tải...</div>}
          {!loading && items.length === 0 && (
            <div className="p-3 text-sm opacity-60">Không có gợi ý</div>
          )}
          {!loading &&
            items.map((it) => (
              <button
                key={it.id}
                onClick={() => onSelectAction(it.id, it.name)}
                className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-gray-50"
              >
                <span className="text-sm">{it.name}</span>
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
