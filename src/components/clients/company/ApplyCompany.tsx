import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Input } from "@heroui/react";
import {
  SearchIcon,
  MapPin,
  BadgeCheck,
  Heart,
  ChevronRight,
} from "lucide-react";
import { ButtonCompany } from "@/components/clients/company/ButtonCompany";
import { api } from "@/components/clients/company/api";
import {
  JobPostBackend,
  JobPostUI,
  CompanyBackend,
} from "@/components/clients/company/company";
import { toJobPostUI } from "@/components/clients/company/mappers";

type ApplyCompanyProps = {
  companyId: number;
  companyName?: string;
};

function timeAgo(iso?: string | null) {
  if (!iso) return undefined;
  const now = new Date().getTime();
  const t = new Date(iso).getTime();
  const diff = Math.max(0, now - t);
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m || 1} phút trước`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} giờ trước`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d} ngày trước`;
  const w = Math.floor(d / 7);
  return `${w} tuần trước`;
}

function daysLeft(iso?: string | null) {
  if (!iso) return undefined;
  const end = new Date(iso).getTime();
  const now = new Date().setHours(0, 0, 0, 0);
  const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

function summarizeLocation(s?: string) {
  if (!s) return undefined;
  const arr = s
    .split(/,|;|\/|\||·|•/)
    .map((x) => x.trim())
    .filter(Boolean);
  if (arr.length === 0) return undefined;
  if (arr.length === 1) return arr[0];
  return `${arr[0]} & ${arr.length - 1} nơi khác`;
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md bg-gray-100 px-2.5 py-1 text-xs text-gray-700">
      {children}
    </span>
  );
}

export const ApplyCompany = ({ companyId, companyName }: ApplyCompanyProps) => {
  // data
  const [raw, setRaw] = useState<JobPostBackend[] | null>(null);
  const [company, setCompany] = useState<CompanyBackend | null>(null);
  // ui states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");

  // fetch jobs + company (để lấy logo)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const [jobs, c] = await Promise.all([
          api.listCompanyJobPosts(companyId),
          api.getCompany(companyId),
        ]);
        if (!mounted) return;
        setRaw(jobs);
        setCompany(c);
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

  const items: JobPostUI[] = useMemo(() => toJobPostUI(raw || []), [raw]);

  const byId = useMemo(() => {
    const map = new Map<number, JobPostBackend>();
    (raw || []).forEach((r) => map.set(r.id, r));
    return map;
  }, [raw]);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return items.filter((it) => {
      const hay = [it.title, it.location || "", ...(it.tags || [])]
        .join(" \n ")
        .toLowerCase();
      const matchQ = !qq || hay.includes(qq);
      const matchType =
        type === "all" || (it.employmentType || "").toLowerCase() === type;
      return matchQ && matchType;
    });
  }, [items, q, type]);

  const logoSrc = company?.logoCompany || undefined; // lấy logo từ Company
  const accent = "indigo"; // 🎨 Accent mới

  return (
    <section className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <h3 className="fonts-bold text-2xl text-black">
          Tin tuyển dụng{companyName ? ` tại ${companyName}` : ""}
        </h3>
        <div className="text-sm opacity-70">
          {loading
            ? "Đang tải..."
            : `${filtered.length}/${items.length} vị trí`}
        </div>
      </div>

      <div className="container mx-auto flex w-11/12 flex-col gap-4">
        {/* Filters */}
        <div className="flex w-full gap-3">
          <Input
            value={q}
            onValueChange={setQ}
            classNames={{
              base: "flex-1 border-2 border-gray-300 rounded-3xl shadow-sm",
              innerWrapper: "flex items-center space-x-2",
              input: "text-small",
            }}
            placeholder="Tìm theo chức danh, kỹ năng, địa điểm..."
            size="md"
            startContent={
              <SearchIcon
                size={22}
                className="text-gray-500"
              />
            }
            type="search"
          />
          <select
            className="rounded-3xl border-2 border-gray-300 px-4 py-2 text-sm"
            value={type}
            onChange={(e) => setType(e.target.value)}
            aria-label="Lọc theo loại hình"
          >
            <option value="all">Loại hình</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="intern">Intern</option>
            <option value="contract">Contract</option>
          </select>
          <ButtonCompany nameButton={"Tìm kiếm"} />
        </div>

        {/* States */}
        {error && <div className="text-sm text-red-500">{error}</div>}
        {!loading && filtered.length === 0 && (
          <div className="py-12 text-center text-sm opacity-60">
            Chưa có tin phù hợp.
          </div>
        )}

        {/* List cards — có logo + accent indigo */}
        <ul className="mb-5 grid gap-4">
          {filtered.slice(0, 6).map((job, i) => {
            const rawPost = byId.get(job.id);
            const valid =
              rawPost?.validUntil ||
              (rawPost as any)?.jobDescription?.job?.expiredDate ||
              null;
            const leftDays = daysLeft(valid);
            const ago = timeAgo(rawPost?.postedDate || job.postedDate);
            const locLabel = summarizeLocation(job.location);
            const salary = job.salaryLabel || "Thỏa thuận";

            return (
              <li
                key={job.id}
                className={`rounded-2xl border p-4 transition ${
                  i === 0 ? "bg-indigo-50" : "bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  {/* Left: logo + text */}
                  <div className="flex min-w-0 items-start gap-3">
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt={companyName || "Company logo"}
                        className="h-9 w-9 rounded-md border object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-md border bg-gray-50 text-xs text-gray-500">
                        {companyName?.[0] ?? "C"}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h4 className="text-base font-semibold text-gray-900">
                        <Link
                          href={`/jobs/details/${job.id}`}
                          className="hover:underline"
                        >
                          {job.title}
                        </Link>
                        <BadgeCheck
                          className={`ml-2 inline h-4 w-4 align-middle text-${accent}-600`}
                        />
                      </h4>

                      <div className="mt-2 flex flex-wrap gap-2">
                        <Pill>{salary}</Pill>
                        {locLabel && (
                          <Pill>
                            <MapPin className="mr-1 h-3.5 w-3.5" />
                            {locLabel}
                          </Pill>
                        )}
                        {ago && <Pill>{ago}</Pill>}
                      </div>
                    </div>
                  </div>

                  {/* Right: days left + heart */}
                  <div className="flex shrink-0 items-start gap-3">
                    <div
                      className={`whitespace-nowrap text-sm text-${accent}-600`}
                    >
                      {leftDays !== undefined && (
                        <>Còn {leftDays} ngày để ứng tuyển</>
                      )}
                    </div>
                    <button
                      className={`rounded-full p-1 text-${accent}-500 hover:bg-${accent}-50`}
                      aria-label="Yêu thích"
                      title="Yêu thích"
                    >
                      <Heart className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* View more */}
        {items.length > 6 && (
          <div className="mb-6 mt-2 flex items-center justify-center">
            <Link
              href={`/company/${companyId}`}
              className={`inline-flex items-center gap-2 rounded-full bg-${accent}-600 px-5 py-3 text-sm font-medium text-white hover:bg-${accent}-500`}
            >
              Xem thêm
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
