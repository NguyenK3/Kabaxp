"use client";

import { Eye, FileDown, RotateCcw, RotateCw, Save } from "lucide-react";
import { useEffect } from "react";

type Props = {
  title: string;
  onTitleChange: (v: string) => void;

  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;

  onPreview: () => void;
  onSave: () => void;
  onDownloadPDF: () => void;
};

export default function Topbar({
  title,
  onTitleChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onPreview,
  onSave,
  onDownloadPDF,
}: Props) {
  // Phím tắt: Ctrl/Cmd+Z, Shift+Ctrl/Cmd+Z, Ctrl/Cmd+S, Ctrl/Cmd+P
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const isMac = /Mac|iPod|iPhone|iPad/.test(navigator.platform);
      const mod = isMac ? e.metaKey : e.ctrlKey;
      if (!mod) return;
      if (e.key.toLowerCase() === "z" && !e.shiftKey) {
        e.preventDefault();
        if (canUndo) onUndo();
      } else if (e.key.toLowerCase() === "z" && e.shiftKey) {
        e.preventDefault();
        if (canRedo) onRedo();
      } else if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        onDownloadPDF(); // ⬅️ Ctrl/Cmd+Shift+P
        onSave();
      } else if (e.key.toLowerCase() === "p") {
        e.preventDefault();
        onPreview();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [canUndo, canRedo, onUndo, onRedo, onPreview, onSave, onDownloadPDF]);

  return (
    <div className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3">
        {/* Tên tài liệu */}
        <div className="flex items-center gap-3">
          <div className="grid place-items-center rounded-sm bg-emerald-600 px-1.5 py-1 text-[10px] font-semibold uppercase text-white shadow-sm">
            cv
          </div>
          <input
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="w-[260px] truncate border-0 bg-transparent text-[20px] font-semibold outline-none focus:ring-0"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          {/* Undo */}
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="flex h-9 items-center gap-2 rounded-full bg-neutral-100 px-3 text-[14px] text-neutral-600 ring-1 ring-neutral-200/70 transition enabled:hover:bg-neutral-200/60 disabled:opacity-40"
            title="Hoàn tác (Ctrl/Cmd+Z)"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          {/* Redo */}
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className="flex h-9 items-center gap-2 rounded-full bg-neutral-100 px-3 text-[14px] text-neutral-600 ring-1 ring-neutral-200/70 transition enabled:hover:bg-neutral-200/60 disabled:opacity-40"
            title="Làm lại (Shift+Ctrl/Cmd+Z)"
          >
            <RotateCw className="h-4 w-4" />
          </button>

          {/* Xem trước */}
          <button
            onClick={onPreview}
            className="flex h-9 items-center gap-2 rounded-full bg-neutral-100 px-3 text-[14px] font-medium text-neutral-700 ring-1 ring-neutral-200/70 transition hover:bg-neutral-200/60"
            title="Xem trước (Ctrl/Cmd+P)"
          >
            <Eye className="h-4 w-4" />
            Xem trước
          </button>

          {/* Lưu CV */}
          <button
            onClick={onSave}
            className="ml-1 inline-flex h-9 items-center gap-2 rounded-full bg-emerald-600 px-4 text-[14px] font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            title="Lưu (Ctrl/Cmd+S)"
          >
            <Save className="h-4 w-4" />
            Lưu CV
          </button>

          {/* Tải PDF */}
          <button
            onClick={onDownloadPDF}
            className="flex h-9 items-center gap-2 rounded-full bg-neutral-100 px-3 text-[14px] font-medium text-neutral-700 ring-1 ring-neutral-200/70 transition hover:bg-neutral-200/60"
            title="Tải PDF (Ctrl/Cmd+Shift+P)"
          >
            <FileDown className="h-4 w-4" />
            Tải PDF
          </button>
        </div>
      </div>
      <div className="h-px w-full bg-neutral-200/70" />
    </div>
  );
}
