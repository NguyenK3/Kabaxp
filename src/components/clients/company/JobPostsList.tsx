"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/components/clients/company/api";
import {
  JobPostUI,
  JobPostBackend,
} from "@/components/clients/company/company";
import { toJobPostUI } from "@/components/clients/company/mappers";
import {
  Search,
  MapPin,
  Briefcase,
  CalendarDays,
  UserRound,
} from "lucide-react";
import Link from "next/link";

function useJobPosts(companyId: number) {
  const [raw, setRaw] = useState<JobPostBackend[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.listCompanyJobPosts(companyId);
        if (!mounted) return;
        setRaw(res);
        console.log(res);
      } catch (e: any) {
        if (!mounted) return;
        setError(e?.message || "Không tải được tin tuyển dụng");
        setRaw([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [companyId]);

  const items = useMemo<JobPostUI[]>(() => toJobPostUI(raw || []), [raw]);
  return { items, loading, error };
}

export function JobPostsList({ companyId }: { companyId: number }) {
  const { items, loading, error } = useJobPosts(companyId);
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("all");
  const [level, setLevel] = useState<string>("all");

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return items.filter((it) => {
      const hay = [
        it.title,
        it.location || "",
        ...(it.tags || []),
        it.excerpt || "",
      ]
        .join(" \n ")
        .toLowerCase();
      const matchQ = !qq || hay.includes(qq);
      const matchType =
        type === "all" || (it.employmentType || "").toLowerCase() === type;
      const matchLevel =
        level === "all" || (it.level || "").toLowerCase() === level;
      return matchQ && matchType && matchLevel;
    });
  }, [items, q, type, level]);

  return (
    <div className="mx-auto w-[75%] p-4">
      {/* Filters */}
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-xl border px-3 py-2">
          <Search className="h-4 w-4 opacity-60" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm theo chức danh, kỹ năng, địa điểm..."
            className="w-full bg-transparent outline-none"
          />
        </div>
        <select
          className="rounded-xl border px-3 py-2"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="all">Loại hình</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="intern">Intern</option>
          <option value="contract">Contract</option>
        </select>
        <select
          className="rounded-xl border px-3 py-2"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="all">Cấp bậc</option>
          <option value="junior">Junior</option>
          <option value="mid">Mid</option>
          <option value="senior">Senior</option>
          <option value="lead">Lead</option>
        </select>
      </div>

      {/* States */}
      {loading && (
        <div className="py-8 text-center text-sm opacity-60">
          Đang tải tin tuyển dụng…
        </div>
      )}
      {error && <div className="py-2 text-sm text-red-500">{error}</div>}
      {!loading && filtered.length === 0 && (
        <div className="py-12 text-center text-sm opacity-60">
          Chưa có tin tuyển dụng phù hợp.
        </div>
      )}

      {/* List */}
      <ul className="grid grid-cols-1 gap-4">
        {filtered.map((job) => (
          <li
            key={job.id}
            className="rounded-2xl border p-4 transition hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">
                  <Link
                    href={`/jobs/details/${job.id}`}
                    className="hover:underline"
                  >
                    {job.title}
                  </Link>
                </h3>
                {job.excerpt && (
                  <p className="mt-2 text-sm text-gray-600">{job.excerpt}</p>
                )}
                <div className="mt-2 flex flex-wrap gap-3 text-sm opacity-80">
                  {job.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </span>
                  )}
                  {job.employmentType && (
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-4 w-4" />
                      {job.employmentType}
                    </span>
                  )}
                  {job.level && (
                    <span className="inline-flex items-center gap-1">
                      Cấp bậc: {job.level}
                    </span>
                  )}
                  {job.postedDate && (
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-4 w-4" />
                      {new Date(job.postedDate).toLocaleDateString("vi-VN")}
                    </span>
                  )}
                </div>

                {job.tags?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.map((t, i) => (
                      <span
                        key={i}
                        className="rounded-full border px-2 py-1 text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="text-right">
                {job.salaryLabel && (
                  <div className="text-sm font-medium">{job.salaryLabel}</div>
                )}
                <div className="mt-2 space-y-1 text-xs opacity-70">
                  {job.recruiterName && (
                    <div className="inline-flex items-center gap-1">
                      <UserRound className="h-3 w-3" />
                      {job.recruiterName}
                    </div>
                  )}
                  {job.hiringManagerName && (
                    <div className="inline-flex items-center gap-1">
                      <UserRound className="h-3 w-3" />
                      {job.hiringManagerName}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <a
                href={`/jobs/details/${job.id}`}
                className="rounded-xl bg-black px-3 py-2 text-sm text-white"
              >
                Xem chi tiết
              </a>
              <button
                className="rounded-xl border px-3 py-2 text-sm"
                onClick={() => alert("Ứng tuyển (demo)")}
              >
                Ứng tuyển
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
