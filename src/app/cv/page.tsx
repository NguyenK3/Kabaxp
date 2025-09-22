"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";

/** ============================== TYPES & DATA ============================== **/
type Tag =
  | "Tất cả"
  | "Đơn giản"
  | "Chuyên nghiệp"
  | "Hiện đại"
  | "Ấn tượng"
  | "Harvard"
  | "ATS";

type Lang = "vi" | "en" | "jp" | "zh";

type Template = {
  id: string;
  title: string;
  isNew?: boolean;
  tags: Tag[];
  colors: string[]; // dùng cho các chấm màu
  // previewStyle để đổi layout khối trong thumbnail cho sinh động
  previewStyle?: "classic" | "split" | "modern";
};

const ALL_TEMPLATES: Template[] = [
  {
    id: "std",
    title: "Tiêu chuẩn",
    tags: ["Đơn giản", "ATS"],
    colors: ["#111827", "#6B7280", "#2563EB", "#059669"],
    previewStyle: "classic",
  },
  {
    id: "impress-6",
    title: "Ấn tượng 6",
    isNew: true,
    tags: ["Hiện đại", "Chuyên nghiệp", "ATS"],
    colors: ["#7C3AED", "#EF4444", "#10B981", "#6366F1", "#D97706"],
    previewStyle: "split",
  },
  {
    id: "impress-2",
    title: "Ấn tượng 2",
    tags: ["Chuyên nghiệp", "ATS"],
    colors: ["#047857", "#374151", "#6D28D9", "#DC2626"],
    previewStyle: "classic",
  },
  {
    id: "harvard",
    title: "Harvard",
    tags: ["Harvard", "Chuyên nghiệp"],
    colors: ["#1F2937", "#B91C1C"],
    previewStyle: "modern",
  },
  {
    id: "modern-1",
    title: "Hiện đại 1",
    tags: ["Hiện đại", "ATS"],
    colors: ["#1D4ED8", "#0EA5E9", "#14B8A6"],
    previewStyle: "split",
  },
  {
    id: "simple-1",
    title: "Đơn giản 1",
    tags: ["Đơn giản", "ATS"],
    colors: ["#111827", "#6B7280"],
    previewStyle: "classic",
  },
];

/** ============================== PAGE ============================== **/
export default function CVTemplatesPage() {
  const [activeTag, setActiveTag] = useState<Tag>("Tất cả");
  const [lang, setLang] = useState<Lang>("vi");

  const tags: Tag[] = [
    "Tất cả",
    "Đơn giản",
    "Chuyên nghiệp",
    "Hiện đại",
    "Ấn tượng",
    "Harvard",
    "ATS",
  ];

  const filtered = useMemo(() => {
    if (activeTag === "Tất cả") return ALL_TEMPLATES;
    return ALL_TEMPLATES.filter((t) => t.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <div className="min-h-screen bg-[#F4F6F8]">
      {/* Container */}
      <div className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-5 flex items-center gap-2 text-sm text-gray-500">
          <a
            href="#"
            className="font-medium text-emerald-600 hover:underline"
          >
            Trang chủ
          </a>
          <span>›</span>
          <span className="text-gray-600">Mẫu CV tiếng Việt</span>
        </nav>

        {/* Header */}
        <div className="relative mb-6 flex flex-col justify-between gap-6 rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-gray-200 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] md:text-[40px]">
              Mẫu CV xin việc tiếng Việt, Anh, Nhật, Trung chuẩn 2025
            </h1>
            <p className="mt-2 text-gray-600">
              Tuyển chọn 71 mẫu CV đa dạng phong cách, giúp bạn tạo ấn tượng cá
              nhân và kết nối mạnh mẽ hơn với nhà tuyển dụng.
            </p>
          </div>

          {/* Mascot placeholder (vẽ bằng CSS) */}
          <div className="pointer-events-none absolute -right-2 -top-8 hidden h-40 w-40 select-none items-center justify-center md:flex">
            <div className="relative">
              <div className="h-40 w-40 rounded-full bg-gradient-to-tr from-emerald-200 to-sky-200 blur-[1px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-gray-200">
                  <span className="font-mono text-3xl text-emerald-600">
                    010
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters row */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {/* chips */}
          <div className="flex flex-wrap items-center gap-2 rounded-full bg-white p-2 shadow-sm ring-1 ring-gray-200">
            {tags.map((t) => {
              const active = t === activeTag;
              return (
                <button
                  key={t}
                  onClick={() => setActiveTag(t)}
                  className={[
                    "rounded-full px-4 py-2 text-sm transition",
                    active
                      ? "bg-emerald-600 font-medium text-white shadow"
                      : "text-gray-700 hover:bg-gray-100",
                  ].join(" ")}
                >
                  {t}
                </button>
              );
            })}
          </div>

          {/* language selector */}
          <LangSelect
            lang={lang}
            onChange={setLang}
          />
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <Link
              key={t.id}
              href={`/cv/${t.id}`}
              className="block"
            >
              <CVCard t={t} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/** ============================== COMPONENTS ============================== **/

function CVCard({ t }: { t: Template }) {
  return (
    <div className="rounded-3xl bg-white p-3 shadow-sm ring-1 ring-gray-200 transition hover:shadow-md">
      {/* preview */}
      <div className="relative overflow-hidden rounded-xl border bg-white">
        {t.isNew && (
          <div className="absolute left-3 top-3 z-10 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-emerald-700 shadow ring-1 ring-emerald-200">
            ● Mới
          </div>
        )}
        <CVPreview styleName={t.previewStyle ?? "classic"} />

        {/* color dots */}
        <div className="flex items-center gap-2 p-3">
          {t.colors.map((c, i) => (
            <span
              key={c + i}
              className="inline-block h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
              style={{ backgroundColor: c }}
              title={c}
            />
          ))}
        </div>
      </div>

      {/* title & tags */}
      <div className="px-1 pb-1 pt-2">
        <div className="text-lg font-semibold text-slate-800">{t.title}</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {t.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CVPreview({
  styleName,
}: {
  styleName: "classic" | "split" | "modern";
}) {
  // Thumbnail tỉ lệ 4:3, mô phỏng CV bằng các khối
  return (
    <div className="aspect-[4/3] w-full bg-white">
      <div className="h-full w-full scale-95 p-3">
        <div className="h-full w-full overflow-hidden rounded-lg border bg-white shadow-[inset_0_0_0_1px_rgba(0,0,0,0.02)]">
          {styleName === "classic" && <ClassicPreview />}
          {styleName === "split" && <SplitPreview />}
          {styleName === "modern" && <ModernPreview />}
        </div>
      </div>
    </div>
  );
}

/** === 3 biến thể thumbnail để giống nhiều mẫu trong hình === **/
function ClassicPreview() {
  return (
    <div className="flex h-full w-full">
      {/* lề trái */}
      <div className="w-[3%] bg-gray-100" />
      {/* nội dung */}
      <div className="flex-1 p-3">
        <div className="mb-2 h-4 w-2/3 rounded bg-gray-900/90" />
        <div className="mb-4 h-3 w-1/2 rounded bg-gray-400/80" />
        {/* sections */}
        {[1, 2, 3].map((k) => (
          <div
            key={k}
            className="mb-3"
          >
            <div className="mb-2 h-3 w-28 rounded bg-gray-800/80" />
            <Lines count={5} />
          </div>
        ))}
      </div>
      {/* cột phải nhỏ */}
      <div className="w-[32%] border-l bg-gray-50 p-3">
        <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-gray-300" />
        <Lines
          count={8}
          thin
        />
      </div>
    </div>
  );
}

function SplitPreview() {
  return (
    <div className="flex h-full w-full">
      {/* cột trái màu */}
      <div className="w-[36%] bg-[#3B3B98] p-3 text-white">
        <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-white/30" />
        <div className="mb-2 h-3 w-20 rounded bg-white/60" />
        <Lines
          count={6}
          color="bg-white/40"
        />
      </div>
      {/* cột phải nội dung */}
      <div className="flex-1 p-3">
        <div className="mb-2 h-4 w-2/3 rounded bg-gray-900/90" />
        <div className="mb-3 h-3 w-1/2 rounded bg-gray-400/80" />
        <div className="mb-2 h-3 w-24 rounded bg-gray-800/80" />
        <Lines count={5} />
        <div className="mb-2 mt-3 h-3 w-24 rounded bg-gray-800/80" />
        <Lines count={4} />
      </div>
    </div>
  );
}

function ModernPreview() {
  return (
    <div className="relative h-full w-full p-3">
      <div className="absolute right-3 top-3 h-10 w-10 rounded-full bg-gray-200" />
      <div className="mb-2 h-4 w-2/3 rounded bg-gray-900/90" />
      <div className="mb-3 h-3 w-1/3 rounded bg-gray-400/80" />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mb-2 h-3 w-20 rounded bg-gray-800/80" />
          <Lines count={5} />
          <div className="mb-2 mt-3 h-3 w-20 rounded bg-gray-800/80" />
          <Lines count={4} />
        </div>
        <div>
          <div className="mb-2 h-3 w-20 rounded bg-gray-800/80" />
          <Lines count={5} />
        </div>
      </div>
    </div>
  );
}

function Lines({
  count = 4,
  thin = false,
  color,
}: {
  count?: number;
  thin?: boolean;
  color?: string;
}) {
  return (
    <div className="space-y-1.5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={[
            thin ? "h-1.5" : "h-2",
            color ?? "bg-gray-300/90",
            "w-full rounded",
          ].join(" ")}
          style={{ width: `${90 - i * 8}%` }}
        />
      ))}
    </div>
  );
}

/** ============================== LANGUAGE SELECT ============================== **/
function LangSelect({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (v: Lang) => void;
}) {
  const dict: Record<Lang, string> = {
    vi: "Tiếng Việt",
    en: "English",
    jp: "日本語",
    zh: "中文",
  };
  const flag: Record<Lang, string> = {
    vi: "🇻🇳",
    en: "🇺🇸",
    jp: "🇯🇵",
    zh: "🇨🇳",
  };
  const [open, setOpen] = useState(false);

  return (
    <div className="ml-auto">
      <div className="relative">
        <button
          onClick={() => setOpen((s) => !s)}
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50"
        >
          <span className="text-lg">{flag[lang]}</span>
          {dict[lang]}
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            className="opacity-70"
          >
            <path
              d="M6 8l4 4 4-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </button>
        {open && (
          <div className="absolute right-0 z-20 mt-2 w-40 overflow-hidden rounded-xl bg-white p-1 text-sm shadow-lg ring-1 ring-gray-200">
            {(Object.keys(dict) as Lang[]).map((k) => (
              <button
                key={k}
                onClick={() => {
                  onChange(k);
                  setOpen(false);
                }}
                className={[
                  "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-gray-50",
                  k === lang
                    ? "bg-emerald-50 font-medium text-emerald-700"
                    : "text-gray-700",
                ].join(" ")}
              >
                <span className="text-lg">{flag[k]}</span>
                {dict[k]}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
