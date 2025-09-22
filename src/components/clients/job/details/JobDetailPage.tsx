// // app/jobs/[slug]/page.tsx (ví dụ)
// "use client";
//
// import { useState } from "react";
// import JobDetailPageIntro, {
//   JobIntro,
// } from "@/components/clients/job/details/JobDetailPageIntro";
// import JobDetailPageMain, {
//   GalleryItem,
//   JobMain,
// } from "@/components/clients/job/details/JobDetailPageMain";
//
// export default function JobDetailPage() {
//   const [saved, setSaved] = useState(false);
//
//   const jobIntro: JobIntro = {
//     title: "Nam Quản Lý Giám Sát Hệ Thống BBQ Panda Grill Zone",
//     location: "Hồ Chí Minh",
//     experience: "1 năm",
//     deadline: "22/09/2025",
//   };
//
//   const jobMain: JobMain = {
//     ...jobIntro,
//     salary: "Từ 18 triệu",
//     type: "Toàn thời gian",
//     posted: "3 ngày trước",
//     tags: ["Quản lý nhà hàng", "BBQ", "Giám sát", "Vận hành", "F&B"],
//     company: {
//       name: "CÔNG TY TNHH QUÁN NƯỚNG PANDA",
//       size: "25-99 nhân viên",
//       industry: "Nhà hàng / Khách sạn",
//       address: "320/22/1 Nguyễn Văn Linh, Bình Chánh, HCM",
//       phone: "(028) 1234 5678",
//       email: "hr@panda.vn",
//       website: "#",
//     },
//   };
//
//   const gallery: GalleryItem[] = [
//     {
//       id: 1,
//       src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1400&auto=format&fit=crop",
//       alt: "Không gian sân vườn",
//     },
//     {
//       id: 2,
//       src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1400&auto=format&fit=crop",
//       alt: "Nội thất nhà hàng",
//     },
//     {
//       id: 3,
//       src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop",
//       alt: "BBQ & bar",
//     },
//   ];
//
//   return (
//     <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 lg:px-8">
//       <JobDetailPageIntro
//         job={jobIntro}
//         saved={saved}
//         onToggleSave={() => setSaved((s) => !s)}
//         onApply={() => console.log("apply")}
//       />
//
//       <JobDetailPageMain
//         job={jobMain}
//         gallery={gallery}
//         saved={saved}
//         onToggleSave={() => setSaved((s) => !s)}
//         onApply={() => console.log("apply")}
//         showSidebar
//       />
//     </main>
//   );
// }

// app/jobs/[slug]/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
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

/** ===== Types khớp payload backend ===== */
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

function mapToIntro(data: BackendJobResponse): JobIntro {
  const post = data.posts?.[0];
  return {
    title: data.job.nameJob,
    location: "—",
    experience: yExp(data.job.experienceYearsMin, data.job.experienceYearsMax),
    deadline: dateVN(post?.validUntil),
    urgent:
      post?.isOpen && post?.validUntil
        ? (new Date(post.validUntil).getTime() - Date.now()) /
            (1000 * 60 * 60 * 24) <=
          10
        : false,
    company: undefined,
    stats: { views: undefined, applicants: undefined, shortlisted: undefined },
    tags: data.job.skills ?? [],
  };
}

function mapToMain(data: BackendJobResponse): JobMain {
  const post = data.posts?.[0];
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
    location: "—",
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
    company: undefined,
  };
}

// /** ===== API ===== */
// async function fetchBackend(id: number): Promise<BackendJobResponse> {
//   try {
//     const base = getBaseUrl();
//     const url = joinUrl(base, `/jobs/${id}/detail`);
//     const res = await fetch(url, { cache: "no-store" });
//     if (!res.ok) throw new Error("HTTP " + res.status);
//     const json = (await res.json()) as BackendJobResponse;
//     if (!json?.job?.nameJob) throw new Error("Invalid shape");
//     return json;
//   } catch (e) {
//     // fallback dev: có thể bỏ nếu không muốn
//     return {
//       job: {
//         id: 2,
//         nameJob: "Fullstack Engineer",
//         typeJob: "Full-time",
//         schedule: {
//           workDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
//           weeklyHours: 40,
//         },
//         skills: ["TypeScript", "Node.js", "Prisma", "PostgreSQL"],
//         domain: "Software",
//         major: "Computer Science",
//         experienceYearsMin: 3,
//         experienceYearsMax: 6,
//         salaryFrom: 30000000,
//         salaryTo: 50000000,
//         currency: "VND",
//         summaryJob: "Phát triển sản phẩm cốt lõi",
//         shiftHours: "9:00-18:00",
//         shiftDates: ["Mon", "Tue", "Wed", "Thu", "Fri"],
//         numberOfHires: 2,
//       },
//       descriptions: [
//         {
//           id: 2,
//           describeJob: "Build and maintain web features.",
//           requirementMandatory: "3+ years TS/JS; React; Node; SQL.",
//           primitiveSkills: "Git, Docker, Testing",
//           createdAt: "2025-09-13T16:46:23.870Z",
//           author: {
//             id: 1,
//             displayName: "Author Seed",
//             email: "seed.author@example.com",
//           },
//         },
//       ],
//       posts: [
//         {
//           id: 2,
//           jobDescriptionId: 2,
//           companyId: 1,
//           recruiterId: 2,
//           hiringManagerId: 3,
//           postedDate: "2025-09-13T16:46:23.876Z",
//           validUntil: "2025-10-28T16:46:23.876Z",
//           status: "OPEN",
//           userId: null,
//           isOpen: true,
//         },
//       ],
//       benefits: [
//         {
//           jobId: 2,
//           benefitId: 1,
//           jobDescriptionId: 2,
//           benefit: {
//             id: 1,
//             createdAt: "2025-09-13T14:10:28.504Z",
//             updatedAt: "2025-09-13T14:10:28.504Z",
//             group: {
//               id: 1,
//               code: "finance",
//               titleBenefits: "Tài chính",
//               icon: "Wallet",
//               subtitleBenefit: { text: "Cấu trúc thu nhập minh bạch" },
//             },
//           },
//         },
//         {
//           jobId: 2,
//           benefitId: 3,
//           jobDescriptionId: 2,
//           benefit: {
//             id: 3,
//             createdAt: "2025-09-13T14:10:28.506Z",
//             updatedAt: "2025-09-13T14:10:28.506Z",
//             group: {
//               id: 2,
//               code: "health",
//               titleBenefits: "Sức khoẻ & bảo hiểm",
//               icon: "Heart",
//               subtitleBenefit: { text: "Bảo vệ toàn diện" },
//             },
//           },
//         },
//       ],
//       counts: { descriptions: 1, posts: 1, benefits: 2 },
//     };
//   }
// }

// export default function JobDetailPage() {
//   // Lấy jobId từ URL (?jobId=... hoặc /jobs/:id)
//   const [jobId, setJobId] = useState<number>(2);
//   useEffect(() => {
//     try {
//       if (typeof window !== "undefined") {
//         const u = new URL(window.location.href);
//         const q = u.searchParams.get("jobId");
//         if (q && !Number.isNaN(parseInt(q))) setJobId(parseInt(q));
//         else {
//           const m = window.location.pathname.match(/\/jobs\/(\d+)/);
//           if (m && m[1]) setJobId(parseInt(m[1]));
//         }
//       }
//     } catch (error) {
//       console.warn("Failed to resolve jobId from URL", error);
//     }
//   }, []);
//
//   const [saved, setSaved] = useState(false);
//   const [data, setData] = useState<BackendJobResponse | null>(null);
//
//   useEffect(() => {
//     fetchBackend(jobId).then(setData);
//   }, [jobId]);
//
//   const jobIntro: JobIntro | null = useMemo(
//     () => (data ? mapToIntro(data) : null),
//     [data]
//   );
//   const jobMain: JobMain | null = useMemo(
//     () => (data ? mapToMain(data) : null),
//     [data]
//   );
//
//   if (!jobIntro || !jobMain) {
//     return (
//       <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 lg:px-8">
//         <div className="animate-pulse space-y-4">
//           <div className="h-10 w-2/3 rounded-lg bg-neutral-200" />
//           <div className="h-40 rounded-xl bg-neutral-100" />
//           <div className="h-80 rounded-xl bg-neutral-100" />
//         </div>
//       </main>
//     );
//   }
//
//   const gallery: GalleryItem[] = [
//     {
//       id: 1,
//       src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1400&auto=format&fit=crop",
//       alt: "Không gian sân vườn",
//     },
//     {
//       id: 2,
//       src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1400&auto=format&fit=crop",
//       alt: "Nội thất nhà hàng",
//     },
//     {
//       id: 3,
//       src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop",
//       alt: "BBQ & bar",
//     },
//   ];
//
//   return (
//     <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 lg:px-8">
//       <JobDetailPageIntro
//         job={jobIntro}
//         saved={saved}
//         onToggleSave={() => setSaved((s) => !s)}
//         onApply={() => console.log("apply")}
//       />
//       <JobDetailPageMain
//         job={jobMain}
//         gallery={gallery}
//         saved={saved}
//         onToggleSave={() => setSaved((s) => !s)}
//         onApply={() => console.log("apply")}
//         showSidebar
//       />
//     </main>
//   );
// }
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

  const jobIntro: JobIntro | null = useMemo(
    () => (data ? mapToIntro(data) : null),
    [data]
  );
  const jobMain: JobMain | null = useMemo(
    () => (data ? mapToMain(data) : null),
    [data]
  );

  const [openApply, setOpenApply] = useState(false);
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
        onToggleSave={() => setSaved((s) => !s)}
        onApply={() => setOpenApply(true)}
      />
      <JobDetailPageMain
        job={jobMain}
        gallery={gallery}
        saved={saved}
        onToggleSave={() => setSaved((s) => !s)}
        showSidebar
      />

      <ApplyDialog
        open={openApply}
        onCloseAction={() => setOpenApply(false)}
        jobPostId={jobId}
      />
    </main>
  );
}
