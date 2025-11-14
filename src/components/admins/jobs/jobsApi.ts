import { getAccessToken, getCurrentUserIdFromToken } from "@/api/token";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:3000";

// === Types that match your UI's Job shape ===
export type UIJob = {
  id: number; // Job.id
  title: string;
  department: string;
  location: string;
  salaryFrom: number | null;
  salaryTo: number | null;
  currency: string | null;
  status: "OPEN" | "PAUSED" | "CLOSED" | string;
  recruiterId?: number;
  hiringManagerId?: number;
  jdHtml?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

// === Backend response types (trimmed to what we use) ===
export type SearchItem = {
  id: number; // JobPost id
  status: string | null;
  postedDate: string | null;
  validUntil: string | null;
  company: {
    id: number;
    name: string;
    industryCompany?: string | null;
    sizeCompany?: number | null;
    location?: unknown;
  };
  jobDescription: {
    id: number;
    createdAt: string;
    job: {
      id: number;
      nameJob: string;
      typeJob?: string | null;
      salaryFrom?: number | null;
      salaryTo?: number | null;
      currency?: string | null;
      major?: string | null;
      domain?: string | null;
    };
  };
};
export type SearchRes = {
  page: number;
  limit: number;
  total: number;
  items: SearchItem[];
};
export type JobDetailRes = {
  job: {
    id: number;
    nameJob: string;
    typeJob?: string | null;
    schedule?: unknown;
    skills?: unknown;
    domain?: string | null;
    major?: string | null;
    experienceYearsMin?: number | null;
    experienceYearsMax?: number | null;
    salaryFrom?: number | null;
    salaryTo?: number | null;
    currency?: string | null;
    summaryJob?: string | null;
    shiftHours?: string | null;
    shiftDates?: string[] | null;
    numberOfHires?: number | null;
  };
  descriptions: Array<{
    id: number;
    describeJob?: string | null;
    requirementMandatory?: string | null;
    primitiveSkills?: string | null;
    createdAt: string;
    author: { id: number; displayName: string; email: string };
  }>;
  posts?: Array<{
    id: number;
    status: string | null;
    postedDate: string | null;
    validUntil: string | null;
    isOpen: boolean;
    company?: { id: number; name: string; location?: unknown } | null;
    // ⬇️ thêm các scalar & optional relation
    recruiterId?: number | null;
    hiringManagerId?: number | null;
    recruiter?: { id: number; displayName?: string } | null;
    hiringManager?: { id: number; displayName?: string } | null;
  }>;
  benefits?: any;
  counts?: { descriptions: number; posts: number; benefits: number };
};

function firstLocationToString(loc: unknown): string {
  if (!loc) return "";
  if (Array.isArray(loc)) return (loc[0] ?? "") + "";
  if (typeof loc === "string") return loc;
  if (typeof loc === "object") {
    const city = (loc as any).city ?? (loc as any).address ?? "";
    return String(city);
  }
  return String(loc);
}

// === Queries ===
export async function searchJobs(
  params: URLSearchParams = new URLSearchParams()
): Promise<UIJob[]> {
  const res = await fetch(`${API_BASE}/jobs/search?${params.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  const data: SearchRes = await res.json();
  return data.items.map((it) => {
    const j = it.jobDescription.job;
    return {
      id: j.id,
      title: j.nameJob,
      department: j.major ?? j.domain ?? "",
      location: firstLocationToString(it.company?.location),
      salaryFrom: j.salaryFrom ?? null,
      salaryTo: j.salaryTo ?? null,
      currency: j.currency ?? null,
      status: (it.status ?? "OPEN") as any,
      jdHtml: null,
    } satisfies UIJob;
  });
}

export async function getJobDetail(
  jobId: number,
  opts?: {
    include?: Partial<
      Record<
        | "descriptions"
        | "posts"
        | "benefits"
        | "counts"
        | "company"
        | "recruiter"
        | "hiringManager",
        boolean
      >
    >;
  }
) {
  const q = new URLSearchParams();
  if (opts?.include?.descriptions) q.set("includeDescriptions", "true");
  if (opts?.include?.posts) q.set("includePosts", "true");
  if (opts?.include?.benefits) q.set("includeBenefits", "true");
  if (opts?.include?.counts) q.set("includeCounts", "true");
  if (opts?.include?.company) q.set("includeCompany", "true");
  if (opts?.include?.recruiter) q.set("includeRecruiter", "true");
  if (opts?.include?.hiringManager) q.set("includeHiringManager", "true");

  const res = await fetch(`${API_BASE}/jobs/${jobId}/detail?${q.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Detail failed: ${res.status}`);
  const data: JobDetailRes = await res.json();

  const latest = data.descriptions?.[0];
  const jdHtml = latest
    ? `<h3>Mô tả</h3><p>${(latest.describeJob ?? "").replace(/\n/g, "<br/>")}</p>
<h3>Yêu cầu</h3><pre>${latest.requirementMandatory ?? ""}</pre>
<h3>Kỹ năng</h3><pre>${latest.primitiveSkills ?? ""}</pre>`
    : "<p>No description.</p>";

  const ui: UIJob = {
    id: data.job.id,
    title: data.job.nameJob,
    department: data.job.major ?? data.job.domain ?? "",
    location: firstLocationToString(data.posts?.[0]?.company?.location),
    salaryFrom: data.job.salaryFrom ?? null,
    salaryTo: data.job.salaryTo ?? null,
    currency: data.job.currency ?? null,
    status: (data.posts?.[0]?.status ?? "OPEN") as any,
    jdHtml,
  };

  // đặt trên getJobDetail
  function toStringArray(u: unknown): string[] {
    return Array.isArray(u) ? u.map((x) => String(x)) : [];
  }

  function toNumber(u: unknown, def = 40): number {
    const n = Number(u);
    return Number.isFinite(n) && n > 0 ? n : def;
  }

  function parseSchedule(s: unknown): {
    workDays: string[];
    weeklyHours: number;
  } {
    if (!s) return { workDays: [], weeklyHours: 40 };
    // Nếu BE trả JSON string
    if (typeof s === "string") {
      try {
        return parseSchedule(JSON.parse(s));
      } catch {
        return { workDays: [], weeklyHours: 40 };
      }
    }
    // Nếu là mảng ngày: ["Mon","Tue",...]
    if (Array.isArray(s))
      return { workDays: toStringArray(s), weeklyHours: 40 };

    // Nếu là object với key khác nhau
    if (typeof s === "object") {
      const o = s as Record<string, unknown>;
      const days =
        o.workDays ?? o.days ?? o.workdays ?? o.workingDays ?? o.work_days;
      const hours =
        o.weeklyHours ?? o.week_hours ?? o.weekly_hours ?? o.weekly ?? o.hours;
      return {
        workDays: toStringArray(days),
        weeklyHours: toNumber(hours, 40),
      };
    }
    return { workDays: [], weeklyHours: 40 };
  }

  // ... sau khi nhận const data = await res.json()
  const latestPost = data.posts?.[0];
  const sch = parseSchedule(data.job?.schedule);
  const extras = {
    // BASIC
    department: data.job?.major ?? "",
    typeJob: data.job?.typeJob ?? "FULL_TIME",
    domain: data.job?.domain ?? "",
    // Backend trả mảng -> form đang dùng string CSV
    skills: Array.isArray(data.job?.skills)
      ? data.job.skills.join(", ")
      : (data.job?.skills ?? ""),
    status: latestPost?.status ?? "OPEN",

    // SCHEDULE
    scheduleWorkDays: sch.workDays,
    scheduleWeeklyHours: sch.weeklyHours,
    shiftHours: data.job?.shiftHours ?? "",
    shiftDates: data.job?.shiftDates ?? [],
    startedDate: latestPost?.postedDate ?? "",
    expiredDate: latestPost?.validUntil ?? "",

    // COMPENSATION / EXPERIENCE
    experienceYearsMin: data.job?.experienceYearsMin ?? undefined,
    experienceYearsMax: data.job?.experienceYearsMax ?? undefined,
    numberOfHires: data.job?.numberOfHires ?? undefined,

    // DESCRIPTION
    summaryJob: data.job?.summaryJob ?? "",
    describeJob: data.descriptions?.[0]?.describeJob ?? "",
    requirementMandatory: data.descriptions?.[0]?.requirementMandatory ?? "",
    primitiveSkills: data.descriptions?.[0]?.primitiveSkills ?? "",

    // POSTING
    companyId: latestPost?.company?.id ?? undefined,
    recruiterId: latestPost?.recruiterId ?? null,
    hiringManagerId: latestPost?.hiringManagerId ?? null,
    postedDate: latestPost?.postedDate ?? "",
    validUntil: latestPost?.validUntil ?? "",

    // BENEFITS (map về dạng form đang dùng)
    // … bên trong getJobDetail, phần `extras`:
    benefits: (data.benefits ?? []).map((jb: any) => ({
      // ✅ chuyển sang create để chỉnh sửa được
      mode: "create" as const,
      code: jb.benefit.group.code ?? "",
      titleBenefits: jb.benefit.group.titleBenefits ?? "",
      icon: jb.benefit.group.icon ?? "",
      subtitle: toSubtitle(jb.benefit.group.subtitleBenefit),
    })),
  };

  // GỘP luôn vào ui để phần còn lại dùng như cũ:
  return { ui: { ...ui, ...extras }, raw: data };
}

// ===== Benefits editor types =====
export type KVType = "string" | "number" | "boolean";
export type SubtitleArray = { kind: "array"; items: string[] };
export type SubtitleObject = {
  kind: "object";
  entries: Array<{ key: string; type: KVType; value: string }>;
};
export type SubtitleRaw = { kind: "raw"; json: string };
export type Subtitle = SubtitleArray | SubtitleObject | SubtitleRaw;

export type BenefitFormItem =
  | { mode: "existing"; benefitId: number }
  | {
      mode: "create";
      code: string;
      titleBenefits?: string;
      icon?: string;
      subtitle?: Subtitle;
    };

// === Mutations ===
export type CreateFullJobInput = {
  job: {
    nameJob: string;
    typeJob?: string | null;
    schedule?: unknown;
    skills?: unknown;
    domain?: string | null;
    major?: string | null;
    experienceYearsMin?: number | null;
    experienceYearsMax?: number | null;
    salaryFrom?: number | null;
    salaryTo?: number | null;
    currency?: string | null;
    summaryJob?: string | null;
    shiftHours?: string | null;
    shiftDates?: string[] | null;
    numberOfHires?: number | null;
    startedDate?: string | null;
    expiredDate?: string | null;
  };
  description: {
    describeJob?: string | null;
    requirementMandatory?: string | null;
    primitiveSkills?: string | null;
    createdBy: number; // user id
  };
  benefits?: Array<
    | { benefitId: number }
    | {
        create: {
          code: string;
          titleBenefits?: string;
          icon?: string | null;
          subtitleBenefit?: any;
        };
      }
  >;
  post: {
    companyId: number;
    recruiterId: number;
    hiringManagerId: number;
    status?: "OPEN" | "PAUSED" | "CLOSED";
    postedDate?: string;
    validUntil?: string | null;
  };
};

export async function createJobFull(payload: CreateFullJobInput) {
  const token = getAccessToken();
  const res = await fetch(`${API_BASE}/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (res.status === 403) {
    const j = await res.json().catch(() => ({}));
    const err: any = new Error(
      j?.message || "Gói đã hết hạn hoặc chưa kích hoạt."
    );
    err.code = 403;
    err.detail = j;
    throw err;
  }
  if (!res.ok) throw new Error(`Create failed: ${res.status}`);
  return res.json() as Promise<{
    jobId: number;
    jobDescriptionId: number;
    jobPostId: number;
  }>;
}

function toSubtitle(u: unknown): Subtitle | undefined {
  if (!u) return undefined;
  if (Array.isArray(u)) return { kind: "array", items: u.map(String) };
  if (typeof u === "object") {
    return {
      kind: "object",
      entries: Object.entries(u).map(([k, v]) => ({
        key: String(k),
        type:
          typeof v === "number"
            ? "number"
            : typeof v === "boolean"
              ? "boolean"
              : "string",
        value: String(v ?? ""),
      })),
    };
  }
  try {
    return { kind: "raw", json: JSON.stringify(JSON.parse(String(u))) };
  } catch {
    return { kind: "raw", json: String(u) };
  }
}

export type UpdateFullJobInput = {
  job?: Partial<CreateFullJobInput["job"]>;
  description?: Partial<CreateFullJobInput["description"]>;
  benefits?: CreateFullJobInput["benefits"]; // nếu không đổi có thể bỏ hẳn thuộc tính này
  post?: Partial<CreateFullJobInput["post"]>;
};

export async function updateJobFull(
  jobId: number,
  payload: UpdateFullJobInput
) {
  const token = getAccessToken();
  const res = await fetch(`${API_BASE}/jobs/${jobId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Update failed: ${res.status}`);
  return res.json();
}

// ✅ Helper parse an toàn: log rõ khi backend trả non-JSON
async function safeJson(res: Response) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(
      `[${res.status}] Non-JSON from ${res.url}: ${text.slice(0, 200)}`
    );
  }
}

// --- types ---
export type CompanyLite = { id: number; name: string };
export type UserLite = { id: number; name: string };

// --- queries (điều chỉnh path theo backend của bạn nếu khác) ---
export async function listCompaniesLite(q = ""): Promise<CompanyLite[]> {
  const u = `${API_BASE}/companies?limit=50${q ? `&q=${encodeURIComponent(q)}` : ""}`;
  const res = await fetch(u, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`companies list failed: ${res.status}`);
  const data = await safeJson(res);
  console.log("res", data);
  // chấp nhận nhiều schema: name/displayName
  return (Array.isArray(data) ? data : (data.items ?? [])).map((c: any) => ({
    id: Number(c.id),
    name: String(c.name ?? c.displayName ?? c.companyName ?? "Unknown"),
  }));
}

export async function listUsersLite(q = ""): Promise<UserLite[]> {
  const u = `${API_BASE}/users?limit=50${q ? `&q=${encodeURIComponent(q)}` : ""}`;
  const res = await fetch(u, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`users list failed: ${res.status}`);
  const data = await safeJson(res);
  return (Array.isArray(data) ? data : (data.items ?? [])).map((u: any) => ({
    id: Number(u.id),
    name: String(u.displayName ?? u.name ?? u.email ?? "User"),
  }));
}

export async function deleteJobApi(jobId: number) {
  const res = await fetch(`${API_BASE}/jobs/${jobId}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
  return res.json();
}

export type PostEligibility = {
  ok: boolean; // đủ điều kiện đăng
  isActive: boolean | null; // có gói active
  postsRemaining: number | null; // lượt còn lại (nếu có)
  raw: any;
};

export async function checkCompanyEligibility(
  companyId: number
): Promise<PostEligibility> {
  const candidates = [
    `${API_BASE}/subscriptions/company/${companyId}/active`,
    `${API_BASE}/subscriptions/company/${companyId}/status`,
    `${API_BASE}/subscriptions/active?companyId=${companyId}`,
  ];

  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        const data = await safeJson(res);
        const isActive = Boolean(
          data?.isActive ??
            data?.active ??
            (data?.status === "ACTIVE" ||
              data?.status === "ACTIVE_SUBSCRIPTION")
        );

        const postsRemaining = Number(
          data?.postsRemaining ??
            data?.jobPostsRemaining ??
            data?.remainingJobPosts ??
            data?.quota?.remaining ??
            0
        );
        const ok =
          isActive &&
          (Number.isNaN(postsRemaining) ? true : postsRemaining > 0);
        return {
          ok,
          isActive,
          postsRemaining: Number.isNaN(postsRemaining) ? null : postsRemaining,
          raw: data,
        };
      }
      // Nếu 404 route → thử route kế tiếp
    } catch {
      // ignore & try next
    }
  }
  // Fallback: không có endpoint → cứ cho phép, sẽ chặn ở bước create nếu 403
  return { ok: true, isActive: null, postsRemaining: null, raw: null };
}

/** Kiểm tra userId có thuộc danh sách nhân viên của company không */
export async function isEmployee(
  companyId: number,
  currentUserId: string | number
): Promise<boolean> {
  const token = getAccessToken();
  const headers: HeadersInit = {
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(
    `${API_BASE}/companies/${companyId}?include=employees`,
    {
      credentials: "include", // nếu backend vẫn dùng cookie song song
      cache: "no-store",
      headers,
    }
  );
  if (!res.ok) return false;
  const company = await res.json();
  const employees = company?.EmployeeCompany ?? [];
  // So sánh chuỗi để tránh lệch kiểu (string/number)
  return employees.some(
    (e: any) => String(e?.user?.id) === String(currentUserId)
  );
}

/** Tiện ích: chỉ cần companyId, tự lấy userId từ token */
export async function isEmployeeWithToken(companyId: number): Promise<boolean> {
  const uid = getCurrentUserIdFromToken();
  if (uid == null) return false;
  return isEmployee(companyId, uid);
}
