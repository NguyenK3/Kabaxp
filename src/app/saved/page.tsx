// app/saved-jobs/page.tsx
"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/api/token";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";

type CompanySummary = {
  id: number;
  name: string;
  logoCompany?: any;
  industryCompany?: string | null;
  sizeCompany?: number | null;
  location?: any;
};

type JobCore = {
  id: number;
  nameJob: string | null;
  typeJob?: string | null;
  salaryFrom?: number | null;
  salaryTo?: number | null;
  currency?: string | null;
  experienceYearsMin?: number | null;
  experienceYearsMax?: number | null;
  domain?: string | null;
  major?: string | null;
  summaryJob?: string | null;
  shiftHours?: string | null;
  numberOfHires?: number | null;
};

type JobDescriptionLite = {
  id: number;
  createdAt: string;
  job: JobCore;
};

export type SavedJobItem = {
  id: number; // jobPostId
  postedDate: string | null;
  validUntil: string | null;
  status: string | null;
  company: CompanySummary | null;
  jobDescription: JobDescriptionLite;
  savedAt: string;
};

type SavedJobsResponse = {
  total: number;
  items: SavedJobItem[];
};

type FilterTab = "all" | "open";

function formatDate(input: string | null) {
  if (!input) return "—";
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function formatSalary(job: JobCore) {
  const { salaryFrom, salaryTo, currency } = job;
  if (salaryFrom == null && salaryTo == null) return "Thỏa thuận";

  const fmt = (v: number) =>
    new Intl.NumberFormat("vi-VN", {
      maximumFractionDigits: 0,
    }).format(v);

  if (salaryFrom != null && salaryTo != null) {
    return `${fmt(salaryFrom)} - ${fmt(salaryTo)} ${currency ?? "VND"}`;
  }
  if (salaryFrom != null) return `Từ ${fmt(salaryFrom)} ${currency ?? "VND"}`;
  return `Tối đa ${fmt(salaryTo!)} ${currency ?? "VND"}`;
}

function isJobOpen(item: SavedJobItem) {
  const now = new Date();
  const validUntilOk =
    !item.validUntil || new Date(item.validUntil).getTime() > now.getTime();
  const statusOk = item.status ? item.status.toUpperCase() !== "CLOSED" : true;
  return validUntilOk && statusOk;
}

function SavedJobsPage() {
  const router = useRouter();
  const [data, setData] = useState<SavedJobsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const res = await apiFetch("/jobs/saved");
        const json = (await res.json()) as SavedJobsResponse;

        if (!cancelled) setData(json);
      } catch (err: any) {
        console.error(err);

        if (!cancelled) {
          if (err instanceof Error && err.message === "UNAUTHORIZED") {
            setError("Bạn cần đăng nhập để xem việc làm đã lưu.");
            router.push("/auth/login");
          } else {
            setError("Đã xảy ra lỗi khi tải việc làm đã lưu.");
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const filteredItems = useMemo(() => {
    if (!data) return [];
    if (filter === "all") return data.items;
    return data.items.filter(isJobOpen);
  }, [data, filter]);

  const handleUnsave = async (jobPostId: number) => {
    try {
      const res = await apiFetch(`/jobs/${jobPostId}/save`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Unsave failed");
      }

      setData((prev) =>
        prev
          ? {
              ...prev,
              items: prev.items.filter((j) => j.id !== jobPostId),
              total: prev.total - 1,
            }
          : prev
      );

      toast.success("Đã bỏ lưu việc làm.");
    } catch (err: any) {
      console.error(err);
      if (err instanceof Error && err.message === "UNAUTHORIZED") {
        router.push("/auth/login");
        return;
      }
      toast.error("Không thể bỏ lưu. Vui lòng thử lại.");
    }
  };

  const handleGoToJob = (job: SavedJobItem) => {
    // Tùy routing FE: dùng job.jobDescription.job.id hoặc jobPostId
    const jobId = job.jobDescription.job.id;
    window.location.href = `/jobs/${jobId}`;
  };

  return (
    <>
      <HeaderPageClient />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Việc làm đã lưu
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Xem lại những cơ hội bạn đã đánh dấu để không bỏ lỡ.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/60 p-1 shadow-sm ring-1 ring-slate-200 backdrop-blur">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filter === "all"
                  ? "bg-slate-900 text-slate-50 shadow-sm"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setFilter("open")}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filter === "open"
                  ? "bg-slate-900 text-slate-50 shadow-sm"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Đang mở
            </button>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-3/4 rounded bg-slate-200" />
                    <div className="h-3 w-1/3 rounded bg-slate-100" />
                  </div>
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

        {/* Error state */}
        {!loading && error && (
          <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && data && data.total === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center">
            <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
              Chưa có việc làm nào được lưu
            </div>
            <h2 className="text-lg font-semibold text-slate-800">
              Hãy bắt đầu khám phá việc làm thôi!
            </h2>
            <p className="max-w-md text-sm text-slate-500">
              Khi bạn tìm thấy việc phù hợp, bấm nút{" "}
              <span className="font-medium">“Lưu”</span> để tiện xem lại tại
              đây.
            </p>
            <button
              onClick={() => (window.location.href = "/")}
              className="mt-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-slate-50 shadow-sm transition hover:bg-slate-800"
            >
              Khám phá việc làm
            </button>
          </div>
        )}

        {/* List */}
        {!loading && !error && filteredItems.length > 0 && (
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
            >
              {filteredItems.map((item) => {
                const job = item.jobDescription.job;
                const company = item.company;

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.18 }}
                    className="group flex h-full flex-col justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md"
                  >
                    {/* header */}
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xs font-semibold text-slate-600">
                        {/* Logo placeholder */}
                        {company?.logoCompany ? (
                          <img
                            src={
                              typeof company.logoCompany === "string"
                                ? company.logoCompany
                                : (company.logoCompany.url ?? "")
                            }
                            alt={company.name}
                            className="h-full w-full rounded-xl object-cover"
                          />
                        ) : (
                          (company?.name ?? "Công ty")[0]
                        )}
                      </div>
                      <div className="flex-1">
                        <h2 className="line-clamp-2 text-sm font-semibold text-slate-900">
                          {job.nameJob ?? "Chưa có tiêu đề"}
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                          {company?.name ?? "Công ty chưa cập nhật"}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2 py-1 text-[10px] font-medium ${
                          isJobOpen(item)
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                            : "bg-slate-100 text-slate-500 ring-1 ring-slate-200"
                        }`}
                      >
                        {isJobOpen(item) ? "Đang mở" : "Đã đóng"}
                      </span>
                    </div>

                    {/* body */}
                    <div className="mt-3 space-y-2 text-xs text-slate-600">
                      <p className="line-clamp-2">
                        {job.summaryJob ?? "Chưa có mô tả ngắn."}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {job.typeJob && (
                          <span className="rounded-full bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">
                            {job.typeJob}
                          </span>
                        )}
                        <span className="rounded-full bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">
                          Lương: {formatSalary(job)}
                        </span>
                        {job.experienceYearsMin != null && (
                          <span className="rounded-full bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">
                            Kinh nghiệm: {job.experienceYearsMin}+ năm
                          </span>
                        )}
                      </div>
                    </div>

                    {/* footer */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                      <div className="space-y-1">
                        <p>
                          Lưu lúc{" "}
                          <span className="font-medium">
                            {formatDate(item.savedAt)}
                          </span>
                        </p>
                        <p>
                          Hết hạn:{" "}
                          <span className="font-medium">
                            {formatDate(item.validUntil)}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleGoToJob(item)}
                          className="rounded-full px-3 py-1 text-[11px] font-medium text-slate-700 ring-1 ring-slate-300 transition hover:bg-slate-50"
                        >
                          Xem chi tiết
                        </button>
                        <button
                          onClick={() => handleUnsave(item.id)}
                          className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-medium text-slate-50 shadow-sm transition hover:bg-slate-800"
                        >
                          Bỏ lưu
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
      <FooterSearch />
    </>
  );
}

export default function SavedJobsPageClient() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang tải trang lưu công việc...
        </div>
      }
    >
      <SavedJobsPage />
    </Suspense>
  );
}
