"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  MapPin,
  Building2,
  DollarSign,
  Briefcase,
  Sparkles,
  SlidersHorizontal,
  Search,
  Clock,
  ShieldCheck,
  Bookmark,
  Send,
  ChevronRight,
  X,
  Layers,
} from "lucide-react";

import { getAccessToken, isAccessTokenExpired, clearTokens } from "@/api/token";

// =============================================================
// Types từ backend recommendation-ai/best
// =============================================================
type AiRecommendationItem = {
  jobPostId: number;
  score: number;
  reasons: string[];
  matchedSignals: string[];
  jobPost: {
    id: number;
    postedDate?: string | Date | null;
    company: {
      id: number;
      name: string;
      logoCompany?: any | null;
      location?: any | null;
    } | null;
    jobDescription: {
      job: {
        nameJob: string | null;
        summaryJob?: string | null;
        salaryFrom?: number | null;
        salaryTo?: number | null;
        currency?: string | null;
        typeJob?: string | null;
        skills?: any | null;
        experienceYearsMin?: number | null;
      } | null;
    } | null;
  } | null;
};

// UI model
type UiJob = {
  id: number; // jobPostId để build URL /jobs/details/{id} & saved/unsave
  logoLetter: string;
  logoUrl?: string | null;
  company: string;
  title: string;
  summary: string;
  salary: string;
  location: string;
  reasons: string[];
  signals: string[];
  score: number;
  type: string;
  postedAtLabel: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

// =============================================================
// Helpers
// =============================================================
const AREAS = [
  { label: "Tất cả khu vực", icon: MapPin },
  { label: "TP Hồ Chí Minh", icon: MapPin },
  { label: "Hà Nội", icon: MapPin },
  { label: "Đà Nẵng", icon: MapPin },
  { label: "Remote", icon: Layers },
];

const PAGE_SIZE_OPTIONS = [5, 6, 8];

const getFirstLetterLogo = (companyName: string) =>
  (companyName?.trim()?.[0] ?? "C").toUpperCase();

const formatSalary = (
  job:
    | NonNullable<
        NonNullable<AiRecommendationItem["jobPost"]>["jobDescription"]
      >["job"]
    | null
) => {
  if (!job) return "Thoả thuận";
  const { salaryFrom, salaryTo, currency } = job;
  if (salaryFrom == null && salaryTo == null) return "Thoả thuận";
  const from = salaryFrom ?? salaryTo ?? 0;
  const to = salaryTo ?? salaryFrom ?? 0;
  if (from === to) {
    return `${from} ${currency ?? ""}`.trim();
  }
  return `${from} - ${to} ${currency ?? ""}`.trim();
};

const extractLocation = (companyLoc: any): string => {
  if (!companyLoc) return "Toàn quốc";
  if (typeof companyLoc === "string") return companyLoc;

  if (Array.isArray(companyLoc)) {
    const first = companyLoc.find((x) => typeof x === "string");
    if (first) return first;
  }

  if (typeof companyLoc === "object") {
    const city =
      (companyLoc.city as string | undefined) ||
      (companyLoc.province as string | undefined) ||
      (companyLoc.name as string | undefined) ||
      (companyLoc.address as string | undefined);
    if (city) return city;
  }
  return "Toàn quốc";
};

const postedLabel = (d?: string | Date | null) => {
  if (!d) return "Mới đăng";
  const date = typeof d === "string" ? new Date(d) : d;
  const diff = (Date.now() - date.getTime()) / 1000;
  const days = Math.floor(diff / 86400);
  if (Number.isNaN(days)) return "Mới đăng";
  if (days <= 0) return "Hôm nay";
  if (days === 1) return "Hôm qua";
  if (days < 7) return `${days} ngày trước`;
  return date.toLocaleDateString("vi-VN");
};

const normalizeText = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function mapAiToUi(r: AiRecommendationItem): UiJob | null {
  const p = r.jobPost;
  const job = p?.jobDescription?.job;
  const company = p?.company;
  if (!p || !job || !company) return null;

  return {
    id: r.jobPostId, // jobPostId dùng cho detail & saved
    logoLetter: getFirstLetterLogo(company.name),
    logoUrl:
      typeof company.logoCompany === "string" ? company.logoCompany : null,
    company: company.name,
    title: job.nameJob ?? "Việc làm chất lượng",
    summary: job.summaryJob ?? "Cơ hội việc làm chất lượng do AI tuyển chọn.",
    salary: formatSalary(job),
    location: extractLocation(company.location),
    reasons: (r.reasons ?? []).slice(0, 3),
    signals: (r.matchedSignals ?? []).slice(0, 5),
    score: r.score,
    type: job.typeJob ?? "Full-time",
    postedAtLabel: postedLabel(p.postedDate),
  };
}

// =============================================================
// UI atoms & components
// =============================================================
const SignalBadge = ({ s }: { s: string }) => (
  <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-700">
    {s}
  </span>
);

type JobSaveProps = {
  isSaved: boolean;
  saving: boolean;
  onToggleSave: (jobPostId: number) => void;
};

function JobCard({
  job,
  isSaved,
  saving,
  onToggleSave,
}: { job: UiJob } & JobSaveProps) {
  const [openReasons, setOpenReasons] = React.useState(false);

  const scorePercent = Math.round(job.score * 100);

  const handleSaveClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleSave(job.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Card className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
        <CardContent className="flex flex-1 flex-col gap-3 p-4 md:p-5">
          {/* Top row */}
          <div className="flex items-start gap-3">
            <div className="relative size-10 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-slate-100 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-100">
              {job.logoUrl ? (
                <Image
                  src={job.logoUrl}
                  alt={job.company}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center">
                  {job.logoLetter}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-1 text-[11px] text-slate-500">
                <Building2 className="mr-0.5 size-3.5" />
                <span className="truncate">{job.company}</span>
                <ShieldCheck className="ml-1 size-3 text-emerald-500" />
              </div>

              <h3 className="line-clamp-2 text-sm font-semibold tracking-tight">
                <Link
                  href={`/jobs/details/${job.id}`}
                  className="text-slate-900 transition-colors hover:text-indigo-700 group-hover:text-indigo-700"
                >
                  {job.title}
                </Link>
              </h3>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                  <Sparkles className="size-3" />
                  Phù hợp ~ {scorePercent}%
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600">
                  <Clock className="size-3" />
                  {job.postedAtLabel}
                </span>
              </div>
            </div>

            {/* Salary block (desktop) */}
            <div className="hidden shrink-0 text-right text-xs md:block">
              <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Mức lương
              </div>
              <div className="text-sm font-semibold text-emerald-600">
                {job.salary}
              </div>
              <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600">
                <Briefcase className="size-3" /> {job.type}
              </div>
            </div>
          </div>

          {/* Summary */}
          <p className="line-clamp-2 text-xs text-slate-600">{job.summary}</p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5">
              <DollarSign className="size-3" /> {job.salary}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5">
              <MapPin className="size-3" /> {job.location}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5">
              <Briefcase className="size-3" /> {job.type}
            </span>
          </div>

          {/* AI reasons & signals */}
          <div className="mt-1 space-y-2 rounded-xl bg-slate-50/70 p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-700">
                <Sparkles className="size-3.5 text-indigo-500" />
                Lý do AI chọn
              </div>
              {job.reasons.length > 1 && (
                <button
                  type="button"
                  onClick={() => setOpenReasons((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] text-indigo-600 hover:bg-indigo-50"
                >
                  {openReasons ? (
                    <>
                      Thu gọn <X className="size-3" />
                    </>
                  ) : (
                    <>
                      Xem chi tiết <ChevronRight className="size-3" />
                    </>
                  )}
                </button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {openReasons && job.reasons.length > 0 && (
                <motion.ul
                  key="reasons"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-1.5 text-[11px] text-slate-700"
                >
                  {job.reasons.map((r, i) => (
                    <li
                      key={i}
                      className="flex gap-1.5"
                    >
                      <span className="mt-[5px] inline-block size-1.5 rounded-full bg-indigo-400" />
                      <span>{r}</span>
                    </li>
                  ))}
                </motion.ul>
              )}

              {!openReasons && job.reasons[0] && (
                <motion.div
                  key="reason-compact"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="line-clamp-1 text-[11px] text-slate-700"
                >
                  {job.reasons[0]}
                </motion.div>
              )}
            </AnimatePresence>

            {job.signals.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1.5">
                {job.signals.map((s) => (
                  <SignalBadge
                    key={s}
                    s={s}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-auto flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="h-8 rounded-full px-3 text-xs md:px-4"
              >
                <Send className="mr-1 size-3.5" />
                <Link href={`/jobs/details/${job.id}`}>Ứng tuyển ngay</Link>
              </Button>
              <Button
                size="icon"
                variant={isSaved ? "default" : "outline"}
                className="hidden h-8 w-8 rounded-full md:inline-flex"
                onClick={handleSaveClick}
                disabled={saving}
                aria-pressed={isSaved}
              >
                <Bookmark
                  className={`size-4 ${isSaved ? "fill-current" : ""}`}
                />
              </Button>
            </div>

            <div className="text-[11px] text-slate-500 md:hidden">
              {job.salary}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SpotlightCard({
  job,
  isSaved,
  saving,
  onToggleSave,
}: { job?: UiJob } & Partial<JobSaveProps>) {
  if (!job) return null;

  const scorePercent = Math.round(job.score * 100);

  const handleSaveClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleSave) onToggleSave(job.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-600 via-indigo-500 to-sky-500 p-[1px] shadow-xl shadow-indigo-500/30">
        <div className="rounded-3xl bg-white/90 p-5 backdrop-blur-xl md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl bg-white text-lg font-bold text-indigo-700 ring-2 ring-indigo-200">
                {job.logoUrl ? (
                  <Image
                    src={job.logoUrl}
                    alt={job.company}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    {job.logoLetter}
                  </div>
                )}
              </div>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
                  <Badge className="bg-indigo-100 text-indigo-800">
                    <Sparkles className="mr-1 size-3" />
                    Spotlight từ AI
                  </Badge>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-2 py-0.5 text-[11px] text-slate-100 shadow-sm">
                    Độ phù hợp ~ {scorePercent}%
                  </span>
                </div>
                <h1 className="text-base font-semibold tracking-tight md:text-lg">
                  <Link
                    href={`/jobs/details/${job.id}`}
                    className="text-slate-900 transition-colors hover:text-indigo-50 md:hover:text-indigo-100"
                  >
                    {job.title}
                  </Link>
                </h1>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5">
                    <Building2 className="size-3.5" />
                    {job.company}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5">
                    <MapPin className="size-3.5" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5">
                    <DollarSign className="size-3.5" />
                    {job.salary}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5">
                    <Clock className="size-3.5" />
                    {job.postedAtLabel}
                  </span>
                </div>
                {job.reasons[0] && (
                  <p className="mt-1 text-xs text-slate-700">
                    {job.reasons[0]}
                  </p>
                )}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-end md:self-center">
              <Button
                variant={isSaved ? "default" : "outline"}
                size="sm"
                className="h-9 rounded-full border-slate-200 bg-white/80 px-4 text-xs text-slate-800"
                onClick={handleSaveClick}
                disabled={saving}
                aria-pressed={isSaved}
              >
                <Bookmark
                  className={`mr-1 size-4 ${isSaved ? "fill-current" : ""}`}
                />
                {isSaved ? "Đã lưu tin" : "Lưu tin"}
              </Button>
              <Button
                size="sm"
                className="h-9 rounded-full px-5 text-xs"
              >
                <Send className="mr-1 size-4" /> Ứng tuyển ngay
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SidebarFilters({
  area,
  setArea,
  keyword,
  setKeyword,
  total,
}: {
  area: string;
  setArea: (a: string) => void;
  keyword: string;
  setKeyword: (v: string) => void;
  total: number;
}) {
  return (
    <div className="space-y-4">
      <Card className="rounded-2xl border border-slate-200 bg-white">
        <CardContent className="space-y-4 p-4 md:p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-slate-500" />
              <h2 className="text-sm font-semibold text-slate-900">
                Bộ lọc gợi ý
              </h2>
            </div>
            <span className="rounded-full bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600">
              {total} việc phù hợp
            </span>
          </div>

          {/* Search */}
          <div className="space-y-1">
            <label
              htmlFor="bestjobs-search"
              className="text-[11px] font-medium text-slate-600"
            >
              Tìm theo từ khoá
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                id="bestjobs-search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="VD: backend, data, mobile…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 outline-none ring-0 transition-colors placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white"
              />
            </div>
          </div>

          {/* Areas */}
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-slate-600">
              Khu vực (lọc tương đối)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {AREAS.map((a) => {
                const Icon = a.icon;
                const active = a.label === area;
                return (
                  <button
                    key={a.label}
                    type="button"
                    onClick={() => setArea(a.label)}
                    className={[
                      "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px]",
                      active
                        ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300",
                    ].join(" ")}
                  >
                    <Icon className="size-3.5" />
                    <span>{a.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 text-[11px] text-slate-600">
            <p className="font-medium text-slate-700">Mẹo tận dụng AI</p>
            <p className="mt-1">
              Hệ thống đã sắp xếp sẵn theo độ phù hợp. Bạn có thể thêm{" "}
              <span className="font-semibold">từ khoá</span> để thu hẹp kết quả,
              phân trang sẽ tự cập nhật.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  const go = (p: number) => {
    if (p < 1 || p > totalPages) return;
    onChange(p);
  };

  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i += 1) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    }
  }

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600">
      <div className="flex items-center gap-2">
        <span className="hidden text-[11px] md:inline">
          Trang {page}/{totalPages}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => go(page - 1)}
          className="h-8 rounded-full px-2 text-[11px]"
        >
          Trước
        </Button>
        {pages.map((p, idx) => {
          const prev = pages[idx - 1];
          const showDots = prev && p - prev > 1;
          return (
            <React.Fragment key={p}>
              {showDots && (
                <span className="px-1 text-[11px] text-slate-400">…</span>
              )}
              <button
                type="button"
                onClick={() => go(p)}
                className={[
                  "inline-flex size-8 items-center justify-center rounded-full text-[11px]",
                  p === page
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100",
                ].join(" ")}
              >
                {p}
              </button>
            </React.Fragment>
          );
        })}
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => go(page + 1)}
          className="h-8 rounded-full px-2 text-[11px]"
        >
          Sau
        </Button>
      </div>
    </div>
  );
}

// =============================================================
// Page
// =============================================================
export default function BestJobsPage() {
  const [area, setArea] = React.useState<string>(AREAS[0].label);
  const [keyword, setKeyword] = React.useState<string>("");

  const [loading, setLoading] = React.useState(true);
  const [jobs, setJobs] = React.useState<UiJob[]>([]);

  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(
    PAGE_SIZE_OPTIONS[1] // mặc định 6 job / trang
  );

  // state lưu job đã saved: jobPostId -> true
  const [savedIds, setSavedIds] = React.useState<Record<number, boolean>>({});
  const [savingId, setSavingId] = React.useState<number | null>(null);

  // load best jobs từ AI
  React.useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setLoading(true);
        const { data } = await axios.get<AiRecommendationItem[]>(
          `${API_BASE}/recommendation-ai/best`,
          {
            params: { limit: 20 }, // backend safeLimit = 20
          }
        );

        if (!alive) return;

        const mapped = data
          .map(mapAiToUi)
          .filter((x): x is UiJob => Boolean(x));

        setJobs(mapped);
      } catch (e: any) {
        if (!alive) return;

        if (e?.response?.status === 401) {
          toast.error("Hết phiên đăng nhập, vui lòng đăng nhập lại.");
          return;
        }

        toast.error("Không lấy được danh sách việc làm gợi ý từ AI.");
        setJobs([]);
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  // reset trang khi filter thay đổi
  React.useEffect(() => {
    setPage(1);
  }, [keyword, area]);

  const filteredJobs = React.useMemo(() => {
    let arr = jobs;

    if (keyword.trim()) {
      const kw = keyword.toLowerCase();
      arr = arr.filter(
        (j) =>
          j.title.toLowerCase().includes(kw) ||
          j.company.toLowerCase().includes(kw) ||
          j.summary.toLowerCase().includes(kw)
      );
    }

    if (area !== AREAS[0].label) {
      let areaKey = area;

      if (area.includes("TP Hồ Chí Minh")) {
        areaKey = "Ho Chi Minh";
      }

      const normArea = normalizeText(areaKey);

      arr = arr.filter((j) =>
        normalizeText(j.location || "").includes(normArea)
      );
    }

    // luôn sort theo score từ AI
    return [...arr].sort((a, b) => b.score - a.score);
  }, [jobs, keyword, area]);

  const total = filteredJobs.length;
  const totalPages = total === 0 ? 1 : Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedJobs = filteredJobs.slice(startIndex, endIndex);

  const spotlight = filteredJobs[0];

  // ===========================================================
  // Handler: Save / Unsave job (cần login & token)
  // ===========================================================
  const toggleSave = React.useCallback(
    async (jobPostId: number) => {
      if (savingId === jobPostId) return; // tránh double click nhanh

      const token = getAccessToken();
      if (!token || isAccessTokenExpired(token)) {
        toast.error("Phiên đăng nhập đã hết, vui lòng đăng nhập lại.");
        clearTokens();
        if (typeof window !== "undefined") {
          window.location.href = "/auth/login";
        }
        return;
      }

      const currentlySaved = !!savedIds[jobPostId];

      try {
        setSavingId(jobPostId);

        if (!currentlySaved) {
          await axios.post(`${API_BASE}/jobs/${jobPostId}/save`, null, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setSavedIds((prev) => ({ ...prev, [jobPostId]: true }));
          toast.success("Đã lưu tin tuyển dụng.");
        } else {
          await axios.delete(`${API_BASE}/jobs/${jobPostId}/save`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setSavedIds((prev) => {
            const clone = { ...prev };
            delete clone[jobPostId];
            return clone;
          });
          toast.success("Đã bỏ lưu tin.");
        }
      } catch (e: any) {
        if (e?.response?.status === 401) {
          toast.error("Bạn cần đăng nhập để lưu tin.");
          clearTokens();
          if (typeof window !== "undefined") {
            window.location.href = "/auth/login";
          }
        } else {
          toast.error("Có lỗi khi lưu/bỏ lưu tin. Vui lòng thử lại.");
        }
      } finally {
        setSavingId(null);
      }
    },
    [savedIds, savingId]
  );

  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(1200px_600px_at_50%_-100px,rgba(79,70,229,0.12),transparent_70%)]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:py-4">
          <div>
            <div className="flex items-center gap-1 text-[11px] font-medium text-indigo-600">
              <Sparkles className="size-3.5" />
              AI Recommendation
            </div>
            <h1 className="text-sm font-semibold tracking-tight text-slate-900 md:text-base">
              Best jobs dành riêng cho bạn
            </h1>
            <p className="hidden text-xs text-slate-600 md:block">
              Gợi ý được sắp xếp theo độ phù hợp, lương và chất lượng tin tuyển
              dụng.
            </p>
          </div>

          {/* page size selector (desktop) */}
          <div className="hidden items-center gap-2 text-[11px] text-slate-600 md:flex">
            <span>Hiển thị mỗi trang</span>
            <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 p-0.5">
              {PAGE_SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPageSize(opt)}
                  className={[
                    "inline-flex h-7 min-w-[36px] items-center justify-center rounded-full px-2",
                    pageSize === opt
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600",
                  ].join(" ")}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-4 md:grid-cols-[260px,minmax(0,1fr)] md:gap-6 md:py-6">
        {/* Sidebar */}
        <aside className="md:pt-1">
          <SidebarFilters
            area={area}
            setArea={setArea}
            keyword={keyword}
            setKeyword={setKeyword}
            total={total}
          />
        </aside>

        {/* Content */}
        <section className="space-y-4 md:space-y-5">
          {/* Spotlight */}
          {loading ? (
            <Card className="rounded-2xl border border-slate-200 bg-white">
              <CardContent className="flex items-center gap-3 p-5 text-sm text-slate-600">
                <div className="h-8 w-8 animate-pulse rounded-full bg-slate-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200" />
                </div>
              </CardContent>
            </Card>
          ) : (
            <SpotlightCard
              job={spotlight}
              isSaved={spotlight ? !!savedIds[spotlight.id] : false}
              saving={spotlight ? savingId === spotlight.id : false}
              onToggleSave={toggleSave}
            />
          )}

          {/* List + pagination */}
          <Card className="rounded-2xl border border-slate-200 bg-white">
            <CardContent className="p-3 md:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5">
                    <Sparkles className="size-3" />
                    {total} việc làm gợi ý
                  </span>
                  {keyword && (
                    <span className="hidden text-[11px] text-slate-500 md:inline">
                      Từ khoá: <span className="font-medium">{keyword}</span>
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-500">
                  Trang {currentPage}/{totalPages}
                </span>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-40 animate-pulse rounded-2xl bg-slate-100"
                    />
                  ))}
                </div>
              ) : total === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 p-6 text-center text-sm text-slate-600">
                  Hiện chưa có best jobs phù hợp với bộ lọc hiện tại.
                  <div className="mt-2 text-xs text-slate-500">
                    Thử xoá từ khoá hoặc chọn lại khu vực khác.
                  </div>
                </div>
              ) : (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPage}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="grid grid-cols-1 gap-3 md:grid-cols-2"
                    >
                      {paginatedJobs.map((job) => (
                        <JobCard
                          key={job.id}
                          job={job}
                          isSaved={!!savedIds[job.id]}
                          saving={savingId === job.id}
                          onToggleSave={toggleSave}
                        />
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  <Pagination
                    page={currentPage}
                    totalPages={totalPages}
                    onChange={setPage}
                  />
                </>
              )}
            </CardContent>
          </Card>

          {/* Footer CTA */}
          {/*<div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700">*/}
          {/*  <div className="flex min-w-0 items-center gap-2">*/}
          {/*    <Sparkles className="size-4 text-indigo-500" />*/}
          {/*    <p className="truncate">*/}
          {/*      Muốn nhận thêm gợi ý? Bật thông báo việc làm chất mỗi tuần.*/}
          {/*    </p>*/}
          {/*  </div>*/}
          {/*  <Button*/}
          {/*    variant="outline"*/}
          {/*    size="sm"*/}
          {/*    className="h-8 rounded-full px-3"*/}
          {/*  >*/}
          {/*    Bật thông báo <ChevronRight className="ml-1 size-3.5" />*/}
          {/*  </Button>*/}
          {/*</div>*/}
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-5 pt-1 text-[11px] text-slate-400">
        © {new Date().getFullYear()} • Best jobs page (AI powered)
      </footer>
    </div>
  );
}
