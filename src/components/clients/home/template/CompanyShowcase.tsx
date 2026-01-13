"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  Star,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  Building2,
  ExternalLink,
  Users,
  Calendar,
  MapPin,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

// ==============================
// Types (match backend response)
// hydrateCompanies() trả về:
// [{ companyId, score, reasons, matchedSignals, company: {...full company} }]
// ==============================
type Company = {
  id: number;
  name: string;
  logoCompany: unknown | null;
  bannerCompany: unknown | null;
  summaryCompany: string | null;
  industryCompany: string | null;
  typeCompany: string | null;
  sizeCompany: number | null;
  foundedYear: number | null;
  location: unknown | null; // JsonB (string | {name|address} | string[])
  link: string | null;
  emailCompany: string | null;
};

type AiCompanyRec = {
  companyId: number;
  score: number;
  reasons: string[];
  matchedSignals: string[];
  company: Company | null;
};

// ==============================
// Helpers
// ==============================
const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

function getImageUrl(json: unknown | null | undefined): string | null {
  if (!json) return null;
  if (typeof json === "string") return json;
  if (typeof json === "object" && json && "url" in json) {
    const u = (json as any).url;
    if (typeof u === "string") return u;
  }
  return null;
}

function shortName(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

function safeText(v: unknown, fallback = "Đang cập nhật") {
  if (v == null) return fallback;
  if (typeof v === "string" && v.trim().length === 0) return fallback;
  return String(v);
}

function pickLocation(loc: unknown): string {
  if (!loc) return "N/A";
  if (typeof loc === "string") return loc;
  if (Array.isArray(loc)) {
    const first = loc.find((x) => typeof x === "string" && x.trim());
    return first ? String(first) : "N/A";
  }
  if (typeof loc === "object") {
    const anyLoc = loc as any;
    return (
      (typeof anyLoc.name === "string" && anyLoc.name) ||
      (typeof anyLoc.address === "string" && anyLoc.address) ||
      "N/A"
    );
  }
  return "N/A";
}

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

// score -> color
function scoreTint(score: number) {
  if (score >= 0.85) return "from-emerald-500 to-cyan-500";
  if (score >= 0.7) return "from-sky-500 to-indigo-500";
  return "from-amber-500 to-orange-500";
}

// ==============================
// UI pieces
// ==============================
function AiScoreBadge({ score }: { score: number }) {
  const pct = Math.round(score * 100);
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm",
          "bg-gradient-to-r",
          scoreTint(score)
        )}
      >
        <Sparkles className="mr-1 h-3.5 w-3.5" />
        AI score {score.toFixed(2)}
      </div>
      <div className="w-24">
        <Progress
          value={pct}
          className="h-1.5"
        />
      </div>
      <span className="text-[11px] font-semibold text-slate-600">{pct}%</span>
    </div>
  );
}

function SignalsRow({ signals }: { signals: string[] }) {
  if (!signals?.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {signals.slice(0, 5).map((s, i) => (
        <Badge
          key={i}
          variant="secondary"
          className="rounded-full bg-white"
        >
          {s}
        </Badge>
      ))}
    </div>
  );
}

function ReasonsBox({ reasons }: { reasons: string[] }) {
  if (!reasons?.length) return null;
  return (
    <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
      <div className="mb-1 font-semibold text-slate-900">Lý do AI chọn</div>
      <ul className="list-disc space-y-1 pl-4">
        {reasons.slice(0, 3).map((r, i) => (
          <li
            key={i}
            className="line-clamp-2"
          >
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompanyCard({
  rec,
  rank,
  variant,
}: {
  rec: AiCompanyRec;
  rank: number;
  variant: "featured" | "reputable";
}) {
  const c = rec.company;
  if (!c) return null;

  const logoUrl = getImageUrl(c.logoCompany);
  const bannerUrl = getImageUrl(c.bannerCompany);

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Card className="group relative h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-lg">
        {/* ===== Banner ===== */}
        <div className="relative h-36 w-full">
          {bannerUrl ? (
            <img
              src={bannerUrl}
              alt={`${c.name} banner`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-r from-emerald-50 via-sky-50 to-indigo-50" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div className="absolute left-4 top-4">
            <Badge
              className={cn(
                "rounded-full px-2.5 py-1 text-xs text-white shadow",
                variant === "featured" ? "bg-emerald-600" : "bg-sky-600"
              )}
            >
              #{rank} {variant === "featured" ? "Nổi bật" : "Uy tín"}
            </Badge>
          </div>

          <div className="absolute right-4 top-4">
            <div className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-900 shadow">
              {rec.score.toFixed(2)}
            </div>
          </div>

          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="line-clamp-2 text-lg font-semibold text-white drop-shadow">
              {c.name}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
              {safeText(c.industryCompany)}
            </p>
          </div>
        </div>

        <CardHeader className="flex flex-row items-start gap-3 pt-4">
          <Avatar className="-mt-10 h-12 w-12 shadow ring-2 ring-white">
            <AvatarImage src={logoUrl ?? undefined} />
            <AvatarFallback className="bg-emerald-50 font-semibold text-emerald-800">
              {shortName(c.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              {variant === "featured" && (
                <Star className="h-4 w-4 text-amber-500" />
              )}
              {variant === "reputable" && (
                <ShieldCheck className="h-4 w-4 text-sky-500" />
              )}
              <AiScoreBadge score={rec.score} />
            </div>

            <p className="mt-2 line-clamp-2 text-sm text-slate-700">
              {safeText(c.summaryCompany, "Chưa có mô tả ngắn")}
            </p>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 pb-5">
          <div className="flex flex-wrap gap-2 text-xs">
            <Badge
              variant="outline"
              className="rounded-full"
            >
              <Building2 className="mr-1 h-3.5 w-3.5" />
              {safeText(c.typeCompany)}
            </Badge>

            <Badge
              variant="outline"
              className="rounded-full"
            >
              <Users className="mr-1 h-3.5 w-3.5" />
              {c.sizeCompany ?? "?"} nhân sự
            </Badge>

            <Badge
              variant="outline"
              className="rounded-full"
            >
              <Calendar className="mr-1 h-3.5 w-3.5" />
              Năm {c.foundedYear ?? "?"}
            </Badge>

            <Badge
              variant="outline"
              className="rounded-full"
            >
              <MapPin className="mr-1 h-3.5 w-3.5" />
              {pickLocation(c.location)}
            </Badge>
          </div>

          <ReasonsBox reasons={rec.reasons} />

          <Separator />

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              <SignalsRow signals={rec.matchedSignals} />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
              <Button
                size="sm"
                className="h-9 w-full rounded-full sm:w-auto"
                onClick={() =>
                  toast.info("Đi tới danh sách việc làm của công ty")
                }
              >
                <Briefcase className="mr-1 h-4 w-4" />
                <Link href={`/company/${c.id}`}>Xem việc làm</Link>
              </Button>

              {c.link && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9 w-full rounded-full sm:w-auto"
                  onClick={() => window.open(c.link!, "_blank")}
                >
                  <ExternalLink className="mr-1 h-4 w-4" />
                  Trang công ty
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CompanyGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card
          key={i}
          className="overflow-hidden rounded-2xl"
        >
          <Skeleton className="h-36 w-full" />
          <div className="space-y-3 p-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-12 w-12 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
              <Skeleton className="h-8 w-12" />
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-20 w-full rounded-xl" />
          </div>
        </Card>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <Card className="mx-auto max-w-xl rounded-2xl border bg-white/80 p-8 text-center">
      <CardContent className="space-y-2">
        <div className="text-lg font-semibold text-slate-900">
          Chưa có dữ liệu
        </div>
        <div className="text-sm text-slate-600">
          Hệ thống chưa đủ tín hiệu để AI xếp hạng. Vui lòng thử lại sau.
        </div>
      </CardContent>
    </Card>
  );
}

// ==============================
// Pagination component
// ==============================
function Pagination({
  page,
  totalPages,
  onPage,
}: {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
      <Button
        size="sm"
        variant="outline"
        className="rounded-full"
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
      >
        <ChevronLeft className="mr-1 h-4 w-4" />
        Prev
      </Button>

      <div className="flex flex-wrap gap-1.5">
        {pages.map((p) => (
          <Button
            key={p}
            size="sm"
            variant={p === page ? "default" : "outline"}
            className="h-8 w-8 rounded-full px-0"
            onClick={() => onPage(p)}
          >
            {p}
          </Button>
        ))}
      </div>

      <Button
        size="sm"
        variant="outline"
        className="rounded-full"
        disabled={page >= totalPages}
        onClick={() => onPage(page + 1)}
      >
        Next
        <ChevronRightIcon className="ml-1 h-4 w-4" />
      </Button>
    </div>
  );
}

// ==============================
// Main Page
// ==============================
export default function CompanyShowcasePage() {
  const [featured, setFeatured] = React.useState<AiCompanyRec[]>([]);
  const [reputable, setReputable] = React.useState<AiCompanyRec[]>([]);
  const [loading, setLoading] = React.useState(true);

  // pagination state
  const [featuredPage, setFeaturedPage] = React.useState(1);
  const [reputablePage, setReputablePage] = React.useState(1);

  const featuredListRef = React.useRef<HTMLDivElement | null>(null);
  const reputableListRef = React.useRef<HTMLDivElement | null>(null);

  const FEATURED_PAGE_SIZE = 3; // page size for list AFTER top-3
  const REPUTABLE_PAGE_SIZE = 3;

  const fetchTopCompanies = React.useCallback(async () => {
    setLoading(true);
    try {
      const [fRes, rRes] = await Promise.all([
        fetch(`${API_BASE}/recommendation-ai/companies/featured`, {
          cache: "no-store",
        }),
        fetch(`${API_BASE}/recommendation-ai/companies/reputable`, {
          cache: "no-store",
        }),
      ]);

      if (!fRes.ok || !rRes.ok) {
        throw new Error("Không tải được dữ liệu top công ty");
      }

      const [fJson, rJson] = await Promise.all([fRes.json(), rRes.json()]);
      const fArr = Array.isArray(fJson) ? fJson : [];
      const rArr = Array.isArray(rJson) ? rJson : [];
      setFeatured(fArr);
      setReputable(rArr);

      // reset pages when refresh
      setFeaturedPage(1);
      setReputablePage(1);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchTopCompanies();
  }, [fetchTopCompanies]);

  const featuredTop3 = featured.slice(0, 3);
  const featuredRest = featured.slice(3);

  const featuredTotalPages = Math.max(
    1,
    Math.ceil(featuredRest.length / FEATURED_PAGE_SIZE)
  );
  const reputableTotalPages = Math.max(
    1,
    Math.ceil(reputable.length / REPUTABLE_PAGE_SIZE)
  );

  const featuredPageItems = featuredRest.slice(
    (featuredPage - 1) * FEATURED_PAGE_SIZE,
    featuredPage * FEATURED_PAGE_SIZE
  );

  const reputablePageItems = reputable.slice(
    (reputablePage - 1) * REPUTABLE_PAGE_SIZE,
    reputablePage * REPUTABLE_PAGE_SIZE
  );

  const goFeaturedPage = (p: number) => {
    const next = Math.min(Math.max(1, p), featuredTotalPages);
    setFeaturedPage(next);
    featuredListRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const goReputablePage = (p: number) => {
    const next = Math.min(Math.max(1, p), reputableTotalPages);
    setReputablePage(next);
    reputableListRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-50 via-emerald-50/50 to-sky-50">
      {/* ===== HERO ===== */}
      <section className="mx-auto max-w-6xl px-4 pt-10 md:px-6">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="relative overflow-hidden rounded-3xl border bg-white/70 p-6 shadow-sm backdrop-blur md:p-8"
        >
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <Badge className="rounded-full bg-emerald-600 px-3 py-1 text-xs text-white">
                AI Ranking
              </Badge>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Top công ty toàn hệ thống
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 md:text-base">
                Xếp hạng dựa trên tín hiệu tuyển dụng, tương tác người dùng và
                đánh giá chất lượng doanh nghiệp.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="rounded-full"
                onClick={fetchTopCompanies}
              >
                <TrendingUp className="mr-1 h-4 w-4" />
                Làm mới
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== CONTENT ===== */}
      <section className="mx-auto mt-6 max-w-6xl px-4 pb-14 md:px-6">
        <Tabs
          defaultValue="featured"
          className="w-full"
        >
          <ScrollArea className="w-full">
            <TabsList className="inline-flex w-max rounded-full bg-white/80 p-1 shadow-sm">
              <TabsTrigger
                value="featured"
                className="rounded-full px-4 py-2"
              >
                <Star className="mr-1 h-4 w-4" />
                Công ty nổi bật
              </TabsTrigger>
              <TabsTrigger
                value="reputable"
                className="rounded-full px-4 py-2"
              >
                <ShieldCheck className="mr-1 h-4 w-4" />
                Công ty uy tín
              </TabsTrigger>
            </TabsList>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>

          {/* ===== Featured ===== */}
          <TabsContent
            value="featured"
            className="mt-5 space-y-4"
          >
            {loading ? (
              <CompanyGridSkeleton />
            ) : featured.length === 0 ? (
              <EmptyState />
            ) : (
              <>
                {/* top 3 highlight row */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {featuredTop3.map((rec, i) => (
                    <CompanyCard
                      key={rec.companyId}
                      rec={rec}
                      rank={i + 1}
                      variant="featured"
                    />
                  ))}
                </div>

                {/* rest paginated */}
                {featuredRest.length > 0 && (
                  <div ref={featuredListRef}>
                    <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {featuredPageItems.map((rec, i) => (
                        <CompanyCard
                          key={rec.companyId}
                          rec={rec}
                          rank={(featuredPage - 1) * FEATURED_PAGE_SIZE + i + 4}
                          variant="featured"
                        />
                      ))}
                    </div>

                    <Pagination
                      page={featuredPage}
                      totalPages={featuredTotalPages}
                      onPage={goFeaturedPage}
                    />
                  </div>
                )}
              </>
            )}
          </TabsContent>

          {/* ===== Reputable ===== */}
          <TabsContent
            value="reputable"
            className="mt-5"
          >
            {loading ? (
              <CompanyGridSkeleton />
            ) : reputable.length === 0 ? (
              <EmptyState />
            ) : (
              <div ref={reputableListRef}>
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                  className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
                >
                  {reputablePageItems.map((rec, i) => (
                    <CompanyCard
                      key={rec.companyId}
                      rec={rec}
                      rank={(reputablePage - 1) * REPUTABLE_PAGE_SIZE + i + 1}
                      variant="reputable"
                    />
                  ))}
                </motion.div>

                <Pagination
                  page={reputablePage}
                  totalPages={reputableTotalPages}
                  onPage={goReputablePage}
                />
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* CTA cuối trang */}
        {/*<AnimatePresence>*/}
        {/*  {!loading && (featured.length > 0 || reputable.length > 0) && (*/}
        {/*    <motion.div*/}
        {/*      initial={{ opacity: 0, y: 8 }}*/}
        {/*      animate={{ opacity: 1, y: 0 }}*/}
        {/*      exit={{ opacity: 0 }}*/}
        {/*      className="mt-8"*/}
        {/*    >*/}
        {/*      <Card className="flex flex-col items-start justify-between gap-3 rounded-2xl border bg-white/80 p-5 md:flex-row md:items-center">*/}
        {/*        <div>*/}
        {/*          <div className="text-sm font-semibold text-slate-900">*/}
        {/*            Bạn là nhà tuyển dụng?*/}
        {/*          </div>*/}
        {/*          <div className="text-sm text-slate-600">*/}
        {/*            Hãy hoàn thiện hồ sơ để AI ưu tiên hiển thị trong Top.*/}
        {/*          </div>*/}
        {/*        </div>*/}
        {/*        <Button className="rounded-full">*/}
        {/*          <Link href={"/auth/login"}>Tạo / Cập nhật trang công ty</Link>*/}
        {/*          <ChevronRight className="ml-1 h-4 w-4" />*/}
        {/*        </Button>*/}
        {/*      </Card>*/}
        {/*    </motion.div>*/}
        {/*  )}*/}
        {/*</AnimatePresence>*/}
      </section>
    </div>
  );
}
