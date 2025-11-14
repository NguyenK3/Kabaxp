import {
  CompanyBackend,
  CompanyPartnerBackend,
  CompanyReviewBackend,
  EmployeeCompanyBackend,
  JobPostBackend,
} from "@/components/clients/company/company";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:3000/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`.replace(/(?<!:)\/\/+/, "/"), {
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
  }
  return (await res.json()) as T;
}

// api.ts (thay thế hàm listCompanies + giữ nguyên phần còn lại)

export const api = {
  getCompany: (id: number) => request<CompanyBackend>(`/companies/${id}`),

  suggestCompanies: (q: string, limit = 5) =>
    request<{ companies: Array<{ id: number; name: string }> }>(
      `/companies/suggest?q=${encodeURIComponent(q)}&limit=${limit}`
    ),

  // 🔎 Full search params khớp BE
  listCompanies: (params: {
    page?: number;
    pageSize?: number;
    q?: string;
    industry?: string;
    sizeMin?: number;
    sizeMax?: number;
    foundedFrom?: number;
    foundedTo?: number;
    includeDeleted?: boolean;
    sort?: "name:asc" | "name:desc" | "addedDate:asc" | "addedDate:desc";
  }) => {
    const usp = new URLSearchParams();
    if (params.page) usp.set("page", String(params.page));
    if (params.pageSize) usp.set("pageSize", String(params.pageSize));
    if (params.q) usp.set("q", params.q);
    if (params.industry) usp.set("industry", params.industry);
    if (params.sizeMin != null) usp.set("sizeMin", String(params.sizeMin));
    if (params.sizeMax != null) usp.set("sizeMax", String(params.sizeMax));
    if (params.foundedFrom != null)
      usp.set("foundedFrom", String(params.foundedFrom));
    if (params.foundedTo != null)
      usp.set("foundedTo", String(params.foundedTo));
    if (params.includeDeleted != null)
      usp.set("includeDeleted", String(params.includeDeleted));
    usp.set("sort", params.sort ?? "name:asc"); // khớp service.list

    return request<{
      items: CompanyBackend[];
      total: number;
      page: number;
      pageSize: number;
    }>(`/companies?${usp.toString()}`);
  },

  getCompanyReviews: (id: number) =>
    request<CompanyReviewBackend[]>(`/companies/${id}/reviews`),

  listCompanyEmployees: (id: number) =>
    request<EmployeeCompanyBackend[]>(`/companies/${id}/employees`),

  listCompanyPartners: (id: number) =>
    request<CompanyPartnerBackend[]>(`/companies/${id}/partners`),
  listCompanyJobPosts: (id: number) =>
    request<JobPostBackend[]>(`/companies/${id}/job-posts`),
};
