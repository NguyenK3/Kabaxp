import http from "./http";
import { getAccessToken } from "@/api/token";

export type SearchParams = {
  q?: string;
  type?: string;
  domain?: string;
  major?: string;
  companyId?: number;
  statuses?: string[];
  postedFrom?: string;
  postedTo?: string;
  onlyOpen?: boolean;
  page?: number;
  pageSize?: number;
  sortBy?: "postedDate" | "validUntil";
  sortOrder?: "asc" | "desc";
};

export type SearchResponse = {
  meta: { total: number; page: number; pageSize: number; hasNextPage: boolean };
  items: JobPostApi[];
};

export type JobPostApi = {
  id: number;
  postedDate: string;
  validUntil?: string | null;
  status: string;
  companyId: number;
  recruiterId: number;
  hiringManagerId: number;
  company: {
    id: number;
    name: string;
    industryCompany?: string | null;
    sizeCompany?: number | null;
    location?: any | null;
  };
  jobDescription: {
    id: number;
    createdAt: string;
    job: {
      id: number;
      nameJob: string;
      typeJob?: string | null;
      domain?: string | null;
      major?: string | null;
      summaryJob?: string | null;
      descriptionJob?: string | null;
      skills?: string[] | null;
      schedule?: any | null;
      startedDate?: string | null;
      expiredDate?: string | null;
    };
  };
};

export async function searchJobs(
  params: SearchParams,
  opts?: { signal?: AbortSignal }
): Promise<SearchResponse> {
  const res = await http.get<SearchResponse>("/jobs/search", {
    params,
    signal: opts?.signal, // axios v1+ hỗ trợ AbortController
  });
  return res.data;
}

function apiUrl(path: string): string {
  const base = (process.env.NEXT_PUBLIC_API_BASE || "").replace(/\/+$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export async function getJson<T>(
  path: string,
  opts: { signal?: AbortSignal } = {}
): Promise<T> {
  const token = getAccessToken();
  const url = apiUrl(
    path.includes("?") ? `${path}&_=${Date.now()}` : `${path}?_=${Date.now()}`
  );
  const res = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: "include", // nếu backend dùng cookie
    cache: "no-store",
    next: { revalidate: 0 },
    signal: opts.signal,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

export async function postForm<T>(
  path: string,
  form: FormData,
  opts: { signal?: AbortSignal } = {}
) {
  const token = getAccessToken();
  const res = await fetch(apiUrl(path), {
    method: "POST",
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: form,
    cache: "no-store",
    next: { revalidate: 0 },
    signal: opts.signal,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}
