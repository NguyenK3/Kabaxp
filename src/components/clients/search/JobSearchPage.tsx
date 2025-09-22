// "use client";
//
// import React from "react";
// import {
//   Button,
//   Input,
//   Select,
//   SelectItem,
//   Card,
//   CardBody,
//   Tabs,
//   Tab,
//   Tooltip,
//   Pagination,
//   Spinner,
// } from "@heroui/react";
// import { motion } from "motion/react";
// import {
//   Search,
//   MapPin,
//   ChevronDown,
//   Sparkles,
//   LayoutGrid,
//   List,
//   Filter,
//   Clock,
//   Users,
//   Bookmark,
//   Briefcase,
//   DollarSign,
//   GraduationCap,
//   Mic,
//   Eraser,
// } from "lucide-react";
// import axios from "axios";
// import { useRouter, useSearchParams } from "next/navigation";
//
// import InsightsColumn from "@/components/clients/home/template/InsightsColumn";
// import {
//   iconForTag,
//   LabeledIconSelect,
// } from "@/components/clients/search/Helpers";
// import JobCard from "@/components/clients/search/JobCard";
// import FilterPanel, { WorkKey } from "@/components/clients/search/FilterPanel";
// import { categories, expOptions } from "@/components/clients/search/mockData";
//
// // ===== Types khớp với backend /jobs =====
// export type JobPostApi = {
//   id: number;
//   postedDate: string;
//   status: string;
//   company: {
//     id: number;
//     name: string | null;
//     industryCompany: string | null;
//     sizeCompany: number | null;
//     location: any | null;
//   } | null;
//   jobDescription: {
//     id: number;
//     job: {
//       id: number;
//       nameJob: string | null;
//       typeJob: string | null;
//       domain: string | null;
//       major: string | null;
//       summaryJob: string | null;
//       descriptionJob: string | null;
//       skills: string[] | null;
//       schedule: any | null;
//       startedDate: string | null;
//       expiredDate: string | null;
//       salaryFrom: number | null;
//       salaryTo: number | null;
//       currency: string | null;
//       experienceYearsMin: number | null;
//       experienceYearsMax: number | null;
//     } | null;
//   } | null;
// };
//
// type FilterResponse = {
//   page: number;
//   limit: number;
//   total: number;
//   items: JobPostApi[];
// };
//
// type PanelPayload = {
//   categories: Set<string>;
//   exp: string;
//   salary: { min: string; max: string };
//   work: Record<WorkKey, boolean>;
//   benefits: Set<string>;
// };
//
// // ===== Helpers map API → UI =====
// type UiJob = {
//   id: number;
//   title: string;
//   salary: string;
//   company: string;
//   companyShort: string;
//   tags: string[];
//   location: string;
//   exp: string;
//   posted: string;
//   applicants: number | string;
//   companySize: string;
//   top?: boolean;
//   pro?: boolean;
// };
//
// function initials(name: string) {
//   return name
//     .split(/\s+/)
//     .filter(Boolean)
//     .map((s) => s[0])
//     .join("")
//     .slice(0, 2)
//     .toUpperCase();
// }
//
// function timeAgo(iso: string) {
//   const d = new Date(iso);
//   const diff = Math.max(0, Date.now() - d.getTime());
//   const minutes = Math.floor(diff / 60000);
//   if (minutes < 60) return `${minutes} phút trước`;
//   const hours = Math.floor(minutes / 60);
//   if (hours < 24) return `${hours} giờ trước`;
//   const days = Math.floor(hours / 24);
//   if (days < 30) return `${days} ngày trước`;
//   const months = Math.floor(days / 30);
//   return `${months} tháng trước`;
// }
//
// function expToRange(v: string): { min?: number; max?: number } {
//   switch (v) {
//     case "lt1":
//       return { max: 0 }; // < 1y
//     case "1y":
//       return { min: 1, max: 1 };
//     case "2y":
//       return { min: 2, max: 2 };
//     case "3y":
//       return { min: 3, max: 3 };
//     case "4y":
//       return { min: 4, max: 4 };
//     case "5y":
//       return { min: 5, max: 5 };
//     case "gt5":
//       return { min: 6 };
//     default:
//       return {};
//   }
// }
//
// function formatSalary(j?: JobPostApi["jobDescription"] | null) {
//   const job = j?.job;
//   if (!job) return "Thoả thuận";
//   const f = job.salaryFrom ?? undefined;
//   const t = job.salaryTo ?? undefined;
//   if (!f && !t) return "Thoả thuận";
//   const toMil = (n: number) => `${Math.round(n / 1_000_000)}tr`;
//   if (f && t) return `${toMil(f)} - ${toMil(t)} ${job.currency ?? "VND"}`;
//   if (f) return `≥ ${toMil(f)} ${job.currency ?? "VND"}`;
//   return `≤ ${toMil(t!)} ${job.currency ?? "VND"}`;
// }
//
// function mapApiToUi(item: JobPostApi): UiJob {
//   const j = item.jobDescription?.job;
//   const companyName = item.company?.name || "—";
//   const skills = (Array.isArray(j?.skills) ? j?.skills : []) as string[];
//   return {
//     id: item.id,
//     title: j?.nameJob ?? "—",
//     salary: formatSalary(item.jobDescription),
//     company: companyName,
//     companyShort: initials(companyName),
//     tags: skills,
//     location:
//       (item.company?.location &&
//         ((item.company.location as any).city ||
//           (item.company.location as any).address)) ||
//       "—",
//     exp:
//       j?.experienceYearsMin != null || j?.experienceYearsMax != null
//         ? `${j?.experienceYearsMin ?? 0}-${j?.experienceYearsMax ?? "?"}y`
//         : "—",
//     posted: timeAgo(item.postedDate),
//     applicants: 0,
//     companySize: item.company?.sizeCompany
//       ? `${item.company.sizeCompany}+`
//       : "—",
//     top: item.status === "OPEN",
//     pro: true,
//   };
// }
//
// export function JobSearchPage() {
//   React.useEffect(() => {
//     (globalThis as any).iconForTag = iconForTag;
//   }, []);
//
//   const [keyword, setKeyword] = React.useState<string>("");
//   const [location, setLocation] = React.useState<string>("");
//   const [cat, setCat] = React.useState<string>("all");
//   const [exp, setExp] = React.useState<string>("all");
//   const [salaryMin, setSalaryMin] = React.useState<string>("");
//   const [salaryMax, setSalaryMax] = React.useState<string>("");
//   const [view, setView] = React.useState<"list" | "grid">("list");
//
//   const [panelFilters, setPanelFilters] = React.useState<PanelPayload | null>(
//     null
//   );
//
//   const [expandedFilters, setExpandedFilters] = React.useState(false);
//
//   const [visibleJobs, setVisibleJobs] = React.useState<UiJob[]>([]);
//   const [total, setTotal] = React.useState(0);
//   const [page, setPage] = React.useState(1);
//   const [pageSize] = React.useState(10);
//   const [loading, setLoading] = React.useState(false);
//   const [error, setError] = React.useState<string | null>(null);
//   const [hasSearched, setHasSearched] = React.useState(false);
//
//   const categoriesWithAll = React.useMemo(
//     () =>
//       categories.some((c) => c.value === "all")
//         ? categories
//         : [{ label: "Tất cả", value: "all" }, ...categories],
//     []
//   );
//   const expOptionsWithAll = React.useMemo(
//     () =>
//       expOptions.some((e) => e.value === "all")
//         ? expOptions
//         : [{ label: "Tất cả", value: "all" }, ...expOptions],
//     []
//   );
//
//   const apiBase = process.env.NEXT_PUBLIC_API_BASE ?? "";
//   const http = React.useMemo(
//     () =>
//       axios.create({
//         baseURL: apiBase || undefined,
//         withCredentials: true,
//         headers: { Accept: "application/json" },
//       }),
//     [apiBase]
//   );
//   const buildParams = React.useCallback(
//     (overridePage?: number) => {
//       // 1) industries = union từ hero(cat) + panel
//       const selectedCategoryValues = new Set<string>();
//       if (cat && cat !== "all") selectedCategoryValues.add(cat);
//       if (panelFilters)
//         panelFilters.categories.forEach(
//           (v) => v !== "all" && selectedCategoryValues.add(v)
//         );
//       const industries = Array.from(selectedCategoryValues)
//         .map((v) => categories.find((c) => c.value === v)?.label)
//         .filter(Boolean) as string[];
//
//       // 2) workTypes từ panel
//       const workTypes = panelFilters
//         ? (
//             Object.entries(panelFilters.work) as Array<
//               ["remote" | "hybrid" | "on_site", boolean]
//             >
//           )
//             .filter(([, on]) => on)
//             .map(([k]) => k)
//         : [];
//
//       // experience
//       const expToRange = (v: string): { min?: number; max?: number } => {
//         switch (v) {
//           case "lt1":
//             return { max: 0 };
//           case "1y":
//             return { min: 1, max: 1 };
//           case "2y":
//             return { min: 2, max: 2 };
//           case "3y":
//             return { min: 3, max: 3 };
//           case "4y":
//             return { min: 4, max: 4 };
//           case "5y":
//             return { min: 5, max: 5 };
//           case "gt5":
//             return { min: 6 };
//           default:
//             return {};
//         }
//       };
//       // const expRange = panelFilters ? expToRange(panelFilters.exp) : {};
//       // 3) experience: ưu tiên panel, fallback hero
//       const expRange = panelFilters
//         ? expToRange(panelFilters.exp)
//         : expToRange(exp);
//
//       // // salary: triệu -> VND
//       // const tri = (s?: string) =>
//       //   s && s.trim() !== ""
//       //     ? Math.max(0, parseInt(s, 10)) * 1_000_000
//       //     : undefined;
//       // const sMin = panelFilters ? tri(panelFilters.salary.min) : undefined;
//       // const sMax = panelFilters ? tri(panelFilters.salary.max) : undefined;
//
//       // 4) salary: (triệu) → VND; ưu tiên panel, fallback hero
//       const tri = (s?: string) =>
//         s && s.trim() !== ""
//           ? Math.max(0, parseInt(s, 10)) * 1_000_000
//           : undefined;
//       const sMin = panelFilters ? tri(panelFilters.salary.min) : tri(salaryMin);
//       const sMax = panelFilters ? tri(panelFilters.salary.max) : tri(salaryMax);
//
//       // benefits: selected codes already match backend
//       // const benefits = panelFilters ? Array.from(panelFilters.benefits) : [];
//       // 5) benefits từ panel (đã khớp backend)
//       const benefits = panelFilters ? Array.from(panelFilters.benefits) : [];
//       // 6) keyword/location/companyId từ hero/URL
//       const q = keyword.trim() || undefined;
//       const loc = location.trim() || undefined;
//
//       //   return {
//       //     industries: industries.length ? industries : undefined,
//       //     workTypes: workTypes.length ? workTypes : undefined,
//       //     experienceMinYears: expRange.min,
//       //     experienceMaxYears: expRange.max,
//       //     salaryMin: sMin,
//       //     salaryMax: sMax,
//       //     benefits: benefits.length ? benefits : undefined,
//       //     page: overridePage ?? page,
//       //     limit: pageSize,
//       //     sort: "newest" as const,
//       //   };
//       // },
//       // [cat, panelFilters, page, pageSize]
//       return {
//         // search intent từ hero
//         q,
//         location: loc,
//         companyId,
//
//         // filters
//         industries: industries.length ? industries : undefined,
//         workTypes: workTypes.length ? workTypes : undefined,
//         experienceMinYears: expRange.min,
//         experienceMaxYears: expRange.max,
//         salaryMin: sMin,
//         salaryMax: sMax,
//         benefits: benefits.length ? benefits : undefined,
//
//         // paging/sort
//         page: overridePage ?? page,
//         limit: pageSize,
//         sort: "newest" as const,
//       };
//     },
//     [
//       keyword,
//       location,
//       // companyId,
//       cat,
//       exp,
//       salaryMin,
//       salaryMax,
//       panelFilters,
//       page,
//       pageSize,
//     ]
//   );
//   // );
//
//   const fetchData = React.useCallback(
//     async (p?: number) => {
//       setLoading(true);
//       setError(null);
//       try {
//         const params = buildParams(p);
//         console.log(params);
//         const { data } = await http.get<{
//           page: number;
//           limit: number;
//           total: number;
//           items: JobPostApi[];
//         }>("/jobs/search", { params });
//         console.log("a", params);
//         setTotal(data.total);
//         setVisibleJobs(data.items.map(mapApiToUi));
//       } catch (e: any) {
//         setError(e?.response?.data?.message || e?.message || "Lỗi tải dữ liệu");
//         setVisibleJobs([]);
//         setTotal(0);
//       } finally {
//         setLoading(false);
//       }
//     },
//     [http, buildParams]
//   );
//
//   // console.log("data fetchData", fetchData);
//
//   const searchParams = useSearchParams();
//   // near other useState
//   const [companyId, setCompanyId] = React.useState<number | undefined>();
//   // React.useEffect(() => {
//   //   const q = (searchParams.get("q") || "").trim(); // hiển thị lại keyword nếu muốn, chưa gửi vào API
//   //   const loc = (searchParams.get("loc") || "").trim();
//   //   setKeyword(q);
//   //   setLocation(loc);
//   //   if (q || loc) {
//   //     setHasSearched(true);
//   //     setPage(1);
//   //   }
//   // }, [searchParams]);
//
//   // in the effect that reads searchParams (keep the rest)
//   React.useEffect(() => {
//     const q = (searchParams.get("q") || "").trim();
//     const loc = (searchParams.get("loc") || "").trim();
//     console.log(loc);
//     const cid = searchParams.get("companyId");
//
//     setKeyword(q);
//     setLocation(loc);
//     setCompanyId(cid ? Number(cid) : undefined);
//
//     if (q || loc || cid) {
//       setHasSearched(true);
//       setPage(1);
//     }
//   }, [searchParams]);
//
//   React.useEffect(() => {
//     if (hasSearched) fetchData(page);
//   }, [page, hasSearched, fetchData]);
//
//   const router = useRouter();
//   const onApplyHero = () => {
//     const params = new URLSearchParams();
//     if (keyword.trim()) params.set("q", keyword.trim());
//     if (location.trim()) params.set("loc", location.trim());
//     console.log(params);
//     router.push(params.toString() ? `/search?${params.toString()}` : "/search");
//     setHasSearched(true);
//     if (page !== 1) setPage(1);
//     else fetchData(1);
//   };
//
//   // const onApplyPanel = (payload: PanelPayload) => {
//   //   setPanelFilters(payload);
//   //   setHasSearched(true);
//   //   if (page !== 1) setPage(1);
//   //   else fetchData(1);
//   // };
//   // AFTER
//   // const onApplyPanel = (payload: {
//   //   categories: Set<string>;
//   //   exp: string;
//   //   salary: { min: string; max: string };
//   //   work: Record<"remote" | "hybrid" | "on_site", boolean>;
//   //   benefits: Set<string>;
//   // }) => {
//   //   setPanelFilters(payload);
//   //   setHasSearched(true);
//   //   if (page !== 1) setPage(1);
//   //   else fetchData(1);
//   //   setExpandedFilters(false);
//   // };
//
//   const onApplyPanel = (payload: PanelPayload) => {
//     setPanelFilters(payload);
//     console.log("payload", payload);
//     setHasSearched(true);
//     if (page !== 1) setPage(1);
//     else fetchData(1);
//     setExpandedFilters(false); // ⟵ đóng panel sau khi áp dụng
//   };
//
//   const onResetAll = () => {
//     setKeyword("");
//     setLocation("");
//     setCat("all");
//     setExp("all");
//     setSalaryMin("");
//     setSalaryMax("");
//     setPanelFilters(null);
//     setHasSearched(false);
//     setVisibleJobs([]);
//     setTotal(0);
//     setPage(1);
//   };
//
//   const totalPages = Math.max(1, Math.ceil(total / pageSize));
//
//   return (
//     <div className="text-foreground relative min-h-dvh bg-[radial-gradient(ellipse_at_top_left,theme(colors.sky.50),transparent_40%),radial-gradient(ellipse_at_top_right,theme(colors.cyan.50),transparent_40%),linear-gradient(to_bottom,theme(colors.white),theme(colors.white))]">
//       {/* Hero search */}
//       <section className="relative">
//         <div className="mx-auto max-w-7xl px-4 pb-6 pt-8">
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.35 }}
//             className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_10px_40px_rgba(2,132,199,.15)] backdrop-blur supports-[backdrop-filter]:bg-white/60"
//           >
//             {/* header actions giữ nguyên */}
//             <div className="mb-4 flex flex-wrap items-center gap-3">
//               <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-50 to-cyan-50 px-3 py-1.5">
//                 <Sparkles className="h-4 w-4 text-sky-600" />
//                 <span className="text-sm font-medium">Tìm kiếm thông minh</span>
//               </div>
//               <div className="ml-auto flex items-center gap-2">
//                 <Tooltip content="Lưu tìm kiếm">
//                   <Button
//                     isIconOnly
//                     variant="flat"
//                     aria-label="Save"
//                   >
//                     <Bookmark className="h-4 w-4" />
//                   </Button>
//                 </Tooltip>
//                 {/*<Tooltip content="Thêm bộ lọc">*/}
//                 {/*  <Button*/}
//                 {/*    isIconOnly*/}
//                 {/*    variant="flat"*/}
//                 {/*    aria-label="More filters"*/}
//                 {/*  >*/}
//                 {/*    <Filter className="h-4 w-4" />*/}
//                 {/*  </Button>*/}
//                 {/*</Tooltip>*/}
//                 <Tooltip content="Thêm bộ lọc">
//                   <Button
//                     isIconOnly
//                     variant="flat"
//                     aria-label="More filters"
//                     onPress={() => setExpandedFilters((v) => !v)} // ⟵ thêm lại
//                   >
//                     <Filter className="h-4 w-4" />
//                   </Button>
//                 </Tooltip>
//
//                 <Tooltip content="Nhập bằng giọng nói">
//                   <Button
//                     isIconOnly
//                     variant="flat"
//                     aria-label="Voice"
//                   >
//                     <Mic className="h-4 w-4" />
//                   </Button>
//                 </Tooltip>
//                 <Tooltip content="Xoá tất cả">
//                   <Button
//                     isIconOnly
//                     variant="flat"
//                     aria-label="Clear"
//                     onPress={onResetAll}
//                   >
//                     <Eraser className="h-4 w-4" />
//                   </Button>
//                 </Tooltip>
//               </div>
//             </div>
//
//             {/* Fields grid */}
//             <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-start">
//               <div className="md:col-span-3">
//                 <LabeledIconSelect
//                   icon={Briefcase}
//                   label="Danh mục/Ngành"
//                   selectedKey={cat}
//                   onChange={(v) => setCat(v ?? "all")}
//                   items={categoriesWithAll}
//                 />
//               </div>
//               <div className="md:col-span-4">
//                 <div className="flex items-center gap-2 rounded-2xl border border-sky-100 bg-white/70 p-2">
//                   <Search className="h-4 w-4 text-sky-600" />
//                   <Input
//                     aria-label="Từ khoá"
//                     className="flex-1"
//                     value={keyword}
//                     onValueChange={setKeyword}
//                     placeholder="VD: React, NextJS, Mobile…"
//                   />
//                 </div>
//               </div>
//               <div className="md:col-span-3">
//                 <div className="flex items-center gap-2 rounded-2xl border border-sky-100 bg-white/70 p-2">
//                   <MapPin className="h-4 w-4 text-sky-600" />
//                   <Input
//                     aria-label="Địa điểm"
//                     className="flex-1"
//                     value={location}
//                     onValueChange={setLocation}
//                     placeholder="VD: Hà Nội, HCM…"
//                   />
//                 </div>
//               </div>
//               <div className="md:col-span-2">
//                 <Button
//                   className="h-12 w-full bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-sm"
//                   startContent={<Search className="h-4 w-4" />}
//                   onPress={onApplyHero}
//                   isDisabled={loading}
//                 >
//                   {loading ? "Đang tìm..." : "Tìm kiếm"}
//                 </Button>
//               </div>
//
//               <div className="md:col-span-3">
//                 <LabeledIconSelect
//                   icon={GraduationCap}
//                   label="Kinh nghiệm"
//                   selectedKey={exp}
//                   onChange={(v) => setExp(v ?? "all")}
//                   items={expOptionsWithAll}
//                 />
//               </div>
//               <div className="md:col-span-3">
//                 <div className="flex items-center gap-2 rounded-2xl border border-sky-100 bg-white/70 p-2">
//                   <DollarSign className="h-4 w-4 text-sky-600" />
//                   <Input
//                     aria-label="Lương tối thiểu (triệu)"
//                     className="flex-1"
//                     type="number"
//                     value={salaryMin}
//                     onValueChange={setSalaryMin}
//                     placeholder="Tối thiểu"
//                   />
//                 </div>
//               </div>
//               <div className="md:col-span-3">
//                 <div className="flex items-center gap-2 rounded-2xl border border-sky-100 bg-white/70 p-2">
//                   <DollarSign className="h-4 w-4 text-sky-600" />
//                   <Input
//                     aria-label="Lương tối đa (triệu)"
//                     className="flex-1"
//                     type="number"
//                     value={salaryMax}
//                     onValueChange={setSalaryMax}
//                     placeholder="Tối đa"
//                   />
//                 </div>
//               </div>
//               <div className="md:col-span-3">
//                 <Button
//                   variant="flat"
//                   className="h-12 w-full"
//                   startContent={<Sparkles className="h-4 w-4" />}
//                 >
//                   Tối ưu bằng AI
//                 </Button>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//
//       {/* Main content */}
//       <div className="mx-auto max-w-7xl px-4 pb-14">
//         <div className="text-foreground/70 mb-4 flex flex-wrap items-center gap-3 text-sm">
//           <span>
//             Tìm thấy <span className="font-semibold">{total}</span> việc làm phù
//             hợp
//           </span>
//           <Tabs
//             aria-label="sort"
//             className="ml-auto"
//           >
//             <Tab
//               key="ai"
//               title={
//                 <span className="flex items-center gap-1">
//                   <Sparkles className="h-4 w-4" /> Search by AI
//                 </span>
//               }
//             />
//             <Tab
//               key="new"
//               title="Mới nhất"
//             />
//             <Tab
//               key="rel"
//               title="Liên quan"
//             />
//           </Tabs>
//           <Select
//             aria-label="Sort"
//             className="w-44"
//             variant="bordered"
//             startContent={<ChevronDown className="h-4 w-4" />}
//           >
//             <SelectItem
//               key="new"
//               className="truncate bg-white"
//             >
//               Sắp xếp: Mới nhất
//             </SelectItem>
//           </Select>
//           <div className="ml-auto flex items-center gap-1 rounded-full border border-sky-100 bg-white/70 p-1 shadow-sm">
//             <Tooltip content="Hiển thị dạng danh sách">
//               <Button
//                 isIconOnly
//                 size="sm"
//                 variant={view === "list" ? "solid" : "light"}
//                 onPress={() => setView("list")}
//               >
//                 <List className="h-4 w-4" />
//               </Button>
//             </Tooltip>
//             <Tooltip content="Hiển thị dạng lưới">
//               <Button
//                 isIconOnly
//                 size="sm"
//                 variant={view === "grid" ? "solid" : "light"}
//                 onPress={() => setView("grid")}
//               >
//                 <LayoutGrid className="h-4 w-4" />
//               </Button>
//             </Tooltip>
//           </div>
//         </div>
//
//         <div className="grid grid-cols-1 gap-6 xl:grid-cols-[320px_1fr_300px]">
//           {/* Filters */}
//           {/*<aside className={"xl:relative"}>*/}
//           <aside
//             className={
//               (expandedFilters ? "block " : "hidden ") + "xl:relative xl:block"
//             }
//           >
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.3 }}
//               className="sticky top-20 rounded-2xl border border-sky-100 bg-gradient-to-b from-white/90 to-sky-50/60 p-4 shadow-md backdrop-blur"
//             >
//               <FilterPanel onApply={onApplyPanel} />
//             </motion.div>
//           </aside>
//
//           {/* Results */}
//           <section
//             className={
//               view === "grid"
//                 ? "grid grid-cols-1 gap-4 md:grid-cols-2"
//                 : "space-y-4"
//             }
//           >
//             {error && (
//               <Card className="border border-rose-100 bg-rose-50/60">
//                 <CardBody>
//                   <div className="text-rose-700">
//                     Có lỗi khi tải dữ liệu: {error}
//                   </div>
//                 </CardBody>
//               </Card>
//             )}
//             {loading && (
//               <Card className="border border-sky-100 bg-white/80">
//                 <CardBody className="flex items-center gap-3">
//                   <Spinner size="sm" />
//                   <div>Đang tải việc làm…</div>
//                 </CardBody>
//               </Card>
//             )}
//             {!loading && !error && visibleJobs.length === 0 ? (
//               <Card className="border border-sky-100 bg-white/80">
//                 <CardBody>
//                   <div className="flex items-center gap-2 text-sky-700">
//                     <Sparkles className="h-4 w-4" />
//                     <div className="font-medium">Không tìm thấy kết quả.</div>
//                   </div>
//                 </CardBody>
//               </Card>
//             ) : (
//               visibleJobs.map((job, idx) => (
//                 <JobCard
//                   job={job}
//                   idx={idx}
//                   key={job.id}
//                   variant={view}
//                 />
//               ))
//             )}
//             <div className="mt-6 flex items-center justify-between rounded-2xl border border-sky-100 bg-white/70 p-4">
//               <Pagination
//                 total={totalPages}
//                 page={page}
//                 onChange={(p) => setPage(p)}
//                 size="sm"
//               />
//             </div>
//           </section>
//
//           <InsightsColumn />
//         </div>
//       </div>
//     </div>
//   );
// }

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

import InsightsColumn from "@/components/clients/home/template/InsightsColumn";
import {
  iconForTag,
  LabeledIconSelect,
} from "@/components/clients/search/Helpers";
import JobCard from "@/components/clients/search/JobCard";
import FilterPanel from "@/components/clients/search/FilterPanel";
import { categories, expOptions } from "@/components/clients/search/mockData";
import qs from "qs";

// ===== Types khớp với backend /jobs =====
export type JobPostApi = {
  id: number;
  postedDate: string;
  status: string;
  company: {
    id: number;
    name: string | null;
    industryCompany: string | null;
    sizeCompany: number | null;
    location: any | null;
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

// ===== Helpers map API → UI =====
type UiJob = {
  id: number;
  title: string;
  salary: string;
  company: string;
  companyShort: string;
  tags: string[];
  location: string;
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
  const toMil = (n: number) => `${Math.round(n / 1_000_000)}tr`;
  if (f && t) return `${toMil(f)} - ${toMil(t)} ${job.currency ?? "VND"}`;
  if (f) return `≥ ${toMil(f)} ${job.currency ?? "VND"}`;
  return `≤ ${toMil(t!)} ${job.currency ?? "VND"}`;
}

function mapApiToUi(item: JobPostApi): UiJob {
  const j = item.jobDescription?.job;
  const companyName = item.company?.name || "—";
  const skills = (Array.isArray(j?.skills) ? j?.skills : []) as string[];
  return {
    id: item.id,
    title: j?.nameJob ?? "—",
    salary: formatSalary(item.jobDescription),
    company: companyName,
    companyShort: initials(companyName),
    tags: skills,
    location:
      (item.company?.location &&
        ((item.company.location as any).city ||
          (item.company.location as any).address)) ||
      "—",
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

  const categoriesWithAll = React.useMemo(
    () =>
      categories.some((c) => c.value === "all")
        ? categories
        : [{ label: "Tất cả", value: "all" }, ...categories],
    []
  );
  const expOptionsWithAll = React.useMemo(
    () =>
      expOptions.some((e) => e.value === "all")
        ? expOptions
        : [{ label: "Tất cả", value: "all" }, ...expOptions],
    []
  );

  // ====== HTTP client ======
  const apiBase = process.env.NEXT_PUBLIC_API_BASE ?? "";
  const http = React.useMemo(
    () =>
      axios.create({
        baseURL: apiBase || undefined,
        withCredentials: true,
        headers: { Accept: "application/json" },
        paramsSerializer: {
          serialize: (params) =>
            qs.stringify(params, {
              arrayFormat: "repeat", // => benefits=a&benefits=b
              skipNulls: true,
              encode: true,
            }),
        },
      }),
    [apiBase]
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

  // // ====== build params ======
  // const buildParams = React.useCallback(
  //   (overridePage?: number) => {
  //     // 1) industries = union từ hero(cat) + panel
  //     const selectedCategoryValues = new Set<string>();
  //     if (cat && cat !== "all") selectedCategoryValues.add(cat);
  //     if (panelFilters)
  //       panelFilters.categories.forEach(
  //         (v) => v !== "all" && selectedCategoryValues.add(v)
  //       );
  //     const industries = Array.from(selectedCategoryValues)
  //       .map((v) => categories.find((c) => c.value === v)?.label)
  //       .filter(Boolean) as string[]; // nếu backend cần "code", đổi .label → .value
  //
  //     // 2) workTypes từ panel
  //     const workTypes = panelFilters
  //       ? (
  //           Object.entries(panelFilters.work) as Array<
  //             ["remote" | "hybrid" | "on_site", boolean]
  //           >
  //         )
  //           .filter(([, on]) => on)
  //           .map(([k]) => k)
  //       : [];
  //
  //     // 3) experience: ưu tiên panel, fallback hero
  //     const expToRange = (v: string): { min?: number; max?: number } => {
  //       switch (v) {
  //         case "lt1":
  //           return { max: 0 };
  //         case "1y":
  //           return { min: 1, max: 1 };
  //         case "2y":
  //           return { min: 2, max: 2 };
  //         case "3y":
  //           return { min: 3, max: 3 };
  //         case "4y":
  //           return { min: 4, max: 4 };
  //         case "5y":
  //           return { min: 5, max: 5 };
  //         case "gt5":
  //           return { min: 6 };
  //         default:
  //           return {};
  //       }
  //     };
  //     const expRange = panelFilters
  //       ? expToRange(panelFilters.exp)
  //       : expToRange(exp);
  //
  //     // 4) salary: (triệu) → VND; ưu tiên panel, fallback hero
  //     const tri = (s?: string) =>
  //       s && s.trim() !== ""
  //         ? Math.max(0, parseInt(s, 10)) * 1_000_000
  //         : undefined;
  //     const sMin = panelFilters ? tri(panelFilters.salary.min) : tri(salaryMin);
  //     const sMax = panelFilters ? tri(panelFilters.salary.max) : tri(salaryMax);
  //
  //     // 5) benefits từ panel (đã khớp backend)
  //     const benefits = panelFilters ? Array.from(panelFilters.benefits) : [];
  //
  //     // 6) keyword/location/companyId
  //     const q = keyword.trim() || undefined;
  //     const loc = location.trim() || undefined;
  //
  //     return {
  //       // search intent
  //       q,
  //       location: loc,
  //       companyId,
  //
  //       // filters
  //       industries: industries.length ? industries : undefined,
  //       workTypes: workTypes.length ? workTypes : undefined,
  //       experienceMinYears: expRange.min,
  //       experienceMaxYears: expRange.max,
  //       salaryMin: sMin,
  //       salaryMax: sMax,
  //       benefits: benefits.length ? benefits : undefined,
  //
  //       // paging/sort
  //       page: overridePage ?? page,
  //       limit: pageSize,
  //       sort, // ✅ state hoá sort
  //     };
  //   },
  //   [
  //     keyword,
  //     location,
  //     companyId, // ✅ tránh stale
  //     cat,
  //     exp,
  //     salaryMin,
  //     salaryMax,
  //     panelFilters,
  //     page,
  //     pageSize,
  //     sort, // ✅ tránh stale
  //   ]
  // );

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
      const industries = Array.from(selectedCategoryValues)
        .map((v) => categories.find((c) => c.value === v)?.label)
        .filter(Boolean) as string[];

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

      // 4) salary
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
        // console.log("params", params);
        console.log("data", data);
        console.log(
          "url",
          http.getUri({
            url: "/jobs/search",
            params,
            paramsSerializer: {
              serialize: (p) =>
                qs.stringify(p, {
                  arrayFormat: "repeat",
                  skipNulls: true,
                  encode: true,
                }),
            },
          })
        );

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

  // helper: map token exp -> range {min?, max?}
  const mapExpToYears = (
    exp?: string | null
  ): { min?: number; max?: number } | null => {
    if (!exp || exp === "all") return null;

    if (exp === "lt1") return { max: 0 }; // < 1 năm
    if (exp === "gt5") return { min: 6 }; // > 5 năm

    // dạng "1y", "2y", ...
    const m = /^(\d+)y$/.exec(exp);
    if (m) {
      const y = parseInt(m[1], 10);
      return { min: y, max: y }; // đúng N năm
    }

    // không khớp mẫu nào => bỏ qua
    return null;
  };

  const onApplyPanel = (payload: PanelPayload) => {
    // 1) Lưu state filter để fetch API như cũ
    setPanelFilters(payload);
    setHasSearched(true);

    // 2) Đẩy filter ra URL (dạng nhiều tham số): ?q=&loc=&categories=&workTypes=&benefits=&exp=&smin=&smax=
    const sp = new URLSearchParams();
    // giữ nguyên keyword/location hiện có (nếu bạn dùng 2 ô ở hero)
    if (keyword.trim()) sp.set("q", keyword.trim());
    if (location.trim()) sp.set("loc", location.trim());

    // categories (bỏ "all")
    Array.from(payload.categories || [])
      .filter((v) => v !== "all")
      .forEach((v) => sp.append("categories", v));

    // workTypes từ object boolean
    (
      Object.entries(payload.work || {}) as Array<
        ["remote" | "hybrid" | "on_site", boolean]
      >
    )
      .filter(([, on]) => on)
      .forEach(([k]) => sp.append("workTypes", k));

    // benefits (code)
    Array.from(payload.benefits || []).forEach((b) => sp.append("benefits", b));

    // exp (giữ nguyên value để đọc lại sau; ví dụ: lt1, 1y, 2y, gt5, ...)
    // if (payload.exp && payload.exp !== "all")
    //   sp.set("experienceMaxYears", payload.exp);
    // 🔹 exp: map token -> experienceMinYears / experienceMaxYears (backend)
    const expRange = mapExpToYears(payload.exp);
    if (expRange?.min !== undefined) {
      sp.set("experienceMinYears", String(expRange.min));
    }
    if (expRange?.max !== undefined) {
      sp.set("experienceMaxYears", String(expRange.max));
    }

    // salary ở UI là "triệu" -> để URL cũng là triệu cho dễ nhìn,
    // backend sẽ nhận đơn vị VND khi buildParams() gọi API.
    if (payload.salary?.min) sp.set("smin", payload.salary.min);
    if (payload.salary?.max) sp.set("smax", payload.salary.max);

    // push URL (Next.js App Router)
    router.push(sp.toString() ? `/search?${sp.toString()}` : "/search");
    console.log('"onApplyPanel" pushed URL:', sp.toString());

    // 3) gọi fetch
    if (page !== 1) setPage(1);
    // else fetchData(1);
    setExpandedFilters(false);
  };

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
              <div className="ml-auto flex items-center gap-2">
                <Tooltip content="Thêm bộ lọc">
                  <Button
                    isIconOnly
                    variant="flat"
                    aria-label="More filters"
                    onPress={() => setExpandedFilters((v) => !v)}
                  >
                    <Filter className="h-4 w-4" />
                  </Button>
                </Tooltip>

                <Tooltip content="Nhập bằng giọng nói">
                  <Button
                    isIconOnly
                    variant="flat"
                    aria-label="Voice"
                  >
                    <Mic className="h-4 w-4" />
                  </Button>
                </Tooltip>
                <Tooltip content="Xoá tất cả">
                  <Button
                    isIconOnly
                    variant="flat"
                    aria-label="Clear"
                    onPress={onResetAll}
                  >
                    <Eraser className="h-4 w-4" />
                  </Button>
                </Tooltip>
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

              <div className="md:col-span-3">
                <LabeledIconSelect
                  icon={GraduationCap}
                  label="Kinh nghiệm"
                  selectedKey={exp}
                  onChange={(v) => setExp(v ?? "all")}
                  items={expOptionsWithAll}
                />
              </div>
              <div className="md:col-span-3">
                <div className="flex items-center gap-2 rounded-2xl border border-sky-100 bg-white/70 p-2">
                  <DollarSign className="h-4 w-4 text-sky-600" />
                  <Input
                    aria-label="Lương tối thiểu (triệu)"
                    className="flex-1"
                    type="number"
                    value={salaryMin}
                    onValueChange={setSalaryMin}
                    placeholder="Tối thiểu"
                  />
                </div>
              </div>
              <div className="md:col-span-3">
                <div className="flex items-center gap-2 rounded-2xl border border-sky-100 bg-white/70 p-2">
                  <DollarSign className="h-4 w-4 text-sky-600" />
                  <Input
                    aria-label="Lương tối đa (triệu)"
                    className="flex-1"
                    type="number"
                    value={salaryMax}
                    onValueChange={setSalaryMax}
                    placeholder="Tối đa"
                  />
                </div>
              </div>
              <div className="md:col-span-3">
                <Button
                  variant="flat"
                  className="h-12 w-full"
                  startContent={<Sparkles className="h-4 w-4" />}
                >
                  Tối ưu bằng AI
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
            <Tab
              key="valid_desc"
              title="Hạn nộp ↓"
            />
            <Tab
              key="valid_asc"
              title="Hạn nộp ↑"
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
              <FilterPanel onApply={onApplyPanel} />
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
            <div className="mt-6 flex items-center justify-between rounded-2xl border border-sky-100 bg-white/70 p-4">
              <Pagination
                total={totalPages}
                page={page}
                onChange={(p) => setPage(p)}
                size="sm"
              />
            </div>
          </section>

          <InsightsColumn />
        </div>
      </div>
    </div>
  );
}
