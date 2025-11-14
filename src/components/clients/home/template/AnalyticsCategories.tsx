"use client";

import React from "react";
import { Card, CardBody } from "@heroui/react";
import { motion } from "motion/react"; // NOT framer-motion
import {
  BadgeDollarSign,
  Megaphone,
  Headset,
  Briefcase,
  Cpu,
  Landmark,
  Building2,
  Calculator,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Search,
  SortAsc,
} from "lucide-react";
import { Badge } from "@/components/ui/badge"; // shadcn

// ---------------------------------------------
// Utilities
// ---------------------------------------------
const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");

const formatVN = (n: number) => n.toLocaleString("vi-VN");

// Tiny sparkline SVG (no external charts)
function Sparkline({
  data,
  width = 140,
  height = 42,
  strokeWidth = 2,
  className,
}: {
  data: number[];
  width?: number;
  height?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const id = React.useId();
  const [min, max] = React.useMemo(() => {
    let mn = Infinity,
      mx = -Infinity;
    for (const v of data) {
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
    if (!isFinite(mn) || !isFinite(mx)) return [0, 0];
    if (mn === mx) mx = mn + 1; // avoid div/0
    return [mn, mx];
  }, [data]);

  const d = React.useMemo(() => {
    if (!data.length) return "";
    const step = width / (data.length - 1 || 1);
    const points = data.map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / (max - min)) * height;
      return `${x},${y}`;
    });
    return `M${points[0]} L${points.slice(1).join(" L")}`;
  }, [data, width, height, min, max]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={cn("pointer-events-none", className)}
      aria-hidden
    >
      <defs>
        <linearGradient
          id={`g-${id}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopOpacity="0.15"
          />
          <stop
            offset="100%"
            stopOpacity="0.25"
          />
        </linearGradient>
      </defs>
      <path
        d={d}
        fill="none"
        strokeWidth={strokeWidth}
        stroke={`url(#g-${id})`}
      />
    </svg>
  );
}

// ---------------------------------------------
// Data
// ---------------------------------------------
const categories = [
  {
    key: "sales",
    label: "Kinh doanh - Bán hàng",
    jobs: 10598,
    delta: 8.2,
    trend: [62, 65, 61, 68, 72, 78, 80, 79, 85, 90],
    Icon: BadgeDollarSign,
  },
  {
    key: "mkt",
    label: "Marketing - PR - Quảng cáo",
    jobs: 7057,
    delta: 4.6,
    trend: [30, 28, 32, 36, 35, 40, 44, 47, 46, 48],
    Icon: Megaphone,
  },
  {
    key: "cs",
    label: "Chăm sóc khách hàng (Customer Care)",
    jobs: 2461,
    delta: -1.3,
    trend: [22, 26, 24, 25, 23, 22, 21, 24, 23, 22],
    Icon: Headset,
  },
  {
    key: "hr",
    label: "Nhân sự - Hành chính - Pháp chế",
    jobs: 2806,
    delta: 2.1,
    trend: [18, 19, 20, 22, 21, 23, 24, 26, 25, 27],
    Icon: Briefcase,
  },
  {
    key: "it",
    label: "Công nghệ Thông tin",
    jobs: 2244,
    delta: 6.4,
    trend: [40, 42, 41, 45, 48, 50, 55, 58, 60, 62],
    Icon: Cpu,
  },
  {
    key: "fin",
    label: "Tài chính - Ngân hàng - Bảo hiểm",
    jobs: 1083,
    delta: -0.8,
    trend: [15, 14, 16, 17, 16, 15, 16, 15, 14, 15],
    Icon: Landmark,
  },
  {
    key: "re",
    label: "Bất động sản",
    jobs: 380,
    delta: 3.7,
    trend: [6, 6, 7, 8, 9, 9, 10, 10, 11, 12],
    Icon: Building2,
  },
  {
    key: "acct",
    label: "Kế toán - Kiểm toán - Thuế",
    jobs: 5555,
    delta: 1.9,
    trend: [35, 36, 36, 37, 38, 40, 41, 41, 42, 43],
    Icon: Calculator,
  },
] as const;

// ---------------------------------------------
// Card
// ---------------------------------------------
function CategoryCard({
  label,
  jobs,
  Icon,
  delta,
}: {
  label: string;
  jobs: number;
  Icon: React.ComponentType<{ className?: string }>;
  delta: number;
}) {
  const isUp = delta >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", bounce: 0.35, duration: 0.45 }}
      className="group h-full"
    >
      <Card
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-sm",
          "transition-colors hover:border-emerald-300/70"
        )}
      >
        <CardBody className="relative flex h-full w-full flex-col gap-4 p-6">
          {/* Soft radial accent inside so it doesn't overflow */}
          <div className="pointer-events-none absolute right-0 top-0 size-40 w-fit -translate-y-1/3 translate-x-1/3 rounded-full bg-emerald-500/10 blur-2xl group-hover:bg-emerald-500/20" />

          <div className="flex max-w-full items-start gap-4">
            <div className="grid size-14 flex-none place-items-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <Icon className="size-7" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
              <h3 className="line-clamp-2 text-balance text-lg font-semibold tracking-tight text-zinc-900">
                {label}
              </h3>
              <p className="mt-2 text-sm text-zinc-500">
                Cơ hội hấp dẫn & xu hướng tuyển dụng
              </p>
            </div>
          </div>

          <div className="mt-auto flex w-full items-end justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold leading-none text-emerald-600">
                {formatVN(jobs)}
              </span>
              <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100">
                việc làm
              </Badge>
            </div>

            {/* Delta */}
            <div
              className={cn(
                "fonts-medium inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs ring-1",
                isUp
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                  : "bg-rose-50 text-rose-700 ring-rose-200"
              )}
              aria-label={`Thay đổi 30 ngày: ${delta}%`}
            >
              {isUp ? (
                <TrendingUp className="size-3.5" />
              ) : (
                <TrendingDown className="size-3.5" />
              )}
              <span>{Math.abs(delta).toFixed(1)}%</span>
            </div>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
}

// ---------------------------------------------
// Main
// ---------------------------------------------
export default function AnalyticsCategories() {
  const [q, setQ] = React.useState("");
  const [sort, setSort] = React.useState<"jobs" | "delta" | "az">("jobs");

  const filtered = React.useMemo(() => {
    const lower = q.trim().toLowerCase();
    let arr = categories.filter((c) =>
      lower ? c.label.toLowerCase().includes(lower) : true
    );
    if (sort === "jobs") arr = [...arr].sort((a, b) => b.jobs - a.jobs);
    if (sort === "delta") arr = [...arr].sort((a, b) => b.delta - a.delta);
    if (sort === "az")
      arr = [...arr].sort((a, b) => a.label.localeCompare(b.label));
    return arr;
  }, [q, sort]);

  return (
    <div className="max-w-10/12 mx-auto overflow-x-hidden px-6 py-8">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Top ngành nghề nổi bật
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Bạn muốn tìm việc mới? Xem danh sách việc làm
            <a
              href="#"
              className="ml-1 font-medium text-emerald-600 underline-offset-2 hover:underline"
            >
              tại đây
            </a>
          </p>
        </div>

        {/* Controls */}
        <div className="flex w-full items-center gap-3 sm:w-auto">
          <div className="relative w-full sm:w-64">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm theo tên ngành..."
              className="w-full rounded-xl border border-zinc-200 bg-white px-10 py-2.5 text-sm outline-none ring-emerald-200 placeholder:text-zinc-400 focus:ring-2"
              aria-label="Tìm kiếm ngành nghề"
            />
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          </div>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              aria-label="Sắp xếp"
              className="appearance-none rounded-xl border border-zinc-200 bg-white px-3 py-2.5 pr-8 text-sm outline-none ring-emerald-200 focus:ring-2"
            >
              <option value="jobs">Nhiều việc nhất</option>
              <option value="delta">Tăng trưởng cao</option>
              <option value="az">A → Z</option>
            </select>
            <SortAsc className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              aria-label="Trước"
              className="grid size-10 place-items-center rounded-full border border-zinc-200 bg-white shadow-sm transition hover:shadow"
            >
              <ChevronLeft className="size-5 text-zinc-700" />
            </button>
            <button
              aria-label="Sau"
              className="grid size-10 place-items-center rounded-full border border-zinc-200 bg-white shadow-sm transition hover:shadow"
            >
              <ChevronRight className="size-5 text-zinc-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((c) => (
          <CategoryCard
            key={c.key}
            label={c.label}
            jobs={c.jobs}
            delta={c.delta}
            Icon={c.Icon}
          />
        ))}
      </div>
    </div>
  );
}
