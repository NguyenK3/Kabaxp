// app/recommended-jobs/page.tsx
"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { getAccessToken } from "@/api/token";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

// ==== Kiểu dữ liệu trả về từ /recommendation-ai (đơn giản hoá dựa trên backend) ====
type JobSummary = {
  nameJob: string | null;
  summaryJob: string | null;
  salaryFrom?: number | null;
  salaryTo?: number | null;
  currency?: string | null;
};

type RecommendedJob = {
  jobPostId: number;
  score: number; // 0..1
  reasons: string[];
  matchedSignals: string[];
  jobPost: {
    id: number;
    postedDate: string | Date;
    company: {
      id: number;
      name: string;
      logoCompany?: any;
    };
    jobDescription: {
      job: JobSummary;
    } | null;
  } | null;
};

const LIMIT = 20; // tối đa 20 theo aiRecommendQuerySchema
const PAGE_SIZE = 3;

function formatDate(input: string | Date | null | undefined) {
  if (!input) return "—";
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function formatSalary(j?: JobSummary | null) {
  if (!j) return "Thỏa thuận";
  const { salaryFrom, salaryTo, currency } = j;

  const fmt = (v: number) =>
    new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(v);

  if (salaryFrom == null && salaryTo == null) return "Thỏa thuận";

  if (salaryFrom != null && salaryTo != null) {
    return `${fmt(salaryFrom)} - ${fmt(salaryTo)} ${currency ?? "VND"}`;
  }
  if (salaryFrom != null) return `Từ ${fmt(salaryFrom)} ${currency ?? "VND"}`;
  return `Tối đa ${fmt(salaryTo!)} ${currency ?? "VND"}`;
}

function getLogoUrl(logoCompany: any): string | null {
  if (!logoCompany) return null;
  if (typeof logoCompany === "string") return logoCompany;
  if (typeof logoCompany === "object") {
    if (typeof (logoCompany as any).url === "string") {
      return (logoCompany as any).url;
    }
  }
  return null;
}

function toPercent(score: number) {
  const pct = Math.round(score * 100);
  return `${pct}% phù hợp`;
}

function RecommendedJobsPage() {
  const router = useRouter();

  const [jobs, setJobs] = useState<RecommendedJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // ==== Fetch AI recommendations ====
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const token = getAccessToken();
        if (!token) {
          setError("Bạn cần đăng nhập để xem việc làm phù hợp.");
          router.push("/auth/login");
          return;
        }

        const res = await fetch(
          `${API_BASE}/recommendation-ai?limit=${LIMIT}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
            credentials: "include",
          }
        );

        if (res.status === 401) {
          setError("Bạn cần đăng nhập để xem việc làm phù hợp.");
          toast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
          router.push("/auth/login");
          return;
        }

        if (!res.ok) {
          throw new Error("FETCH_FAILED");
        }

        const json = (await res.json()) as RecommendedJob[];

        if (cancelled) return;

        // sắp xếp theo score giảm dần cho chắc
        const sorted = [...json].sort((a, b) => b.score - a.score);
        setJobs(sorted);
        setPage(1);
      } catch (err) {
        console.error(err);
        if (cancelled) return;

        setError("Không thể tải danh sách việc làm phù hợp lúc này.");
        toast.error("Đã xảy ra lỗi khi tải gợi ý việc làm.");
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [router]);

  // ==== Pagination ====
  const totalPages = useMemo(
    () => (jobs.length ? Math.ceil(jobs.length / PAGE_SIZE) : 1),
    [jobs.length]
  );

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    return jobs.slice(start, end);
  }, [jobs, page]);

  const handleChangePage = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewDetail = (job: RecommendedJob) => {
    const jobPostId = job.jobPost?.id ?? job.jobPostId;
    router.push(`/jobs/details/${jobPostId}`);
  };

  const handleRefresh = () => {
    // Đơn giản: refresh lại trang (Next app router)
    router.refresh();
  };

  // ==== UI ====
  return (
    <>
      <HeaderPageClient />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Việc làm phù hợp với bạn
            </h1>
            <p className="mt-1 max-w-xl text-sm text-slate-500">
              Gợi ý từ AI dựa trên hồ sơ và hành vi ứng tuyển của bạn. Các gợi ý
              được sắp xếp theo mức độ phù hợp.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100">
              AI Recommendations
            </div>
            <button
              onClick={handleRefresh}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              Làm mới gợi ý
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: PAGE_SIZE }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-slate-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-3/4 rounded bg-slate-200" />
                    <div className="h-3 w-1/2 rounded bg-slate-100" />
                  </div>
                  <div className="h-5 w-20 rounded-full bg-slate-100" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-full rounded bg-slate-100" />
                  <div className="h-2 w-5/6 rounded bg-slate-100" />
                  <div className="h-2 w-2/3 rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && jobs.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center">
            <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
              Chưa có gợi ý nào
            </div>
            <h2 className="text-lg font-semibold text-slate-800">
              Hãy hoàn thiện hồ sơ của bạn
            </h2>
            <p className="max-w-md text-sm text-slate-500">
              AI cần thêm thông tin về kỹ năng, kinh nghiệm và mục tiêu nghề
              nghiệp để gợi ý việc làm phù hợp hơn cho bạn.
            </p>
            <button
              onClick={() => router.push("/me/profile")}
              className="mt-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-slate-50 shadow-sm transition hover:bg-slate-800"
            >
              Cập nhật hồ sơ
            </button>
          </div>
        )}

        {/* List + Pagination */}
        {!loading && !error && jobs.length > 0 && (
          <>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <div>
                Đang hiển thị{" "}
                <span className="font-medium">
                  {(page - 1) * PAGE_SIZE + 1}
                </span>{" "}
                –{" "}
                <span className="font-medium">
                  {Math.min(page * PAGE_SIZE, jobs.length)}
                </span>{" "}
                trên <span className="font-medium">{jobs.length}</span> việc làm
                phù hợp.
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <span className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
                  Trang {page}/{totalPages}
                </span>
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              <motion.div
                key={page}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.2 }}
                className="grid gap-4 md:grid-cols-2"
              >
                {pageItems.map((item) => {
                  const jp = item.jobPost;
                  const jobCore = jp?.jobDescription?.job ?? null;
                  const company = jp?.company;
                  const logoUrl = getLogoUrl(company?.logoCompany);
                  const isExpanded = expandedId === item.jobPostId;

                  return (
                    <motion.article
                      key={item.jobPostId}
                      layout
                      className="group flex h-full flex-col justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md"
                    >
                      {/* Header */}
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xs font-semibold text-slate-600">
                          {logoUrl ? (
                            <img
                              src={logoUrl}
                              alt={company?.name ?? "Company logo"}
                              className="h-full w-full rounded-xl object-cover"
                            />
                          ) : (
                            (company?.name ?? "Công ty")[0]
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h2 className="line-clamp-2 text-sm font-semibold text-slate-900">
                                {jobCore?.nameJob ?? "Chưa có tiêu đề"}
                              </h2>
                              <p className="mt-1 text-xs text-slate-500">
                                {company?.name ?? "Công ty chưa cập nhật"}
                              </p>
                            </div>
                            <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 ring-1 ring-emerald-100">
                              {toPercent(item.score)}
                            </span>
                          </div>
                          <p className="mt-2 line-clamp-2 text-xs text-slate-600">
                            {jobCore?.summaryJob ?? "Chưa có mô tả ngắn."}
                          </p>
                        </div>
                      </div>

                      {/* Reasons */}
                      <div className="mt-3 border-t border-slate-100 pt-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) =>
                              prev === item.jobPostId ? null : item.jobPostId
                            )
                          }
                          className="flex w-full items-center justify-between gap-2 text-left text-[11px] font-medium text-slate-700"
                        >
                          <span>Tại sao phù hợp với bạn?</span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">
                            {item.reasons.length} lý do
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.ul
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="mt-2 space-y-1 overflow-hidden text-[11px] text-slate-600"
                            >
                              {item.reasons.map((r, idx) => (
                                <li
                                  key={idx}
                                  className="flex gap-2"
                                >
                                  <span className="mt-[3px] h-1 w-1 rounded-full bg-slate-400" />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Footer */}
                      <div className="mt-3 flex items-end justify-between gap-3 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                        <div className="space-y-1">
                          <p>
                            Lương:{" "}
                            <span className="font-medium">
                              {formatSalary(jobCore)}
                            </span>
                          </p>
                          <p>
                            Ngày đăng:{" "}
                            <span className="font-medium">
                              {formatDate(jp?.postedDate ?? null)}
                            </span>
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <div className="flex flex-wrap justify-end gap-1">
                            {item.matchedSignals.slice(0, 4).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <button
                            onClick={() => handleViewDetail(item)}
                            className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-medium text-slate-50 shadow-sm transition hover:bg-slate-800"
                          >
                            Xem chi tiết
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Pagination controls */}
            <div className="mt-4 flex items-center justify-center gap-2">
              <button
                onClick={() => handleChangePage(page - 1)}
                disabled={page === 1}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Trước
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const p = idx + 1;
                return (
                  <button
                    key={p}
                    onClick={() => handleChangePage(p)}
                    className={`h-7 w-7 rounded-full text-xs font-medium transition ${
                      p === page
                        ? "bg-slate-900 text-slate-50 shadow-sm"
                        : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}

              <button
                onClick={() => handleChangePage(page + 1)}
                disabled={page === totalPages}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Sau
              </button>
            </div>
          </>
        )}
      </main>
      <FooterSearch />
    </>
  );
}

export default function RecommendedJobsPageClient() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang tải trang gợi ý việc làm...
        </div>
      }
    >
      <RecommendedJobsPage />
    </Suspense>
  );
}
