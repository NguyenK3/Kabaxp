/* ---------- Skills (final) ---------- */
import { createPortal } from "react-dom";
import {
  ToolbarButton,
  uid,
  useSlot,
} from "@/components/cv/edit/BlockEditorCore";
import React from "react";
import { toast } from "sonner";

export type SkillItem = { id: string; text: string };

export function useSkillState(key: string) {
  const [items, setItems] = React.useState<SkillItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  });
  React.useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      toast.error(
        "Không thể đọc dữ liệu kỹ năng từ trình duyệt. Bắt đầu với danh sách trống."
      );
    }
  }, [items, key]);
  return { items, setItems } as const;
}

function focusSkill(id: string) {
  requestAnimationFrame(() => {
    const el = document.querySelector(
      `[data-cv-skill="${id}"] [data-edit="text"]`
    ) as HTMLElement | null;
    if (!el) return;
    el.focus();
    const s = window.getSelection?.();
    if (s) {
      const r = document.createRange();
      r.selectNodeContents(el);
      s.removeAllRanges();
      s.addRange(r);
    }
  });
}

export function SectionSkills({ tplId }: { tplId: string }) {
  // ⬇️ lấy đúng “bản thật” của slot skills trong template
  const slot = useSlot("skills", [tplId]);
  const { items, setItems } = useSkillState(`cv:skills:${tplId}`);
  if (!slot) return null;

  const addAtEnd = () =>
    setItems((arr) => [...arr, { id: uid(), text: "Kỹ năng" }]);

  const addAfter = (idx: number) =>
    setItems((arr) => {
      const cp = arr.slice();
      const newId = uid();
      cp.splice(idx + 1, 0, { id: newId, text: "Kỹ năng" });
      focusSkill(newId);
      return cp;
    });

  const removeAt = (idx: number) =>
    setItems((arr) => {
      const cp = arr.slice();
      const nextId = cp[idx + 1]?.id ?? cp[idx - 1]?.id;
      cp.splice(idx, 1);
      if (nextId) focusSkill(nextId);
      return cp;
    });

  const moveUp = (idx: number) =>
    setItems((arr) => {
      if (idx === 0) return arr;
      const cp = arr.slice();
      const [x] = cp.splice(idx, 1);
      cp.splice(idx - 1, 0, x);
      return cp;
    });

  const moveDown = (idx: number) =>
    setItems((arr) => {
      if (idx === arr.length - 1) return arr;
      const cp = arr.slice();
      const [x] = cp.splice(idx, 1);
      cp.splice(idx + 1, 0, x);
      return cp;
    });

  // Render dạng bullet list giống template cột trái
  return createPortal(
    <div className="group relative mt-2">
      {/* Nút + Thêm cấp section: luôn hiện để khởi tạo khi rỗng */}
      <button
        type="button"
        className="absolute -top-7 right-0 z-30 rounded-md border border-emerald-700 bg-emerald-600 px-2.5 py-1 text-sm font-semibold text-white hover:bg-emerald-700"
        onClick={addAtEnd}
      >
        + Thêm
      </button>

      <ul className="list-disc space-y-1 pl-5 text-[15px] leading-6 text-white/90">
        {items.map((it, idx) => (
          <li
            key={it.id}
            data-cv-skill={it.id}
            className="group/item relative pr-28"
          >
            <span
              data-edit="text"
              contentEditable
              suppressContentEditableWarning
              className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
              onKeyDown={(e) => {
                if (e.key === "Enter") e.preventDefault(); // giữ mỗi kỹ năng 1 dòng
              }}
              onBlur={(e) => {
                const txt = (e.currentTarget as HTMLElement).innerText.trim();
                setItems((arr) => {
                  const cp = arr.slice();
                  cp[idx] = { ...cp[idx], text: txt || "Kỹ năng" };
                  return cp;
                });
              }}
            >
              {it.text || "Kỹ năng"}
            </span>

            {/* Toolbar từng kỹ năng: đặt ngoài vùng editable, luôn click được */}
            <div className="absolute right-0 top-0 z-30 flex gap-1 opacity-0 transition-opacity group-hover/item:opacity-100">
              <ToolbarButton
                title="Lên"
                onClick={() => moveUp(idx)}
              >
                ▲
              </ToolbarButton>
              <ToolbarButton
                title="Xuống"
                onClick={() => moveDown(idx)}
              >
                ▼
              </ToolbarButton>
              <button
                className="rounded-md border border-emerald-700 bg-emerald-600 px-2 py-[2px] text-xs font-semibold text-white hover:bg-emerald-700"
                onClick={() => addAfter(idx)}
              >
                + Thêm
              </button>
              <ToolbarButton
                title="Xoá"
                onClick={() => removeAt(idx)}
              >
                ✕
              </ToolbarButton>
            </div>
          </li>
        ))}
      </ul>
    </div>,
    slot
  );
}
