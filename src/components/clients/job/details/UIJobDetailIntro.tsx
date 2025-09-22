/* ---------------- UI Bits ---------------- */
import React from "react";
import { motion } from "motion/react";

const toneMap = {
  emerald: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  sky: "bg-sky-100 text-sky-800 ring-sky-200",
  violet: "bg-violet-100 text-violet-800 ring-violet-200",
  amber: "bg-amber-100 text-amber-900 ring-amber-200",
  rose: "bg-rose-100 text-rose-800 ring-rose-200",
} as const;

type Tone = keyof typeof toneMap;
export type JobIntro = {
  title: string;
  location: string;
  experience: string;
  deadline: string;
  breadcrumb?: { label: string; href?: string }[];
  company?: {
    name: string;
    logo?: string;
    size?: string;
    rating?: number; // 0..5
    verified?: boolean;
  };
  stats?: {
    views?: number;
    applicants?: number;
    shortlisted?: number;
  };
  tags?: string[];
};

function Stat({
  icon: Icon,
  label,
  value,
  tone = "sky" as Tone,
}: {
  icon: any;
  label: string;
  value: string | number;
  tone?: Tone;
}) {
  const c = toneMap[tone];
  const ring =
    c.split(" ").find((x) => x.startsWith("ring-")) ?? "ring-sky-200";
  const bg = c.split(" ").find((x) => x.startsWith("bg-")) ?? "bg-sky-100";
  const text =
    c.split(" ").find((x) => x.startsWith("text-")) ?? "text-sky-800";
  return (
    <motion.div
      whileHover={{ y: -1, scale: 1.005 }}
      className={`group relative overflow-hidden rounded-xl bg-white/80 p-3 shadow-sm ring-1 ${ring} backdrop-blur`}
    >
      {/* decorative top hairline */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-sky-300/40 via-transparent to-emerald-300/40"
      />

      <div className="flex items-center justify-between gap-3">
        <span
          className={`grid h-8 w-8 place-items-center rounded-md ${bg} ${text} ring-1 ${ring}`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div className="text-right leading-tight">
          <div className="text-[10px] uppercase tracking-wide text-neutral-500">
            {label}
          </div>
          <div className="text-lg font-semibold tabular-nums text-neutral-900 md:text-xl">
            {value}
          </div>
        </div>
      </div>

      {/* shimmer underline */}
      <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-gradient-to-r from-sky-200 to-emerald-200">
        <span className="block h-full w-1/2 -translate-x-1/2 bg-white/40 transition-transform duration-700 ease-out group-hover:translate-x-[150%]" />
      </div>

      {/* soft glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-6 right-6 h-16 w-16 rounded-full bg-emerald-200/15 blur-xl"
      />
    </motion.div>
  );
}

function Highlight({
  title,
  desc,
  icon: Icon,
}: {
  title: string;
  desc: string;
  icon: any;
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="rounded-2xl border bg-gradient-to-br from-white/90 to-sky-50/80 p-4 shadow-sm ring-1 ring-sky-200"
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-sky-100 text-sky-800 ring-1 ring-sky-200">
          <Icon className="h-4 w-4" />
        </span>
        <div className="font-medium text-neutral-900">{title}</div>
      </div>
      <div className="text-sm text-neutral-700">{desc}</div>
    </motion.div>
  );
}

function MetaPill({
  icon: Icon,
  label,
  tone = "sky" as Tone,
}: {
  icon: any;
  label: string;
  tone?: Tone;
}) {
  const c = toneMap[tone];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 ring-1 ring-inset ${c}`}
    >
      <Icon className="h-4 w-4" /> {label}
    </span>
  );
}

function EmBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs text-emerald-800 ring-1 ring-inset ring-emerald-200">
      {children}
    </span>
  );
}

function HotBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-xs text-rose-800 ring-1 ring-inset ring-rose-200">
      {children}
    </span>
  );
}

function GhostIconBtn({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      className="grid h-11 w-11 place-items-center rounded-xl ring-1 ring-inset ring-sky-200 transition-colors hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      aria-label={label}
      title={label}
      type="button"
    >
      {children}
    </button>
  );
}

function GradientTag({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const pallets = [
    "from-emerald-50 to-emerald-100 ring-emerald-200 text-emerald-800",
    "from-sky-50 to-sky-100 ring-sky-200 text-sky-800",
    "from-rose-50 to-rose-100 ring-rose-200 text-rose-800",
    "from-violet-50 to-violet-100 ring-violet-200 text-violet-800",
    "from-amber-50 to-amber-100 ring-amber-200 text-amber-900",
  ];
  const c = pallets[index % pallets.length];
  return (
    <span
      className={`inline-flex items-center rounded-full bg-gradient-to-br px-3 py-1 text-sm ring-1 ring-inset ${c}`}
    >
      {children}
    </span>
  );
}

function QuickNav({ items }: { items: { href: string; label: string }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((a, i) => (
        <a
          key={a.href}
          href={a.href}
          className={`inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-sm ring-1 ring-inset transition-colors hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
            i % 2 === 0
              ? "text-sky-800 ring-sky-200"
              : "text-emerald-800 ring-emerald-200"
          }`}
        >
          {a.label}
        </a>
      ))}
    </div>
  );
}

function letters(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatNumber(n: number) {
  return new Intl.NumberFormat("vi-VN").format(n);
}

export {
  Stat,
  Highlight,
  MetaPill,
  EmBadge,
  HotBadge,
  GhostIconBtn,
  GradientTag,
  QuickNav,
  letters,
  formatNumber,
};
