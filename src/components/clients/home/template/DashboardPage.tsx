"use client";

// Light (bg-white) theme applied to every component while preserving layout
import React, { useEffect, useMemo, useState } from "react";
import {
  Card,
  CardBody,
  Chip,
  Avatar,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Progress,
  Button,
  Input,
  Tabs,
  Tab,
  Divider,
} from "@heroui/react"; // HeroUI
import { motion } from "motion/react"; // ✅ motion/react (không phải framer-motion)
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RCTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  AreaChart,
  Area,
  Brush,
  ReferenceLine,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  BriefcaseBusiness,
  Building2,
  Clock3,
  MapPin,
  Search,
  Users2,
  Flame,
  ChevronRight,
  LayoutDashboard,
  LineChart as LineChartIcon,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
// shadcn/ui — dùng cho Select (chạy: npx shadcn@latest add select separator tabs)
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

// ===================== THEME (LIGHT) =====================
// Nền trắng, viền sáng, chữ đậm. Các overlay gradient được làm rất nhẹ để hợp bg-white.
const palette = {
  bgGradFrom: "from-white",
  bgGradVia: "via-white",
  bgGradTo: "to-slate-50",
  cardBorder: "border-slate-200",
  cardBg: "bg-white",
  text: "text-slate-900",
  subtext: "text-slate-600",
  accent: "#06B6D4", // cyan-500
  accent2: "#8B5CF6", // violet-500
};

// Màu tươi sáng dùng cho overlay/điểm nhấn
const BRIGHT = {
  cyan: "#22D3EE",
  sky: "#38BDF8",
  blue: "#60A5FA",
  violet: "#A78BFA",
  fuchsia: "#E879F9",
  pink: "#F472B6",
  rose: "#FB7185",
  amber: "#F59E0B",
  lime: "#84CC16",
  emerald: "#34D399",
  teal: "#14B8A6",
};
const TONES: [string, string][] = [
  [BRIGHT.cyan, BRIGHT.sky],
  [BRIGHT.blue, BRIGHT.violet],
  [BRIGHT.pink, BRIGHT.rose],
  [BRIGHT.amber, BRIGHT.lime],
  [BRIGHT.emerald, BRIGHT.cyan],
  [BRIGHT.violet, BRIGHT.fuchsia],
  [BRIGHT.rose, BRIGHT.amber],
  [BRIGHT.teal, BRIGHT.emerald],
];
const tone = (i: number) => TONES[i % TONES.length];
const overlayStyle = (i: number): React.CSSProperties => {
  const [c1, c2] = tone(i);
  return {
    background: `radial-gradient(1200px 240px at -10% -20%, ${c1}1A, transparent), radial-gradient(800px 220px at 110% 10%, ${c2}1A, transparent)`,
  } as React.CSSProperties; // 0x1A ≈ 10% để hợp nền trắng
};

// ===================== STABLE FORMATTERS (tránh mismatch SSR/Client) =====================
const DAY = 86_400_000;

function formatInt(n: number) {
  // Nhóm theo hàng nghìn ổn định (không phụ thuộc ICU/locale)
  return Math.trunc(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function coerceNumber(n: any, fallback = 0) {
  const val =
    typeof n === "number" ? n : Number(String(n).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(val) ? val : fallback;
}

function formatNumber(n: any) {
  // Coerce an toàn để tránh lỗi khi props truyền string/undefined
  return formatInt(coerceNumber(n, 0));
}

function formatDDMMUTC(ts: number) {
  const d = new Date(ts);
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}`;
}

function formatDateUTCFull(d = new Date()) {
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = d.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

// Trì hoãn render client-only (Recharts, đo kích thước, v.v.) để tránh hydration lỗi
function useIsClient() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

// ===================== MOCK ENGINE =====================
function createRng(seed = 42) {
  let s = seed >>> 0;
  return function rand() {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 0xffffffff;
  };
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

type Filters = {
  q?: string;
  sector?: string;
  city?: string;
  from?: string;
  to?: string;
};

function useMockAnalytics(filters: Filters) {
  const rng = useMemo(
    () => createRng((filters.q?.length || 1) * 97),
    [filters]
  );

  // 30 ngày gần nhất (định dạng ngày theo UTC để ổn định giữa server và client)
  const days = useMemo(() => {
    const arr: { d: string; posts: number; views: number; applies: number }[] =
      [];
    const basePosts = 46000 + Math.floor(rng() * 7000);
    for (let i = 0; i < 30; i++) {
      const trend = Math.sin((i / 30) * Math.PI * 2) * 2000 + i * 180;
      const noise = (rng() - 0.5) * 1500;
      const posts = Math.max(30000, Math.round(basePosts + trend + noise));
      const views = posts * (4 + Math.round(rng() * 2));
      const applies = Math.round(posts * (0.62 + rng() * 0.18));
      const ts = Date.now() - (29 - i) * DAY;
      arr.push({ d: formatDDMMUTC(ts), posts, views, applies });
    }
    return arr;
  }, [rng]);

  const kpis = useMemo(() => {
    const last = days[days.length - 1];
    const prev = days[days.length - 7];
    const delta = (now: number, before: number) =>
      Math.round(((now - before) / before) * 1000) / 10;
    return [
      {
        title: "Việc làm mới 24h",
        value: Math.round(last.posts / 90),
        delta: delta(last.posts, prev.posts),
        icon: <TrendingUp className="h-5 w-5" />,
        trend: days.slice(-6).map((d) => d.posts / 90),
      },
      {
        title: "Đang tuyển",
        value: Math.round(last.posts),
        delta: delta(last.posts, prev.posts),
        icon: <BriefcaseBusiness className="h-5 w-5" />,
        trend: days.slice(-6).map((d) => d.posts),
      },
      {
        title: "Công ty hoạt động",
        value: 16000 + Math.round(rng() * 1500),
        delta: Math.round((0.5 + rng() * 3) * 10) / 10,
        icon: <Building2 className="h-5 w-5" />,
        trend: days.slice(-6).map((d) => 15000 + (d.posts % 800)),
      },
      {
        title: "Ứng viên trực tuyến",
        value: 110000 + Math.round(rng() * 20000),
        delta: 5 + Math.round(rng() * 5),
        icon: <Users2 className="h-5 w-5" />,
        trend: days.slice(-6).map((d) => d.views / 2),
      },
    ];
  }, [days, rng]);

  const bySectors = useMemo(() => {
    const sectors = [
      "Kinh doanh",
      "Hành chính",
      "Marketing",
      "Tư vấn",
      "Dịch vụ KH",
      "CNTT",
      "Tài chính",
    ];
    return sectors.map((name) => {
      const base = 1800 + Math.round(rng() * 4200);
      const junior = base + Math.round(rng() * 1200);
      const mid = Math.round(junior * (0.8 + rng() * 0.3));
      const senior = Math.round(mid * (0.45 + rng() * 0.2));
      return { name, junior, mid, senior };
    });
  }, [rng]);

  const jobTypes = useMemo(() => {
    const a = 50 + Math.round(rng() * 20);
    const b = 10 + Math.round(rng() * 15);
    const c = 8 + Math.round(rng() * 12);
    const d = clamp(100 - a - b - c, 5, 30);
    return [
      { name: "Full-time", value: a },
      { name: "Part-time", value: b },
      { name: "Hợp đồng", value: c },
      { name: "Thực tập", value: d },
    ];
  }, [rng]);

  const topCompanies = useMemo(() => {
    const names = [
      "BlueBuilding",
      "Vietnix",
      "PalFish VN",
      "Sun Asterisk",
      "BaseVN",
      "GHTK",
      "Ahamove",
      "VNG",
    ];
    return names.slice(0, 6).map((name) => ({
      name,
      open: 40 + Math.round(rng() * 160),
      city: ["Hà Nội", "TP.HCM", "Đà Nẵng"][Math.floor(rng() * 3)],
      fill: 0.3 + rng() * 0.6,
    }));
  }, [rng]);

  const jobs = useMemo(() => {
    const titles = [
      "Kế toán tổng hợp",
      "WordPress Developer",
      "Sales Executive",
      "Customer Success",
      "Product Manager (Junior)",
      "Data Analyst",
      "HR Generalist",
    ];
    const companies = [
      "BlueBuilding JSC",
      "Vietnix",
      "PalFish VN",
      "Sun Asterisk",
      "Base VN",
      "VNG",
    ];
    const locations = ["Hà Nội", "TP.HCM", "Đà Nẵng"];
    const tags = [
      ["Kế toán", "Excel", "ERP"],
      ["PHP", "React", "SEO"],
      ["Sales", "CRM"],
      ["Support", "SaaS"],
      ["Agile", "Backlog", "Analytics"],
      ["SQL", "BI"],
      ["Recruiting", "Onboarding"],
    ];
    return Array.from({ length: 6 }).map((_, i) => ({
      logo: titles[i].slice(0, 2).toUpperCase(),
      title: titles[i % titles.length],
      salary: `${12 + Math.round(rng() * 25)}–${25 + Math.round(rng() * 30)}tr`,
      company: companies[i % companies.length],
      location: locations[Math.floor(rng() * locations.length)],
      tags: tags[i % tags.length],
    }));
  }, [rng]);

  const heat = useMemo(() => {
    const hours = Array.from({ length: 24 }, (_, h) => h);
    const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
    return days.map((d, di) => ({
      d,
      values: hours.map((h) =>
        Math.round(
          (55 + 45 * Math.sin((h / 24) * Math.PI * 2 + di)) *
            (0.7 + 0.3 * rng())
        )
      ),
    }));
  }, [rng]);

  return { days, kpis, bySectors, jobTypes, topCompanies, jobs, heat };
}

// ===================== UI HELPERS =====================
function Sparkline({ data }: { data: number[] }) {
  const isClient = useIsClient();
  const points = (Array.isArray(data) ? data : []).map((v, i) => ({
    x: i + 1,
    y: coerceNumber(v, 0),
  }));
  const [c1] = tone(0);
  return (
    <div className="h-8 w-28">
      {isClient ? (
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <AreaChart
            data={points}
            margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
          >
            <Area
              type="monotone"
              dataKey="y"
              stroke={c1}
              fill={`${c1}33`}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-full w-full animate-pulse rounded bg-slate-100" />
      )}
    </div>
  );
}

// ✅ ClientOnly: đảm bảo phần phụ thuộc client (kể cả dữ liệu dựa vào thời gian) không SSR để tránh mismatch
function ClientOnly({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const ready = useIsClient();
  return ready ? <>{children}</> : <>{fallback ?? null}</>;
}

function KPIItem({ title, value, delta, icon, trend }: any) {
  // ✅ Thiết kế lại KPI cho nền trắng
  const v = coerceNumber(value, 0);
  const d = coerceNumber(delta, 0);
  const positive = d >= 0;
  const avg =
    Array.isArray(trend) && trend.length > 0
      ? Math.round(
          trend.reduce((a: number, b: number) => a + coerceNumber(b, 0), 0) /
            trend.length
        )
      : 0;
  const [c1, c2] = tone(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -2 }}
    >
      <Card
        className={`group relative overflow-hidden rounded-2xl border ${palette.cardBorder} ${palette.cardBg} ${palette.text} shadow-sm`}
      >
        {/* Overlay rất nhẹ để hợp nền sáng */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(800px_200px_at_top,black,transparent)]"
          style={overlayStyle(1)}
        />
        <CardBody className="relative p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="grid h-11 w-11 place-content-center rounded-xl text-white ring-1 ring-white/10"
                style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
              >
                {icon}
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-600">
                  {title}
                </div>
                <div
                  className="mt-1 text-3xl font-semibold tracking-tight"
                  suppressHydrationWarning
                >
                  {formatNumber(v)}
                </div>
              </div>
            </div>
            <Chip
              size="sm"
              className={`shrink-0 ${positive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}
            >
              {positive ? "+" : ""}
              {Math.abs(d).toFixed(1)}%
            </Chip>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              {positive ? (
                <ArrowUpRight className="h-4 w-4 text-emerald-600" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-rose-600" />
              )}
              <span>{positive ? "Tăng" : "Giảm"} so với tuần trước</span>
              <span className="mx-1">•</span>
              <span>
                Tr.bình:{" "}
                <b
                  className="text-slate-900"
                  suppressHydrationWarning
                >
                  {formatNumber(avg)}
                </b>
              </span>
            </div>
            <Sparkline data={Array.isArray(trend) ? trend : []} />
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
}

// ===================== NAVIGATION =====================
function Sidebar({ open }: { open: boolean }) {
  const item = (Icon: any, label: string, i: number) => {
    const [c1, c2] = tone(i);
    return (
      <button className="group flex items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-slate-50">
        <div
          className="grid h-7 w-7 place-content-center rounded-lg"
          style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
        >
          <Icon className="h-4 w-4 text-white" />
        </div>
        <span className="hidden text-slate-700 group-hover:text-slate-900 md:inline">
          {label}
        </span>
      </button>
    );
  };
  return (
    <aside
      className={`relative rounded-2xl border ${palette.cardBorder} ${palette.cardBg} p-3 md:p-4 ${open ? "block" : "hidden md:block"}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={overlayStyle(2)}
      />
      <div className="relative flex items-center gap-2 px-2 py-2">
        <div
          className="grid h-8 w-8 place-content-center rounded-xl"
          style={{
            background: `linear-gradient(135deg, ${BRIGHT.cyan}, ${BRIGHT.violet})`,
          }}
        >
          <LayoutDashboard className="h-5 w-5 text-white" />
        </div>
        <span className="hidden font-semibold text-slate-800 md:inline">
          Job Analytics
        </span>
      </div>
      <Divider className="relative my-3 bg-slate-200" />
      <nav className="relative space-y-1">
        {item(LayoutDashboard, "Tổng quan", 0)}
        {item(LineChartIcon, "Phân tích", 1)}
        {item(BriefcaseBusiness, "Tin tuyển dụng", 2)}
        {item(Settings, "Cài đặt", 3)}
      </nav>
    </aside>
  );
}

// ===================== FILTERS =====================
function FiltersBar({ onApply }: { onApply: (f: Filters) => void }) {
  const [q, setQ] = useState("");
  const [sector, setSector] = useState("all");
  const [city, setCity] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
      <div className="xl:col-span-2">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          startContent={<Search className="h-4 w-4 text-slate-500" />}
          endContent={
            <Button
              size="sm"
              className="rounded-xl text-white"
              style={{
                background: `linear-gradient(135deg, ${BRIGHT.cyan}, ${BRIGHT.violet})`,
              }}
              onPress={() => onApply({ q, sector, city, from, to })}
            >
              Lọc
            </Button>
          }
          radius="lg"
          placeholder="Tìm kiếm: vị trí, kỹ năng, công ty…"
          className="w-full border border-slate-200 bg-white text-slate-900"
        />
      </div>
      <Select
        defaultValue="all"
        onValueChange={(v) => setSector(v)}
      >
        <SelectTrigger className="h-10 w-full rounded-xl border border-slate-200 bg-white text-slate-900">
          <SelectValue placeholder="Ngành" />
        </SelectTrigger>
        <SelectContent className="border border-slate-200 bg-white text-slate-900">
          <SelectItem value="all">Tất cả ngành</SelectItem>
          <SelectItem value="sales">Kinh doanh</SelectItem>
          <SelectItem value="marketing">Marketing</SelectItem>
          <SelectItem value="admin">Hành chính</SelectItem>
        </SelectContent>
      </Select>
      <Select
        defaultValue="all"
        onValueChange={(v) => setCity(v)}
      >
        <SelectTrigger className="h-10 w-full rounded-xl border border-slate-200 bg-white text-slate-900">
          <SelectValue placeholder="Khu vực" />
        </SelectTrigger>
        <SelectContent className="border border-slate-200 bg-white text-slate-900">
          <SelectItem value="all">Tất cả</SelectItem>
          <SelectItem value="hn">Hà Nội</SelectItem>
          <SelectItem value="hcm">TP.HCM</SelectItem>
          <SelectItem value="dn">Đà Nẵng</SelectItem>
        </SelectContent>
      </Select>
      <div className="grid grid-cols-2 gap-3">
        <Input
          type="date"
          radius="lg"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="w-full border border-slate-200 bg-white text-slate-900"
        />
        <Input
          type="date"
          radius="lg"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="w-full border border-slate-200 bg-white text-slate-900"
        />
      </div>
    </div>
  );
}

// ===================== CONTENT CARDS =====================
function JobsPanel({ jobs }: { jobs: any[] }) {
  return (
    <Card
      className={`relative isolate h-full overflow-hidden rounded-2xl border ${palette.cardBorder} ${palette.cardBg} shadow-sm`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={overlayStyle(4)}
      />
      <CardBody className="relative p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className={`${palette.text} text-lg font-semibold`}>
            Việc làm mới nhất
          </h3>
          <div className="flex items-center gap-2 text-slate-600">
            <MapPin className="h-4 w-4 text-slate-500" /> Việt Nam
          </div>
        </div>
        <Separator className="mb-4 bg-slate-200" />
        <Tabs
          aria-label="tabs"
          className="mb-4"
          variant="underlined"
          color="primary"
        >
          <Tab
            key="hot"
            title={
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-rose-500" /> Nổi bật
              </div>
            }
          >
            <JobsList data={jobs.slice(0, 3)} />
          </Tab>
          <Tab
            key="all"
            title="Tất cả"
          >
            <JobsList data={jobs} />
          </Tab>
        </Tabs>
      </CardBody>
    </Card>
  );
}

function JobsList({ data }: { data: any[] }) {
  return (
    <ul className="space-y-4">
      {data.map((j, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.04 * i }}
          className="flex items-start gap-3 rounded-xl p-3 hover:bg-slate-50"
        >
          <Avatar
            name={j.logo}
            className="shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <div className="truncate font-medium text-slate-900">
                {j.title}
              </div>
              <Chip
                className="text-white"
                style={{
                  background: `linear-gradient(135deg, ${BRIGHT.cyan}, ${BRIGHT.violet})`,
                }}
              >
                {j.salary}
              </Chip>
            </div>
            <div className="truncate text-sm text-slate-600">{j.company}</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {j.tags.map((t: string, ti: number) => (
                <Chip
                  key={ti}
                  size="sm"
                  className="text-white"
                  style={{
                    background: `linear-gradient(135deg, ${BRIGHT.sky}, ${BRIGHT.blue})`,
                  }}
                >
                  {t}
                </Chip>
              ))}
            </div>
            <div className="mt-1 text-xs text-slate-500">{j.location}</div>
          </div>
          <Button
            size="sm"
            variant="flat"
            className="rounded-xl text-white"
            style={{
              background: `linear-gradient(135deg, ${BRIGHT.emerald}, ${BRIGHT.cyan})`,
            }}
          >
            Ứng tuyển <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </motion.li>
      ))}
    </ul>
  );
}

function OverviewChart({ days }: { days: any[] }) {
  const isClient = useIsClient();
  const [c1, c2] = tone(0);
  const c3 = BRIGHT.emerald;
  return (
    <Card
      className={`relative isolate h-full overflow-hidden rounded-2xl border ${palette.cardBorder} ${palette.cardBg} ${palette.text} shadow-sm`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={overlayStyle(0)}
      />
      <CardBody className="relative p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Tổng quan lưu lượng</h3>
          <Chip
            size="sm"
            className="text-white"
            style={{
              background: `linear-gradient(135deg, ${BRIGHT.cyan}, ${BRIGHT.violet})`,
            }}
          >
            <Clock3 className="mr-1 h-4 w-4" /> 30 ngày
          </Chip>
        </div>
        <div className="h-[240px] sm:h-[280px] md:h-[320px] xl:h-[360px]">
          {isClient ? (
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <AreaChart
                data={days}
                margin={{ left: 10, right: 10, top: 5, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(2,6,23,0.08)"
                />
                <XAxis
                  dataKey="d"
                  tick={{ fill: "#334155" }}
                  tickLine={false}
                  axisLine={{ stroke: "rgba(2,6,23,0.12)" }}
                />
                <YAxis
                  tick={{ fill: "#334155" }}
                  width={70}
                  tickFormatter={(v) => formatNumber(v)}
                  tickLine={false}
                  axisLine={{ stroke: "rgba(2,6,23,0.12)" }}
                />
                <RCTooltip
                  contentStyle={{
                    background: "#FFFFFF",
                    border: `1px solid ${c1}66`,
                    borderRadius: 12,
                  }}
                  labelStyle={{ color: "#0F172A" }}
                  formatter={(v: number) => formatNumber(v)}
                />
                <ReferenceLine
                  y={52000}
                  stroke="#94A3B8"
                  strokeDasharray="5 5"
                />
                <Area
                  type="monotone"
                  dataKey="posts"
                  stroke={c1}
                  fill={`${c1}33`}
                  strokeWidth={3}
                  name="Bài đăng"
                />
                <Area
                  type="monotone"
                  dataKey="applies"
                  stroke={c3}
                  fill={`${c3}33`}
                  strokeWidth={2}
                  name="Ứng tuyển"
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke={c2}
                  fill={`${c2}2D`}
                  strokeWidth={2}
                  name="Lượt xem"
                />
                <Brush
                  dataKey="d"
                  height={16}
                  travellerWidth={10}
                  stroke={c1}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full animate-pulse rounded-xl bg-slate-100" />
          )}
        </div>
      </CardBody>
    </Card>
  );
}

function SectorStacked({ data }: { data: any[] }) {
  const isClient = useIsClient();
  const [c1, c2] = tone(3);
  return (
    <Card
      className={`relative isolate h-full overflow-hidden rounded-2xl border ${palette.cardBorder} ${palette.cardBg} ${palette.text} shadow-sm`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={overlayStyle(3)}
      />
      <CardBody className="relative p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">
            Nhu cầu theo ngành & cấp bậc
          </h3>
          <Chip
            size="sm"
            className="text-white"
            style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
          >
            Stacked
          </Chip>
        </div>
        <div className="h-[220px] sm:h-[260px] md:h-[300px]">
          {isClient ? (
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={data}
                barGap={6}
                margin={{ left: 0, right: 8 }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="rgba(2,6,23,0.08)"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#334155" }}
                  tickLine={false}
                  axisLine={{ stroke: "rgba(2,6,23,0.12)" }}
                />
                <YAxis
                  tick={{ fill: "#334155" }}
                  tickFormatter={(v) => formatNumber(v)}
                  tickLine={false}
                  axisLine={{ stroke: "rgba(2,6,23,0.12)" }}
                />
                <RCTooltip
                  contentStyle={{
                    background: "#FFFFFF",
                    border: `1px solid ${c1}66`,
                    borderRadius: 12,
                  }}
                  labelStyle={{ color: "#0F172A" }}
                  formatter={(v: number) => formatNumber(v)}
                />
                <Legend wrapperStyle={{ color: "#334155" }} />
                <Bar
                  dataKey="junior"
                  stackId="a"
                  name="Junior"
                  fill={c1}
                  radius={[10, 10, 0, 0]}
                />
                <Bar
                  dataKey="mid"
                  stackId="a"
                  name="Mid"
                  fill="#34D399"
                  radius={[10, 10, 0, 0]}
                />
                <Bar
                  dataKey="senior"
                  stackId="a"
                  name="Senior"
                  fill={c2}
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full animate-pulse rounded-xl bg-slate-100" />
          )}
        </div>
      </CardBody>
    </Card>
  );
}

function JobTypeDonut({ data }: { data: any[] }) {
  const isClient = useIsClient();
  const total = data.reduce((a: number, b: any) => a + b.value, 0);
  const COLORS = [
    BRIGHT.cyan,
    BRIGHT.sky,
    BRIGHT.blue,
    BRIGHT.violet,
    BRIGHT.pink,
    BRIGHT.rose,
    BRIGHT.amber,
    BRIGHT.lime,
  ];
  return (
    <Card
      className={`relative isolate h-full overflow-hidden rounded-2xl border ${palette.cardBorder} ${palette.cardBg} ${palette.text} shadow-sm`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={overlayStyle(5)}
      />
      <CardBody className="relative p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Cơ cấu loại công việc</h3>
          <Chip
            size="sm"
            className="text-white"
            style={{
              background: `linear-gradient(135deg, ${BRIGHT.cyan}, ${BRIGHT.violet})`,
            }}
          >
            {total}%
          </Chip>
        </div>
        <div className="h-[220px] sm:h-[240px]">
          {isClient ? (
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                  nameKey="name"
                  strokeWidth={3}
                  paddingAngle={2}
                >
                  {data.map((e: any, i: number) => (
                    <Cell
                      key={i}
                      fill={COLORS[i % COLORS.length]}
                    />
                  ))}
                </Pie>
                <RCTooltip
                  formatter={(v: number) => `${v}%`}
                  contentStyle={{
                    background: "#FFFFFF",
                    border: `1px solid ${BRIGHT.cyan}66`,
                    borderRadius: 12,
                  }}
                  labelStyle={{ color: "#0F172A" }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full animate-pulse rounded-xl bg-slate-100" />
          )}
        </div>
      </CardBody>
    </Card>
  );
}

function CompaniesTable({ rows }: { rows: any[] }) {
  const [c1, c2] = tone(6);
  return (
    <Card
      className={`relative isolate h-full overflow-hidden rounded-2xl border ${palette.cardBorder} ${palette.cardBg} ${palette.text} shadow-sm`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={overlayStyle(6)}
      />
      <CardBody className="relative p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Top công ty đang tuyển</h3>
          <Chip
            size="sm"
            className="text-white"
            style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
          >
            Theo số tin
          </Chip>
        </div>
        <div className="overflow-x-auto">
          <Table
            aria-label="companies"
            isHeaderSticky={false}
            className="min-w-[560px] text-slate-900"
          >
            <TableHeader>
              <TableColumn>CÔNG TY</TableColumn>
              <TableColumn>THÀNH PHỐ</TableColumn>
              <TableColumn>ĐANG MỞ</TableColumn>
              <TableColumn>TỶ LỆ LẤP ĐẦY</TableColumn>
            </TableHeader>
            <TableBody>
              {rows.map((c: any, i: number) => (
                <TableRow key={i}>
                  <TableCell className="whitespace-nowrap font-medium">
                    {c.name}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{c.city}</TableCell>
                  <TableCell>{c.open}</TableCell>
                  <TableCell>
                    <Progress
                      aria-label="fill"
                      value={Math.round(c.fill * 100)}
                      className="max-w-[180px]"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardBody>
    </Card>
  );
}

function Funnel() {
  const steps = [
    { name: "Xem tin", v: 420_000 },
    { name: "Bấm ứng tuyển", v: 95_300 },
    { name: "Gửi CV", v: 61_200 },
    { name: "Phỏng vấn", v: 14_700 },
    { name: "Offer", v: 5_600 },
  ];
  const max = steps[0].v;
  const COLORS = [
    BRIGHT.cyan,
    BRIGHT.sky,
    BRIGHT.blue,
    BRIGHT.violet,
    BRIGHT.pink,
    BRIGHT.rose,
    BRIGHT.amber,
    BRIGHT.lime,
    BRIGHT.emerald,
  ];
  return (
    <Card
      className={`relative isolate h-full overflow-hidden rounded-2xl border ${palette.cardBorder} ${palette.cardBg} ${palette.text} shadow-sm`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={overlayStyle(2)}
      />
      <CardBody className="relative p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Funnel tuyển dụng</h3>
          <Chip
            className="text-white"
            size="sm"
            style={{
              background: `linear-gradient(135deg, ${BRIGHT.emerald}, ${BRIGHT.cyan})`,
            }}
          >
            Chất lượng
          </Chip>
        </div>
        <div className="space-y-3">
          {steps.map((s, i) => {
            const pct = Math.round((s.v / max) * 1000) / 10;
            const c1 = COLORS[i % COLORS.length];
            const c2 = COLORS[(i + 1) % COLORS.length];
            return (
              <div key={i}>
                <div className="mb-1 flex justify-between text-sm text-slate-700">
                  <span>{s.name}</span>
                  <span>{formatNumber(s.v)}</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-xl bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    className="h-full"
                    style={{
                      background: `linear-gradient(90deg, ${c1}, ${c2})`,
                      boxShadow: `0 0 6px ${c1}55, 0 0 12px ${c2}44`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}

// ===================== PAGE =====================
export default function DashboardPage() {
  const [filters, setFilters] = useState<Filters>({});
  const [open, setOpen] = useState(false);
  const { days, kpis, bySectors, jobTypes, topCompanies, jobs, heat } =
    useMockAnalytics(filters);
  const today = formatDateUTCFull();

  return (
    <div
      className={`relative min-h-screen bg-gradient-to-br md:min-h-dvh ${palette.bgGradFrom} ${palette.bgGradVia} ${palette.bgGradTo} p-3 sm:p-4 lg:p-6 ${palette.text}`}
    >
      {/* Overlay nền toàn trang rất nhẹ để hợp bg-white */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={overlayStyle(8)}
      />

      <div className="relative mx-auto w-full max-w-screen-2xl">
        {/* Shell: Sidebar + Content */}
        <div className="grid grid-cols-12 gap-4">
          {/* Sidebar (col-span responsive) */}
          <div className="col-span-12 md:col-span-3 xl:col-span-2">
            <Sidebar open={open} />
          </div>

          {/* Content */}
          <main className="col-span-12 space-y-5 md:col-span-9 xl:col-span-10">
            {/* Header area */}
            <div
              className={`relative rounded-2xl border ${palette.cardBorder} ${palette.cardBg} flex flex-wrap items-end justify-between gap-3 p-4 sm:p-5`}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
                style={overlayStyle(5)}
              />
              <div className="relative">
                <p className="text-xs uppercase tracking-wider text-slate-600 sm:text-sm">
                  Bản điều khiển
                </p>
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Thị trường việc làm{" "}
                  <span
                    className="text-sky-600"
                    suppressHydrationWarning
                  >
                    {today}
                  </span>
                </h1>
              </div>
              <div className="relative flex flex-wrap gap-2">
                <Chip
                  className="text-white"
                  style={{
                    background: `linear-gradient(135deg, ${BRIGHT.emerald}, ${BRIGHT.cyan})`,
                  }}
                >
                  Realtime
                </Chip>
                <Chip
                  className="text-white"
                  style={{
                    background: `linear-gradient(135deg, ${BRIGHT.violet}, ${BRIGHT.pink})`,
                  }}
                >
                  Mock data
                </Chip>
              </div>
            </div>

            {/* Filters */}
            <Card
              className={`relative rounded-2xl border ${palette.cardBorder} ${palette.cardBg}`}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
                style={overlayStyle(4)}
              />
              <CardBody className="relative">
                <FiltersBar onApply={setFilters} />
              </CardBody>
            </Card>

            {/* KPIs */}
            <ClientOnly
              fallback={
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-[110px] animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
                    />
                  ))}
                </div>
              }
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                {kpis.map((s: any) => (
                  <KPIItem
                    key={s.title}
                    {...s}
                  />
                ))}
              </div>
            </ClientOnly>

            {/* Row 1: Overview + Jobs */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 xl:col-span-8">
                <OverviewChart days={days} />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <JobsPanel jobs={jobs} />
              </div>
            </div>

            {/* Row 2: Sector + Donut */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 lg:col-span-7">
                <SectorStacked data={bySectors} />
              </div>
              <div className="col-span-12 lg:col-span-5">
                <JobTypeDonut data={jobTypes} />
              </div>
            </div>

            {/* Row 3: Companies + Heatmap */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 xl:col-span-7">
                <CompaniesTable rows={topCompanies} />
              </div>
              <div className="col-span-12 xl:col-span-5">
                <Funnel />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
