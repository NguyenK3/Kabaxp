"use client";

import * as React from "react";

/** ========================
 * Utilities
 * ========================*/
const MM_TO_PX = 96 / 25.4; // 1mm at 96dpi
const A4W_MM = 210;
const A4H_MM = 297;
const A4W = A4W_MM * MM_TO_PX;
const A4H = A4H_MM * MM_TO_PX;

function mm(n: number) {
  return `${n * MM_TO_PX}px`;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function hexToRgba(hex: string, a = 0.08) {
  const c = hex.replace("#", "");
  const cc =
    c.length === 3
      ? c
          .split("")
          .map((h) => h + h)
          .join("")
      : c;
  const v = parseInt(cc, 16);
  const r = (v >> 16) & 255,
    g = (v >> 8) & 255,
    b = v & 255;
  return `rgba(${r},${g},${b},${a})`;
}

/** ========================
 * Theme & Patterns
 * ========================*/
type Theme = {
  name: string;
  primary: string;
  accent: string;
  text: string;
  bg: string;
  titleBg: string;
  radius: number;
  avatarShape: "circle" | "rounded" | "squircle";
  pattern: "dots" | "grid" | "waves" | "none";
};
const BaseThemes: Record<string, Theme> = {
  Professional3: {
    name: "Professional 3",
    primary: "#16a34a",
    accent: "#0ea5e9",
    text: "#0f172a",
    bg: "#ffffff",
    titleBg: "rgba(22,163,74,0.09)",
    radius: 14,
    avatarShape: "rounded",
    pattern: "dots",
  },
  Impressive: {
    name: "Impressive",
    primary: "#0f766e",
    accent: "#22d3ee",
    text: "#0b1220",
    bg: "#ffffff",
    titleBg: "rgba(15,118,110,0.10)",
    radius: 16,
    avatarShape: "circle",
    pattern: "waves",
  },
  Impressive6: {
    name: "Impressive 6",
    primary: "#2f4f3f",
    accent: "#86efac",
    text: "#0b1220",
    bg: "#ffffff",
    titleBg: "rgba(47,79,63,0.10)",
    radius: 12,
    avatarShape: "rounded",
    pattern: "grid",
  },
  Ambition: {
    name: "Ambition",
    primary: "#f59e0b",
    accent: "#fde68a",
    text: "#0b1220",
    bg: "#ffffff",
    titleBg: "rgba(245,158,11,0.08)",
    radius: 14,
    avatarShape: "rounded",
    pattern: "dots",
  },
};

/** ========================
 * Icons (inline SVG)
 * ========================*/
const Icon = {
  phone: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.1.37 2.29.57 3.58.57a1 1 0 011 1V21a1 1 0 01-1 1C11.85 22 2 12.15 2 1a1 1 0 011-1h3.5a1 1 0 011 1c0 1.29.2 2.48.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" />
    </svg>
  ),
  mail: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm0 3.2V6l8 5 8-5v1.2L12 13 4 7.2z" />
    </svg>
  ),
  map: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 119.5 9 2.5 2.5 0 0112 11.5z" />
    </svg>
  ),
  link: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M10.59 13.41a1.996 1.996 0 010-2.82l4-4a2 2 0 112.82 2.82l-1.59 1.59-1.41-1.41 1.59-1.59a.997.997 0 00-1.41-1.41l-4 4a.997.997 0 001.41 1.41l1.59-1.59 1.41 1.41-1.59 1.59a2 2 0 01-2.82 0z" />
      <path d="M6.59 20.41a2 2 0 010-2.82l1.59-1.59 1.41 1.41-1.59 1.59a.997.997 0 001.41 1.41l4-4a.997.997 0 00-1.41-1.41l-1.59 1.59-1.41-1.41 1.59-1.59a2 2 0 112.82 2.82l-4 4a2 2 0 01-2.82 0z" />
    </svg>
  ),
};

/** ========================
 * Content types
 * ========================*/
type ContactItem =
  | string
  | {
      type?: "phone" | "mail" | "map" | "link";
      value: string;
    };

type Skill = { label: string; level: number };
type Edu = { school: string; major: string; time?: string; note?: string };
type Exp = { company: string; role: string; time?: string; bullets?: string[] };
type Referee = { name: string; role?: string; phone?: string; mail?: string };

type CVData = {
  fullName: string;
  title: string;
  avatar?: string;
  contacts?: ContactItem[];
  objective?: string;
  education?: Edu[];
  experience?: Exp[];
  skills?: Skill[];
  certificates?: string[];
  awards?: string[];
  hobbies?: string[];
  referees?: Referee[];
};

/** ========================
 * Demo data generator (fills multiple pages)
 * ========================*/
function lipsum(n = 24) {
  const words =
    "chiến lược khách hàng tối ưu chuyển đổi triển khai chiến dịch phân tích dữ liệu quy trình bán hàng quan hệ đối tác báo cáo KPI sản phẩm dịch vụ công nghệ nội dung đa kênh truyền thông số ngân sách tối ưu quảng cáo thị trường tiềm năng thương hiệu chăm sóc khách hàng".split(
      " "
    );
  const out: string[] = [];
  while (out.length < n)
    out.push(words[Math.floor(Math.random() * words.length)]);
  const s = out.join(" ");
  return s[0].toUpperCase() + s.slice(1) + ".";
}

function genExp(i: number): Exp {
  return {
    company: `Công ty ${String.fromCharCode(65 + (i % 26))}${i}`,
    role: [
      "Nhân viên kinh doanh",
      "Content Leader",
      "Digital Marketer",
      "Account Manager",
    ][i % 4],
    time: `${2018 + (i % 6)} – ${i % 2 ? "Nay" : 2021 + (i % 3)}`,
    bullets: new Array(4 + (i % 3)).fill(0).map(() => lipsum(18)),
  };
}

function generateDemoCV(): CVData {
  return {
    fullName: "Vũ Tùng Dương",
    title: "Senior Digital Marketing",
    avatar:
      "https://images.unsplash.com/photo-1610276198568-eb6d0ff53e48?q=80&w=400&auto=format&fit=crop",
    contacts: [
      { type: "phone", value: "0123456789" },
      { type: "mail", value: "duongvt@example.com" },
      { type: "map", value: "Ba Đình, Hà Nội" },
      { type: "link", value: "linkedin.com/in/duongvt" },
    ],
    objective:
      "Senior Digital Marketing với hơn 4 năm kinh nghiệm xây dựng chiến lược tăng trưởng đa kênh (SEO, Ads, Email Marketing, Social). " +
      lipsum(30) +
      " " +
      lipsum(26),
    education: [
      {
        school: "Đại học Kinh tế Quốc dân",
        major: "Cử nhân Marketing",
        time: "2016 – 2020",
        note: "GPA 3.4/4.0",
      },
      {
        school: "Trung tâm X",
        major: "Google Analytics 4 Certificate",
        time: "2023",
      },
    ],
    experience: new Array(10).fill(0).map((_, i) => genExp(i)),
    skills: [
      { label: "SEO/Content", level: 5 },
      { label: "Google Ads", level: 5 },
      { label: "Meta Ads", level: 4 },
      { label: "Email Marketing", level: 4 },
      { label: "Phân tích dữ liệu", level: 4 },
      { label: "Quản lý dự án", level: 4 },
      { label: "Giao tiếp", level: 5 },
      { label: "Tiếng Anh", level: 4 },
    ],
    certificates: [
      "Google Digital Garage",
      "Meta Certified Digital Marketing Associate",
      "SCPS™ — Chuyên viên bán hàng chuyên nghiệp",
    ],
    awards: [
      "Top 5 Chiến dịch Content hiệu quả 2024",
      "Nhân viên xuất sắc Quý II/2024",
      "Đề cử “Marketer of The Year” 2023",
    ],
    hobbies: ["Chạy bộ", "Nhiếp ảnh", "Cắm trại"],
    referees: [
      {
        name: "Nguyễn Xuân Hiệp",
        role: "CEO công ty ABC",
        phone: "0123 456 789",
        mail: "hiep.nguyen@example.com",
      },
    ],
  };
}

/** ========================
 * Editable text (IME-safe, no caret jump)
 * ========================*/
function EText({
  value,
  onChange,
  className,
  placeholder,
  as = "div",
  align = "left",
}: {
  value?: string;
  onChange: (v: string) => void;
  className?: string;
  placeholder?: string;
  as?: "div" | "h1" | "h2" | "p" | "span";
  align?: "left" | "center" | "right";
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [isComposing, setIsComposing] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (document.activeElement === el && isComposing) return; // don't overwrite while composing
    const incoming = value ?? "";
    if (incoming !== el.textContent) el.textContent = incoming;
  }, [value, isComposing]);
  const Tag = as as any;
  return (
    <Tag
      ref={ref}
      className={className}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      data-placeholder={placeholder}
      style={{
        outline: "none",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        textAlign: align,
      }}
      onCompositionStart={() => setIsComposing(true)}
      onCompositionEnd={() => {
        setIsComposing(false);
        onChange((ref.current?.textContent || "").replace(/\u00A0/g, " "));
      }}
      onInput={() => {
        if (isComposing) return;
        onChange((ref.current?.textContent || "").replace(/\u00A0/g, " "));
      }}
    >
      <style>{`
        [data-placeholder]:empty:before{content:attr(data-placeholder);color:#94a3b8}
      `}</style>
    </Tag>
  );
}

/** ========================
 * Editable list helpers (add/remove)
 * ========================*/
function EList<T>({
  items,
  onChange,
  renderItem,
  createItem,
  className,
}: {
  items: T[];
  onChange: (v: T[]) => void;
  renderItem: (
    item: T,
    idx: number,
    update: (patch: Partial<T>) => void
  ) => React.ReactNode;
  createItem: () => T;
  className?: string;
}) {
  return (
    <div className={className}>
      {items.map((it, i) => {
        const update = (patch: Partial<T>) => {
          const next = items.slice();
          next[i] = { ...next[i], ...patch };
          onChange(next);
        };
        return (
          <div
            key={i}
            className="group relative"
          >
            {renderItem(it, i, update)}
            <button
              className="absolute -left-6 top-1 text-xs text-red-600 opacity-0 group-hover:opacity-100"
              onClick={() => onChange(items.filter((_, j) => j !== i))}
              title="Xóa dòng"
              type="button"
            >
              ✕
            </button>
          </div>
        );
      })}
      <button
        className="mt-1 rounded border px-2 py-1 text-xs"
        onClick={() => onChange([...items, createItem()])}
        type="button"
      >
        + Thêm
      </button>
    </div>
  );
}

/** ========================
 * Block Layout (drag & drop reorder + column span)
 * ========================*/
type BlockKind =
  | "header"
  | "objective"
  | "contacts"
  | "skills"
  | "education"
  | "experience"
  | "awards"
  | "certificates"
  | "hobbies"
  | "referees";

type Block = {
  id: string;
  kind: BlockKind;
  colSpan: number; // 1..12
};
const defaultBlocks: Block[] = [
  { id: uid("b"), kind: "header", colSpan: 12 },
  { id: uid("b"), kind: "objective", colSpan: 7 },
  { id: uid("b"), kind: "contacts", colSpan: 5 },
  { id: uid("b"), kind: "experience", colSpan: 12 },
  { id: uid("b"), kind: "education", colSpan: 6 },
  { id: uid("b"), kind: "skills", colSpan: 6 },
  { id: uid("b"), kind: "certificates", colSpan: 6 },
  { id: uid("b"), kind: "awards", colSpan: 6 },
  { id: uid("b"), kind: "hobbies", colSpan: 6 },
  { id: uid("b"), kind: "referees", colSpan: 6 },
];

function useDragReorder<T>(items: T[], setItems: (v: T[]) => void) {
  const dragIndex = React.useRef<number | null>(null);
  const onDragStart = (i: number) => (e: React.DragEvent) => {
    dragIndex.current = i;
    e.dataTransfer.effectAllowed = "move";
  };
  const onDragOver = (i: number) => (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };
  const onDrop = (i: number) => (e: React.DragEvent) => {
    e.preventDefault();
    const from = dragIndex.current;
    dragIndex.current = null;
    if (from == null || from === i) return;
    const next = items.slice();
    const [moved] = next.splice(from, 1);
    next.splice(i, 0, moved);
    setItems(next);
  };
  return { onDragStart, onDragOver, onDrop };
}

/** ========================
 * Pagination Engine (split blocks by height; list blocks at item boundaries)
 * ========================*/
function paginate(pagesEl: HTMLDivElement, pageHeightPx: number): number {
  const pages = Array.from(
    pagesEl.querySelectorAll(".cv-page")
  ) as HTMLDivElement[];
  let pageCount = 1;
  for (let p = 0; p < pages.length; p++) {
    const page = pages[p];
    const limit = page.offsetTop + pageHeightPx - 16; // padding bottom
    const blocks = Array.from(
      page.querySelectorAll(":scope > .cv-block")
    ) as HTMLDivElement[];

    for (let bi = 0; bi < blocks.length; bi++) {
      const b = blocks[bi];
      const rect = b.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const bottom = top + rect.height;

      if (bottom > limit) {
        const items = Array.from(
          b.querySelectorAll(':scope [data-measure="item"]')
        ) as HTMLDivElement[];
        if (items.length) {
          let cutoffIndex = items.length;
          for (let ii = 0; ii < items.length; ii++) {
            const it = items[ii];
            const ir = it.getBoundingClientRect();
            const ib = ir.top + window.scrollY + ir.height;
            if (ib > limit) {
              cutoffIndex = ii;
              break;
            }
          }
          if (cutoffIndex === 0) {
            let nextPage = pages[p + 1];
            if (!nextPage) {
              nextPage = document.createElement("div") as HTMLDivElement;
              nextPage.className = "cv-page";
              nextPage.setAttribute("data-generated", "true");
              pagesEl.appendChild(nextPage);
              pages.push(nextPage);
              pageCount++;
            }
            nextPage.appendChild(b);
            bi--;
          } else if (cutoffIndex < items.length) {
            const clone = b.cloneNode(true) as HTMLDivElement;
            for (let k = cutoffIndex; k < items.length; k++) items[k].remove();
            const cloneItems = Array.from(
              clone.querySelectorAll(':scope [data-measure="item"]')
            ) as HTMLDivElement[];
            for (let k = 0; k < cutoffIndex; k++) cloneItems[k].remove();

            let nextPage = pages[p + 1];
            if (!nextPage) {
              nextPage = document.createElement("div") as HTMLDivElement;
              nextPage.className = "cv-page";
              nextPage.setAttribute("data-generated", "true");
              pagesEl.appendChild(nextPage);
              pages.push(nextPage);
              pageCount++;
            }
            nextPage.insertBefore(clone, nextPage.firstChild);
          }
        } else {
          let nextPage = pages[p + 1];
          if (!nextPage) {
            nextPage = document.createElement("div") as HTMLDivElement;
            nextPage.className = "cv-page";
            nextPage.setAttribute("data-generated", "true");
            pagesEl.appendChild(nextPage);
            pages.push(nextPage);
            pageCount++;
          }
          nextPage.appendChild(b);
          bi--;
        }
      }
    }
  }
  return pageCount;
}

/** ========================
 * Print (clone CSS + content)
 * ========================*/
async function printPDF() {
  const node = document.getElementById("cv-root");
  if (!node) return;
  const w = window.open(
    "",
    "_blank",
    "noopener,noreferrer,width=900,height=1200"
  );
  if (!w) return;
  w.document.open();
  w.document.write(`<!doctype html>
  <html><head><meta charset="utf-8"/><title>Print CV</title>
  <style>@page{size:A4;margin:10mm}
  @media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  html,body{height:100%}body{margin:0}</style></head>
  <body><div id="root"></div></body></html>`);
  w.document.close();
  document
    .querySelectorAll('style,link[rel="stylesheet"]')
    .forEach((el) => w.document.head.appendChild(el.cloneNode(true)));
  const root = w.document.getElementById("root")!;
  root.innerHTML = node.innerHTML;
  await new Promise((r) => setTimeout(r, 80));
  const imgs = Array.from(w.document.images);
  await Promise.all(
    imgs.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise((ok) => ((img.onload = ok), (img.onerror = ok)))
    )
  );
  w.focus();
  w.print();
}

/** ========================
 * Pattern background
 * ========================*/
function Pattern({ theme, kind }: { theme: Theme; kind?: Theme["pattern"] }) {
  const color = theme.primary;
  switch (kind || theme.pattern) {
    case "dots":
      return (
        <svg
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, opacity: 0.08 }}
        >
          <defs>
            <pattern
              id="pDots"
              x="0"
              y="0"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="1"
                cy="1"
                r="1"
                fill={color}
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#pDots)"
          />
        </svg>
      );
    case "grid":
      return (
        <svg
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, opacity: 0.07 }}
        >
          <defs>
            <pattern
              id="pGrid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke={color}
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#pGrid)"
          />
        </svg>
      );
    case "waves":
      return (
        <svg
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, opacity: 0.08 }}
        >
          <defs>
            <pattern
              id="pWave"
              width="120"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 12 Q 30 0 60 12 T 120 12"
                fill="none"
                stroke={color}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#pWave)"
          />
        </svg>
      );
    default:
      return null;
  }
}

/** ========================
 * Section heading + Skills + Contacts
 * ========================*/
function SectionHeading({
  title,
  theme,
  pill,
}: {
  title: string;
  theme: Theme;
  pill?: boolean;
}) {
  return (
    <div className="mb-2 inline-flex items-center">
      {pill ? (
        <div
          className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide"
          style={{
            borderRadius: 999,
            background: theme.titleBg,
            color: theme.primary,
          }}
        >
          {title}
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <span
            style={{
              width: 8,
              height: 8,
              background: theme.primary,
              borderRadius: 999,
              display: "inline-block",
            }}
          />
          <span
            className="text-[11px] font-semibold uppercase tracking-wide"
            style={{ color: theme.primary }}
          >
            {title}
          </span>
        </div>
      )}
    </div>
  );
}

function SkillMeter({
  label,
  level,
  color,
}: {
  label: string;
  level: number;
  color: string;
}) {
  const dots = Array.from({ length: 5 });
  return (
    <div
      className="flex items-center justify-between"
      data-measure="item"
    >
      <span className="text-[12.5px]">{label}</span>
      <div className="ml-3 flex gap-1">
        {dots.map((_, i) => (
          <span
            key={i}
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: i < level ? color : "#e5e7eb" }}
          />
        ))}
      </div>
    </div>
  );
}

function Contacts({ items, dark }: { items?: ContactItem[]; dark?: boolean }) {
  if (!items?.length) return null;
  const ico = (t?: string) =>
    t === "phone"
      ? Icon.phone
      : t === "mail"
        ? Icon.mail
        : t === "map"
          ? Icon.map
          : t === "link"
            ? Icon.link
            : null;
  return (
    <ul className="flex flex-col gap-1">
      {items.map((c, i) =>
        typeof c === "string" ? (
          <li
            key={i}
            className="text-[12.5px]"
            data-measure="item"
          >
            {c}
          </li>
        ) : (
          <li
            key={i}
            className="flex items-center gap-2 text-[12.5px]"
            data-measure="item"
            style={{ opacity: dark ? 0.95 : 1 }}
          >
            <span className="opacity-70">{ico(c.type)}</span>
            <span>{c.value}</span>
          </li>
        )
      )}
    </ul>
  );
}

/** ========================
 * Templates (block renderers)
 * ========================*/
function HeaderBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  const shape = theme.avatarShape;
  return (
    <div
      className="relative overflow-hidden"
      style={{ background: theme.titleBg, borderRadius: theme.radius }}
    >
      <Pattern theme={theme} />
      <div className="relative flex items-center gap-4 p-4">
        {cv.avatar && (
          <img
            src={cv.avatar}
            alt="avatar"
            style={{
              width: 92,
              height: 92,
              objectFit: "cover",
              borderRadius:
                shape === "circle"
                  ? 999
                  : shape === "squircle"
                    ? "30%/40%"
                    : theme.radius,
              border: `3px solid rgba(0,0,0,0.06)`,
              background: "#fff",
            }}
          />
        )}
        <div className="flex-1">
          <EText
            value={cv.fullName}
            onChange={(v) => (cv.fullName = v)}
            as="h1"
            className="text-[22px] font-bold leading-6"
            placeholder="Họ và tên"
          />
          <EText
            value={cv.title}
            onChange={(v) => (cv.title = v)}
            as="div"
            className="text-[13px] opacity-80"
            placeholder="Chức danh"
          />
        </div>
      </div>
    </div>
  );
}

function ObjectiveBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Mục tiêu nghề nghiệp"
        theme={theme}
      />
      <EText
        value={cv.objective}
        onChange={(v) => (cv.objective = v)}
        className="text-[13px] leading-6"
        placeholder="Mục tiêu nghề nghiệp..."
      />
    </div>
  );
}

function ContactsBlock({
  cv,
  theme,
  dark,
}: {
  cv: CVData;
  theme: Theme;
  dark?: boolean;
}) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Thông tin liên hệ"
        theme={theme}
      />
      <Contacts
        items={cv.contacts}
        dark={dark}
      />
    </div>
  );
}

function SkillsBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Kỹ năng"
        theme={theme}
      />
      <div className="flex flex-col gap-2">
        {(cv.skills || []).map((s, i) => (
          <SkillMeter
            key={i}
            label={s.label}
            level={s.level}
            color={theme.primary}
          />
        ))}
      </div>
    </div>
  );
}

function EducationBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Học vấn"
        theme={theme}
      />
      <div className="flex flex-col gap-2">
        {(cv.education || []).map((e, i) => (
          <div
            key={i}
            className="text-[13px]"
            data-measure="item"
          >
            <div className="font-semibold">
              {e.school}{" "}
              <span className="font-normal opacity-70">• {e.time || "—"}</span>
            </div>
            <div className="opacity-90">{e.major}</div>
            {e.note && <div className="text-[12px] opacity-80">{e.note}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Kinh nghiệm làm việc"
        theme={theme}
      />
      <div className="flex flex-col gap-3">
        {(cv.experience || []).map((e, i) => (
          <div
            key={i}
            className="text-[13px]"
            data-measure="item"
          >
            <div className="font-semibold">
              {e.role} — {e.company}{" "}
              <span className="font-normal opacity-70">({e.time || "—"})</span>
            </div>
            <ul className="list-disc pl-5 leading-6">
              {(e.bullets || []).map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function AwardsBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Danh hiệu & Giải thưởng"
        theme={theme}
      />
      <ul className="list-disc pl-5 text-[13px] leading-6">
        {(cv.awards || []).map((x, i) => (
          <li
            key={i}
            data-measure="item"
          >
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CertificatesBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Chứng chỉ"
        theme={theme}
      />
      <ul className="list-disc pl-5 text-[13px] leading-6">
        {(cv.certificates || []).map((x, i) => (
          <li
            key={i}
            data-measure="item"
          >
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HobbiesBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Sở thích"
        theme={theme}
      />
      <ul className="list-disc pl-5 text-[13px] leading-6">
        {(cv.hobbies || []).map((x, i) => (
          <li
            key={i}
            data-measure="item"
          >
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RefereesBlock({ cv, theme }: { cv: CVData; theme: Theme }) {
  return (
    <div className="cv-scan">
      <SectionHeading
        title="Người giới thiệu"
        theme={theme}
      />
      <ul className="text-[13px] leading-6">
        {(cv.referees || []).map((r, i) => (
          <li
            key={i}
            data-measure="item"
          >
            <span className="font-semibold">{r.name}</span>
            {r.role ? ` — ${r.role}` : ""} {r.phone ? ` • ${r.phone}` : ""}{" "}
            {r.mail ? ` • ${r.mail}` : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** ========================
 * Grid wrapper
 * ========================*/
function PageGrid({
  blocks,
  children,
}: {
  blocks: Block[];
  children: (b: Block, i: number) => React.ReactNode;
}) {
  return (
    <div
      className="grid gap-x-4 gap-y-4"
      style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
    >
      {blocks.map((b, i) => (
        <div
          key={b.id}
          className="cv-block"
          style={{ gridColumn: `span ${b.colSpan} / span ${b.colSpan}` }}
        >
          {children(b, i)}
        </div>
      ))}
    </div>
  );
}

/** ========================
 * Main Page
 * ========================*/
export default function Page() {
  // Base theme + live overrides (primary, title alpha, avatar shape, pattern)
  const [themeKey, setThemeKey] =
    React.useState<keyof typeof BaseThemes>("Professional3");
  const base = BaseThemes[themeKey];
  const [design, setDesign] = React.useState({
    primary: base.primary,
    titleAlpha: 0.1,
    avatarShape: base.avatarShape as Theme["avatarShape"],
    pattern: base.pattern as Theme["pattern"],
  });
  React.useEffect(() => {
    setDesign({
      primary: base.primary,
      titleAlpha: parseFloat(
        base.titleBg.match(/rgba?\(.+?,(.+?)\)/)?.[1] || "0.1"
      ),
      avatarShape: base.avatarShape,
      pattern: base.pattern,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeKey]);

  const theme: Theme = {
    ...base,
    primary: design.primary,
    titleBg: hexToRgba(design.primary, design.titleAlpha),
    avatarShape: design.avatarShape,
    pattern: design.pattern,
  };

  const [cv, setCV] = React.useState<CVData>(() => generateDemoCV());
  const [blocks, setBlocks] = React.useState<Block[]>(() =>
    defaultBlocks.map((b) => ({ ...b, id: uid("b") }))
  );

  // Drag reorder
  const { onDragStart, onDragOver, onDrop } = useDragReorder(blocks, setBlocks);

  const pagesRef = React.useRef<HTMLDivElement>(null);

  // Re-paginate after layout/edits/themes
  React.useEffect(() => {
    const el = pagesRef.current;
    if (!el) return;
    const generated = el.querySelectorAll('.cv-page[data-generated="true"]');
    generated.forEach((n) => n.remove());
    const firstPage = el.querySelector(".cv-page") as HTMLDivElement;
    if (!firstPage) return;
    const otherBlocks = el.querySelectorAll(".cv-block");
    otherBlocks.forEach((b) => firstPage.appendChild(b));
    requestAnimationFrame(() => paginate(el, A4H));
  }, [blocks, themeKey, theme.primary, theme.titleBg, cv]);

  // Helpers to update CV state (trigger re-render for pagination)
  const set =
    <K extends keyof CVData>(key: K) =>
    (v: CVData[K]) =>
      setCV((s) => ({ ...s, [key]: v }));
  const patch = (fn: (draft: CVData) => void) =>
    setCV((s) => {
      const d = { ...s };
      fn(d);
      return d;
    });

  const renderBlock = (b: Block) => {
    switch (b.kind) {
      case "header":
        return (
          <HeaderBlock
            cv={cv}
            theme={theme}
          />
        );
      case "objective":
        return (
          <ObjectiveBlock
            cv={cv}
            theme={theme}
          />
        );
      case "contacts":
        return (
          <ContactsBlock
            cv={cv}
            theme={theme}
            dark={false}
          />
        );
      case "skills":
        return (
          <SkillsBlock
            cv={cv}
            theme={theme}
          />
        );
      case "education":
        return (
          <EducationBlock
            cv={cv}
            theme={theme}
          />
        );
      case "experience":
        return (
          <ExperienceBlock
            cv={cv}
            theme={theme}
          />
        );
      case "awards":
        return (
          <AwardsBlock
            cv={cv}
            theme={theme}
          />
        );
      case "certificates":
        return (
          <CertificatesBlock
            cv={cv}
            theme={theme}
          />
        );
      case "hobbies":
        return (
          <HobbiesBlock
            cv={cv}
            theme={theme}
          />
        );
      case "referees":
        return (
          <RefereesBlock
            cv={cv}
            theme={theme}
          />
        );
      default:
        return null;
    }
  };

  const changeSpan = (i: number, delta: number) =>
    setBlocks((arr) => {
      const next = arr.slice();
      const span = clamp(next[i].colSpan + delta, 3, 12);
      next[i] = { ...next[i], colSpan: span };
      return next;
    });

  return (
    <div
      className="space-y-3 p-4"
      style={{ color: theme.text, background: "#f3f4f6" }}
    >
      {/* Tiny toolbar (no sidebar) */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={themeKey}
          onChange={(e) => setThemeKey(e.target.value as any)}
          className="rounded border px-2 py-1 text-sm"
          title="Chọn giao diện"
        >
          {Object.keys(BaseThemes).map((k) => (
            <option
              key={k}
              value={k}
            >
              {BaseThemes[k as keyof typeof BaseThemes].name}
            </option>
          ))}
        </select>

        <label className="text-xs opacity-70">Primary</label>
        <input
          type="color"
          value={design.primary}
          onChange={(e) =>
            setDesign((d) => ({ ...d, primary: e.target.value }))
          }
        />

        <label className="text-xs opacity-70">Pattern</label>
        <select
          className="rounded border px-2 py-1 text-sm"
          value={design.pattern}
          onChange={(e) =>
            setDesign((d) => ({ ...d, pattern: e.target.value as any }))
          }
        >
          <option value="none">none</option>
          <option value="dots">dots</option>
          <option value="grid">grid</option>
          <option value="waves">waves</option>
        </select>

        <label className="text-xs opacity-70">Title bg</label>
        <input
          className="w-24"
          type="range"
          min={0}
          max={0.24}
          step={0.01}
          value={design.titleAlpha}
          onChange={(e) =>
            setDesign((d) => ({ ...d, titleAlpha: parseFloat(e.target.value) }))
          }
          title="Độ đậm nền tiêu đề"
        />

        <label className="text-xs opacity-70">Avatar</label>
        <select
          className="rounded border px-2 py-1 text-sm"
          value={design.avatarShape}
          onChange={(e) =>
            setDesign((d) => ({ ...d, avatarShape: e.target.value as any }))
          }
        >
          <option value="circle">circle</option>
          <option value="rounded">rounded</option>
          <option value="squircle">squircle</option>
        </select>

        <button
          className="ml-auto rounded border bg-white px-3 py-1.5 text-sm"
          onClick={() => setCV(generateDemoCV())}
        >
          Tạo dữ liệu đầy đủ
        </button>
        <button
          className="rounded border bg-white px-3 py-1.5 text-sm"
          onClick={printPDF}
          title="Xuất PDF"
        >
          Xuất PDF
        </button>
      </div>

      {/* A4 Canvas */}
      <div
        id="cv-root"
        ref={pagesRef}
      >
        <div
          className="cv-page relative mx-auto bg-white"
          style={{
            width: mm(A4W_MM) as any,
            minHeight: mm(A4H_MM),
            padding: mm(12),
            boxShadow: "0 0 0 1px rgba(0,0,0,0.08)",
            background: theme.bg,
          }}
        >
          {/* Themed header bar */}
          <div
            className="absolute inset-x-0"
            style={{ top: 0, height: mm(18), background: theme.titleBg }}
          >
            <Pattern theme={theme} />
          </div>

          {/* Grid area */}
          <div
            className="grid gap-x-4 gap-y-4"
            style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
          >
            {blocks.map((b, i) => (
              <div
                key={b.id}
                className="cv-block group relative"
                style={{
                  gridColumn: `span ${b.colSpan} / span ${b.colSpan}`,
                  borderRadius: theme.radius,
                }}
                draggable
                onDragStart={onDragStart(i)}
                onDragOver={onDragOver(i)}
                onDrop={onDrop(i)}
              >
                {renderBlock(b)}

                {/* resize handles */}
                <div className="absolute -top-3 right-0 flex items-center gap-1 opacity-0 group-hover:opacity-100">
                  <button
                    className="rounded border bg-white px-1.5 py-0.5 text-[11px]"
                    onClick={() => changeSpan(i, -1)}
                    type="button"
                    title="Thu nhỏ"
                  >
                    ‹
                  </button>
                  <span className="rounded border bg-white px-1 py-0.5 text-[10px]">
                    {b.colSpan}/12
                  </span>
                  <button
                    className="rounded border bg-white px-1.5 py-0.5 text-[11px]"
                    onClick={() => changeSpan(i, +1)}
                    type="button"
                    title="Mở rộng"
                  >
                    ›
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-xs opacity-60">
        Gợi ý: kéo-thả khối để đổi vị trí • dùng ‹ › để đổi độ rộng cột (3–12) •
        nhấp trực tiếp để sửa nội dung • dữ liệu mẫu có thể tái tạo từ nút “Tạo
        dữ liệu đầy đủ” • nội dung dài tự chuyển trang tiếp theo theo từng mục.
      </div>
    </div>
  );
}
