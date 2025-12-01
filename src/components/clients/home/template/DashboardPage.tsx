"use client";

import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  Briefcase,
  Users,
  Send,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Building2,
  Flame,
  BadgeCheck,
  Sparkles,
  CircleAlert,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

// ============================
// Types matching NEW backend
// ============================

type GrowthRow = { jobsOpen: number; growth7d: number; growth30d?: number };

type CompanyLite = {
  id: number;
  name: string;
  logo: string | null;
  industry: string | null;
  locationKey: string | null;
  featured: boolean;
};

type JobLite = {
  id: number;
  title: string;
  domain: string | null;
  major: string | null;
  typeJob: string | null;
  salaryFrom: number | null;
  salaryTo: number | null;
  currency: string | null;
  skills: string[];
  postedDate: string;
  validUntil: string;
  company: CompanyLite;
};

type Snapshot = {
  date: string;
  supply: {
    jobsOpen: number;
    jobsNewToday: number;
    jobsNew7d: number;
    jobsNew30d: number;
    jobsExpiringSoon3d: number;
    jobsExpiredToday: number;
    byIndustry: (GrowthRow & { industry: string })[];
    byDomain: (GrowthRow & { domain: string })[];
    byMajor: (GrowthRow & { major: string })[];
    byTypeJob: (GrowthRow & { typeJob: string })[];
    byLocation: { locationKey: string; jobsOpen: number; growth7d: number }[];
  };
  demand: {
    activeCandidates: number;
    newCandidatesToday: number;
    newCandidates7d: number;
    appliesToday: number;
    applies7d: number;
    applies30d: number;
    appliesPerJob: number;
    candidatesPerJob: number;
    funnel: {
      viewed: number;
      saved: number;
      applied: number;
      viewToApplyRate: number;
      saveToApplyRate: number;
    };
  };
  heat: {
    hotJobs24h: {
      jobPostId: number;
      hotness24h: number;
      deltaVsYesterday: number;
      job: JobLite;
    }[];
    hotCompanies24h: {
      companyId: number;
      hotness24h: number;
      deltaVsYesterday: number;
      company: CompanyLite;
    }[];
    engagementTotals24h: { views: number; saves: number; applies: number };
  };
  skillsAndSalary: {
    topSkills: { skill: string; jobsMentioned: number; growth7d: number }[];
    salaryBands: { band: string; jobsCount: number }[];
    salaryMediansByIndustry: {
      industry: string;
      medianSalary: number;
      currency: string;
    }[];
    salaryMediansByDomain: {
      domain: string;
      medianSalary: number;
      currency: string;
    }[];
  };
  quality: {
    pctJobsWithSalary: number;
    pctJobsWithSkills: number;
    pctJobsWithSummary: number;
    pctCompaniesCompleteHigh: number;
    avgCompanyRating: number | null;
    reputableCompaniesCount: number;
    featuredCompaniesCount: number;
  };
  anomalies: {
    spikeIndustries7d: string[];
    dropIndustries7d: string[];
    skillsSpike7d: string[];
  };
};

type AI = {
  marketScore: number;
  marketSummary: string[];
  alerts: {
    type: string;
    message: string;
    severity: "low" | "medium" | "high";
    relatedIds: number[];
  }[];
  recommendations: {
    audience: "candidate" | "recruiter" | "admin";
    action: string;
    reason: string;
  }[];
};

type MarketDailyPayload = { snapshot: Snapshot; ai: AI };

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

// ============================
// Chart theme
// ============================

const PALETTE = [
  "#2563eb",
  "#7c3aed",
  "#14b8a6",
  "#f59e0b",
  "#ef4444",
  "#22c55e",
  "#06b6d4",
  "#a855f7",
  "#e11d48",
  "#84cc16",
  "#0ea5e9",
  "#64748b",
];

function shortLabel(s: string, max = 14) {
  if (s.length <= max) return s;
  return s.slice(0, max - 1) + "…";
}

// custom tooltip for bar charts
const BarTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-white px-3 py-2 text-sm shadow-lg ring-1 ring-slate-200">
      <div className="mb-1 font-medium text-slate-900">{label}</div>
      {payload.map((p: any, i: number) => (
        <div
          key={i}
          className="flex items-center gap-2"
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: p.color }}
          />
          <span className="text-slate-600">{p.name}:</span>
          <span className="font-semibold text-slate-900">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

// ============================
// Formatting helpers
// ============================

const fmtNum = (x: number) => new Intl.NumberFormat("vi-VN").format(x);
const fmtPct = (x: number) => `${Math.round(x * 100)}%`;
const fmtDate = (iso: string) => new Date(iso).toLocaleString("vi-VN");

function fmtMoneyRange(
  from: number | null | undefined,
  to: number | null | undefined,
  currency: string | null | undefined
) {
  if (!from && !to) return "–";
  const c = currency ?? "VND";
  if (from && to) return `${fmtNum(from)}–${fmtNum(to)} ${c}`;
  if (from) return `From ${fmtNum(from)} ${c}`;
  return `Up to ${fmtNum(to!)} ${c}`;
}

function scoreTone(score: number) {
  if (score >= 0.7)
    return { label: "Healthy", cls: "text-emerald-600", bar: "bg-emerald-500" };
  if (score >= 0.4)
    return { label: "Emerging", cls: "text-amber-600", bar: "bg-amber-500" };
  return { label: "Cold", cls: "text-rose-600", bar: "bg-rose-500" };
}

function severityTone(sev: AI["alerts"][number]["severity"]) {
  return sev === "high" ? "bad" : sev === "medium" ? "warn" : "info";
}

// ============================
// Small UI primitives
// ============================

function CardShell({
  title,
  subtitle,
  right,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl border bg-white p-5 shadow-sm md:p-6 ${className}`}
    >
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

function Chip({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "good" | "warn" | "bad" | "info";
}) {
  const map: Record<string, string> = {
    neutral: "bg-slate-100 text-slate-700",
    good: "bg-emerald-100 text-emerald-800",
    warn: "bg-amber-100 text-amber-800",
    bad: "bg-rose-100 text-rose-800",
    info: "bg-sky-100 text-sky-800",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${map[tone]}`}
    >
      {children}
    </span>
  );
}

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  tone = "neutral",
}: {
  label: string;
  value: React.ReactNode;
  sub?: string;
  icon?: any;
  tone?: "neutral" | "good" | "warn" | "bad";
}) {
  const toneMap: Record<string, string> = {
    neutral: "bg-white border-slate-200 text-slate-900",
    good: "bg-emerald-50/70 border-emerald-200 text-emerald-900",
    warn: "bg-amber-50/70 border-amber-200 text-amber-900",
    bad: "bg-rose-50/70 border-rose-200 text-rose-900",
  };
  return (
    <div className={`rounded-2xl border p-4 shadow-sm ${toneMap[tone]}`}>
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-slate-600">{label}</div>
        {Icon && <Icon className="h-5 w-5 opacity-70" />}
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight">{value}</div>
      {sub && <div className="mt-1 text-xs text-slate-500">{sub}</div>}
    </div>
  );
}

function EmptyBox({ text }: { text: string }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed p-6 text-sm text-slate-500">
      {text}
    </div>
  );
}

// ============================
// Page
// ============================

export default function DashboardPage() {
  const [data, setData] = React.useState<MarketDailyPayload | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [skillQuery, setSkillQuery] = React.useState("");
  const [showAllSpikeSkills, setShowAllSpikeSkills] = React.useState(false);

  // NEW: Hot jobs collapse/expand
  const [showAllHotJobs, setShowAllHotJobs] = React.useState(false);

  React.useEffect(() => {
    if (!API_BASE) {
      toast.error("Missing NEXT_PUBLIC_API_BASE");
      setLoading(false);
      return;
    }

    const run = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}/recommendation-ai/market/daily`, {
          cache: "no-store",
        });

        const text = await res.text();
        if (!res.ok) throw new Error(text.slice(0, 700));
        const json = JSON.parse(text) as MarketDailyPayload;
        setData(json);
      } catch (e: any) {
        console.error(e);
        toast.error("Load market/daily failed", {
          description: e?.message ?? String(e),
        });
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-8 md:px-6">
        <div className="h-36 w-full animate-pulse rounded-2xl bg-white" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-28 w-full animate-pulse rounded-2xl bg-white"
            />
          ))}
        </div>
        <div className="h-72 w-full animate-pulse rounded-2xl bg-white" />
        <div className="h-72 w-full animate-pulse rounded-2xl bg-white" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h2 className="text-xl font-semibold">No data</h2>
        <p className="mt-2 text-sm text-slate-500">
          Không tải được market/daily. Kiểm tra NEXT_PUBLIC_API_BASE và backend.
        </p>
      </div>
    );
  }

  const { snapshot, ai } = data;
  const { supply, demand, heat, skillsAndSalary, quality, anomalies } =
    snapshot;
  const tone = scoreTone(ai.marketScore);

  const skillsChart = skillsAndSalary.topSkills.map((s) => ({
    name: s.skill,
    jobs: s.jobsMentioned,
    growth7d: s.growth7d,
  }));
  const salaryChart = skillsAndSalary.salaryBands.map((b) => ({
    band: b.band,
    jobs: b.jobsCount,
  }));

  const highAlerts = ai.alerts.filter((a) => a.severity !== "low");
  const hasCurrencyIssue = ai.alerts.some((a) => a.type === "quality_issue");

  // spike skills filter + limit
  const spikeSkillsFiltered = anomalies.skillsSpike7d.filter((s) =>
    s.toLowerCase().includes(skillQuery.toLowerCase())
  );
  const spikeSkillsDisplay = showAllSpikeSkills
    ? spikeSkillsFiltered
    : spikeSkillsFiltered.slice(0, 20);
  const spikeSkillsHiddenCount =
    spikeSkillsFiltered.length - spikeSkillsDisplay.length;

  // hot jobs limit + toggle
  const HOT_JOBS_LIMIT = 4;
  const hotJobsDisplay = showAllHotJobs
    ? heat.hotJobs24h
    : heat.hotJobs24h.slice(0, HOT_JOBS_LIMIT);
  const hotJobsHiddenCount = heat.hotJobs24h.length - hotJobsDisplay.length;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 md:px-6">
        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl border bg-white p-6 shadow-sm md:p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-slate-900" />
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Job Market Daily
                </h1>
              </div>
              <p className="text-sm text-slate-500">
                Snapshot time: {fmtDate(snapshot.date)}
              </p>

              <div className="mt-3 space-y-1 text-sm">
                {ai.marketSummary.map((s, i) => (
                  <div
                    key={i}
                    className="text-slate-700"
                  >
                    • {s}
                  </div>
                ))}
              </div>

              {highAlerts.length > 0 && (
                <div className="mt-4 space-y-2">
                  {highAlerts.map((a, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
                    >
                      <CircleAlert className="mt-0.5 h-4 w-4" />
                      {a.message}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="w-full md:w-[340px]">
              <div className="rounded-2xl border bg-slate-900 p-5 text-white">
                <div className="text-sm opacity-80">Market score</div>
                <div className="mt-2 flex items-end gap-2">
                  <div className="text-4xl font-semibold">
                    {(ai.marketScore * 100).toFixed(0)}
                  </div>
                  <div className="text-sm opacity-80">/100</div>
                </div>
                <div className={`mt-1 text-sm ${tone.cls}`}>{tone.label}</div>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className={`h-full ${tone.bar}`}
                    style={{ width: `${ai.marketScore * 100}%` }}
                  />
                </div>
              </div>

              {hasCurrencyIssue && (
                <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                  ⚠ Currency mismatch detected: job postings in USD but salary
                  medians/bands in VND.
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* KPI STRIP */}
        <section className="grid grid-cols-2 gap-3 md:grid-cols-6">
          <StatCard
            label="Jobs open"
            value={fmtNum(supply.jobsOpen)}
            icon={Briefcase}
          />
          <StatCard
            label="New jobs 7d"
            value={fmtNum(supply.jobsNew7d)}
          />
          <StatCard
            label="New jobs 30d"
            value={fmtNum(supply.jobsNew30d)}
          />
          <StatCard
            label="Active candidates"
            value={fmtNum(demand.activeCandidates)}
            icon={Users}
            tone={demand.candidatesPerJob < 0.5 ? "warn" : "good"}
          />
          <StatCard
            label="Applies 7d"
            value={fmtNum(demand.applies7d)}
            icon={Send}
            tone="bad"
          />
          <StatCard
            label="Candidates / job"
            value={demand.candidatesPerJob.toFixed(2)}
            sub={`Applies / job: ${demand.appliesPerJob.toFixed(2)}`}
          />
        </section>

        {/* SUPPLY */}
        <section className="grid gap-6 md:grid-cols-3">
          <CardShell
            title="Supply overview"
            subtitle="Tổng quan nguồn cung jobs"
            className="md:col-span-3"
          >
            <div className="grid gap-4 md:grid-cols-4">
              <StatCard
                label="New today"
                value={fmtNum(supply.jobsNewToday)}
              />
              <StatCard
                label="Expiring soon (3d)"
                value={fmtNum(supply.jobsExpiringSoon3d)}
              />
              <StatCard
                label="Expired today"
                value={fmtNum(supply.jobsExpiredToday)}
              />
              <StatCard
                label="Industries tracked"
                value={fmtNum(supply.byIndustry.length)}
              />
            </div>
          </CardShell>

          {/* ---------- CHART 1: Industry (FIXED) ---------- */}
          <CardShell
            title="Jobs by Industry"
            subtitle="Theo industry (open + growth)"
          >
            {supply.byIndustry.length ? (
              <div className="h-72">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <BarChart
                    data={supply.byIndustry}
                    margin={{ top: 8, right: 8, left: 0, bottom: 24 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="industry"
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v) => shortLabel(String(v), 18)}
                      interval={0}
                      angle={-8}
                      height={40}
                    />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip content={<BarTooltip />} />
                    <Bar
                      dataKey="jobsOpen"
                      name="Jobs Open"
                      radius={[10, 10, 2, 2]}
                      barSize={42}
                    >
                      {supply.byIndustry.map((_, i) => (
                        <Cell
                          key={i}
                          fill={PALETTE[i % PALETTE.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyBox text="No industry data" />
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {supply.byIndustry.map((x, i) => (
                <Chip
                  key={x.industry}
                  tone="neutral"
                >
                  <span
                    className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
                    style={{ background: PALETTE[i % PALETTE.length] }}
                  />
                  {x.industry}: {x.jobsOpen}
                </Chip>
              ))}
            </div>
          </CardShell>

          {/* ---------- CHART 2: Domain (FIXED) ---------- */}
          <CardShell
            title="Jobs by Domain"
            subtitle="Theo domain"
          >
            {supply.byDomain.length ? (
              <div className="h-72">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <BarChart
                    data={supply.byDomain}
                    layout="vertical"
                    margin={{ top: 8, right: 8, left: 18, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      type="number"
                      tick={{ fontSize: 11 }}
                    />
                    <YAxis
                      dataKey="domain"
                      type="category"
                      width={140}
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v) => shortLabel(String(v), 22)}
                    />
                    <Tooltip content={<BarTooltip />} />
                    <Bar
                      dataKey="jobsOpen"
                      name="Jobs Open"
                      radius={[2, 10, 10, 2]}
                      barSize={16}
                    >
                      {supply.byDomain.map((_, i) => (
                        <Cell
                          key={i}
                          fill={PALETTE[i % PALETTE.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyBox text="No domain data" />
            )}
          </CardShell>

          {/* ---------- CHART 3: Major (FIXED) ---------- */}
          <CardShell
            title="Jobs by Major"
            subtitle="Theo major"
          >
            {supply.byMajor.length ? (
              <div className="h-72">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <BarChart
                    data={supply.byMajor}
                    margin={{ top: 8, right: 8, left: 0, bottom: 28 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="major"
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v) => shortLabel(String(v), 14)}
                      interval={0}
                      angle={-15}
                      height={54}
                    />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip content={<BarTooltip />} />
                    <Bar
                      dataKey="jobsOpen"
                      name="Jobs Open"
                      radius={[10, 10, 2, 2]}
                      barSize={20}
                    >
                      {supply.byMajor.map((_, i) => (
                        <Cell
                          key={i}
                          fill={PALETTE[i % PALETTE.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyBox text="No major data" />
            )}
          </CardShell>
        </section>

        {/* DEMAND & FUNNEL */}
        <section className="grid gap-6 md:grid-cols-3">
          <CardShell
            title="Demand"
            subtitle="Nguồn cầu ứng viên"
          >
            <div className="grid grid-cols-2 gap-3">
              <StatCard
                label="Active candidates"
                value={fmtNum(demand.activeCandidates)}
              />
              <StatCard
                label="New candidates 7d"
                value={fmtNum(demand.newCandidates7d)}
              />
              <StatCard
                label="Applies today"
                value={fmtNum(demand.appliesToday)}
              />
              <StatCard
                label="Applies 30d"
                value={fmtNum(demand.applies30d)}
              />
            </div>
          </CardShell>

          <CardShell
            title="Funnel (24h/7d)"
            subtitle="Viewed → Saved → Applied"
            className="md:col-span-2"
          >
            {demand.funnel.viewed +
              demand.funnel.saved +
              demand.funnel.applied ===
            0 ? (
              <EmptyBox text="No engagement in funnel yet" />
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {(["viewed", "saved", "applied"] as const).map((k) => (
                  <div
                    key={k}
                    className="rounded-2xl border bg-slate-50 p-4"
                  >
                    <div className="text-xs text-slate-500">
                      {k.toUpperCase()}
                    </div>
                    <div className="mt-1 text-2xl font-semibold">
                      {fmtNum(demand.funnel[k])}
                    </div>
                  </div>
                ))}
                <div className="col-span-3 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border p-3">
                    <div className="text-xs text-slate-500">View → Apply</div>
                    <div className="mt-1 text-lg font-semibold">
                      {fmtPct(demand.funnel.viewToApplyRate)}
                    </div>
                  </div>
                  <div className="rounded-2xl border p-3">
                    <div className="text-xs text-slate-500">Save → Apply</div>
                    <div className="mt-1 text-lg font-semibold">
                      {fmtPct(demand.funnel.saveToApplyRate)}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardShell>
        </section>

        {/* HEAT / HOT JOBS */}
        <section className="grid gap-6 md:grid-cols-3">
          <CardShell
            title="Hot Jobs (24h)"
            subtitle="Top jobs có engagement cao nhất 24h"
            className="md:col-span-2"
            right={
              <Chip tone="info">
                Views: {heat.engagementTotals24h.views} · Saves:{" "}
                {heat.engagementTotals24h.saves} · Applies:{" "}
                {heat.engagementTotals24h.applies}
              </Chip>
            }
          >
            {heat.hotJobs24h.length ? (
              <div className="space-y-3">
                {hotJobsDisplay.map((h) => {
                  const j = h.job;
                  return (
                    <div
                      key={h.jobPostId}
                      className="rounded-2xl border bg-white p-4 hover:shadow-sm"
                    >
                      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {j.title}
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            {j.company.name} · {j.domain ?? "Unknown domain"} ·{" "}
                            {j.major ?? "Unknown major"} ·{" "}
                            {j.typeJob ?? "Unknown type"}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Chip tone="neutral">
                            Hotness: {h.hotness24h.toFixed(2)}
                          </Chip>
                          <Chip tone={h.deltaVsYesterday >= 0 ? "good" : "bad"}>
                            Δ {h.deltaVsYesterday.toFixed(2)}
                          </Chip>
                        </div>
                      </div>

                      <div className="mt-3 grid gap-2 md:grid-cols-3">
                        <div className="rounded-xl bg-slate-50 p-2 text-xs">
                          <div className="text-slate-500">Salary</div>
                          <div className="mt-0.5 font-semibold">
                            {fmtMoneyRange(
                              j.salaryFrom,
                              j.salaryTo,
                              j.currency
                            )}
                          </div>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-2 text-xs">
                          <div className="text-slate-500">Posted</div>
                          <div className="mt-0.5 font-semibold">
                            {fmtDate(j.postedDate)}
                          </div>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-2 text-xs">
                          <div className="text-slate-500">Valid until</div>
                          <div className="mt-0.5 font-semibold">
                            {fmtDate(j.validUntil)}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {j.skills.slice(0, 5).map((s) => (
                          <Chip
                            key={s}
                            tone={
                              anomalies.skillsSpike7d.includes(s)
                                ? "warn"
                                : "neutral"
                            }
                          >
                            {s}
                          </Chip>
                        ))}
                        {j.skills.length > 5 && (
                          <Chip tone="neutral">
                            +{j.skills.length - 5} more
                          </Chip>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Expand / Collapse */}
                {heat.hotJobs24h.length > HOT_JOBS_LIMIT && (
                  <div className="pt-2">
                    <button
                      onClick={() => setShowAllHotJobs((v) => !v)}
                      className="w-full rounded-xl border bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {showAllHotJobs
                        ? "Thu gọn"
                        : `Xem thêm ${hotJobsHiddenCount} jobs`}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <EmptyBox text="No hot jobs yet" />
            )}
          </CardShell>

          <CardShell
            title="Hot Companies (24h)"
            subtitle="Top công ty có engagement"
          >
            {heat.hotCompanies24h.length ? (
              <div className="space-y-3">
                {heat.hotCompanies24h.map((h) => {
                  const c = h.company;
                  return (
                    <div
                      key={h.companyId}
                      className="flex items-center justify-between rounded-2xl border bg-white p-3"
                    >
                      <div>
                        <div className="text-sm font-semibold">{c.name}</div>
                        <div className="text-xs text-slate-500">
                          {c.industry ?? "Unknown industry"} ·{" "}
                          {c.locationKey ?? "Unknown"}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">
                          {h.hotness24h.toFixed(2)}
                        </div>
                        <div className="text-xs text-slate-500">
                          Δ {h.deltaVsYesterday.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyBox text="No hot companies yet" />
            )}
          </CardShell>
        </section>

        {/* SKILLS & SALARY */}
        <section className="grid gap-6 md:grid-cols-3">
          <CardShell
            title="Top Skills"
            subtitle="Skills được nhắc nhiều trong job"
            className="md:col-span-2"
          >
            {skillsChart.length ? (
              <div className="h-80">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <AreaChart
                    data={skillsChart}
                    margin={{ left: 8, right: 8 }}
                  >
                    <defs>
                      <linearGradient
                        id="skillFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopOpacity={0.6}
                        />
                        <stop
                          offset="95%"
                          stopOpacity={0.05}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="name"
                      hide
                    />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="jobs"
                      strokeWidth={2}
                      fill="url(#skillFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyBox text="No skills data" />
            )}

            <div className="mt-2 flex flex-wrap gap-2">
              {skillsAndSalary.topSkills.map((s) => (
                <Chip
                  key={s.skill}
                  tone={
                    s.growth7d > 0 || anomalies.skillsSpike7d.includes(s.skill)
                      ? "warn"
                      : "neutral"
                  }
                >
                  {s.skill} ({s.jobsMentioned})
                </Chip>
              ))}
            </div>
          </CardShell>

          <CardShell
            title="Salary Bands"
            subtitle="Phân bổ mức lương"
          >
            {salaryChart.length ? (
              <div className="h-72">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <PieChart>
                    <Pie
                      data={salaryChart}
                      dataKey="jobs"
                      nameKey="band"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={2}
                    >
                      {salaryChart.map((_, i) => (
                        <Cell
                          key={i}
                          fill={PALETTE[i % PALETTE.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyBox text="No salary band data" />
            )}
          </CardShell>

          <CardShell
            title="Median Salary by Domain"
            subtitle="Median lương theo domain"
            className="md:col-span-3"
          >
            {skillsAndSalary.salaryMediansByDomain.length ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500">
                      <th className="py-2">Domain</th>
                      <th className="py-2">Median</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skillsAndSalary.salaryMediansByDomain.map((r) => (
                      <tr
                        key={r.domain}
                        className="border-t"
                      >
                        <td className="py-2">{r.domain}</td>
                        <td className="py-2 font-semibold">
                          {fmtNum(r.medianSalary)} {r.currency}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyBox text="No median salary data" />
            )}
          </CardShell>
        </section>

        {/* QUALITY & ANOMALIES */}
        <section className="grid gap-6 md:grid-cols-3">
          <CardShell
            title="Data Quality"
            subtitle="Độ đầy đủ dữ liệu"
            className="md:col-span-3"
          >
            <div className="grid gap-3 md:grid-cols-2">
              {[
                ["Jobs có lương", quality.pctJobsWithSalary],
                ["Jobs có skills", quality.pctJobsWithSkills],
                ["Jobs có summary", quality.pctJobsWithSummary],
                ["Company profile đủ", quality.pctCompaniesCompleteHigh],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="rounded-2xl border bg-slate-50 p-3"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span>{label}</span>
                    <span className="font-semibold">
                      {fmtPct(val as number)}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full bg-slate-900"
                      style={{ width: `${(val as number) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardShell>

          <CardShell
            title="Anomalies (7d)"
            subtitle="Biến động bất thường so với 7 ngày trước"
            className="md:col-span-3"
          >
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-emerald-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                  <TrendingUp className="h-4 w-4" />
                  Spike industries
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {anomalies.spikeIndustries7d.length ? (
                    anomalies.spikeIndustries7d.map((x) => (
                      <Chip
                        key={x}
                        tone="good"
                      >
                        {x}
                      </Chip>
                    ))
                  ) : (
                    <div className="text-xs text-emerald-900/70">No spikes</div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-rose-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-rose-900">
                  <TrendingDown className="h-4 w-4" />
                  Drop industries
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {anomalies.dropIndustries7d.length ? (
                    anomalies.dropIndustries7d.map((x) => (
                      <Chip
                        key={x}
                        tone="bad"
                      >
                        {x}
                      </Chip>
                    ))
                  ) : (
                    <div className="text-xs text-rose-900/70">No drops</div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-amber-50 p-4 md:col-span-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-amber-900">
                  <Flame className="h-4 w-4" />
                  Spike skills
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <input
                    value={skillQuery}
                    onChange={(e) => setSkillQuery(e.target.value)}
                    placeholder="Filter skills..."
                    className="w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none"
                  />
                  <button
                    onClick={() => setShowAllSpikeSkills((v) => !v)}
                    className="rounded-xl border bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50"
                  >
                    {showAllSpikeSkills ? "Show less" : "Show all"}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {spikeSkillsDisplay.length ? (
                    spikeSkillsDisplay.map((x) => (
                      <Chip
                        key={x}
                        tone="warn"
                      >
                        {x}
                      </Chip>
                    ))
                  ) : (
                    <div className="text-xs text-amber-900/70">
                      No spike skills
                    </div>
                  )}
                  {!showAllSpikeSkills && spikeSkillsHiddenCount > 0 && (
                    <Chip tone="neutral">+{spikeSkillsHiddenCount} more</Chip>
                  )}
                </div>
              </div>
            </div>
          </CardShell>
        </section>

        {/* AI RECOMMENDATIONS */}
        <section className="grid gap-6">
          <CardShell
            title="AI Alerts"
            subtitle="Cảnh báo theo AI"
          >
            {ai.alerts.length ? (
              <div className="grid gap-3 md:grid-cols-2">
                {ai.alerts.map((a, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border bg-slate-50 p-4"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4" />
                    <div>
                      <div className="flex items-center gap-2">
                        <Chip tone={severityTone(a.severity)}>
                          {a.severity.toUpperCase()}
                        </Chip>
                        <Chip tone="neutral">{a.type}</Chip>
                      </div>
                      <div className="mt-2 text-sm font-medium text-slate-900">
                        {a.message}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyBox text="No alerts." />
            )}
          </CardShell>

          <CardShell
            title="AI Recommendations"
            subtitle="Gợi ý hành động theo audience"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {ai.recommendations.map((r, i) => (
                <div
                  key={i}
                  className="space-y-2 rounded-2xl border bg-white p-4"
                >
                  <Chip tone="info">{r.audience}</Chip>
                  <div className="text-sm font-semibold">{r.action}</div>
                  <div className="text-sm text-slate-600">{r.reason}</div>
                </div>
              ))}
            </div>
          </CardShell>
        </section>
      </div>
    </div>
  );
}
