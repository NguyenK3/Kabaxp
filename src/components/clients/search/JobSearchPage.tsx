"use client";

import React from "react";
import {
  Button,
  Input,
  Select,
  SelectItem,
  Card,
  CardBody,
  Tabs,
  Tab,
  Tooltip,
  Pagination,
  Spinner,
} from "@heroui/react";
import { motion } from "motion/react";
import {
  Search,
  MapPin,
  ChevronDown,
  Sparkles,
  LayoutGrid,
  List,
  Filter,
  Mic,
  Eraser,
  Briefcase,
  DollarSign,
  GraduationCap,
} from "lucide-react";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import InsightsColumn from "@/components/clients/home/template/InsightsColumn";
import {
  iconForTag,
  LabeledIconSelect,
} from "@/components/clients/search/Helpers";
import JobCard from "@/components/clients/search/JobCard";
import FilterPanel from "@/components/clients/search/FilterPanel";
import { expOptions } from "@/components/clients/search/mockData";
import qs from "qs";
import { clearTokens, getAccessToken, isAccessTokenExpired } from "@/api/token";

// ===== Types khớp với backend /jobs =====
export type JobPostApi = {
  id: number;
  postedDate: string;
  status: string;
  company: {
    id: number;
    name: string | null;
    logoCompany: string | null;
    industryCompany: string | null;
    sizeCompany: number | null;
    locations?: string[];
  } | null;
  jobDescription: {
    id: number;
    job: {
      id: number;
      nameJob: string | null;
      typeJob: string | null;
      domain: string | null;
      major: string | null;
      summaryJob: string | null;
      descriptionJob: string | null;
      skills: string[] | null;
      schedule: any | null;
      startedDate: string | null;
      expiredDate: string | null;
      salaryFrom: number | null;
      salaryTo: number | null;
      currency: string | null;
      experienceYearsMin: number | null;
      experienceYearsMax: number | null;
    } | null;
  } | null;
};

type PanelPayload = {
  categories: Set<string>;
  exp: string;
  salary: { min: string; max: string };
  work: Record<"remote" | "hybrid" | "on_site", boolean>;
  benefits: Set<string>;
};

type CategoryOption = {
  value: string;
  label: string;
};

// ===== Helpers map API → UI =====
type UiJob = {
  id: number;
  title: string;
  salary: string;
  company: string;
  companyShort: string;
  logo?: string | null;
  tags: string[];
  location: string;
  locations?: string[];
  exp: string;
  posted: string;
  applicants: number | string;
  companySize: string;
  top?: boolean;
  pro?: boolean;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function timeAgo(iso: string) {
  const d = new Date(iso);
  const diff = Math.max(0, Date.now() - d.getTime());
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes} phút trước`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} giờ trước`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} ngày trước`;
  const months = Math.floor(days / 30);
  return `${months} tháng trước`;
}

function formatSalary(j?: JobPostApi["jobDescription"] | null) {
  const job = j?.job;
  if (!job) return "Thoả thuận";
  const f = job.salaryFrom ?? undefined;
  const t = job.salaryTo ?? undefined;
  if (!f && !t) return "Thoả thuận";

  const cur = (job.currency || "VND").toUpperCase();
  const nfUS = new Intl.NumberFormat("en-US");
  const nfVN = new Intl.NumberFormat("vi-VN");

  if (cur === "USD") {
    const fmt = (n: number) => `$${nfUS.format(n)}`;
    if (f && t) return `${fmt(f)} - ${fmt(t)} USD`;
    if (f) return `≥ ${fmt(f)} USD`;
    return `≤ ${fmt(t!)} USD`;
  }

  // Mặc định VND
  const toMilVND = (n: number) =>
    n >= 1_000_000 ? `${Math.round(n / 1_000_000)}tr` : `${nfVN.format(n)}đ`;
  if (f && t) return `${toMilVND(f)} - ${toMilVND(t)} VND`;
  if (f) return `≥ ${toMilVND(f)} VND`;
  return `≤ ${toMilVND(t!)} VND`;
}

function mapApiToUi(item: JobPostApi): UiJob {
  const j = item.jobDescription?.job;
  const companyName = item.company?.name || "—";
  const skills = (Array.isArray(j?.skills) ? j?.skills : []) as string[];
  const locs = Array.isArray(item.company?.locations)
    ? (item.company!.locations as string[]).filter(Boolean)
    : Array.isArray((item.company as any)?.location)
      ? ((item.company as any).location as string[]).filter(Boolean)
      : [];
  const locLabel = locs.length ? locs[0] : "—";
  return {
    id: item.jobDescription?.job?.id as number,
    title: j?.nameJob ?? "—",
    salary: formatSalary(item.jobDescription),
    company: companyName,
    companyShort: initials(companyName),
    logo: item.company?.logoCompany ?? null,
    tags: skills,
    location: locLabel,
    exp:
      j?.experienceYearsMin != null || j?.experienceYearsMax != null
        ? `${j?.experienceYearsMin ?? 0}-${j?.experienceYearsMax ?? "?"}y`
        : "—",
    posted: timeAgo(item.postedDate),
    applicants: 0,
    companySize: item.company?.sizeCompany
      ? `${item.company.sizeCompany}+`
      : "—",
    top: item.status === "OPEN",
    pro: true,
  };
}

export function JobSearchPage() {
  React.useEffect(() => {
    (globalThis as any).iconForTag = iconForTag;
  }, []);

  // ====== hero search ======
  const [keyword, setKeyword] = React.useState<string>("");
  const [location, setLocation] = React.useState<string>("");
  const [cat, setCat] = React.useState<string>("all");
  const [exp, setExp] = React.useState<string>("all");
  const [salaryMin, setSalaryMin] = React.useState<string>("");
  const [salaryMax, setSalaryMax] = React.useState<string>("");
  const [view, setView] = React.useState<"list" | "grid">("list");

  // ====== filters from panel ======
  const [panelFilters, setPanelFilters] = React.useState<PanelPayload | null>(
    null
  );

  const [expandedFilters, setExpandedFilters] = React.useState(false);

  // ====== paging + sort ======
  const [page, setPage] = React.useState(1);
  const [pageSize] = React.useState(10);
  const [sort, setSort] = React.useState<
    | "newest"
    | "postedDate_asc"
    | "postedDate_desc"
    | "validUntil_asc"
    | "validUntil_desc"
  >("newest");

  // ====== results ======
  const [visibleJobs, setVisibleJobs] = React.useState<UiJob[]>([]);
  const [total, setTotal] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [hasSearched, setHasSearched] = React.useState(false);

  // ====== industries lấy từ backend ======
  const [industryOptions, setIndustryOptions] = React.useState<
    CategoryOption[]
  >([]);

  const apiBase = process.env.NEXT_PUBLIC_API_BASE ?? "";
  const http = React.useMemo(() => {
    const client = axios.create({
      baseURL: apiBase,
      paramsSerializer: {
        serialize: (params) =>
          qs.stringify(params, {
            arrayFormat: "repeat",
            skipNulls: true,
            encode: true,
          }),
      },
    });

    // ✅ Attach JWT nếu có (logged-in)
    client.interceptors.request.use((config) => {
      const token = getAccessToken();
      if (token && !isAccessTokenExpired(token)) {
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // ✅ Nếu backend trả 401 -> clear token để UI sync lại
    client.interceptors.response.use(
      (res) => res,
      (error: unknown) => {
        // axios error type-guard nhẹ
        const anyErr = error as { response?: { status?: number } };
        if (anyErr?.response?.status === 401) {
          clearTokens();
          window.dispatchEvent(new Event("auth:changed"));
        }
        return Promise.reject(error);
      }
    );

    return client;
  }, [apiBase]);

  // gọi backend /jobs/industries
  React.useEffect(() => {
    const fetchIndustries = async () => {
      try {
        const res = await http.get<{ industries: string[] }>(
          "/jobs/industries"
        );
        const list = (res.data?.industries ?? []).filter(
          (x): x is string => typeof x === "string" && x.trim() !== ""
        );
        setIndustryOptions(
          list.map((name) => ({
            value: name,
            label: name,
          }))
        );
      } catch (e) {
        console.error(e);
        toast.error(
          "Không thể tải danh mục ngành từ server. Bộ lọc ngành có thể không đầy đủ."
        );
      }
    };

    fetchIndustries();
  }, [http]);

  const categoriesWithAll = React.useMemo(
    () =>
      industryOptions.some((c) => c.value === "all")
        ? industryOptions
        : [{ label: "Tất cả", value: "all" }, ...industryOptions],
    [industryOptions]
  );

  const expOptionsWithAll = React.useMemo(
    () =>
      expOptions.some((e) => e.value === "all")
        ? expOptions
        : [{ label: "Tất cả", value: "all" }, ...expOptions],
    []
  );

  // ====== read URL (q, loc, companyId) ======
  const searchParams = useSearchParams();
  const [companyId, setCompanyId] = React.useState<number | undefined>();
  React.useEffect(() => {
    const q = (searchParams.get("q") || "").trim();
    const loc = (searchParams.get("loc") || "").trim();
    const cid = searchParams.get("companyId");

    setKeyword(q);
    setLocation(loc);
    setCompanyId(cid ? Number(cid) : undefined);

    if (q || loc || cid) {
      setHasSearched(true);
      setPage(1);
    }
  }, [searchParams]);

  // Cho phép buildParams nhận filters tạm thời
  const buildParams = React.useCallback(
    (overridePage?: number, filtersOverride?: typeof panelFilters) => {
      const pf = filtersOverride ?? panelFilters;

      // 1) industries = union từ hero(cat) + panel
      const selectedCategoryValues = new Set<string>();
      if (cat && cat !== "all") selectedCategoryValues.add(cat);
      if (pf)
        pf.categories.forEach(
          (v) => v !== "all" && selectedCategoryValues.add(v)
        );

      // giá trị category chính là tên industry backend
      const industries = Array.from(selectedCategoryValues).filter(
        (v) => v !== "all"
      );

      // 2) workTypes
      const workTypes = pf
        ? (
            Object.entries(pf.work) as Array<
              ["remote" | "hybrid" | "on_site", boolean]
            >
          )
            .filter(([, on]) => on)
            .map(([k]) => k)
        : [];

      // 3) experience
      const expToRange = (v: string): { min?: number; max?: number } => {
        switch (v) {
          case "lt1":
            return { max: 0 };
          case "1y":
            return { min: 1, max: 1 };
          case "2y":
            return { min: 2, max: 2 };
          case "3y":
            return { min: 3, max: 3 };
          case "4y":
            return { min: 4, max: 4 };
          case "5y":
            return { min: 5, max: 5 };
          case "gt5":
            return { min: 6 };
          default:
            return {};
        }
      };
      const expRange = pf ? expToRange(pf.exp) : expToRange(exp);

      // 4) salary: nhập triệu => backend nhận VND
      const tri = (s?: string) =>
        s && s.trim() !== ""
          ? Math.max(0, parseInt(s, 10)) * 1_000_000
          : undefined;
      const sMin = pf ? tri(pf.salary.min) : tri(salaryMin);
      const sMax = pf ? tri(pf.salary.max) : tri(salaryMax);

      // 5) benefits (Set -> array)
      const benefits = pf ? Array.from(pf.benefits) : [];

      // 6) keyword/location/companyId
      const q = keyword.trim() || undefined;
      const loc = location.trim() || undefined;

      return {
        q,
        location: loc,
        companyId,
        industries: industries.length ? industries : undefined,
        workTypes: workTypes.length ? workTypes : undefined,
        experienceMinYears: expRange.min,
        experienceMaxYears: expRange.max,
        salaryMin: sMin,
        salaryMax: sMax,
        benefits: benefits.length ? benefits : undefined,
        page: overridePage ?? page,
        limit: pageSize,
        sort,
      };
    },
    [
      keyword,
      location,
      companyId,
      cat,
      exp,
      salaryMin,
      salaryMax,
      panelFilters,
      page,
      pageSize,
      sort,
    ]
  );

  // ====== fetch ======
  const fetchData = React.useCallback(
    async (p?: number) => {
      setLoading(true);
      setError(null);
      try {
        const params = buildParams(p);
        const { data } = await http.get<{
          page: number;
          limit: number;
          total: number;
          items: JobPostApi[];
        }>("/jobs/search", { params });

        setTotal(data.total);
        setVisibleJobs(data.items.map(mapApiToUi));
      } catch (e: any) {
        setError(e?.response?.data?.message || e?.message || "Lỗi tải dữ liệu");
        setVisibleJobs([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    },
    [http, buildParams]
  );

  // auto fetch khi đổi page (sau khi đã search)
  React.useEffect(() => {
    if (hasSearched) fetchData(page);
  }, [page, hasSearched, fetchData]);

  // ====== handlers ======
  const router = useRouter();
  const onApplyHero = () => {
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("q", keyword.trim());
    if (location.trim()) params.set("loc", location.trim());
    router.push(params.toString() ? `/search?${params.toString()}` : "/search");
    setHasSearched(true);
    if (page !== 1) setPage(1);
    else fetchData(1);
  };

  const mapExpToYears = (
    exp?: string | null
  ): { min?: number; max?: number } | null => {
    if (!exp || exp === "all") return null;
    if (exp === "lt1") return { max: 0 };
    if (exp === "gt5") return { min: 6 };
    const m = /^(\d+)y$/.exec(exp);
    if (m) {
      const y = parseInt(m[1], 10);
      return { min: y, max: y };
    }
    return null;
  };

  // const onApplyPanel = (payload: PanelPayload) => {
  //   setPanelFilters(payload);
  //   setHasSearched(true);
  //
  //   const sp = new URLSearchParams();
  //   if (keyword.trim()) sp.set("q", keyword.trim());
  //   if (location.trim()) sp.set("loc", location.trim());
  //
  //   Array.from(payload.categories || [])
  //     .filter((v) => v !== "all")
  //     .forEach((v) => sp.append("categories", v));
  //
  //   (
  //     Object.entries(payload.work || {}) as Array<
  //       ["remote" | "hybrid" | "on_site", boolean]
  //     >
  //   )
  //     .filter(([, on]) => on)
  //     .forEach(([k]) => sp.append("workTypes", k));
  //
  //   Array.from(payload.benefits || []).forEach((b) => sp.append("benefits", b));
  //
  //   const expRange = mapExpToYears(payload.exp);
  //   if (expRange?.min !== undefined) {
  //     sp.set("experienceMinYears", String(expRange.min));
  //   }
  //   if (expRange?.max !== undefined) {
  //     sp.set("experienceMaxYears", String(expRange.max));
  //   }
  //
  //   if (payload.salary?.min) sp.set("smin", payload.salary.min);
  //   if (payload.salary?.max) sp.set("smax", payload.salary.max);
  //
  //   router.push(sp.toString() ? `/search?${sp.toString()}` : "/search");
  //
  //   if (page !== 1) setPage(1);
  //   setExpandedFilters(false);
  // };
  const onApplyPanel = React.useCallback(
    (payload: PanelPayload) => {
      setPanelFilters(payload);
      setHasSearched(true);

      const sp = new URLSearchParams();
      if (keyword.trim()) sp.set("q", keyword.trim());
      if (location.trim()) sp.set("loc", location.trim());

      Array.from(payload.categories || [])
        .filter((v) => v !== "all")
        .forEach((v) => sp.append("categories", v));

      (
        Object.entries(payload.work || {}) as Array<
          ["remote" | "hybrid" | "on_site", boolean]
        >
      )
        .filter(([, on]) => on)
        .forEach(([k]) => sp.append("workTypes", k));

      Array.from(payload.benefits || []).forEach((b) =>
        sp.append("benefits", b)
      );

      const expRange = mapExpToYears(payload.exp);
      if (expRange?.min !== undefined) {
        sp.set("experienceMinYears", String(expRange.min));
      }
      if (expRange?.max !== undefined) {
        sp.set("experienceMaxYears", String(expRange.max));
      }

      if (payload.salary?.min) sp.set("smin", payload.salary.min);
      if (payload.salary?.max) sp.set("smax", payload.salary.max);

      router.push(sp.toString() ? `/search?${sp.toString()}` : "/search");

      if (page !== 1) setPage(1);
      setExpandedFilters(false);
    },
    [router, keyword, location, page]
  );

  const onResetAll = () => {
    setKeyword("");
    setLocation("");
    setCat("all");
    setExp("all");
    setSalaryMin("");
    setSalaryMax("");
    setPanelFilters(null);
    setHasSearched(false);
    setVisibleJobs([]);
    setTotal(0);
    setPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="text-foreground relative min-h-dvh bg-[radial-gradient(ellipse_at_top_left,theme(colors.sky.50),transparent_40%),radial-gradient(ellipse_at_top_right,theme(colors.cyan.50),transparent_40%),linear-gradient(to_bottom,theme(colors.white),theme(colors.white))]">
      {/* Hero search */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 pb-6 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_10px_40px_rgba(2,132,199,.15)] backdrop-blur supports-[backdrop-filter]:bg-white/60"
          >
            {/* header actions */}
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-50 to-cyan-50 px-3 py-1.5">
                <Sparkles className="h-4 w-4 text-sky-600" />
                <span className="text-sm font-medium">Tìm kiếm thông minh</span>
              </div>
            </div>

            {/* Fields grid */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-start">
              <div className="md:col-span-3">
                <LabeledIconSelect
                  icon={Briefcase}
                  label="Danh mục/Ngành"
                  selectedKey={cat}
                  onChange={(v) => setCat(v ?? "all")}
                  items={categoriesWithAll}
                />
              </div>
              <div className="md:col-span-4">
                <div className="flex items-center gap-2 rounded-2xl border border-sky-100 bg-white/70 p-2">
                  <Search className="h-4 w-4 text-sky-600" />
                  <Input
                    aria-label="Từ khoá"
                    className="flex-1"
                    value={keyword}
                    onValueChange={setKeyword}
                    placeholder="VD: React, NextJS, Mobile…"
                  />
                </div>
              </div>
              <div className="md:col-span-3">
                <div className="flex items-center gap-2 rounded-2xl border border-sky-100 bg-white/70 p-2">
                  <MapPin className="h-4 w-4 text-sky-600" />
                  <Input
                    aria-label="Địa điểm"
                    className="flex-1"
                    value={location}
                    onValueChange={setLocation}
                    placeholder="VD: Hà Nội, HCM…"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <Button
                  className="h-12 w-full bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-sm"
                  startContent={<Search className="h-4 w-4" />}
                  onPress={onApplyHero}
                  isDisabled={loading}
                >
                  {loading ? "Đang tìm..." : "Tìm kiếm"}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <div className="mx-auto max-w-7xl px-4 pb-14">
        <div className="text-foreground/70 mb-4 flex flex-wrap items-center gap-3 text-sm">
          <span>
            Tìm thấy <span className="font-semibold">{total}</span> việc làm phù
            hợp
          </span>
          <Tabs
            aria-label="sort"
            className="ml-auto"
            onSelectionChange={(key) => {
              const k = String(key);
              if (k === "new") setSort("newest");
              else if (k === "post_asc") setSort("postedDate_asc");
              else if (k === "post_desc") setSort("postedDate_desc");
              else if (k === "valid_asc") setSort("validUntil_asc");
              else if (k === "valid_desc") setSort("validUntil_desc");
              if (page !== 1) setPage(1);
              else fetchData(1);
            }}
          >
            <Tab
              key="new"
              title="Mới nhất"
            />
            <Tab
              key="post_desc"
              title="Ngày đăng ↓"
            />
            <Tab
              key="post_asc"
              title="Ngày đăng ↑"
            />
          </Tabs>
          <Select
            aria-label="Sort"
            className="w-44"
            variant="bordered"
            startContent={<ChevronDown className="h-4 w-4" />}
          >
            <SelectItem
              key="new"
              className="truncate bg-white"
            >
              Sắp xếp: Mới nhất
            </SelectItem>
          </Select>
          <div className="ml-auto flex items-center gap-1 rounded-full border border-sky-100 bg-white/70 p-1 shadow-sm">
            <Tooltip content="Hiển thị dạng danh sách">
              <Button
                isIconOnly
                size="sm"
                variant={view === "list" ? "solid" : "light"}
                onPress={() => setView("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </Tooltip>
            <Tooltip content="Hiển thị dạng lưới">
              <Button
                isIconOnly
                size="sm"
                variant={view === "grid" ? "solid" : "light"}
                onPress={() => setView("grid")}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </Tooltip>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[320px_1fr_300px]">
          {/* Filters */}
          <aside
            className={
              (expandedFilters ? "block " : "hidden ") + "xl:relative xl:block"
            }
          >
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="sticky top-20 rounded-2xl border border-sky-100 bg-gradient-to-b from-white/90 to-sky-50/60 p-4 shadow-md backdrop-blur"
            >
              <FilterPanel
                onApply={onApplyPanel}
                categories={industryOptions}
              />
            </motion.div>
          </aside>

          {/* Results */}
          <section
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-4 md:grid-cols-2"
                : "space-y-4"
            }
          >
            {error && (
              <Card className="border border-rose-100 bg-rose-50/60">
                <CardBody>
                  <div className="text-rose-700">
                    Có lỗi khi tải dữ liệu: {error}
                  </div>
                </CardBody>
              </Card>
            )}
            {loading && (
              <Card className="border border-sky-100 bg-white/80">
                <CardBody className="flex items-center gap-3">
                  <Spinner size="sm" />
                  <div>Đang tải việc làm…</div>
                </CardBody>
              </Card>
            )}
            {!loading && !error && visibleJobs.length === 0 ? (
              <Card className="border border-sky-100 bg-white/80">
                <CardBody>
                  <div className="flex items-center gap-2 text-sky-700">
                    <Sparkles className="h-4 w-4" />
                    <div className="font-medium">Không tìm thấy kết quả.</div>
                  </div>
                </CardBody>
              </Card>
            ) : (
              visibleJobs.map((job, idx) => (
                <JobCard
                  job={job}
                  idx={idx}
                  key={job.id}
                  variant={view}
                />
              ))
            )}
            <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-sky-100 bg-white/80 px-4 py-3 shadow-sm md:flex-row">
              {/* Thông tin tổng quan */}
              <div className="text-xs text-slate-600 md:text-sm">
                {total > 0 ? (
                  <>
                    Đang hiển thị{" "}
                    <span className="font-semibold">
                      {(page - 1) * pageSize + 1}-
                      {Math.min(page * pageSize, total)}
                    </span>{" "}
                    trong tổng số <span className="font-semibold">{total}</span>{" "}
                    việc làm • Trang{" "}
                    <span className="font-semibold">
                      {page}/{totalPages}
                    </span>
                  </>
                ) : (
                  <>Không có dữ liệu để phân trang</>
                )}
              </div>

              {/* Điều khiển phân trang */}
              <Pagination
                total={totalPages}
                page={page}
                onChange={(p) => setPage(p)}
                size="md"
                radius="full"
                showControls
                isCompact
                color="primary"
                variant="bordered"
                classNames={{
                  cursor:
                    "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-sm",
                }}
                isDisabled={totalPages <= 1}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
