"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  HeroUIProvider,
  Button as HButton,
  Chip as HChip,
  Tabs,
  Tab,
  ScrollShadow,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  DropdownTrigger,
  Pagination,
} from "@heroui/react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Plus,
  Star,
  ShieldCheck,
  Settings,
  Landmark,
  Home,
  Hammer,
  Laptop,
  CircleDollarSign,
  ShoppingBag,
  Cog,
} from "lucide-react";

// Bright layout using Tailwind v4.1 + motion/react + HeroUI v2.8 + shadcn/ui v0.9.5
// Top navigation removed as requested.

const CATEGORIES = [
  { key: "all", label: "Tất cả" },
  { key: "banking", label: "Ngân hàng" },
  { key: "realestate", label: "Bất động sản" },
  { key: "construction", label: "Xây dựng" },
  { key: "it", label: "IT - Phần mềm" },
  { key: "finance", label: "Tài chính" },
  { key: "fmcg", label: "Bán lẻ - FMCG" },
  { key: "manufacturing", label: "Sản xuất" },
];

// Category → icon + color palette (no dynamic class names; keep Tailwind purge-safe)
const CAT_META: Record<
  string,
  {
    Icon: any;
    grad: string;
    ring: string;
    text: string;
    chipRing: string;
    chipText: string;
    badgeBg: string;
    badgeText: string;
  }
> = {
  banking: {
    Icon: Landmark,
    grad: "from-teal-400 to-teal-500",
    ring: "ring-teal-200",
    text: "text-teal-800",
    chipRing: "ring-teal-200",
    chipText: "text-teal-700",
    badgeBg: "bg-teal-50",
    badgeText: "text-teal-700",
  },
  realestate: {
    Icon: Home,
    grad: "from-cyan-400 to-cyan-600",
    ring: "ring-cyan-200",
    text: "text-cyan-800",
    chipRing: "ring-cyan-200",
    chipText: "text-cyan-700",
    badgeBg: "bg-cyan-50",
    badgeText: "text-cyan-700",
  },
  construction: {
    Icon: Hammer,
    grad: "from-amber-400 to-orange-500",
    ring: "ring-amber-200",
    text: "text-amber-800",
    chipRing: "ring-amber-200",
    chipText: "text-amber-700",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
  },
  it: {
    Icon: Laptop,
    grad: "from-sky-400 to-indigo-500",
    ring: "ring-sky-200",
    text: "text-sky-800",
    chipRing: "ring-sky-200",
    chipText: "text-sky-700",
    badgeBg: "bg-sky-50",
    badgeText: "text-sky-700",
  },
  finance: {
    Icon: CircleDollarSign,
    grad: "from-emerald-400 to-emerald-500",
    ring: "ring-emerald-200",
    text: "text-emerald-800",
    chipRing: "ring-emerald-200",
    chipText: "text-emerald-700",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
  },
  fmcg: {
    Icon: ShoppingBag,
    grad: "from-lime-400 to-green-500",
    ring: "ring-lime-200",
    text: "text-lime-800",
    chipRing: "ring-lime-200",
    chipText: "text-lime-700",
    badgeBg: "bg-lime-50",
    badgeText: "text-lime-700",
  },
  manufacturing: {
    Icon: Cog,
    grad: "from-violet-400 to-fuchsia-500",
    ring: "ring-violet-200",
    text: "text-violet-800",
    chipRing: "ring-violet-200",
    chipText: "text-violet-700",
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-700",
  },
  default: {
    Icon: Briefcase,
    grad: "from-emerald-400 to-emerald-500",
    ring: "ring-emerald-200",
    text: "text-emerald-800",
    chipRing: "ring-emerald-200",
    chipText: "text-emerald-700",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
  },
};

const COMPANIES = [
  {
    id: "vps",
    name: "CÔNG TY CỔ PHẦN CHỨNG KHOÁN VPS - CHI NHÁNH THÀNH PHỐ HỒ CHÍ MINH",
    short: "VPS",
    industry: "Chứng khoán",
    jobs: 5,
    category: "finance",
    featured: true,
    pro: true,
    logo: "https://placehold.co/96x96/16a34a/ffffff?text=VPS",
  },
  {
    id: "shg",
    name: "CÔNG TY CỔ PHẦN TẬP ĐOÀN SƠN HÀ XANH",
    short: "SHG",
    industry: "Sản xuất",
    jobs: 6,
    category: "manufacturing",
    featured: true,
    logo: "https://placehold.co/96x96/7c3aed/ffffff?text=SHG",
  },
  {
    id: "th",
    name: "CÔNG TY CỔ PHẦN CHUỖI THỰC PHẨM TH",
    short: "TH",
    industry: "Bán lẻ - Hàng tiêu dùng - FMCG",
    jobs: 17,
    category: "fmcg",
    featured: true,
    logo: "https://placehold.co/96x96/22c55e/ffffff?text=TH",
  },
  {
    id: "anphat",
    name: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ TIN HỌC AN PHÁT",
    short: "ANPHAT",
    industry: "IT - Phần cứng",
    jobs: 2,
    category: "it",
    logo: "https://placehold.co/96x96/0284c7/ffffff?text=AP",
  },
  {
    id: "mdlz",
    name: "CÔNG TY CỔ PHẦN MONDELEZ KINH ĐÔ VIỆT NAM",
    short: "MDLZ",
    industry: "Sản xuất",
    jobs: 1,
    category: "manufacturing",
    logo: "https://placehold.co/96x96/7c3aed/ffffff?text=MD",
  },
  {
    id: "shb",
    name: "NGÂN HÀNG TNHH MTV SHINHAN VIỆT NAM",
    short: "Shinhan Bank",
    industry: "Ngân hàng",
    jobs: 44,
    category: "banking",
    featured: true,
    logo: "https://placehold.co/96x96/14b8a6/ffffff?text=SHB",
  },
  {
    id: "ctin",
    name: "CÔNG TY CỔ PHẦN VIỄN THÔNG - TIN HỌC BƯU ĐIỆN",
    short: "CTIN",
    industry: "Thông tin",
    jobs: 1,
    category: "it",
    logo: "https://placehold.co/96x96/0284c7/ffffff?text=CT",
  },
  {
    id: "pti",
    name: "TẬP ĐOÀN DAI-ICHI LIFE",
    short: "Dai-ichi Life",
    industry: "Bảo hiểm",
    jobs: 4,
    category: "finance",
    logo: "https://placehold.co/96x96/16a34a/ffffff?text=DL",
  },
  {
    id: "phutho",
    name: "CÔNG TY CP DƯỢC LIỆU TRUNG ƯƠNG 2",
    short: "Phuthopharma",
    industry: "Dược phẩm / Y tế",
    jobs: 1,
    category: "manufacturing",
    logo: "https://placehold.co/96x96/7c3aed/ffffff?text=PP",
  },
  {
    id: "sfc",
    name: "CÔNG TY TÀI CHÍNH TRÁCH NHIỆM HỮU HẠN MỘT THÀNH VIÊN",
    short: "Shinhan Finance",
    industry: "Tài chính",
    jobs: 2,
    category: "finance",
    logo: "https://placehold.co/96x96/16a34a/ffffff?text=SF",
  },
];

function ProChip() {
  return (
    <HChip
      size="sm"
      radius="full"
      variant="flat"
      startContent={
        <Star
          className="size-3.5"
          aria-hidden="true"
        />
      }
      classNames={{
        base: "inline-flex items-center gap-1 bg-neutral-50 px-2.5 py-1 ring-1 ring-neutral-200 shadow-sm",
        content: "text-[12px] fonts-semibold leading-none text-neutral-700",
      }}
    >
      Pro
    </HChip>
  );
}

// Displays company logo (img) with graceful fallback to monogram
function CompanyLogo({
  company,
  ring,
  fallbackTextColor = "text-emerald-700",
}: {
  company: (typeof COMPANIES)[number];
  ring: string;
  fallbackTextColor?: string;
}) {
  const [ok, setOk] = useState(true);
  return (
    <div
      className={`relative size-12 overflow-hidden rounded-xl bg-white ring-1 ${ring}`}
    >
      {company.logo && ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={company.logo}
          alt={`${company.short} logo`}
          className="size-full object-cover"
          onError={() => setOk(false)}
        />
      ) : (
        <div
          className={`flex size-full items-center justify-center ${fallbackTextColor} font-extrabold`}
        >
          {company.short}
        </div>
      )}
    </div>
  );
}

// Unified, minimal meta pills (replaces scattered chips)
function MetaPills({
  jobs,
  pro,
  ring = "ring-neutral-200",
}: {
  jobs: number;
  pro?: boolean;
  ring?: string;
}) {
  const pillBase = `inline-flex items-center gap-1 rounded-full bg-neutral-50 px-2.5 py-1 text-[12px] font-medium text-neutral-700 ring-1 ${ring}`;
  return (
    <div className="flex min-h-[28px] flex-wrap items-center gap-2">
      <span className={`${pillBase}`}>
        <Briefcase className="size-3.5" /> {jobs} việc làm
      </span>
      {pro && (
        <span className={`${pillBase} bg-white`}>
          <Star className="size-3.5" /> Pro
        </span>
      )}
      <span className={`${pillBase} bg-white`}>
        <ShieldCheck className="size-3.5" /> Toàn thời gian
      </span>
    </div>
  );
}

// --- Spotlight card (neutral, prominent, aligned) ---
function SpotlightCard({ company }: { company: (typeof COMPANIES)[number] }) {
  const meta = CAT_META[company.category] ?? CAT_META.default;
  const Icon = meta.Icon;
  return (
    <motion.div
      layout
      whileHover={{ y: -2 }}
      className="flex-1"
    >
      <Card className="relative grid h-full w-fit max-w-fit grid-rows-[auto_1fr_auto] overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-emerald-200 hover:shadow-md">
        {/* accent bar */}
        <div
          aria-hidden
          className="absolute bottom-3 left-0 top-3 w-1.5 rounded-r-full bg-emerald-500/90"
        />

        {/* Top content */}
        <div className="flex items-start gap-4">
          <CompanyLogo
            company={company}
            ring="ring-neutral-200"
            fallbackTextColor="text-neutral-700"
          />
          <div className="min-w-0 flex-1">
            <div className="flex min-h-5 items-center gap-1 text-neutral-500">
              <Icon className="size-4" />
              <span
                className="truncate"
                title={company.industry}
              >
                {company.industry}
              </span>
            </div>
            <h3
              className="mt-1 line-clamp-2 text-base font-semibold text-neutral-900"
              title={company.name}
            >
              {company.name}
            </h3>
            <div className="mt-3">
              <MetaPills
                jobs={company.jobs}
                pro={company.pro}
                ring="ring-neutral-200"
              />
            </div>
          </div>
          {/* Right rail: Spotlight pill on top, Pro below it */}
          <div className="ml-auto flex flex-col items-end gap-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-neutral-50 px-2 py-0.5 text-xs font-medium text-neutral-700 ring-1 ring-neutral-200">
              <Icon className="size-3.5" />
              Spotlight
            </span>
            {company.pro && <ProChip />}
          </div>
        </div>

        {/* Spacer (auto row) handled by grid */}
        <div />

        {/* Bottom actions: aligned across all cards */}
        <div className="flex items-center justify-end gap-2">
          <Button className="h-8 rounded-full bg-emerald-600 px-3 text-xs text-white hover:bg-emerald-700">
            <Plus className="mr-1 size-3.5" /> Theo dõi
          </Button>
          <Button
            variant="outline"
            className="h-8 rounded-full border-emerald-200 px-3 text-xs text-emerald-800 hover:bg-emerald-50"
          >
            <ShieldCheck className="mr-1 size-3.5" /> Trang
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

// --- Standard company card (aligned with spotlight) ---
function CompanyCard({ c }: { c: (typeof COMPANIES)[number] }) {
  const meta = CAT_META[c.category] ?? CAT_META.default;
  const Icon = meta.Icon;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -2 }}
      className="group h-full"
    >
      <Card
        className={`grid h-full grid-rows-[auto_1fr_auto] overflow-hidden rounded-2xl bg-white p-5 ring-1 ${meta.ring} transition-[box-shadow,transform] hover:shadow-md`}
      >
        {/* Top content */}
        <div className="flex items-start gap-3">
          <CompanyLogo
            company={c}
            ring={`${meta.ring}`}
            fallbackTextColor={`${meta.badgeText}`}
          />
          <div className="min-w-0 flex-1">
            <div className="flex min-h-5 items-center gap-1 text-sm text-neutral-500">
              <Icon className="size-4" />
              <span
                className="truncate"
                title={c.industry}
              >
                {c.industry}
              </span>
            </div>
            <div
              className={`line-clamp-2 font-medium ${meta.text}`}
              title={c.name}
            >
              {c.name}
            </div>
            <div className="mt-3">
              <MetaPills
                jobs={c.jobs}
                pro={c.pro}
                ring={`${meta.ring}`}
              />
            </div>
          </div>
        </div>

        {/* Spacer */}
        <div />

        {/* Bottom actions (same as spotlight) */}
        <div className="mt-4 flex items-center justify-end gap-2">
          <Button className="h-8 rounded-full bg-emerald-600 px-3 text-xs text-white hover:bg-emerald-700">
            <Plus className="mr-1 size-3.5" /> Theo dõi
          </Button>
          <Button
            variant="outline"
            className="h-8 rounded-full border-emerald-200 px-3 text-xs text-emerald-800 hover:bg-emerald-50"
          >
            <ShieldCheck className="mr-1 size-3.5" /> Trang
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="mx-auto my-10 flex max-w-2xl flex-col items-center rounded-3xl bg-white/70 p-8 text-center ring-1 ring-emerald-200">
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        className="mb-4"
      >
        <defs>
          <linearGradient
            id="g"
            x1="0"
            x2="1"
          >
            <stop
              offset="0"
              stopColor="#34d399"
            />
            <stop
              offset="1"
              stopColor="#22d3ee"
            />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="url(#g)"
          opacity="0.15"
        />
        <rect
          x="28"
          y="50"
          rx="8"
          ry="8"
          width="64"
          height="32"
          fill="url(#g)"
          opacity="0.3"
        />
        <circle
          cx="44"
          cy="66"
          r="8"
          fill="white"
        />
        <rect
          x="56"
          y="61"
          width="24"
          height="10"
          rx="5"
          fill="white"
        />
      </svg>
      <h3 className="text-lg font-semibold text-emerald-900">
        Chưa có công ty trong danh mục này
      </h3>
      <p className="mt-1 text-sm text-emerald-800/80">
        Hãy thử đổi danh mục khác hoặc xem tất cả công ty nổi bật.
      </p>
      <div className="mt-4 flex gap-2">
        <Button
          onClick={onReset}
          className="rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
        >
          Xem tất cả
        </Button>
        <Button
          variant="outline"
          className="rounded-full border-emerald-200 text-emerald-800 hover:bg-emerald-50"
        >
          Tạo trang công ty
        </Button>
      </div>
    </div>
  );
}

export default function CompanyShowcasePage() {
  const [category, setCategory] = useState<string>(CATEGORIES[0].key);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [spotPage, setSpotPage] = useState(0);

  const filtered = useMemo(() => {
    return category === "all"
      ? COMPANIES
      : COMPANIES.filter((c) => c.category === category);
  }, [category]);

  const hasData = filtered.length > 0;
  const spotlights = useMemo(
    () => filtered.filter((c) => c.featured),
    [filtered]
  );
  const nonSpotlight = useMemo(
    () => filtered.filter((c) => !c.featured),
    [filtered]
  );

  // HERO stats & helpers
  const heroStats = useMemo(() => {
    const totalCompanies = COMPANIES.length;
    const totalJobs = COMPANIES.reduce((s, c) => s + (c.jobs || 0), 0);
    const featured = COMPANIES.filter((c) => c.featured).length;
    return { totalCompanies, totalJobs, featured };
  }, []);
  const TRENDING = [
    "Frontend React",
    "Ngân hàng",
    "Sales FMCG",
    "Data Analyst",
    "Thực tập",
    "Designer UI/UX",
  ];

  // pagination logic for spotlight (3 per page first screen)
  const SPOTS_PER_PAGE = 3; // first page shows 3 items; next shows the remainder
  const totalSpotPages = Math.max(
    1,
    Math.ceil(spotlights.length / SPOTS_PER_PAGE)
  );
  const visibleSpots = useMemo(() => {
    const start = spotPage * SPOTS_PER_PAGE;
    return spotlights.slice(start, start + SPOTS_PER_PAGE);
  }, [spotPage, spotlights]);

  // reset to first page when data changes
  useEffect(() => {
    setSpotPage(0);
  }, [filtered]);

  const scrollTabs = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 240, behavior: "smooth" });
  };

  // wrap-around navigation so buttons always respond
  const prevSpotPage = () =>
    setSpotPage((p) => (p - 1 + totalSpotPages) % totalSpotPages);
  const nextSpotPage = () => setSpotPage((p) => (p + 1) % totalSpotPages);

  return (
    <HeroUIProvider>
      <div className="relative min-h-dvh bg-gradient-to-br from-sky-50 via-emerald-50 to-lime-50">
        {/* Decorative dots */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(25rem_25rem_at_10%_0%,rgba(59,130,246,0.08),transparent),radial-gradient(22rem_22rem_at_90%_10%,rgba(16,185,129,0.08),transparent)]" />

        {/* Hero */}
        <section className="max-w-10/12 relative mx-auto px-4 pt-10 md:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-white/60 p-6 shadow-sm ring-1 ring-emerald-200 backdrop-blur supports-[backdrop-filter]:bg-white/50 md:p-8">
            {/* soft gradient blobs */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 right-[-10%] h-64 w-64 rounded-full bg-emerald-200/60 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 left-[-10%] h-72 w-72 rounded-full bg-sky-200/60 blur-3xl"
            />

            <div className="grid items-center gap-6 md:grid-cols-2">
              {/* left copy */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  🌱 Trải nghiệm mới
                </span>
                <h1 className="mt-3 bg-gradient-to-r from-emerald-700 to-sky-700 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-5xl">
                  Khám phá nhà tuyển dụng hàng đầu
                </h1>
                <p className="mt-3 text-sm font-semibold italic text-emerald-900/70 md:text-base">
                  Uy tín, chất lượng và cơ hội việc làm đa dạng từ các công ty
                  hàng đầu
                </p>

                {/* actions */}
                <div className="mt-4 flex items-center gap-2">
                  <Dropdown>
                    <DropdownTrigger>
                      <Button
                        variant="outline"
                        className="rounded-full border-emerald-200 text-blue-400 hover:bg-emerald-50"
                      >
                        <Settings className="size-4" /> Bộ lọc
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu
                      aria-label="Filter menu"
                      variant="flat"
                      className="w-fit min-w-60 max-w-fit bg-white opacity-90"
                    >
                      <DropdownItem
                        key="verified"
                        className={"hover:bg-emerald-50"}
                      >
                        Chỉ hiển thị Pro Company
                      </DropdownItem>
                      <DropdownItem
                        key="manyjobs"
                        className={"hover:bg-emerald-50"}
                      >
                        Từ 10 việc làm trở lên
                      </DropdownItem>
                      <DropdownItem
                        key="new"
                        className={"hover:bg-emerald-50"}
                      >
                        Mới cập nhật
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                  <HButton
                    radius="full"
                    color="success"
                    variant="solid"
                    className="font-semibold"
                  >
                    Đăng tuyển ngay
                  </HButton>
                </div>

                {/* STAT STRIP */}
                <div className="mt-5 grid grid-cols-3 gap-3 md:max-w-lg">
                  <div className="rounded-2xl bg-white/80 p-3 text-center ring-1 ring-emerald-200">
                    <div className="text-xl font-bold text-emerald-800">
                      {heroStats.totalCompanies}
                    </div>
                    <div className="text-[11px] text-emerald-700/70">
                      Công ty
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-3 text-center ring-1 ring-emerald-200">
                    <div className="text-xl font-bold text-emerald-800">
                      {heroStats.totalJobs}
                    </div>
                    <div className="text-[11px] text-emerald-700/70">
                      Việc làm
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-3 text-center ring-1 ring-emerald-200">
                    <div className="inline-flex items-center justify-center gap-1 text-xl font-bold text-emerald-800">
                      <Star className="size-4" /> {heroStats.featured}
                    </div>
                    <div className="text-[11px] text-emerald-700/70">
                      Spotlight
                    </div>
                  </div>
                </div>

                {/* TRENDING keywords */}
                <div className="mt-3 flex flex-wrap items-center gap-2 md:max-w-xl">
                  <span className="text-xs font-medium text-emerald-800/80">
                    Phổ biến:
                  </span>
                  {TRENDING.map((k) => (
                    <button
                      key={k}
                      onClick={() => setCategory("all")}
                      className="rounded-full bg-white/80 px-3 py-1 text-xs text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-50"
                    >
                      #{k}
                    </button>
                  ))}
                </div>
              </div>

              {/* right visual */}
              <div className="relative hidden md:block">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(20rem_20rem_at_70%_10%,rgba(16,185,129,0.15),transparent),radial-gradient(18rem_18rem_at_0%_80%,rgba(56,189,248,0.12),transparent)]" />
                <div className="mx-auto w-80 rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-emerald-200">
                  <div className="h-10 rounded-xl bg-gradient-to-r from-emerald-200 to-sky-200" />
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    <div className="h-16 rounded-xl bg-emerald-50 ring-1 ring-emerald-200" />
                    <div className="h-16 rounded-xl bg-sky-50 ring-1 ring-sky-200" />
                    <div className="h-16 rounded-xl bg-lime-50 ring-1 ring-lime-200" />
                    <div className="col-span-3 h-20 rounded-xl bg-white ring-1 ring-emerald-200" />
                  </div>
                </div>
              </div>
            </div>

            {/* Category Tabs inside hero */}
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scrollTabs(-1)}
                  className="rounded-full bg-white/80 p-2 ring-1 ring-emerald-200"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <ScrollShadow
                  orientation="horizontal"
                  hideScrollBar
                  ref={scrollerRef}
                  className="w-full"
                >
                  <div className="rounded-full bg-white/80 p-1 ring-1 ring-emerald-200">
                    <Tabs
                      selectedKey={category}
                      onSelectionChange={(k) => setCategory(String(k))}
                      radius="full"
                      variant="solid"
                      color="success"
                      classNames={{
                        tabList: "gap-2",
                        tab: "px-4",
                        cursor: "bg-green-300",
                        tabContent: "fonts-semibold text-center",
                      }}
                    >
                      {CATEGORIES.map((c) => (
                        <Tab
                          key={c.key}
                          title={c.label}
                        />
                      ))}
                    </Tabs>
                  </div>
                </ScrollShadow>
                <button
                  onClick={() => scrollTabs(1)}
                  className="rounded-full bg-white/80 p-2 ring-1 ring-emerald-200"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Main grid */}
        <section className="max-w-10/12 mx-auto mt-5 px-4 pb-10 md:px-6">
          {hasData ? (
            <div>
              {/* Spotlight section: 3 per row (xl) with arrows to paginate */}
              {spotlights.length > 0 && (
                <div className="mb-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-pink-500">
                      Top công ty nổi bật
                    </h3>

                    <div className="flex items-center gap-2">
                      <button
                        aria-label="Trang trước"
                        onClick={prevSpotPage}
                        className="rounded-full bg-white p-2 ring-1 ring-emerald-200"
                      >
                        <ChevronLeft className="size-5" />
                      </button>
                      <span className="text-xs text-neutral-500">
                        {spotPage + 1}/{totalSpotPages}
                      </span>
                      <button
                        aria-label="Trang tiếp"
                        onClick={nextSpotPage}
                        className="rounded-full bg-white p-2 ring-1 ring-emerald-200"
                      >
                        <ChevronRight className="size-5" />
                      </button>
                    </div>
                  </div>
                  <div
                    className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${
                      visibleSpots.length === 3
                        ? "xl:grid-cols-3"
                        : visibleSpots.length === 2
                          ? "xl:grid-cols-2"
                          : "xl:grid-cols-1"
                    }`}
                  >
                    {visibleSpots.map((c) => (
                      <SpotlightCard
                        key={`spot-${c.id}`}
                        company={c}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Equal-height grid with per-category accents & icons */}
              <h3 className="mb-5 text-2xl font-semibold text-pink-500">
                Top công ty uy tín
              </h3>
              <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
                {nonSpotlight.map((c) => (
                  <CompanyCard
                    key={c.id}
                    c={c}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-8 flex items-center justify-center">
                <Pagination
                  total={10}
                  initialPage={1}
                  showControls
                  radius="full"
                  color="success"
                />
              </div>
            </div>
          ) : (
            <EmptyState onReset={() => setCategory("all")} />
          )}

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10"
          >
            <Card className="flex flex-col items-start justify-between gap-3 rounded-2xl bg-white p-5 ring-1 ring-emerald-200 md:flex-row md:items-center">
              <div>
                <div className="text-sm font-semibold text-emerald-900">
                  Bạn là nhà tuyển dụng?
                </div>
                <div className="text-sm text-emerald-700/80">
                  Tạo trang công ty đẹp mắt, thu hút nhiều ứng viên hơn.
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button className="rounded-full bg-emerald-600 text-white hover:bg-emerald-700">
                  Tạo trang công ty
                </Button>
              </div>
            </Card>
          </motion.div>
        </section>
      </div>
    </HeroUIProvider>
  );
}
