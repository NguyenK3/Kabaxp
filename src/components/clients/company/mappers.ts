// 3) src/features/company/mappers.ts — map BE -> UI
// =============================================

import {
  CompanyBackend,
  CompanyPartnerBackend,
  CompanyReviewBackend,
  CompanyReviewsData,
  CompanyReviewUI,
  CompanyUI,
  EmployeeCompanyBackend,
  JobBackend,
  JobDescriptionBackend,
  JobPostBackend,
  JobPostUI,
  PartnerItemUI,
  TeamMemberUI,
} from "@/components/clients/company/company";

export function sizeToRange(n?: number | null): string | undefined {
  if (n == null) return undefined;
  if (n <= 10) return "1 - 10";
  if (n <= 50) return "50 - 100"; // keep existing look & feel in UI
  if (n <= 200) return "100 - 200";
  if (n <= 500) return "200 - 500";
  if (n <= 1000) return "500 - 1000";
  return "1000+";
}

export function toUICompany(c: CompanyBackend): CompanyUI {
  return {
    id: String(c.id),
    name: c.name,
    logoCompany: c.logoCompany,
    bannerCompany: c.bannerCompany,
    yearFounded:
      typeof c.foundedYear === "number"
        ? c.foundedYear
        : c.addedDate
          ? new Date(c.addedDate).getFullYear()
          : undefined,
    summaryCompany: c.summaryCompany ?? c.descriptionCompany ?? undefined,
    scaleCompany: sizeToRange(c.sizeCompany),
    industryCompany: c.industryCompany ?? undefined,
    email: c.emailCompany ?? undefined,
    linkWebsite: c.link ?? undefined,
    imageUrl: c.imageCompany ?? undefined,
    location: c.location ?? undefined,
  };
}

export type FullCompanyUI = {
  id: string;
  name: string;
  logoCompany: string | null;
  bannerCompany: string | null;
  yearFounded: number;
  summaryCompany: string;
  scaleCompany: string;
  industryCompany: string;
  location: string[];
  email: string;
  phone: string;
  linkWebsite: string;
  imageUrl?: string[] | undefined;
};

export function toFullCompanyUI(u: CompanyUI): FullCompanyUI {
  return {
    id: u.id,
    name: u.name || "—",
    logoCompany: u.logoCompany,
    bannerCompany: u.bannerCompany,
    yearFounded: u.yearFounded ?? 1970,
    summaryCompany: u.summaryCompany ?? "",
    scaleCompany: u.scaleCompany ?? "—",
    industryCompany: u.industryCompany ?? "—",
    location: u.location ?? [],
    email: u.email ?? "",
    phone: u.phone ?? "",
    linkWebsite: u.linkWebsite ?? "",
    imageUrl: u.imageUrl ?? undefined,
  };
}

export type CompanyAboutUI = {
  logoCompany: string;
  overview: string;
  description: string;
  summary: string;
  industry: string;
  sizeLabel: string;
  email: string;
  website: string;
  logo?: string;
  foundedYear?: number;
  location: string[] | undefined | null;
  imageCompany?: string[];
};

function sizeToLabel(n?: number | null) {
  if (n == null) return "—";
  if (n <= 10) return "1 - 10";
  if (n <= 50) return "50 - 100";
  if (n <= 200) return "100 - 200";
  if (n <= 500) return "200 - 500";
  if (n <= 1000) return "500 - 1000";
  return "1000+";
}

export function toAboutUIFromBE(be: CompanyBackend): CompanyAboutUI {
  return {
    logoCompany: be.logoCompany ?? undefined,
    overview: be.overviewCompany ?? "",
    description: be.descriptionCompany ?? "",
    summary: be.summaryCompany ?? "",
    industry: be.industryCompany ?? "—",
    sizeLabel: sizeToLabel(be.sizeCompany),
    email: be.emailCompany ?? "",
    website: be.link ?? "",
    imageCompany: be.imageCompany ?? undefined,
    foundedYear:
      typeof be.foundedYear === "number"
        ? be.foundedYear
        : be.addedDate
          ? new Date(be.addedDate).getFullYear()
          : undefined,

    location: be.location ?? [],
  };
}

// ---- Reviews mapping ----
export function toUIReview(r: CompanyReviewBackend): CompanyReviewUI {
  return {
    id: r.id,
    rating: r.rating ?? 0,
    title: r.title ?? "",
    content: r.content ?? "",
    createdAt: r.createdAt ?? "",
    reviewer: {
      displayName: r.reviewer?.displayName ?? `Người dùng #${r.reviewerId}`,
    },
  };
}

export function buildReviewsData(
  items: CompanyReviewBackend[]
): CompanyReviewsData {
  const reviews = items.map(toUIReview);
  const totalReviews = reviews.length;

  const averageRating =
    totalReviews === 0
      ? 0
      : reviews.reduce((sum, it) => sum + (it.rating || 0), 0) / totalReviews;

  const ratingDistribution: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };
  for (const r of reviews) {
    const k = Math.max(1, Math.min(5, Math.round(r.rating)));
    ratingDistribution[k] = (ratingDistribution[k] || 0) + 1;
  }

  return { averageRating, totalReviews, ratingDistribution, reviews };
}

export function toLeadershipTeamUI(
  items: EmployeeCompanyBackend[]
): TeamMemberUI[] {
  return (items || []).map((it) => ({
    userId: it.userId,
    displayName: it.user?.displayName ?? `Người dùng #${it.userId}`,
    roleInCompany: it.roleInCompany ?? "",
    imagePersonal: it.user?.imagePersonal ?? undefined,
    summaryPersonal: it.user?.summaryPersonal ?? undefined,
  }));
}

export function toPartnersUI(items: CompanyPartnerBackend[]): PartnerItemUI[] {
  return (items || [])
    .filter((it) => it?.partner)
    .sort((a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999))
    .map((it) => ({
      id: it.partner.id,
      name: it.partner.name,
      logoUrl: it.partner.logoUrl ?? undefined,
      website: it.partner.website ?? undefined,
    }));
}

function toSalaryLabel(
  min?: number | null,
  max?: number | null,
  cur?: string | null
) {
  if (min == null && max == null) return undefined;
  const fmt = (n: number) => new Intl.NumberFormat("vi-VN").format(n);
  const unit = cur ?? "VND";
  if (min != null && max != null) return `${fmt(min)}–${fmt(max)} ${unit}`;
  if (min != null) return `Từ ${fmt(min)} ${unit}`;
  if (max != null) return `Tới ${fmt(max)} ${unit}`;
  return undefined;
}

// ===== Helpers cho job mới =====
function formatJobType(t?: string | null): string | undefined {
  const m: Record<string, string> = {
    FULL_TIME: "Full-time",
    PART_TIME: "Part-time",
    CONTRACT: "Contract",
    INTERN: "Intern",
  };
  if (!t) return undefined;
  return m[t] ?? t; // fallback giữ nguyên
}

function toSalaryLabelRange(
  min?: number | null,
  max?: number | null,
  cur?: string | null
) {
  if (min == null && max == null) return undefined;
  const fmt = (n: number) => new Intl.NumberFormat("vi-VN").format(n);
  const unit = cur ?? "VND";
  if (min != null && max != null) return `${fmt(min)}–${fmt(max)} ${unit}`;
  if (min != null) return `Từ ${fmt(min)} ${unit}`;
  if (max != null) return `Tới ${fmt(max)} ${unit}`;
  return undefined;
}

function skillsToTags(sk: unknown): string[] {
  if (!sk) return [];
  try {
    if (Array.isArray(sk))
      return sk
        .map(String)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12);
    if (typeof sk === "object") {
      return Object.values(sk as Record<string, unknown>)
        .map(String)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12);
    }
    if (typeof sk === "string") {
      return sk
        .split(/,|;|\r?\n|·|•/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12);
    }
  } catch {
    /* empty */
  }
  return [];
}

function splitLinesToTags(s?: string | null): string[] {
  if (!s) return [];
  return s
    .split(/\r?\n|,|;|·|•/)
    .map((t) => t.replace(/^[-–•]+\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 12);
}

function buildExcerptFrom(
  job?: JobBackend | null,
  jd?: JobDescriptionBackend | null
): string | undefined {
  const src =
    job?.summaryJob || jd?.describeJob || jd?.requirementMandatory || "";
  if (!src) return undefined;
  const one = src.replace(/\s+/g, " ").trim();
  return one.length > 220 ? one.slice(0, 200) + "…" : one;
}

function pickTitleFrom(
  itId: number,
  job?: JobBackend | null,
  jd?: JobDescriptionBackend | null
): string {
  if (job?.nameJob?.trim()) return job.nameJob.trim();
  if (jd?.title?.trim()) return jd.title.trim();
  const firstReq = (jd?.requirementMandatory || "")
    .split(/\r?\n/g)
    .map((x) => x.replace(/^[-–•]+\s*/, "").trim())
    .find(Boolean);
  if (firstReq && firstReq.length <= 80) return firstReq;
  return `Tin tuyển dụng #${itId}`;
}

// ===== Thay thế toJobPostUI để ưu tiên jobDescription.job =====
export function toJobPostUI(items: JobPostBackend[]): JobPostUI[] {
  return (items || []).map((it) => {
    const jd = it.jobDescription || ({} as JobDescriptionBackend);
    const job = jd.job as JobBackend | undefined;

    const title = pickTitleFrom(it.id, job, jd);
    const location = job?.location ?? jd.location ?? undefined;
    const employmentType =
      formatJobType(job?.typeJob) ?? jd.employmentType ?? undefined;
    const level = jd.level ?? undefined; // hiện job chưa có level riêng

    const salaryLabel =
      toSalaryLabelRange(
        job?.salaryFrom ?? undefined,
        job?.salaryTo ?? undefined,
        job?.currency ?? undefined
      ) ??
      // fallback kiểu cũ nếu chưa có salaryFrom/To
      toSalaryLabel?.(
        jd.salaryMin ?? undefined,
        jd.salaryMax ?? undefined,
        jd.currency ?? undefined
      );

    const tags = [
      ...skillsToTags(job?.skills),
      ...(jd.skills || []),
      ...splitLinesToTags(jd.primitiveSkills),
    ].filter(Boolean);

    return {
      id: it.id,
      title,
      location,
      employmentType,
      level,
      postedDate: it.postedDate || undefined,
      salaryLabel,
      recruiterName: it.recruiter?.displayName || undefined,
      hiringManagerName: it.hiringManager?.displayName || undefined,
      tags,
      excerpt: buildExcerptFrom(job, jd),
    };
  });
}
