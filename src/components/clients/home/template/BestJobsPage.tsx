"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Divider, Tooltip } from "@heroui/react";
import {
  MapPin,
  ShieldCheck,
  Building2,
  DollarSign,
  Users,
  Award,
  Briefcase,
  Clock,
  Bookmark,
  Bell,
  Send,
  Layers,
  SlidersHorizontal,
  Sparkles,
  ChevronRight,
  X,
  Terminal,
  Palette,
  PartyPopper,
} from "lucide-react";

// =============================================================
// BestJobsPage — redesigned layout & visual system
// - Calm neutral base, rich accent (indigo)
// - Sticky filter sidebar + spacious content
// - Accessible typography scale, clear iconography
// - Micro‑interactions via motion/react
// =============================================================

// ---- Mock data ----
const JOBS = [
  {
    id: 1,
    logo: "C",
    company: "Công ty TNHH Vietnam Concentrix Services",
    title:
      "Nhân Viên Chăm Sóc Khách Hàng - Tiếng Nhật N1/N2/QJTest - Thu nhập 22-23.2 triệu",
    salary: "22 - 23.2 triệu",
    location: "Hồ Chí Minh",
    badges: ["Tư vấn", "CSKH"],
    highlight: true,
    type: "Full-time",
    applicants: 32,
    seniority: "Junior",
  },
  {
    id: 2,
    logo: "S",
    company: "CÔNG TY CỔ PHẦN DỊCH VỤ TỔNG HỢP SAVICO",
    title:
      "Nhân Viên Kinh Doanh/ Tư Vấn Bán Hàng Showroom Ô Tô Lynk&Co - Geely",
    salary: "8 - 20 triệu",
    location: "Hồ Chí Minh & 7 nơi khác",
    badges: ["Sales", "Auto"],
    type: "Full-time",
    applicants: 12,
    seniority: "Any",
  },
  {
    id: 3,
    logo: "C",
    company: "Công ty TNHH Vietnam Concentrix Services",
    title:
      "Nhân Viên Hỗ Trợ Khách Hàng Ngân Hàng Sau Vay - Thu Nhập Đến 28 Triệu",
    salary: "Tới 28 triệu",
    location: "Hồ Chí Minh",
    badges: ["Banking", "Support"],
    highlight: true,
    type: "Full-time",
    applicants: 20,
    seniority: "Junior",
  },
  {
    id: 4,
    logo: "V",
    company: "Công ty TNHH PHÁT TRIỂN NHÀ VẠN PHÚC",
    title: "Nhân Viên Kinh Doanh/Sales/Tư Vấn (Không Yêu Cầu Kinh Nghiệm)",
    salary: "10 - 100 triệu",
    location: "Hồ Chí Minh, Bình Dương",
    badges: ["BĐS", "Tư vấn"],
    type: "Contract",
    applicants: 54,
    seniority: "Fresher",
  },
  {
    id: 5,
    logo: "AG",
    company: "ANNAM GOURMET",
    title: "Nhân Viên Bán Hàng (Seller)",
    salary: "Tới 6.5 triệu",
    location: "Hồ Chí Minh, Hà Nội",
    badges: ["Retail"],
    pro: true,
    type: "Part-time",
    applicants: 9,
    seniority: "Any",
  },
  {
    id: 6,
    logo: "HV",
    company: "Công ty TNHH HVNet",
    title: "Performance Marketing Executive (Kinh Nghiệm Chạy Ads 1 Năm)",
    salary: "Thoả thuận",
    location: "Hồ Chí Minh",
    badges: ["Marketing"],
    type: "Full-time",
    applicants: 18,
    seniority: "Mid",
  },
];

const AREAS: { label: string; icon?: React.ElementType }[] = [
  { label: "Thành phố Hồ Chí Minh", icon: MapPin },
  { label: "Quận 1", icon: Layers },
  { label: "Quận 2", icon: Layers },
  { label: "Quận 3", icon: Layers },
  { label: "Quận 4", icon: Layers },
  { label: "Quận 5", icon: Layers },
  { label: "Quận 6", icon: Layers },
  { label: "Quận 7", icon: Layers },
];

// ---- UI atoms ----
const Logo = ({ text }: { text: string }) => (
  <div className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-50 to-slate-100 font-semibold text-indigo-700 ring-1 ring-indigo-100">
    {text}
  </div>
);

const ChipBtn = ({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) => (
  <button
    onClick={onClick}
    className={[
      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-all",
      active
        ? "border-indigo-600 bg-indigo-600 text-white shadow"
        : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300/70",
    ].join(" ")}
  >
    {children}
  </button>
);

const Stat = ({
  icon: Icon,
  text,
}: {
  icon: React.ElementType;
  text: string;
}) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700">
    <Icon className="size-3" /> {text}
  </span>
);

// ---- SLOGAN variants ----

type SloganStyle = "neon" | "minimal" | "youth";

function StyleChip({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs",
        active
          ? "border-slate-900 bg-slate-900 text-white"
          : "border-slate-300 bg-white text-slate-700 hover:border-slate-400",
      ].join(" ")}
      aria-pressed={active}
    >
      <Icon className="size-3.5" /> {label}
    </button>
  );
}

function Slogan({ style }: { style: SloganStyle }) {
  if (style === "neon") {
    return (
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b1020] to-[#111827] p-[1px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
      >
        <div className="relative rounded-2xl bg-[#0b1020] px-6 py-5">
          {/* glow orbs */}
          <div className="pointer-events-none absolute -left-14 -top-8 size-40 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 bottom-0 size-32 rounded-full bg-fuchsia-500/20 blur-3xl" />

          <div className="flex items-center gap-2 text-[11px] font-medium text-cyan-300/90">
            <Terminal className="size-4" /> Chế độ NEON
          </div>
          <h1 className="mt-1 bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-blue-300 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent drop-shadow-[0_0_12px_rgba(34,211,238,0.35)] md:text-3xl">
            Thắp sáng hành trình&nbsp;sự&nbsp;nghiệp của bạn
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Việc làm chất — phát hiện nhanh, lọc chính xác, ứng tuyển gọn.
          </p>
        </div>
      </motion.div>
    );
  }

  if (style === "minimal") {
    return (
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6"
      >
        <div className="text-[11px] font-medium text-slate-500">Slogan</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
          Tìm đúng việc. Sống đúng nhịp.
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Cơ hội rõ ràng, trải nghiệm tối giản — tập trung vào điều quan trọng.
        </p>
      </motion.div>
    );
  }

  // youth energetic
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 p-[1px] shadow-[0_10px_40px_-10px_rgba(244,114,182,0.5)]"
    >
      <div className="relative rounded-2xl bg-white/80 px-6 py-5 backdrop-blur-xl">
        <div className="pointer-events-none absolute -left-8 -top-8 size-24 rounded-full bg-pink-400/40 blur-2xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 size-28 rounded-full bg-yellow-300/40 blur-2xl" />
        <div className="flex items-center gap-2 text-[11px] font-medium text-pink-700">
          <PartyPopper className="size-4" /> Năng lượng trẻ
        </div>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
          Cất cánh sự nghiệp,{" "}
          <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-orange-500 bg-clip-text text-transparent">
            bứt phá hôm nay
          </span>
          !
        </h1>
        <p className="mt-1 text-sm text-slate-700">
          Gợi ý thông minh • Trải nghiệm mượt • Cảm hứng mỗi ngày.
        </p>
      </div>
    </motion.div>
  );
}

// ---- Cards ----
function JobCard({ job }: { job: (typeof JOBS)[number] }) {
  // Local subcomponents to keep file scoped
  const Tag = ({ children }: { children: React.ReactNode }) => (
    <span className="inline-flex max-w-[160px] items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
      <span className="truncate">{children}</span>
    </span>
  );

  const ActionIcon = ({
    children,
    label,
  }: {
    children: React.ReactNode;
    label: string;
  }) => (
    <Tooltip content={label}>
      <Button
        aria-label={label}
        size="icon"
        variant="ghost"
        className="rounded-full hover:text-indigo-700"
      >
        {children}
      </Button>
    </Tooltip>
  );

  // Meta chip with truncation (local to card to allow max-width)
  const MetaChip = ({
    icon: Icon,
    text,
  }: {
    icon: React.ElementType;
    text: string;
  }) => (
    <span className="inline-flex max-w-[180px] items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700">
      <Icon className="size-3 shrink-0" />
      <span className="truncate">{text}</span>
    </span>
  );

  // Keep card heights equal + make card compact; handle overflow gracefully
  const [showMore, setShowMore] = React.useState(false);
  const visibleBadges = (job.badges ?? []).slice(0, 2);
  const extraBadgesArr = (job.badges ?? []).slice(2);
  const extraBadges = extraBadgesArr.length;

  const allMeta = [
    { icon: DollarSign, text: job.salary },
    { icon: MapPin, text: job.location },
    { icon: Briefcase, text: job.type },
    { icon: Users, text: `${job.applicants} ứng viên` },
    { icon: Award, text: job.seniority },
  ];
  const visibleMeta = allMeta.slice(0, 3);
  const extraMeta = allMeta.slice(3);

  const overflowCount = extraBadges + extraMeta.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="h-full"
    >
      <Card className="group relative h-full min-h-[180px] overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all hover:shadow-lg">
        <CardContent className="relative p-0">
          <div className="flex items-stretch">
            {/* Accent rail */}
            <div className="w-1 shrink-0 bg-gradient-to-b from-indigo-500 to-sky-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

            {/* Main content block */}
            <div className="flex min-h-[156px] flex-1 p-3">
              <div className="flex w-full items-start gap-3">
                <div className="-mt-0.5 scale-90">
                  <Logo text={job.logo} />
                </div>

                <div className="min-w-0 flex-1">
                  {/* Top row: badges (single line, truncated) */}
                  <div className="flex items-center gap-1.5 overflow-hidden text-[11px]">
                    {job.highlight && (
                      <Badge className="h-5 border-indigo-200 bg-indigo-50 px-2 py-0 text-[11px] leading-none text-indigo-700">
                        <Sparkles className="mr-1 size-3" /> Nổi bật
                      </Badge>
                    )}
                    {job.pro && (
                      <Badge className="h-5 border-amber-200 bg-amber-50 px-2 py-0 text-[11px] leading-none text-amber-700">
                        Pro
                      </Badge>
                    )}
                    {visibleBadges.map((b, i) => (
                      <Tag key={i}>{b}</Tag>
                    ))}
                    {extraBadges > 0 && <Tag>+{extraBadges}</Tag>}
                  </div>

                  {/* Title */}
                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700">
                    {job.title}
                  </h3>

                  {/* Company */}
                  <div className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-slate-500">
                    <Building2 className="size-3" /> {job.company}
                    {job.highlight && (
                      <ShieldCheck className="ml-1 size-3 text-indigo-600" />
                    )}
                  </div>

                  {/* Meta (show first 3 + overflow counter) */}
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-700">
                    {visibleMeta.map((m, i) => (
                      <MetaChip
                        key={i}
                        icon={m.icon}
                        text={m.text}
                      />
                    ))}

                    {overflowCount > 0 && (
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-expanded={showMore}
                        onClick={() => setShowMore(true)}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:border-indigo-300/70"
                      >
                        +{overflowCount} xem thêm
                        <ChevronRight className="size-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right action column (desktop/tablet) */}
            <div className="hidden w-[140px] self-stretch pl-1 pr-3 sm:flex sm:flex-col sm:items-end sm:justify-end">
              {/* Apply button first */}
              <Button className="h-8 whitespace-nowrap rounded-full px-3 text-sm">
                <Send className="mr-1 size-4" /> Ứng tuyển
              </Button>
              {/* Save & Notify below with extra padding and fixed area to keep baselines */}
              <div className="mt-3 flex min-h-10 w-full items-center justify-end gap-2 rounded-xl px-2 py-2">
                <ActionIcon label="Lưu việc làm">
                  <Bookmark className="size-5" />
                </ActionIcon>
                <ActionIcon label="Bật thông báo">
                  <Bell className="size-5" />
                </ActionIcon>
              </div>
            </div>
          </div>

          {/* Floating more panel (does NOT change card height) */}
          <AnimatePresence>
            {showMore && (
              <motion.div
                role="dialog"
                aria-modal="true"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.18 }}
                className="absolute inset-x-3 bottom-3 z-10 rounded-xl border border-slate-200 bg-white p-3 shadow-xl"
              >
                <button
                  aria-label="Đóng"
                  onClick={() => setShowMore(false)}
                  className="absolute right-2 top-2 rounded-full p-1 text-slate-500 hover:bg-slate-100"
                >
                  <X className="size-4" />
                </button>

                {extraBadges > 0 && (
                  <div className="mb-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                    {extraBadgesArr.map((b, i) => (
                      <Tag key={i}>{b}</Tag>
                    ))}
                  </div>
                )}
                {extraMeta.length > 0 && (
                  <div className="flex max-h-44 flex-wrap items-center gap-2 overflow-auto text-xs text-slate-700">
                    {extraMeta.map((m, i) => (
                      <MetaChip
                        key={i}
                        icon={m.icon}
                        text={m.text}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions (mobile) */}
          <div className="flex items-center gap-2 px-3 pb-3 sm:hidden">
            <Button className="h-9 flex-1 rounded-full px-3.5 text-sm">
              <Send className="mr-1 size-4" /> Ứng tuyển
            </Button>
            <ActionIcon label="Lưu việc làm">
              <Bookmark className="size-5" />
            </ActionIcon>
            <ActionIcon label="Bật thông báo">
              <Bell className="size-5" />
            </ActionIcon>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SpotlightCard() {
  const s = JOBS[0];
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-indigo-200/50 bg-gradient-to-br from-indigo-600 via-indigo-500 to-sky-500 p-1 shadow-[0_20px_80px_-20px_rgba(79,70,229,0.55)]">
        <div className="rounded-3xl bg-white/90 p-5 backdrop-blur-xl">
          <div className="flex items-start gap-4">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white font-bold text-indigo-700 ring-2 ring-indigo-200">
              {s.logo}
            </div>
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-2">
                <Badge className="bg-indigo-100 text-indigo-800">
                  Spotlight
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs text-indigo-900/70">
                  <Sparkles className="size-3" /> Phù hợp cao
                </span>
              </div>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-slate-900">
                {s.title}
              </h2>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-700">
                <Stat
                  icon={DollarSign}
                  text={s.salary}
                />
                <Stat
                  icon={MapPin}
                  text={s.location}
                />
                <Stat
                  icon={Briefcase}
                  text="Full-time"
                />
                <Stat
                  icon={Clock}
                  text="Giờ hành chính"
                />
              </div>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <Button
                variant="outline"
                className="h-9 rounded-full px-4"
              >
                <Bookmark className="mr-1 size-4" /> Lưu
              </Button>
              <Button className="h-9 rounded-full px-5">
                <Send className="mr-1 size-4" /> Ứng tuyển ngay
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ---- Sidebar Filters ----
function SidebarFilters({
  currentArea,
  onPick,
}: {
  currentArea: string;
  onPick: (label: string) => void;
}) {
  const [types, setTypes] = React.useState<string[]>([
    "Full-time",
    "Part-time",
    "Contract",
  ]);

  return (
    <div className="sticky top-20 space-y-4">
      <Card className="rounded-2xl border border-slate-200 bg-white">
        <CardContent className="p-4">
          <div className="mb-2 flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-900">Bộ lọc</h3>
          </div>
          <Divider className="my-3" />

          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-500">Khu vực</div>
            <div className="flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <ChipBtn
                  key={a.label}
                  active={a.label === currentArea}
                  onClick={() => onPick(a.label)}
                >
                  {a.icon ? <a.icon className="mr-1 size-4" /> : null}
                  {a.label}
                </ChipBtn>
              ))}
            </div>
          </div>

          <Divider className="my-4" />

          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-500">Hình thức</div>
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <ChipBtn key={t}>{t}</ChipBtn>
              ))}
            </div>
          </div>

          <Divider className="my-4" />

          <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            <p className="mb-1 font-medium text-slate-700">Mẹo tìm nhanh</p>
            <p>
              Dùng từ khóa cụ thể (ví dụ: <strong>"React", "Sales"</strong>) và
              chọn khu vực để lọc chính xác hơn.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---- Page ----
export default function BestJobsPage() {
  const [area, setArea] = React.useState(AREAS[0].label);
  const [sloganStyle, setSloganStyle] = React.useState<SloganStyle>("neon");

  // simple filter — currently no search box, so show all
  const filtered = React.useMemo(() => JOBS, []);

  return (
    <div className="min-h-dvh bg-[radial-gradient(1200px_600px_at_50%_-100px,rgba(79,70,229,0.15),transparent_60%)]">
      {/* Top header */}
      <header className="top-0 z-40 border-b border-white/30 bg-white/60 text-center backdrop-blur-xl supports-[backdrop-filter]:bg-white/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-4">
          {/* Slogan only */}
          <div className="w-full max-w-4xl">
            <Slogan style={sloganStyle} />
          </div>
          {/* Style switcher (subtle, desktop only) */}
          <div
            className="mt-2 hidden items-center gap-2 md:flex"
            aria-label="Đổi phong cách slogan"
          >
            <StyleChip
              icon={Terminal}
              label="Neon"
              active={sloganStyle === "neon"}
              onClick={() => setSloganStyle("neon")}
            />
            <StyleChip
              icon={Palette}
              label="Tối giản"
              active={sloganStyle === "minimal"}
              onClick={() => setSloganStyle("minimal")}
            />
            <StyleChip
              icon={PartyPopper}
              label="Năng lượng"
              active={sloganStyle === "youth"}
              onClick={() => setSloganStyle("youth")}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-10/12 mx-auto grid grid-cols-1 gap-5 px-4 py-5 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <SidebarFilters
            currentArea={area}
            onPick={setArea}
          />
        </aside>

        {/* Content column */}
        <section className="lg:col-span-8 xl:col-span-9">
          {/* Spotlight */}
          <SpotlightCard />

          <Divider className="my-5" />

          {/* Jobs grid */}
          <AnimatePresence initial={false}>
            <motion.div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filtered.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Footer callout */}
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex min-w-0 items-center gap-3">
              <Sparkles className="size-5 shrink-0 text-indigo-600" />
              <p className="truncate text-sm text-slate-700">
                Nhận thông báo việc làm phù hợp mỗi tuần.
              </p>
            </div>
            <Button
              variant="outline"
              className="rounded-full"
            >
              Bật thông báo <ChevronRight className="ml-1 size-4" />
            </Button>
          </div>
        </section>
      </main>

      {/* Minimal footer (no brand) */}
      <footer className="mx-auto max-w-7xl px-4 pb-8 pt-2 text-xs text-slate-500">
        © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
