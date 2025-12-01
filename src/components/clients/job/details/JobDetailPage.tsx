// app/jobs/[slug]/SubscriptionDashboardPage.tsx
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import JobDetailPageIntro, {
  JobIntro,
} from "@/components/clients/job/details/JobDetailPageIntro";
import JobDetailPageMain, {
  GalleryItem,
  JobMain,
} from "@/components/clients/job/details/JobDetailPageMain";
import ApplyDialog from "@/components/clients/job/details/ApplyDialog";
import { getJson } from "@/components/clients/lib/jobsApi";
import { useParams, useSearchParams } from "next/navigation";
import axios from "axios";
import { clearTokens, getAccessToken } from "@/api/token";
import { toast } from "sonner";

/** ===== Types khớp payload backend ===== */
type CompanyDTO = {
  id: number;
  name: string;
  logoCompany?: string | null;
  bannerCompany?: string | null;
  emailCompany?: string | null;
  typeCompany?: string | null;
  industryCompany?: string | null;
  sizeCompany?: number | null;
  location?: string[] | null;
  foundedYear?: number | null;
  overviewCompany?: string | null;
  imageCompany?: string[] | null;
  descriptionCompany?: string | null;
  summaryCompany?: string | null;
  link?: string | null;
};
type BackendJobResponse = {
  job: {
    id: number;
    nameJob: string;
    typeJob: string;
    schedule?: { workDays?: string[]; weeklyHours?: number };
    skills?: string[];
    domain?: string;
    major?: string;
    experienceYearsMin?: number;
    experienceYearsMax?: number;
    salaryFrom?: number;
    salaryTo?: number;
    currency?: string;
    summaryJob?: string;
    shiftHours?: string;
    shiftDates?: string[];
    numberOfHires?: number;
  };
  descriptions?: Array<{
    id: number;
    describeJob?: string;
    requirementMandatory?: string;
    primitiveSkills?: string;
    createdAt: string;
    author?: { id: number; displayName: string; email: string };
  }>;
  company?: CompanyDTO;
  posts?: Array<{
    id: number;
    jobDescriptionId: number;
    companyId: number;
    recruiterId: number;
    hiringManagerId: number;
    postedDate: string;
    validUntil: string;
    status: string;
    userId: number | null;
    isOpen: boolean;
    company?: CompanyDTO;
  }>;
  benefits?: Array<{
    jobId: number;
    benefitId: number;
    jobDescriptionId: number;
    benefit: {
      id: number;
      createdAt: string;
      updatedAt: string;
      group: {
        id: number;
        code: string;
        titleBenefits: string;
        icon: string;
        subtitleBenefit?: { text?: string };
      };
    };
  }>;
  counts?: { descriptions: number; posts: number; benefits: number };
};

type AiRecItem = {
  jobPostId: number;
  score: number;
  reasons: string[];
  matchedSignals: string[];
  jobPost: {
    id: number;
    postedDate: string;
    company?: { id: number; name: string; logoCompany?: string | null } | null;
    jobDescription?: {
      job?: {
        nameJob?: string | null;
        summaryJob?: string | null;
        salaryFrom?: number | null;
        salaryTo?: number | null;
        currency?: string | null;
      } | null;
    } | null;
  } | null;
};

/** ===== Helpers ===== */
function joinUrl(base: string, path: string) {
  const b = (base || "").replace(/\/$/, "");
  const p = path.replace(/^\//, "");
  return `${b}/${p}`;
}

function getBaseUrl() {
  return (process.env.NEXT_PUBLIC_API_BASE || "").trim();
}

function formatVNDRange(min?: number, max?: number, currency?: string) {
  if (!min && !max) return "Thoả thuận";
  const fmt = (v: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: (currency || "VND") as any,
      maximumFractionDigits: 0,
    }).format(v);
  if (min && max) return `${fmt(min)} – ${fmt(max)}`;
  if (min) return `Từ ${fmt(min)}`;
  return `Đến ${fmt(max as number)}`;
}

function yExp(min?: number, max?: number) {
  if (!min && !max) return "Không yêu cầu";
  if (min && max) return `${min}–${max} năm`;
  if (min) return `≥ ${min} năm`;
  return `≤ ${max} năm`;
}

function dateVN(d?: string) {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString("vi-VN");
  } catch {
    return "—";
  }
}

function timeAgo(d?: string) {
  if (!d) return undefined;
  try {
    const now = Date.now();
    const t = new Date(d).getTime();
    const diff = Math.max(0, now - t);
    const days = Math.floor(diff / 86400000);
    if (days > 0) return `${days} ngày trước`;
    const hours = Math.floor(diff / 3600000);
    if (hours > 0) return `${hours} giờ trước`;
    const mins = Math.floor(diff / 60000);
    return `${mins} phút trước`;
  } catch {
    return undefined;
  }
}

/** ===== Data mapping ===== */
function splitBy(s?: string, seps: RegExp = /[;•,\n]+/g): string[] {
  return (s ? s.split(seps) : []).map((t) => t.trim()).filter(Boolean);
}

function pickCompany(data: BackendJobResponse): CompanyDTO | undefined {
  return data.company ?? data.posts?.[0]?.company ?? undefined;
}

function toIntroCompany(c: CompanyDTO) {
  return {
    name: c.name,
    logo: c.logoCompany ?? undefined,
    size: c.sizeCompany != null ? `${c.sizeCompany} nhân viên` : undefined,
    // có thể map rating/verified khi bạn có dữ liệu
    rating: undefined,
    verified: true,
  } as const;
}

function toMainCompany(c: CompanyDTO) {
  return {
    id: c.id,
    name: c.name,
    logo: c.logoCompany ?? undefined,
    size: c.sizeCompany != null ? `${c.sizeCompany} nhân viên` : undefined,
    industry: c.industryCompany ?? undefined,
    address: Array.isArray(c.location) ? c.location[0] : undefined,
    images: Array.isArray(c.imageCompany) ? c.imageCompany : undefined,
    email: c.emailCompany ?? undefined,
    website: c.link ?? undefined,
    about:
      c.overviewCompany ??
      c.summaryCompany ??
      c.descriptionCompany ??
      undefined,
    verified: true,
  } as const;
}

function mapToIntro(data: BackendJobResponse): JobIntro {
  const post = data.posts?.[0];
  const c = pickCompany(data);
  return {
    title: data.job.nameJob,
    location:
      Array.isArray(c?.location) && c!.location!.length > 0
        ? c!.location![0]
        : "—",
    experience: yExp(data.job.experienceYearsMin, data.job.experienceYearsMax),
    deadline: dateVN(post?.validUntil),
    urgent:
      post?.isOpen && post?.validUntil
        ? (new Date(post.validUntil).getTime() - Date.now()) /
            (1000 * 60 * 60 * 24) <=
          10
        : false,
    company: c ? toIntroCompany(c) : undefined,
    stats: { views: undefined, applicants: undefined, shortlisted: undefined },
    tags: data.job.skills ?? [],
  };
}

function mapToMain(data: BackendJobResponse): JobMain {
  const post = data.posts?.[0];
  const c = pickCompany(data);
  const desc = data.descriptions?.[0];

  const responsibilities = splitBy(desc?.describeJob, /[.;•\n]+/g);
  const requirements = splitBy(desc?.requirementMandatory, /[;•\n]+/g);
  const nice = splitBy(desc?.primitiveSkills, /[,;•\n]+/g);

  // Chuẩn hoá groups: title/icon/desc theo backend
  const groupsMap = new Map<
    string,
    { title: string; icon?: string; desc?: string }
  >();
  for (const item of data.benefits ?? []) {
    const g = item?.benefit?.group;
    if (!g) continue;
    const key = String(g.id ?? g.code ?? g.titleBenefits);
    if (!groupsMap.has(key)) {
      groupsMap.set(key, {
        title: g.titleBenefits,
        icon: g.icon,
        desc: g.subtitleBenefit?.text,
      });
    }
  }
  const benefitsGroups = Array.from(groupsMap.values());

  return {
    title: data.job.nameJob,
    salary: formatVNDRange(
      data.job.salaryFrom,
      data.job.salaryTo,
      data.job.currency
    ),
    location:
      Array.isArray(c?.location) && c!.location!.length > 0
        ? c!.location![0]
        : "—",
    experience: yExp(data.job.experienceYearsMin, data.job.experienceYearsMax),
    type: data.job.typeJob,
    deadline: dateVN(post?.validUntil),
    posted: timeAgo(post?.postedDate),
    tags: data.job.skills ?? [],
    skillsNice: nice.length ? nice : undefined,
    workDays: data.job.schedule?.workDays ?? data.job.shiftDates,
    weeklyHours: data.job.schedule?.weeklyHours,
    shiftHours: data.job.shiftHours,
    responsibilities: responsibilities.length ? responsibilities : undefined,
    requirements: requirements.length ? requirements : undefined,
    benefits: undefined, // không dùng dạng string cũ cho matrix
    benefitsGroups: benefitsGroups.length ? benefitsGroups : undefined,
    headcount: data.job.numberOfHires
      ? String(data.job.numberOfHires)
      : undefined,
    company: c ? toMainCompany(c) : undefined,
  };
}

// NEW: tính trung bình rating từ mảng reviews
function calcAvgRating(list: Array<{ rating?: number; status?: string }>) {
  if (!Array.isArray(list) || list.length === 0) return null;
  // Ưu tiên review APPROVED (nếu backend có status)
  const approved = list.filter(
    (r) => (r as any).status === "APPROVED" || (r as any).status == null
  );
  const useList = approved.length ? approved : list;
  const sum = useList.reduce((s, r) => s + (Number(r?.rating) || 0), 0);
  const avg = useList.length ? sum / useList.length : 0;
  return Math.round(avg * 10) / 10; // 1 chữ số thập phân
}

export default function JobDetailPage() {
  const params = useParams<{ slug?: string }>(); // ⟵ lưu ý: slug
  const search = useSearchParams();

  const [jobId, setJobId] = useState<number | null>(null);

  useEffect(() => {
    // Ưu tiên lấy từ path /jobs/[slug]; fallback ?jobId=...
    const raw = (params?.slug ?? search?.get("jobId") ?? "").trim();

    if (raw.length === 0) {
      setJobId(null);
      return;
    }

    // Nếu slug là số ("10") thì parse -> id; nếu không phải số thì để null (sẽ fetch theo slug)
    if (/^\d+$/.test(raw)) {
      setJobId(parseInt(raw, 10));
    } else {
      setJobId(null);
    }
  }, [params?.slug, search]);

  const [saved, setSaved] = useState(false);
  const [data, setData] = useState<any | null>(null);
  // NEW: stats cho Lượt xem / Ứng viên / Shortlist
  const [jobStats, setJobStats] = useState<{
    views: number;
    applicants: number;
    shortlisted: number;
  } | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const json = await getJson<any>(`/jobs/${jobId}/detail`);
        setData(json);
      } catch {
        setData(null);
      }
    })();
  }, [jobId]);

  // NEW: fetch stats cho jobPost
  useEffect(() => {
    let mounted = true;

    (async () => {
      if (!jobId) {
        if (mounted) setJobStats(null);
        return;
      }

      try {
        const stats = await getJson<{
          views: number;
          applicants: number;
          shortlisted: number;
        }>(`/jobs/${jobId}/stats`);

        if (mounted) {
          setJobStats({
            views: Number(stats.views ?? 0),
            applicants: Number(stats.applicants ?? 0),
            shortlisted: Number(stats.shortlisted ?? 0),
          });
        }
      } catch (e) {
        if (mounted) setJobStats(null);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [jobId]);

  useEffect(() => {
    if (!jobId) return;

    const fetchSaveStatus = async () => {
      try {
        const token = getAccessToken(); // từ token.ts
        if (!token) {
          setSaved(false);
          return;
        }

        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE}/jobs/${jobId}/save-status`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
          }
        );

        setSaved(!!res.data?.saved);
      } catch (error: any) {
        console.error("Failed to fetch saved status", error);
        // Nếu 401 thì coi như chưa lưu
        setSaved(false);
      }
    };

    fetchSaveStatus();
  }, [jobId]);

  // NEW: rating của company
  const [companyRating, setCompanyRating] = useState<number | null>(null);
  const apiBase = useMemo(() => getBaseUrl(), []);
  const companyId = useMemo<number | null>(() => {
    const p = data?.posts?.[0];
    return data?.company?.id ?? p?.company?.id ?? p?.companyId ?? null;
  }, [data]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!companyId) {
        if (mounted) setCompanyRating(null);
        return;
      }
      try {
        // ✅ Gọi đúng path bạn yêu cầu
        const reviews = await getJson<any[]>(`/companies/${companyId}/reviews`);
        // Tính trung bình từ field "rating"
        const approved = (Array.isArray(reviews) ? reviews : []).filter(
          (r) => r?.status === "APPROVED" || r?.status == null
        );
        const nums = approved
          .map((r) => Number(r?.rating))
          .filter(Number.isFinite);
        const avg = nums.length
          ? Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) /
            10
          : 0;
        if (mounted) setCompanyRating(avg);
      } catch {
        if (mounted) setCompanyRating(null);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [companyId]);

  const jobIntro: JobIntro | null = useMemo(() => {
    if (!data) return null;
    const base = mapToIntro(data);

    // rating company
    if (base?.company) {
      base.company = { ...base.company, rating: companyRating ?? undefined };
    }

    // NEW: bơm stats từ backend
    if (jobStats) {
      base.stats = {
        views: jobStats.views ?? 0,
        applicants: jobStats.applicants ?? 0,
        shortlisted: jobStats.shortlisted ?? 0,
      };
    }

    return base;
  }, [data, companyRating, jobStats]); // nhớ thêm jobStats vào deps

  const jobMain: JobMain | null = useMemo(() => {
    if (!data) return null;
    const base = mapToMain(data);
    // NEW: bơm rating vào Main
    if (base?.company) {
      base.company = { ...base.company, rating: companyRating ?? undefined };
    }
    return base;
  }, [data, companyRating]); // NEW: thêm companyRating vào deps

  const [openApply, setOpenApply] = useState(false);
  // NEW: trạng thái đăng nhập
  const [isAuthed, setIsAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        // đổi '/auth/me' thành endpoint thực tế trả 200 khi có phiên
        await getJson<any>("/auth/me");
        if (mounted) setIsAuthed(true);
      } catch {
        if (mounted) setIsAuthed(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);
  const gallery: GalleryItem[] = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1400&auto=format&fit=crop",
      alt: "Không gian",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1400&auto=format&fit=crop",
      alt: "Nội thất",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop",
      alt: "BBQ & bar",
    },
  ];
  // useEffect(() => {
  //   if (!jobPostId) return;
  //
  //   (async () => {
  //     try {
  //       const token = await getAccessToken(); // từ token.ts của bạn
  //       await fetch(
  //         `${process.env.NEXT_PUBLIC_API_URL}/jobs/${jobPostId}/view`,
  //         {
  //           method: "POST",
  //           headers: {
  //             "Content-Type": "application/json",
  //             ...(token ? { Authorization: `Bearer ${token}` } : {}),
  //           },
  //         }
  //       );
  //     } catch (e) {
  //       // swallow lỗi, không chặn load trang
  //       console.error("record view failed", e);
  //     }
  //   })();
  // }, [jobPostId]);

  const [aiRecs, setAiRecs] = useState<AiRecItem[] | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  useEffect(() => {
    let mounted = true;

    (async () => {
      if (!jobId) {
        if (mounted) {
          setAiRecs(null);
          setAiLoading(false);
        }
        return;
      }

      try {
        setAiLoading(true);
        const recs = await getJson<AiRecItem[]>(`/recommendation-ai?limit=6`);

        if (!mounted) return;
        setAiRecs(
          (Array.isArray(recs) ? recs : []).filter((r) => r.jobPostId !== jobId)
        );
      } catch (e: any) {
        // nếu 401 thì hiểu là chưa login
        if (mounted) {
          setAiRecs(null);
          if (String(e?.message).includes("401")) setIsAuthed(false);
        }
      } finally {
        if (mounted) setAiLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [jobId]);

  useEffect(() => {
    if (!jobId) return;

    (async () => {
      try {
        const token = await getAccessToken(); // từ token.ts của bạn
        await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/jobs/${jobId}/view`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });
      } catch (e) {
        // swallow lỗi, không chặn load trang
        console.error("record view failed", e);
      }
    })();
  }, [jobId]);

  const handleToggleSave = useCallback(async () => {
    if (!jobId) return;

    const token = getAccessToken();
    if (!token) {
      toast.error("Bạn cần đăng nhập để lưu tin tuyển dụng.");
      if (typeof window !== "undefined") {
        const next = window.location.href;
        // route login nhớ chỉnh cho đúng app
        window.location.href = `/auth/login?next=${encodeURIComponent(next)}`;
      }
      return;
    }

    try {
      const url = joinUrl(apiBase, `/jobs/${jobId}/save`);
      const headers = { Authorization: `Bearer ${token}` };

      if (!saved) {
        await axios.post(url, null, {
          headers,
          withCredentials: true,
        });
        setSaved(true);
        toast.success("Đã lưu tin tuyển dụng.");
      } else {
        await axios.delete(url, {
          headers,
          withCredentials: true,
        });
        setSaved(false);
        toast.success("Đã bỏ lưu tin.");
      }
    } catch (err: any) {
      if (err?.response?.status === 401) {
        clearTokens();
        toast.error("Phiên đăng nhập đã hết, vui lòng đăng nhập lại.");
        if (typeof window !== "undefined") {
          const next = window.location.href;
          window.location.href = `/auth/login?next=${encodeURIComponent(next)}`;
        }
      } else {
        console.error("toggle saved error", err);
        toast.error("Không thể cập nhật trạng thái lưu tin.");
      }
    }
  }, [jobId, apiBase, saved]);

  if (!jobIntro || !jobMain) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 lg:px-8">
        <div className="animate-pulse space-y-4">
          <div className="h-10 w-2/3 rounded-lg bg-neutral-200" />
          <div className="h-40 rounded-xl bg-neutral-100" />
          <div className="h-80 rounded-xl bg-neutral-100" />
        </div>
      </main>
    );
  }
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 lg:px-8">
      <JobDetailPageIntro
        job={jobIntro}
        saved={saved}
        onToggleSave={handleToggleSave}
        onApply={() => setOpenApply(true)}
      />
      <JobDetailPageMain
        job={jobMain}
        gallery={gallery}
        saved={saved}
        onToggleSave={handleToggleSave}
        showSidebar
        aiRecs={aiRecs}
        aiLoading={aiLoading}
      />

      <ApplyDialog
        open={openApply}
        onCloseAction={() => setOpenApply(false)}
        jobPostId={jobId}
        isAuthenticated={isAuthed ?? undefined} // NEW
        loginHref={
          typeof window !== "undefined"
            ? `/auth/login?next=${encodeURIComponent(window.location.href)}`
            : "/auth/login"
        } // NEW (tuỳ chọn)
      />
    </main>
  );
}
