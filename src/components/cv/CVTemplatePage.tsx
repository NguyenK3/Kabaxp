"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { X, Search, Eye } from "lucide-react";

/**
 * Trang gallery chọn template CV
 * - Xem nhanh (preview) TemplateStandard & TemplateTwo
 * - Nút "Chỉnh sửa" điều hướng sang /cv/[id]/edit
 */

// ==== Dynamic imports (chỉ load ở client) ====
const TemplateStandard = dynamic(() => import("./TemplateStandard"), {
  ssr: false,
});

const TemplateTwo = dynamic(() => import("./TemplateTwo"), {
  ssr: false,
});

// ==== Types ====
type Tag = "Tất cả" | "Đơn giản" | "Chuyên nghiệp" | "ATS" | "Tiếng Việt";

type TemplateId = "std" | "std2";

type TemplateItem = {
  id: TemplateId;
  name: string;
  subtitle: string;
  tags: Tag[];
  Component: React.ComponentType<any>;
};

// ==== Data ====
const ALL_TAGS: Tag[] = [
  "Tất cả",
  "Đơn giản",
  "Chuyên nghiệp",
  "ATS",
  "Tiếng Việt",
];

const TEMPLATES: TemplateItem[] = [
  {
    id: "std",
    name: "Tiêu chuẩn 1",
    subtitle: "2 cột truyền thống, tối ưu ATS",
    tags: ["Đơn giản", "ATS", "Tiếng Việt"],
    Component: TemplateStandard,
  },
  {
    id: "std2",
    name: "Tiêu chuẩn 2",
    subtitle: "Header nổi bật, 2 cột hiện đại",
    tags: ["Chuyên nghiệp", "ATS", "Tiếng Việt"],
    Component: TemplateTwo,
  },
];

export default function CVTemplatePage() {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState<Tag>("Tất cả");
  const [openId, setOpenId] = React.useState<TemplateId | null>(null);

  const norm = (s: string) => s.toLowerCase();

  const filtered = React.useMemo(() => {
    return TEMPLATES.filter((t) => {
      const matchTag = active === "Tất cả" || t.tags.includes(active);
      const matchQuery = !query.trim()
        ? true
        : [t.name, t.subtitle, ...t.tags].some((x) =>
            norm(x).includes(norm(query))
          );
      return matchTag && matchQuery;
    });
  }, [active, query]);

  return (
    <main className="min-h-screen bg-zinc-50 py-10">
      <div className="mx-auto max-w-[1200px] px-4">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900">
              Chọn mẫu CV để bắt đầu
            </h1>
            <p className="mt-1 text-zinc-600">
              2 mẫu CV tiêu chuẩn, hỗ trợ AI thiết kế & AI điền nội dung, tối ưu
              ATS.
            </p>
          </div>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              size={18}
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo tên, tag…"
              className="h-10 w-72 rounded-xl border border-zinc-200 bg-white pl-9 pr-3 text-sm text-zinc-800 outline-none ring-0 focus:border-zinc-300"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActive(tag)}
              className={`rounded-full px-4 py-1 text-sm font-medium ring-1 ring-zinc-200 transition ${
                active === tag
                  ? "bg-emerald-600 text-white ring-emerald-600"
                  : "bg-white text-zinc-800 hover:bg-zinc-100"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid templates */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TemplateCard
              key={t.id}
              item={t}
              onOpen={() => setOpenId(t.id)}
            />
          ))}
        </div>

        {/* Modal preview */}
        <Modal
          open={openId !== null}
          onClose={() => setOpenId(null)}
        >
          {openId && (
            <div className="h-[88vh] w-[min(1000px,90vw)] overflow-auto rounded-2xl bg-white p-4">
              <LivePreview item={TEMPLATES.find((x) => x.id === openId)!} />
            </div>
          )}
        </Modal>
      </div>
    </main>
  );
}

/* ================= Card từng template ================= */
function TemplateCard({
  item,
  onOpen,
}: {
  item: TemplateItem;
  onOpen: () => void;
}) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200">
      <div
        className="group relative cursor-pointer"
        role="button"
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onOpen();
        }}
      >
        <ScaledPreview Component={item.Component} />

        <div className="absolute right-3 top-3 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur hover:bg-black/80"
          >
            <Eye size={14} /> Xem nhanh
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/cv/${item.id}/edit`);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-700"
          >
            Chỉnh sửa
          </button>
        </div>
      </div>

      <div className="border-t border-zinc-100 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[15px] font-semibold text-zinc-900">
              {item.name}
            </div>
            <div className="text-sm text-zinc-600">{item.subtitle}</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2 py-[2px] text-xs text-zinc-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============== Live Preview trong modal =============== */
function LivePreview({ item }: { item: TemplateItem }) {
  const router = useRouter();
  const Comp = item.Component as any;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold text-zinc-900">{item.name}</div>
          <div className="text-sm text-zinc-600">{item.subtitle}</div>
        </div>
        <button
          onClick={() => router.push(`/cv/${item.id}/edit`)}
          className="rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
        >
          Chỉnh sửa
        </button>
      </div>
      <div className="mt-4">
        <Comp />
      </div>
    </div>
  );
}

/* =============== Preview thu nhỏ trong card =============== */
function ScaledPreview({ Component }: { Component: React.ComponentType<any> }) {
  return (
    <div className="relative h-[380px] w-full overflow-hidden bg-zinc-50">
      <div
        className="origin-top-left"
        style={{ transform: "scale(0.34)", width: 1200 }}
      >
        <Component />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}

/* ================== Modal generic ================== */
function Modal({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative">
        <button
          onClick={onClose}
          className="absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full bg-black text-white shadow-lg"
          aria-label="Đóng"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}
