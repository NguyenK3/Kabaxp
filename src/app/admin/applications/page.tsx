"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

import {
  Search,
  Filter,
  Download,
  ChevronDown,
  Briefcase,
  Users,
  UserRoundCheck,
  Sparkle,
  Mail,
  Phone,
  FileText,
  X,
  Star,
  Tag,
  Link as LinkIcon,
  RotateCcw,
} from "lucide-react";
import { getAccessToken } from "@/api/token";

/* =================================== TYPES =================================== */
type Stage =
  | "APPLIED"
  | "SCREEN"
  | "INTERVIEW"
  | "OFFER"
  | "HIRED"
  | "REJECTED";
type Source = "jobBoard" | "referral" | "agency" | "other";
type Status = "ACTIVE" | "WITHDRAWN" | "REJECTED" | "HIRED";

type Application = {
  id: number; // = jobPostId
  candidateName: string;
  email: string;
  phone?: string;
  avatar?: string;
  jobTitle: string;
  companyName?: string;
  source: Source;
  stage: Stage;
  status: Status;
  rating: number;
  tags?: string[];
  appliedAt: string;
  resumeUrl?: string;
  note?: string;
  timeline: Array<{ time: string; text: string }>;
};

type BackendCandidate = {
  id: number;
  displayName: string;
  email: string;
  phoneNumber?: string | null;
} | null;

type BackendJob = {
  id: number;
  title: string | null;
  post: {
    id: number;
    status?: string | null;
    validUntil?: string | Date | null;
  };
  company?: { id: number; name: string } | null;
  // Optional: nếu FE muốn hiển thị thêm
  // department?: string | null;
  // location?: string | null;
} | null;

type BackendSummary = {
  jobPostId: number;
  appliedAt: string;
  resumeLink: string;
  latestStage: string;
  latestStageAt: string;
  candidate?: BackendCandidate;
  job?: BackendJob;
};

type BackendMyResp = { items: BackendSummary[]; page: number; limit: number };

type BackendStatusResp = {
  stages: Array<{
    stage: string;
    enteredAt: string;
    exitedAt?: string | null;
    sequence: number;
  }>;
  resume?: { linkCV: string; addedDate: string } | null;
  candidate?: BackendCandidate;
  job?: BackendJob;
};

/* =================================== CONST =================================== */

const stagePretty: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREEN: "Screen",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};
const sourcePretty: Record<Source, string> = {
  jobBoard: "Job Board",
  referral: "Referral",
  agency: "Agency",
  other: "Other",
};
const statusColor: Record<Status, string> = {
  ACTIVE: "bg-emerald-100 text-emerald-700",
  WITHDRAWN: "bg-amber-100 text-amber-700",
  REJECTED: "bg-rose-100 text-rose-700",
  HIRED: "bg-indigo-100 text-indigo-700",
};
const stageOrder: Stage[] = [
  "APPLIED",
  "SCREEN",
  "INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED",
];

/* map stage từ backend -> UI */
const stageMapToUI: Record<string, Stage> = {
  applied: "APPLIED",
  screen: "SCREEN",
  interview: "INTERVIEW",
  offer: "OFFER",
  hired: "HIRED",
  rejected: "REJECTED",
  reject: "REJECTED",
  withdraw: "REJECTED", // pipeline hiển thị ở nhánh REJECTED
  withdrawn: "REJECTED",
};

/* derive status từ stage để đồng bộ hiển thị & filter */
function deriveStatusFromStage(stage: Stage): Status {
  if (stage === "HIRED") return "HIRED";
  if (stage === "REJECTED") return "REJECTED";
  return "ACTIVE";
}

/* Khi backend báo withdrawn → status WITHDRAWN (đồng thời giữ stage REJECTED cho pipeline) */
function statusFromBackendLabel(label?: string): Status {
  const v = (label || "").toLowerCase();
  if (v === "withdraw" || v === "withdrawn") return "WITHDRAWN";
  if (v === "rejected" || v === "reject") return "REJECTED";
  if (v === "hired") return "HIRED";
  return "ACTIVE";
}

function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(" ");
}

/** Tránh mismatch SSR/CSR khi hiển thị thời gian */
function TimeText({
  iso,
  withTime = true,
}: {
  iso: string;
  withTime?: boolean;
}) {
  const [txt, setTxt] = useState("—");
  useEffect(() => {
    try {
      const d = new Date(iso);
      const fmt = new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: withTime ? "2-digit" : undefined,
        minute: withTime ? "2-digit" : undefined,
        hour12: false,
      });
      setTxt(fmt.format(d).replace(",", ""));
    } catch {
      setTxt(iso);
    }
  }, [iso, withTime]);
  return <span suppressHydrationWarning>{txt}</span>;
}

/* =================================== API =================================== */

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  process.env.NEXT_PUBLIC_API_BASE ??
  "";

async function apiGet<T>(path: string): Promise<T> {
  const token = getAccessToken?.();
  const res = await fetch(`${API_BASE}${path}`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(`GET ${path} failed: ${res.status} ${msg}`);
  }
  return (await res.json()) as T;
}

function mapSummaryToUI(sum: BackendSummary): Application {
  const latest = (sum.latestStage || "").toLowerCase();
  const stage = stageMapToUI[latest] ?? "APPLIED";
  const status = statusFromBackendLabel(latest);

  const candidateName =
    sum.candidate?.displayName ||
    sum.candidate?.email ||
    `User#${sum.candidate?.id ?? "?"}`;
  const email = sum.candidate?.email || "—";

  const jobTitle = sum.job?.title ?? `Job #${sum.jobPostId}`;
  const companyName = sum.job?.company?.name || undefined;

  return {
    id: sum.jobPostId,
    candidateName,
    email,
    jobTitle,
    companyName,
    source: "other",
    stage,
    status: status === "ACTIVE" ? deriveStatusFromStage(stage) : status,
    rating: 0,
    appliedAt: sum.appliedAt,
    resumeUrl: normalizeResumeLink(sum.resumeLink) || undefined,
    tags: [],
    note: "",
    timeline: [{ time: sum.latestStageAt, text: `Latest: ${sum.latestStage}` }],
  };
}

function normalizeResumeLink(link?: string) {
  if (!link) return undefined;

  // tuyệt đối -> giữ nguyên
  if (/^https?:\/\//i.test(link)) return link;

  // chuẩn hoá base (bỏ dấu / dư ở cuối)
  const base = (API_BASE || "").replace(/\/+$/, "");

  // nếu đã là dạng /files/cv/xxx (tương đối) -> nối base
  if (/^\/?files\/cv\//i.test(link)) {
    const rel = link.replace(/^\/+/, "");
    return base ? `${base}/${rel}` : `/${rel}`;
  }

  // nếu là đường dẫn upload: uploads/cv/xxx -> rút filename
  const uploadMatch = link.match(/(?:^|\/)uploads\/cv\/([^/]+)$/i);
  const filename = uploadMatch ? uploadMatch[1] : link.split("/").pop() || link;

  // encode filename để tránh lỗi ký tự đặc biệt (dấu cách, Unicode…)
  const enc = encodeURIComponent(filename);

  // build đúng route backend: {baseUrl}/files/cv/{filename}
  return base ? `${base}/files/cv/${enc}` : `/files/cv/${enc}`;
}

/* =================================== PAGE =================================== */

type SortKey =
  | "candidateName"
  | "email"
  | "jobTitle"
  | "stage"
  | "status"
  | "source"
  | "rating"
  | "appliedAt";

export default function ApplicationsPage() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const [jobFilter, setJobFilter] = useState<string | "ALL">("ALL");
  const [stageFilter, setStageFilter] = useState<Stage | "ALL">("ALL");
  const [sourceFilter, setSourceFilter] = useState<Source | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<Status | "ALL">("ALL");

  const [sortKey, setSortKey] = useState<SortKey>("appliedAt");
  const [sortAsc, setSortAsc] = useState(false);

  const [page, setPage] = useState(1);
  const pageSize = 8;

  const [openDetail, setOpenDetail] = useState(false);
  const [detailApp, setDetailApp] = useState<Application | null>(null);

  /* load list */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await apiGet<BackendMyResp>(
          "/applications/my?page=1&limit=50"
        );
        if (cancelled) return;
        setApps(data.items.map(mapSummaryToUI));
      } catch (e) {
        setError((e as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  /* load detail when open */
  const detailId = detailApp?.id;
  useEffect(() => {
    if (!openDetail || !detailId) return;
    let cancelled = false;
    (async () => {
      try {
        const data = await apiGet<BackendStatusResp>(
          `/applications/${detailId}/status`
        );
        if (cancelled) return;
        const lastStageRaw = (
          data?.stages?.[data.stages.length - 1]?.stage || ""
        ).toLowerCase();
        const nextStage = stageMapToUI[lastStageRaw] ?? "APPLIED";
        const nextStatus = statusFromBackendLabel(lastStageRaw);
        setDetailApp((prev) =>
          prev
            ? {
                ...prev,
                stage: nextStage,
                status:
                  nextStatus === "ACTIVE"
                    ? deriveStatusFromStage(nextStage)
                    : nextStatus,
                resumeUrl:
                  normalizeResumeLink(data?.resume?.linkCV) || prev.resumeUrl,
                appliedAt: data?.resume?.addedDate || prev.appliedAt,
                candidateName:
                  data.candidate?.displayName ||
                  data.candidate?.email ||
                  prev.candidateName,
                email: data.candidate?.email || prev.email,
                jobTitle: data.job?.title ?? prev.jobTitle,
                companyName: data.job?.company?.name ?? prev.companyName,
                timeline:
                  data?.stages?.map((s) => ({
                    time: s.enteredAt,
                    text: `Stage: ${s.stage} (seq ${s.sequence})`,
                  })) || prev.timeline,
              }
            : prev
        );
      } catch {
        /* giữ UI */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [openDetail, detailId]);

  /* job options */
  const jobOptions = useMemo(() => {
    const set = new Set<string>();
    apps.forEach((a) => {
      if (a.jobTitle) set.add(a.jobTitle);
    });
    return Array.from(set).sort();
  }, [apps]);

  /* filter + sort */
  const filtered = useMemo(() => {
    const base = apps.filter((a) => {
      const matchesQ =
        q.trim().length === 0 ||
        a.candidateName.toLowerCase().includes(q.toLowerCase()) ||
        a.email.toLowerCase().includes(q.toLowerCase()) ||
        a.jobTitle.toLowerCase().includes(q.toLowerCase()) ||
        (a.companyName || "").toLowerCase().includes(q.toLowerCase());

      const matchesJob = jobFilter === "ALL" || a.jobTitle === jobFilter;
      const matchesStage = stageFilter === "ALL" || a.stage === stageFilter;
      const matchesSource = sourceFilter === "ALL" || a.source === sourceFilter;
      const matchesStatus = statusFilter === "ALL" || a.status === statusFilter;

      return (
        matchesQ && matchesJob && matchesStage && matchesSource && matchesStatus
      );
    });

    const sorters: Record<SortKey, (x: Application, y: Application) => number> =
      {
        candidateName: (x, y) => x.candidateName.localeCompare(y.candidateName),
        email: (x, y) => x.email.localeCompare(y.email),
        jobTitle: (x, y) => x.jobTitle.localeCompare(y.jobTitle),
        stage: (x, y) => x.stage.localeCompare(y.stage),
        status: (x, y) => x.status.localeCompare(y.status),
        source: (x, y) => x.source.localeCompare(y.source),
        rating: (x, y) => x.rating - y.rating,
        appliedAt: (x, y) => Date.parse(x.appliedAt) - Date.parse(y.appliedAt),
      };
    const sign = sortAsc ? 1 : -1;
    return [...base].sort((x, y) => sign * sorters[sortKey](x, y));
  }, [
    apps,
    q,
    jobFilter,
    stageFilter,
    sourceFilter,
    statusFilter,
    sortKey,
    sortAsc,
  ]);

  const total = filtered.length;
  const maxPage = Math.max(1, Math.ceil(total / pageSize));
  useEffect(() => {
    if (page > maxPage) setPage(maxPage);
  }, [maxPage, page]);
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);

  function onOpenDetail(a: Application) {
    setDetailApp(a);
    setOpenDetail(true);
  }

  /* ======== Actions ======== */
  async function onWithdraw(jobPostId: number) {
    try {
      await fetch(`${API_BASE}/applications/${jobPostId}/withdraw`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      // Withdraw → status WITHDRAWN, stage hiển thị REJECTED
      setApps((arr) =>
        arr.map((a) =>
          a.id === jobPostId
            ? { ...a, stage: "REJECTED", status: "WITHDRAWN" }
            : a
        )
      );
      setDetailApp((prev) =>
        prev && prev.id === jobPostId
          ? { ...prev, stage: "REJECTED", status: "WITHDRAWN" }
          : prev
      );
    } catch {
      /* giữ UI */
    }
  }

  // Reset to APPLIED
  async function onResetApplied(jobPostId: number) {
    try {
      await fetch(`${API_BASE}/applications/${jobPostId}/reset-applied`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      setApps((arr) =>
        arr.map((a) =>
          a.id === jobPostId ? { ...a, stage: "APPLIED", status: "ACTIVE" } : a
        )
      );
      setDetailApp((prev) =>
        prev && prev.id === jobPostId
          ? {
              ...prev,
              stage: "APPLIED",
              status: "ACTIVE",
              timeline: [
                {
                  time: new Date().toISOString(),
                  text: "Stage: applied (via reset)",
                },
                ...(prev.timeline || []),
              ],
            }
          : prev
      );
    } catch {
      /* giữ UI */
    }
  }

  /* =================================== RENDER =================================== */

  const sourceLabel =
    sourceFilter === "ALL" ? "All" : sourcePretty[sourceFilter];
  const stageLabel = stageFilter === "ALL" ? "All" : stagePretty[stageFilter];
  const jobLabel = jobFilter === "ALL" ? "All" : jobFilter;

  return (
    <div className="p-4">
      <div className="mx-auto max-w-[1600px] space-y-4">
        {/* KPI Row */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <KPI
            title="Total Applications"
            value={apps.length}
            icon={Users}
            tone="from-indigo-50 dark:from-indigo-900/20"
          />
          <KPI
            title="Pending Review"
            value={
              apps.filter((a) => a.stage === "APPLIED" || a.stage === "SCREEN")
                .length
            }
            icon={Briefcase}
            tone="from-emerald-50 dark:from-emerald-900/20"
          />
          <KPI
            title="Interviews"
            value={apps.filter((a) => a.stage === "INTERVIEW").length}
            icon={UserRoundCheck}
            tone="from-amber-50 dark:from-amber-900/20"
          />
          <KPI
            title="Offers / Hires"
            value={`${apps.filter((a) => a.stage === "OFFER").length} / ${apps.filter((a) => a.stage === "HIRED").length}`}
            icon={Sparkle}
            tone="from-fuchsia-50 dark:from-fuchsia-900/20"
          />
        </div>

        {/* Filters */}
        <Card className="rounded-2xl">
          <CardContent className="flex flex-wrap items-center gap-2 p-4">
            <div className="relative">
              <Search className="text-muted-foreground pointer-events-none absolute left-2 top-2.5 h-4 w-4" />
              <Input
                placeholder="Search candidate / email / job…"
                className="w-80 pl-8"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>

            {/* Job */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="gap-2"
                >
                  <Filter className="h-4 w-4" /> Job: {jobLabel}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuItem onClick={() => setJobFilter("ALL")}>
                  All
                </DropdownMenuItem>
                {jobOptions.map((t) => (
                  <DropdownMenuItem
                    key={t}
                    onClick={() => setJobFilter(t)}
                  >
                    {t}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Stage */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="gap-2"
                >
                  Stage: {stageLabel}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => setStageFilter("ALL")}>
                  All
                </DropdownMenuItem>
                {stageOrder.map((s) => (
                  <DropdownMenuItem
                    key={s}
                    onClick={() => setStageFilter(s)}
                  >
                    {stagePretty[s]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Source */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="gap-2"
                >
                  Source: {sourceLabel}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => setSourceFilter("ALL")}>
                  All
                </DropdownMenuItem>
                {(["jobBoard", "referral", "agency", "other"] as Source[]).map(
                  (s) => (
                    <DropdownMenuItem
                      key={s}
                      onClick={() => setSourceFilter(s)}
                    >
                      {sourcePretty[s]}
                    </DropdownMenuItem>
                  )
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Status */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="gap-2"
                >
                  Status: {statusFilter === "ALL" ? "All" : statusFilter}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => setStatusFilter("ALL")}>
                  All
                </DropdownMenuItem>
                {(["ACTIVE", "WITHDRAWN", "REJECTED", "HIRED"] as Status[]).map(
                  (s) => (
                    <DropdownMenuItem
                      key={s}
                      onClick={() => setStatusFilter(s)}
                    >
                      {s}
                    </DropdownMenuItem>
                  )
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="ml-auto">
              <Button
                variant="outline"
                onClick={exportCSV}
              >
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="rounded-2xl">
          <CardHeader className="space-y-1">
            <CardTitle>Applications</CardTitle>
            <CardDescription>
              Tất cả đơn ứng tuyển, click hàng để xem chi tiết
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-3 rounded-xl border bg-rose-50 p-3 text-rose-700">
                {error}
              </div>
            )}
            <div className="overflow-hidden rounded-2xl border">
              <table className="w-full border-collapse text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    {[
                      { key: "candidateName", label: "Candidate" },
                      { key: "email", label: "Email" },
                      { key: "jobTitle", label: "Job" },
                      { key: "stage", label: "Stage" },
                      { key: "status", label: "Status" },
                      { key: "source", label: "Source" },
                      { key: "rating", label: "Rating" },
                      { key: "appliedAt", label: "Applied At" },
                    ].map((c) => (
                      <th
                        key={c.key}
                        className="cursor-pointer select-none p-3 text-left"
                        onClick={() => {
                          const k = c.key as SortKey;
                          if (sortKey === k) setSortAsc(!sortAsc);
                          else {
                            setSortKey(k);
                            setSortAsc(true);
                          }
                        }}
                      >
                        <div className="inline-flex items-center gap-1">
                          {c.label}
                          {sortKey === (c.key as SortKey)
                            ? sortAsc
                              ? " ▲"
                              : " ▼"
                            : ""}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading &&
                    Array.from({ length: 3 }).map((_, idx) => (
                      <tr
                        key={idx}
                        className="border-t"
                      >
                        <td
                          colSpan={8}
                          className="text-muted-foreground p-3"
                        >
                          Loading…
                        </td>
                      </tr>
                    ))}

                  {!loading &&
                    rows.map((a, idx) => (
                      <tr
                        key={a.id}
                        onClick={() => onOpenDetail(a)}
                        className={cn(
                          "hover:bg-muted/40 border-t transition",
                          idx % 2 === 1 && "bg-muted/20"
                        )}
                      >
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="/avatars/placeholder.png" />
                              <AvatarFallback>
                                {a.candidateName.slice(0, 1) || "?"}
                              </AvatarFallback>
                            </Avatar>
                            <div className="font-medium">
                              {a.candidateName || "—"}
                            </div>
                          </div>
                        </td>
                        <td className="p-3">{a.email || "—"}</td>
                        <td className="p-3">
                          {a.companyName
                            ? `${a.jobTitle} — ${a.companyName}`
                            : a.jobTitle}
                        </td>
                        <td className="p-3">{stagePretty[a.stage]}</td>
                        <td className="p-3">
                          <Badge
                            className={`${statusColor[a.status]} border-0`}
                          >
                            {a.status}
                          </Badge>
                        </td>
                        <td className="p-3">{sourcePretty[a.source]}</td>
                        <td className="p-3">
                          <div className="inline-flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={cn(
                                  "h-3.5 w-3.5",
                                  i < a.rating ? "fill-current" : ""
                                )}
                              />
                            ))}
                          </div>
                        </td>
                        <td className="p-3">
                          <TimeText iso={a.appliedAt} />
                        </td>
                      </tr>
                    ))}

                  {!loading && rows.length === 0 && (
                    <tr>
                      <td
                        colSpan={8}
                        className="text-muted-foreground p-8 text-center"
                      >
                        No applications
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {!loading && (
              <div className="mt-3 flex items-center justify-between text-sm">
                <div>
                  Showing <b>{rows.length}</b> of <b>{total}</b>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                  >
                    Prev
                  </Button>
                  <div>
                    Page {page} / {maxPage}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
                    disabled={page === maxPage}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Drilldown Dialog (popup) */}
        <Dialog
          open={openDetail}
          onOpenChange={setOpenDetail}
        >
          <DialogContent className="max-h-[90vh] overflow-hidden rounded-2xl p-0 sm:max-w-5xl">
            {detailApp && (
              <div className="grid gap-0 md:grid-cols-5">
                {/* LEFT */}
                <div className="border-r md:col-span-2">
                  <DialogHeader className="p-4">
                    <DialogTitle className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="/avatars/placeholder.png" />
                        <AvatarFallback>
                          {detailApp.candidateName.slice(0, 1) || "?"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-base font-semibold leading-tight">
                          {detailApp.candidateName || "—"}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {detailApp.jobTitle}
                        </div>
                      </div>
                    </DialogTitle>
                  </DialogHeader>
                  <Separator />
                  <div className="space-y-4 p-4">
                    <InfoRow
                      icon={Mail}
                      label="Email"
                      value={detailApp.email || "—"}
                    />
                    {detailApp.phone && (
                      <InfoRow
                        icon={Phone}
                        label="Phone"
                        value={detailApp.phone}
                      />
                    )}
                    <InfoRow
                      icon={Briefcase}
                      label="Stage"
                      value={stagePretty[detailApp.stage]}
                    />
                    <InfoRow
                      icon={FileText}
                      label="Resume"
                      value={
                        detailApp.resumeUrl ? (
                          <a
                            className="inline-flex items-center gap-1 underline"
                            href={detailApp.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <LinkIcon className="h-3.5 w-3.5" />
                            Open
                          </a>
                        ) : (
                          "—"
                        )
                      }
                    />
                    {(detailApp.tags?.length ?? 0) > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {(detailApp.tags ?? []).map((t) => (
                          <Badge
                            key={t}
                            variant="secondary"
                            className="gap-1"
                          >
                            <Tag className="h-3 w-3" /> {t}
                          </Badge>
                        ))}
                      </div>
                    )}
                    {/* Optional local note/rating (client-only, not persisted) */}
                    <div>
                      <div className="mb-1 text-sm font-medium">Rating</div>
                      <div className="inline-flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "h-4 w-4",
                              i < detailApp.rating ? "fill-current" : ""
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 text-sm font-medium">Note</div>
                      <Textarea
                        defaultValue={detailApp.note ?? ""}
                        placeholder="Add internal note…"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        onClick={() => onResetApplied(detailApp.id)}
                        variant="secondary"
                        className="gap-1"
                        disabled={detailApp.stage === "APPLIED"}
                      >
                        <RotateCcw className="h-4 w-4" />
                        {detailApp.stage === "APPLIED"
                          ? "Already Applied"
                          : "Reset to Applied"}
                      </Button>
                      <Button
                        onClick={() => onWithdraw(detailApp.id)}
                        variant={
                          detailApp.status === "WITHDRAWN"
                            ? "outline"
                            : "destructive"
                        }
                        className="gap-1"
                        disabled={detailApp.status === "WITHDRAWN"}
                      >
                        <X className="h-4 w-4" />
                        {detailApp.status === "WITHDRAWN"
                          ? "Withdrawn"
                          : "Withdraw Application"}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="md:col-span-3">
                  <div className="p-4">
                    <div className="mb-2 text-sm font-medium">Timeline</div>
                    <ScrollArea className="h-[260px] rounded-xl border p-3">
                      <div className="space-y-3">
                        {detailApp.timeline.map((t, i) => (
                          <motion.div
                            key={`${t.time}-${i}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="rounded-lg border p-2"
                          >
                            <div className="text-muted-foreground text-xs">
                              <TimeText iso={t.time} />
                            </div>
                            <div className="text-sm">{t.text}</div>
                          </motion.div>
                        ))}
                        {detailApp.timeline.length === 0 && (
                          <div className="text-muted-foreground text-sm">
                            No timeline
                          </div>
                        )}
                      </div>
                    </ScrollArea>

                    <div className="mt-4">
                      <Card className="rounded-xl">
                        <CardHeader className="py-3">
                          <CardTitle className="text-base">Meta</CardTitle>
                          <CardDescription>Source & status</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          {detailApp.companyName && (
                            <div className="flex items-center justify-between">
                              <span>Company</span>
                              <Badge variant="outline">
                                {detailApp.companyName}
                              </Badge>
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <span>Status</span>
                            <Badge
                              className={`${statusColor[detailApp.status]} border-0`}
                            >
                              {detailApp.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Applied at</span>
                            <span>
                              <TimeText iso={detailApp.appliedAt} />
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

/* =========================== SUB COMPONENTS =========================== */

function KPI({
  title,
  value,
  icon: Icon,
  tone,
}: {
  title: string;
  value: number | string;
  icon: React.ElementType;
  tone: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="overflow-hidden rounded-2xl">
        <div className={`bg-gradient-to-r ${tone} to-transparent p-4`}>
          <div className="flex items-center justify-between">
            <div className="text-muted-foreground text-sm">{title}</div>
            <div className="bg-background rounded-xl border p-2">
              <Icon className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-semibold">{value}</div>
        </div>
      </Card>
    </motion.div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="bg-background rounded-md border p-2">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-muted-foreground text-xs">{label}</div>
        <div className="break-all text-sm">{value}</div>
      </div>
    </div>
  );
}

/* =========================== UTIL =========================== */
function exportCSV() {
  const header = [
    "Candidate",
    "Email",
    "Job",
    "Company",
    "Stage",
    "Status",
    "Source",
    "Rating",
    "AppliedAt",
  ];
  const rows = Array.from(document.querySelectorAll("table tbody tr"))
    .map((tr) => {
      const tds = tr.querySelectorAll("td");
      if (tds.length < 8) return null;
      const jobCell = tds[2].textContent?.trim() ?? "";
      const [job, company] = jobCell.includes("—")
        ? jobCell.split("—").map((s) => s.trim())
        : [jobCell, ""];
      return [
        tds[0].textContent?.trim() ?? "",
        tds[1].textContent?.trim() ?? "",
        job,
        company,
        tds[3].textContent?.trim() ?? "",
        tds[4].textContent?.trim() ?? "",
        tds[5].textContent?.trim() ?? "",
        tds[6].textContent?.trim() ?? "",
        tds[7].textContent?.trim() ?? "",
      ];
    })
    .filter(Boolean) as string[][];

  const csv = [header, ...rows]
    .map((row) =>
      row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "applications.csv";
  a.click();
  URL.revokeObjectURL(url);
}
