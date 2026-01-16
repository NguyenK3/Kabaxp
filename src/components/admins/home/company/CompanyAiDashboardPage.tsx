// "use client";
//
// import * as React from "react";
// import Link from "next/link";
// import { motion } from "motion/react";
// import { Toaster, toast } from "sonner";
//
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Separator } from "@/components/ui/separator";
//
// import {
//   Briefcase,
//   Building2,
//   Star,
//   RefreshCw,
//   Sparkles,
//   AlertTriangle,
//   ArrowUpRight,
//   MapPin,
//   Users,
//   LineChart as LineChartIcon,
//   CalendarDays,
//   FileText,
//   Activity,
//   Eye,
//   Bookmark,
//   Send,
// } from "lucide-react";
//
// import {
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip as RTooltip,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   LineChart as RLineChart,
//   Line,
// } from "recharts";
//
// import { getAccessToken } from "@/api/token";
//
// /* =========================================================================
//    1. TYPES — bám sát JSON backend (CompanyService.finalizeDashboardResult)
//    ========================================================================= */
//
// /** overview */
// type Overview = {
//   name?: string | null;
//   industry?: string | null;
//   typeCompany?: string | null;
//   sizeCompany?: number | null;
//   locations?: string[] | null;
//   summaryCompany?: string | null;
//   descriptionCompany?: string | null;
//   foundedYear?: number | null;
// };
//
// /** metrics: gồm job, review, engagement, scores */
// type Metrics = {
//   totalJobPosts?: number | null;
//   openJobPosts?: number | null;
//   closedJobPosts?: number | null;
//   avgSalaryFrom?: number | null;
//   avgSalaryTo?: number | null;
//   currencyHint?: string | null;
//   avgRating?: number | null;
//   reviewCount?: number | null;
//
//   // engagement
//   totalViews?: number | null;
//   totalSaves?: number | null;
//   totalApplies?: number | null;
//   totalApplicants?: number | null;
//
//   // scores
//   hiringHealthScore?: number | null; // 0–100
//   employerBrandScore?: number | null; // 0–100
//
//   [key: string]: unknown;
// };
//
// /** 1 item recommendation dạng đối tượng (tương lai AI có thể trả chi tiết). */
// type RecommendationItem = {
//   title?: string;
//   description?: string;
//   impact?: string | null;
//   priority?: string | null;
// };
//
// /** AI hiện tại trả về mảng string, nhưng ta support luôn cả object. */
// type RecommendationEntry = string | RecommendationItem;
//
// type Recommendations = {
//   quickWins?: RecommendationEntry[];
//   strategicMoves?: RecommendationEntry[];
//   risksToWatch?: RecommendationEntry[];
// };
//
// type JobInsights = Record<string, unknown>;
//
// type DashboardMetadata = {
//   companyId?: number;
//   snapshotDate?: string;
//   companyName?: string;
//   logo?: string | null;
//   banner?: string | null;
//   email?: string | null;
// };
//
// type SalaryBucket = {
//   bucket: string;
//   count: number;
//   avg?: number | null;
// };
//
// type JobStatusChart = {
//   open?: number | null;
//   closed?: number | null;
// };
//
// type PostingTimeline = Record<string, number>;
//
// type Charts = {
//   jobStatus?: JobStatusChart;
//   salaryDistributionFrom?: SalaryBucket[];
//   salaryDistributionTo?: SalaryBucket[];
//   postingTimeline?: PostingTimeline;
// };
//
// type JobPostListItem = {
//   id: number;
//   status: string;
//   postedDate: string;
//   validUntil: string;
//   salaryFrom?: number | null;
//   salaryTo?: number | null;
// };
//
// /** Root JSON đúng với output từ backend (AiCompanyDashboardOutput). */
// type AiCompanyDashboardOutput = {
//   companyId: number;
//   snapshotDate: string;
//
//   overview?: Overview | null;
//   metrics?: Metrics | null;
//   jobInsights?: JobInsights | null;
//   recommendations?: Recommendations | null;
//   metadata?: DashboardMetadata | null;
//   charts?: Charts | null;
//   jobPostsList?: JobPostListItem[] | null;
//
//   [key: string]: unknown;
// };
//
// /* =========================================================================
//    2. FETCH HOOK — /companies/:id/ai-dashboard
//    ========================================================================= */
//
// const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";
//
// function useCompanyDashboard(companyId: number | null) {
//   const [data, setData] = React.useState<AiCompanyDashboardOutput | null>(null);
//   const [loading, setLoading] = React.useState<boolean>(true);
//   const [error, setError] = React.useState<string | null>(null);
//   const [version, setVersion] = React.useState(0);
//
//   React.useEffect(() => {
//     if (!companyId) return;
//
//     let cancelled = false;
//
//     async function run() {
//       setLoading(true);
//       setError(null);
//
//       try {
//         const token = getAccessToken();
//         const res = await fetch(
//           `${API_BASE}/companies/${companyId}/ai-dashboard`,
//           {
//             credentials: "include",
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );
//
//         if (!res.ok) {
//           throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
//         }
//
//         const json = (await res.json()) as AiCompanyDashboardOutput;
//
//         if (!cancelled) {
//           setData(json);
//           toast.success(`AI dashboard đã sẵn sàng cho công ty #${companyId}`);
//         }
//       } catch (err) {
//         if (!cancelled) {
//           console.error(err);
//           setError("Không tải được AI dashboard. Vui lòng thử lại.");
//           toast.error("Không tải được dữ liệu AI dashboard");
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     }
//
//     run();
//     return () => {
//       cancelled = true;
//     };
//   }, [companyId, version]);
//
//   const reload = React.useCallback(() => {
//     setVersion((v) => v + 1);
//   }, []);
//
//   return { data, loading, error, reload };
// }
//
// /* =========================================================================
//    3. UI HELPERS
//    ========================================================================= */
//
// const Section: React.FC<
//   React.PropsWithChildren<{ className?: string; delay?: number }>
// > = ({ children, className, delay = 0 }) => (
//   <motion.section
//     initial={{ opacity: 0, y: 10 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.3, delay }}
//     className={className}
//   >
//     {children}
//   </motion.section>
// );
//
// // Card có viền + halo gradient nhiều màu
// const SoftCard: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
//   children,
//   className,
// }) => (
//   <div className={className}>
//     <div className="group relative">
//       <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.25),_transparent_55%),radial-gradient(circle_at_center,_rgba(45,212,191,0.2),_transparent_60%)] opacity-60 blur-2xl" />
//       <Card className="relative rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950/95 via-slate-900/95 to-slate-950/95 text-slate-50 shadow-[0_24px_80px_-40px_rgba(15,23,42,1)] backdrop-blur-xl transition-transform duration-200 group-hover:-translate-y-[1px]">
//         {children}
//       </Card>
//     </div>
//   </div>
// );
//
// const fmtInt = (n: number | null | undefined) =>
//   typeof n === "number" && !Number.isNaN(n)
//     ? new Intl.NumberFormat("en-US").format(n)
//     : "—";
//
// const fmtCurrencyRange = (
//   from?: number | null,
//   to?: number | null,
//   currency?: string | null
// ) => {
//   if (from == null || to == null) return "—";
//   const label = currency ?? "USD";
//   return `${fmtInt(from)} – ${fmtInt(to)} ${label}`;
// };
//
// const fmtDate = (iso?: string | null) => {
//   if (!iso) return "—";
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return "—";
//   return d.toLocaleDateString(undefined, {
//     year: "numeric",
//     month: "short",
//     day: "2-digit",
//   });
// };
//
// const daysBetween = (from?: string | Date, to?: string | Date) => {
//   if (!from || !to) return null;
//
//   const fromDate = new Date(from);
//   const toDate = new Date(to);
//
//   if (Number.isNaN(fromDate.getTime()) || Number.isNaN(toDate.getTime())) {
//     return null;
//   }
//
//   // So sánh theo ngày, bỏ phần giờ/phút để tránh lệch timezone
//   fromDate.setHours(0, 0, 0, 0);
//   toDate.setHours(0, 0, 0, 0);
//
//   const diffMs = toDate.getTime() - fromDate.getTime();
//   const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
//
//   // Hết hạn thì trả về 0, không cho ra số âm
//   return diffDays < 0 ? 0 : diffDays;
// };
//
// const normalizeRecommendation = (
//   entry: RecommendationEntry
// ): RecommendationItem => {
//   if (typeof entry === "string") {
//     return { title: entry };
//   }
//   return entry ?? {};
// };
//
// /* =========================================================================
//    4. HEADER HERO
//    ========================================================================= */
//
// function HeaderHero({
//   data,
//   loading,
//   onRefresh,
// }: {
//   data: AiCompanyDashboardOutput | null;
//   loading: boolean;
//   onRefresh: () => void;
// }) {
//   const overview = data?.overview ?? {};
//   const meta = data?.metadata ?? {};
//   const metrics = data?.metrics ?? {};
//
//   const snapshotDate = data?.snapshotDate
//     ? new Date(data.snapshotDate)
//     : meta.snapshotDate
//       ? new Date(meta.snapshotDate)
//       : null;
//
//   const banner = meta.banner ?? null;
//   const logo = meta.logo ?? null;
//
//   const name =
//     meta.companyName ?? overview.name ?? `Company #${data?.companyId ?? "—"}`;
//
//   const primaryIndustry = overview.industry;
//   const primaryType = overview.typeCompany;
//   const primarySize = overview.sizeCompany;
//   const founded = overview.foundedYear;
//
//   const shortSummary =
//     overview.summaryCompany ??
//     "Ảnh chụp AI về tuyển dụng, thương hiệu và hiệu suất job của công ty.";
//
//   const totalJobs = metrics.totalJobPosts ?? null;
//   const openJobs = metrics.openJobPosts ?? null;
//   const avgSalaryFrom = metrics.avgSalaryFrom ?? null;
//   const avgSalaryTo = metrics.avgSalaryTo ?? null;
//   const currency = metrics.currencyHint ?? "USD";
//   const rating = metrics.avgRating ?? null;
//   const reviewCount = metrics.reviewCount ?? null;
//
//   const hiringHealthScore = metrics.hiringHealthScore ?? null;
//   const employerBrandScore = metrics.employerBrandScore ?? null;
//
//   return (
//     <SoftCard className="relative border-slate-800/80">
//       {/* banner + overlay màu */}
//       <div className="relative h-32 w-full overflow-hidden rounded-t-3xl">
//         <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950" />
//         {banner ? (
//           <img
//             src={banner}
//             alt="Banner"
//             className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
//           />
//         ) : null}
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(45,212,191,0.3),_transparent_60%)]" />
//         <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent" />
//       </div>
//
//       <CardContent className="-mt-12 flex flex-col gap-4 px-6 pb-6 pt-0 lg:flex-row lg:items-end lg:justify-between">
//         <div className="flex items-end gap-4">
//           <Avatar className="relative z-10 h-20 w-20 border-4 border-slate-950 bg-slate-950 shadow-[0_18px_40px_-20px_rgba(56,189,248,0.8)]">
//             {logo ? (
//               <AvatarImage
//                 src={logo}
//                 alt={name}
//               />
//             ) : (
//               <AvatarFallback className="bg-gradient-to-br from-sky-500 to-emerald-400 text-slate-950">
//                 {name
//                   .split(" ")
//                   .map((w) => w[0])
//                   .join("")
//                   .slice(0, 2)
//                   .toUpperCase()}
//               </AvatarFallback>
//             )}
//           </Avatar>
//
//           <div className="space-y-1">
//             <div className="flex flex-wrap items-center gap-2">
//               <CardTitle className="py-5 text-xl font-semibold text-slate-50 lg:text-2xl">
//                 {name}
//               </CardTitle>
//               <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-500/20 via-emerald-400/20 to-violet-400/20 px-2.5 py-0.5 text-[11px] font-medium text-sky-100 ring-1 ring-sky-400/40">
//                 <Sparkles className="h-3 w-3 text-emerald-200" />
//                 AI Hiring Dashboard
//               </span>
//             </div>
//
//             <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-200">
//               {primaryIndustry ? (
//                 <span className="inline-flex items-center gap-1 rounded-full bg-sky-900/50 px-2 py-0.5 text-sky-100 ring-1 ring-sky-500/50">
//                   <Building2 className="h-3 w-3" />
//                   {primaryIndustry}
//                 </span>
//               ) : null}
//               {primaryType ? (
//                 <span className="inline-flex items-center gap-1 rounded-full bg-violet-900/50 px-2 py-0.5 text-violet-100 ring-1 ring-violet-500/50">
//                   {primaryType}
//                 </span>
//               ) : null}
//               {primarySize ? (
//                 <span className="inline-flex items-center gap-1 rounded-full bg-emerald-900/50 px-2 py-0.5 text-emerald-100 ring-1 ring-emerald-500/50">
//                   {fmtInt(primarySize)} nhân sự
//                 </span>
//               ) : null}
//               {founded ? (
//                 <span className="inline-flex items-center gap-1 rounded-full bg-amber-900/40 px-2 py-0.5 text-amber-100 ring-1 ring-amber-400/60">
//                   Thành lập {founded}
//                 </span>
//               ) : null}
//               <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-slate-200 ring-1 ring-slate-700/70">
//                 ID: {data?.companyId}
//               </span>
//             </div>
//
//             <p className="mt-1 max-w-xl text-xs text-slate-200">
//               {shortSummary}
//             </p>
//
//             <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
//               {meta.email ? (
//                 <span className="inline-flex items-center gap-1">
//                   <Users className="h-3 w-3 text-sky-300" />
//                   {meta.email}
//                 </span>
//               ) : null}
//               {snapshotDate ? (
//                 <span className="inline-flex items-center gap-1">
//                   <CalendarDays className="h-3 w-3 text-emerald-300" />
//                   Snapshot:{" "}
//                   {snapshotDate.toLocaleString(undefined, {
//                     dateStyle: "medium",
//                     timeStyle: "short",
//                   })}
//                 </span>
//               ) : null}
//             </div>
//           </div>
//         </div>
//
//         {/* mini KPI header */}
//         <div className="grid min-w-[260px] gap-2 py-8 text-xs">
//           <div className="mt-2 flex items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-500/25 via-emerald-500/10 to-slate-950 px-3 py-2 ring-1 ring-emerald-400/70">
//             <span className="text-emerald-50">Open roles</span>
//             <span className="text-sm font-semibold text-emerald-200">
//               {openJobs != null && totalJobs != null
//                 ? `${fmtInt(openJobs)} / ${fmtInt(totalJobs)}`
//                 : fmtInt(totalJobs)}
//             </span>
//           </div>
//           <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-sky-500/25 via-sky-500/10 to-slate-950 px-3 py-2 ring-1 ring-sky-400/70">
//             <span className="text-sky-50">Avg salary band</span>
//             <span className="text-sm font-semibold text-sky-100">
//               {fmtCurrencyRange(avgSalaryFrom, avgSalaryTo, currency)}
//             </span>
//           </div>
//           <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-amber-500/25 via-amber-500/10 to-slate-950 px-3 py-2 ring-1 ring-amber-400/70">
//             <span className="flex items-center gap-1 text-amber-50">
//               <Star className="h-3.5 w-3.5 text-amber-200" />
//               Rating
//             </span>
//             <span className="text-sm font-semibold text-amber-50">
//               {rating != null ? `${rating.toFixed(1)} / 5.0` : "Chưa có"}
//               {reviewCount != null ? ` · ${fmtInt(reviewCount)} review` : ""}
//             </span>
//           </div>
//
//           {(hiringHealthScore != null || employerBrandScore != null) && (
//             <div className="mt-1 flex flex-wrap gap-2 text-[11px]">
//               {hiringHealthScore != null && (
//                 <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-100 ring-1 ring-emerald-400/60">
//                   <Activity className="h-3 w-3" />
//                   Hiring health: {fmtInt(hiringHealthScore)}/100
//                 </span>
//               )}
//               {employerBrandScore != null && (
//                 <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-sky-100 ring-1 ring-sky-400/60">
//                   <Star className="h-3 w-3" />
//                   Employer brand: {fmtInt(employerBrandScore)}/100
//                 </span>
//               )}
//             </div>
//           )}
//         </div>
//
//         <div className="flex flex-col items-end gap-2">
//           <Button
//             variant="outline"
//             size="sm"
//             className="rounded-full border-sky-500/70 bg-slate-950/80 text-xs text-sky-100 hover:bg-slate-900"
//             onClick={onRefresh}
//             disabled={loading}
//           >
//             <RefreshCw
//               className={`mr-1.5 h-3.5 w-3.5 ${
//                 loading ? "animate-spin text-sky-200" : "text-sky-300"
//               }`}
//             />
//             Làm mới snapshot
//           </Button>
//           <Button
//             asChild
//             size="sm"
//             className="rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-teal-300 px-3 text-xs font-semibold text-slate-950 shadow-lg hover:brightness-110"
//           >
//             <Link href="/admin/company">
//               Quản lý hồ sơ công ty
//               <ArrowUpRight className="ml-1.5 h-3 w-3" />
//             </Link>
//           </Button>
//         </div>
//       </CardContent>
//     </SoftCard>
//   );
// }
//
// /* =========================================================================
//    5. KPI STRIP — bao hết metrics (job, salary, engagement, scores)
//    ========================================================================= */
//
// function KpiStrip({ data }: { data: AiCompanyDashboardOutput | null }) {
//   const m = data?.metrics ?? {};
//
//   const totalJobs = m.totalJobPosts ?? null;
//   const openJobs = m.openJobPosts ?? null;
//   const closedJobs =
//     m.closedJobPosts ??
//     (totalJobs != null && openJobs != null ? totalJobs - openJobs : null);
//
//   const salaryBand = fmtCurrencyRange(
//     m.avgSalaryFrom ?? null,
//     m.avgSalaryTo ?? null,
//     m.currencyHint ?? "USD"
//   );
//
//   const rating = m.avgRating ?? null;
//   const reviewCount = m.reviewCount ?? null;
//
//   const totalViews = m.totalViews ?? null;
//   const totalSaves = m.totalSaves ?? null;
//   const totalApplies = m.totalApplies ?? null;
//   const totalApplicants = m.totalApplicants ?? null;
//
//   const hiringHealthScore = m.hiringHealthScore ?? null;
//   const employerBrandScore = m.employerBrandScore ?? null;
//
//   return (
//     <SoftCard>
//       <CardContent className="grid gap-3 px-5 py-4 md:grid-cols-2 xl:grid-cols-4">
//         {/* jobs */}
//         <div className="space-y-1">
//           <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-50">
//             Job posts
//           </div>
//           <div className="text-lg font-semibold text-emerald-50">
//             {openJobs != null && totalJobs != null
//               ? `${fmtInt(openJobs)} mở / ${fmtInt(totalJobs)} tổng`
//               : fmtInt(totalJobs)}
//           </div>
//           <div className="text-[11px] text-emerald-100/80">
//             {closedJobs != null ? `${fmtInt(closedJobs)} job đã đóng` : "—"}
//           </div>
//         </div>
//
//         {/* salary */}
//         <div className="space-y-1">
//           <div className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-50">
//             Salary band
//           </div>
//           <div className="text-lg font-semibold text-sky-100">{salaryBand}</div>
//           <div className="text-[11px] text-sky-100/80">
//             Dải lương trung bình dựa trên tất cả job của công ty.
//           </div>
//         </div>
//
//         {/* engagement */}
//         <div className="space-y-1">
//           <div className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-50">
//             Engagement (views / saves / applies)
//           </div>
//           <div className="text-lg font-semibold text-violet-50">
//             {fmtInt(totalViews)} lượt xem · {fmtInt(totalSaves)} lưu
//           </div>
//           <div className="text-[11px] text-violet-100/80">
//             {fmtInt(totalApplies)} lượt ứng tuyển từ {fmtInt(totalApplicants)}{" "}
//             ứng viên unique.
//           </div>
//         </div>
//
//         {/* scores */}
//         <div className="space-y-1">
//           <div className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-50">
//             Scores
//           </div>
//           <div className="text-lg font-semibold text-amber-50">
//             {hiringHealthScore != null
//               ? `Hiring health ${fmtInt(hiringHealthScore)}/100`
//               : "Hiring health —"}
//           </div>
//           <div className="text-[11px] text-amber-100/80">
//             {employerBrandScore != null ? (
//               <>
//                 Employer brand score {fmtInt(employerBrandScore)}/100. Dựa trên
//                 rating & volume review.
//               </>
//             ) : (
//               "Cần thêm review để hệ thống chấm điểm Employer Brand."
//             )}
//           </div>
//         </div>
//       </CardContent>
//     </SoftCard>
//   );
// }
//
// /* =========================================================================
//    6. CHARTS — jobStatus, salaryDistributionFrom/To, postingTimeline
//    ========================================================================= */
//
// function JobStatusChart({ data }: { data: AiCompanyDashboardOutput | null }) {
//   const charts = data?.charts;
//   const metrics = data?.metrics ?? {};
//
//   const open =
//     charts?.jobStatus?.open ??
//     metrics.openJobPosts ??
//     metrics.totalJobPosts ??
//     0;
//   const closed =
//     charts?.jobStatus?.closed ??
//     metrics.closedJobPosts ??
//     Math.max(0, (metrics.totalJobPosts ?? 0) - (metrics.openJobPosts ?? 0));
//
//   const chartData = [
//     { name: "Open", value: open },
//     { name: "Closed", value: closed },
//   ];
//
//   const COLORS = ["#22c55e", "#fb7185"];
//
//   return (
//     <div className="flex items-center gap-4">
//       <div className="h-40 w-40">
//         <ResponsiveContainer>
//           <PieChart>
//             <Pie
//               data={chartData}
//               dataKey="value"
//               innerRadius={55}
//               outerRadius={80}
//               paddingAngle={3}
//             >
//               {chartData.map((entry, idx) => (
//                 <Cell
//                   key={idx}
//                   fill={COLORS[idx % COLORS.length]}
//                 />
//               ))}
//             </Pie>
//             <RTooltip
//               contentStyle={{
//                 borderRadius: 12,
//                 border: "1px solid rgba(56,189,248,0.5)",
//                 background:
//                   "radial-gradient(circle at top, rgba(56,189,248,0.28), rgba(15,23,42,0.96))",
//                 color: "white",
//               }}
//             />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>
//       <div className="flex-1 space-y-2 text-xs">
//         {chartData.map((row, idx) => (
//           <div
//             key={idx}
//             className="flex items-center justify-between gap-2"
//           >
//             <div className="flex items-center gap-2 text-slate-200">
//               <span
//                 className={`inline-block h-2.5 w-2.5 rounded-full ${
//                   idx === 0 ? "bg-emerald-400" : "bg-rose-400"
//                 }`}
//               />
//               {row.name}
//             </div>
//             <span className="font-semibold text-slate-50">
//               {fmtInt(row.value)}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
//
// function SalaryDistributionCharts({
//   data,
// }: {
//   data: AiCompanyDashboardOutput | null;
// }) {
//   const charts = data?.charts;
//   const fromData = charts?.salaryDistributionFrom ?? [];
//   const toData = charts?.salaryDistributionTo ?? [];
//
//   if (!fromData.length && !toData.length) {
//     return (
//       <div className="rounded-2xl bg-slate-950/70 px-3 py-2 text-xs text-slate-300">
//         Chưa đủ dữ liệu để vẽ phân phối lương.
//       </div>
//     );
//   }
//
//   return (
//     <div className="grid gap-4 md:grid-cols-2">
//       {fromData.length ? (
//         <div className="space-y-2">
//           <div className="flex items-center justify-between text-xs">
//             <span className="font-medium text-sky-100">Salary From</span>
//             <span className="text-slate-400">
//               Bucket theo mức lương khởi điểm.
//             </span>
//           </div>
//           <div className="h-36 w-full">
//             <ResponsiveContainer>
//               <BarChart data={fromData}>
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   vertical={false}
//                 />
//                 <XAxis
//                   dataKey="bucket"
//                   tick={{ fontSize: 10, fill: "#9ca3af" }}
//                 />
//                 <YAxis
//                   allowDecimals={false}
//                   tick={{ fontSize: 10, fill: "#9ca3af" }}
//                 />
//                 <RTooltip
//                   contentStyle={{
//                     borderRadius: 12,
//                     border: "1px solid rgba(56,189,248,0.5)",
//                     backgroundColor: "rgb(15,23,42)",
//                     color: "white",
//                   }}
//                 />
//                 <Bar
//                   dataKey="count"
//                   radius={[6, 6, 0, 0]}
//                   fill="#38bdf8"
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       ) : null}
//
//       {toData.length ? (
//         <div className="space-y-2">
//           <div className="flex items-center justify-between text-xs">
//             <span className="font-medium text-violet-100">Salary To</span>
//             <span className="text-slate-400">
//               Bucket theo mức lương trần của job.
//             </span>
//           </div>
//           <div className="h-36 w-full">
//             <ResponsiveContainer>
//               <BarChart data={toData}>
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   vertical={false}
//                 />
//                 <XAxis
//                   dataKey="bucket"
//                   tick={{ fontSize: 10, fill: "#9ca3af" }}
//                 />
//                 <YAxis
//                   allowDecimals={false}
//                   tick={{ fontSize: 10, fill: "#9ca3af" }}
//                 />
//                 <RTooltip
//                   contentStyle={{
//                     borderRadius: 12,
//                     border: "1px solid rgba(192,132,252,0.6)",
//                     backgroundColor: "rgb(15,23,42)",
//                     color: "white",
//                   }}
//                 />
//                 <Bar
//                   dataKey="count"
//                   radius={[6, 6, 0, 0]}
//                   fill="#a855f7"
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       ) : null}
//     </div>
//   );
// }
//
// function PostingTimelineChart({
//   data,
// }: {
//   data: AiCompanyDashboardOutput | null;
// }) {
//   const charts = data?.charts;
//   const timeline = charts?.postingTimeline;
//
//   if (!timeline || Object.keys(timeline).length === 0) {
//     return (
//       <div className="rounded-2xl bg-slate-950/70 px-3 py-2 text-[11px] text-slate-300">
//         Chưa có lịch sử posting timeline trong snapshot này.
//       </div>
//     );
//   }
//
//   const chartData = Object.entries(timeline)
//     .sort(([a], [b]) => (a < b ? -1 : 1))
//     .map(([date, value]) => ({
//       date,
//       value,
//     }));
//
//   return (
//     <div className="space-y-2">
//       <div className="flex items-center gap-2 text-xs">
//         <LineChartIcon className="h-3.5 w-3.5 text-sky-300" />
//         <span className="font-medium text-sky-100">Posting timeline</span>
//       </div>
//       <div className="h-32 w-full">
//         <ResponsiveContainer>
//           <RLineChart data={chartData}>
//             <CartesianGrid
//               strokeDasharray="3 3"
//               vertical={false}
//             />
//             <XAxis
//               dataKey="date"
//               tick={{ fontSize: 10, fill: "#9ca3af" }}
//               tickFormatter={(value: string) => fmtDate(value)}
//             />
//             <YAxis
//               allowDecimals={false}
//               tick={{ fontSize: 10, fill: "#9ca3af" }}
//             />
//             <RTooltip
//               contentStyle={{
//                 borderRadius: 12,
//                 border: "1px solid rgba(56,189,248,0.5)",
//                 backgroundColor: "rgb(15,23,42)",
//                 color: "white",
//               }}
//               labelFormatter={(v: string) => fmtDate(v)}
//             />
//             <Line
//               type="monotone"
//               dataKey="value"
//               stroke="#22d3ee"
//               strokeWidth={2.2}
//               dot={false}
//             />
//           </RLineChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }
//
// /* =========================================================================
//    7. JOB POSTS TABLE — jobPostsList[]
//    ========================================================================= */
//
// function JobPostsTable({ data }: { data: AiCompanyDashboardOutput | null }) {
//   const jobs = data?.jobPostsList ?? [];
//   const metrics = data?.metrics ?? {};
//   const currency = metrics.currencyHint ?? "USD";
//
//   if (!jobs.length) {
//     return (
//       <SoftCard>
//         <CardHeader className="pb-2">
//           <CardTitle className="text-sm">Job posts</CardTitle>
//           <CardDescription className="text-xs text-slate-300">
//             Chưa có job nào trong snapshot này.
//           </CardDescription>
//         </CardHeader>
//       </SoftCard>
//     );
//   }
//
//   return (
//     <SoftCard>
//       <CardHeader className="pb-2">
//         <div className="flex items-center gap-2">
//           <div className="grid h-7 w-7 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/90 to-sky-400 text-slate-950 shadow-md">
//             <Briefcase className="h-3.5 w-3.5" />
//           </div>
//           <div>
//             <CardTitle className="text-sm">Job posts</CardTitle>
//             <CardDescription className="text-xs text-slate-300">
//               Danh sách job chi tiết được hệ thống dùng để tổng hợp dashboard.
//             </CardDescription>
//           </div>
//         </div>
//       </CardHeader>
//       <CardContent className="pb-4">
//         <div className="overflow-x-auto rounded-2xl bg-slate-950/70 ring-1 ring-slate-800/80">
//           <table className="min-w-full text-left text-xs">
//             <thead>
//               <tr className="border-b border-slate-800/80 bg-slate-900/90 text-[11px] uppercase tracking-wide text-slate-300">
//                 <th className="px-3 py-2">ID</th>
//                 <th className="px-3 py-2">Status</th>
//                 <th className="px-3 py-2">Salary</th>
//                 <th className="px-3 py-2">Posted</th>
//                 <th className="px-3 py-2">Valid until</th>
//                 <th className="px-3 py-2 text-right">Days left</th>
//               </tr>
//             </thead>
//             <tbody>
//               {jobs.map((job) => {
//                 const baseDate = data?.snapshotDate
//                   ? new Date(data.snapshotDate)
//                   : new Date();
//
//                 const days = daysBetween(baseDate, job.validUntil) ?? null;
//
//                 const range = fmtCurrencyRange(
//                   job.salaryFrom ?? null,
//                   job.salaryTo ?? null,
//                   currency
//                 );
//
//                 const statusUpper = job.status.toUpperCase();
//                 const statusColor =
//                   statusUpper === "OPEN"
//                     ? "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/60"
//                     : "bg-rose-500/15 text-rose-100 ring-1 ring-rose-400/60";
//
//                 return (
//                   <tr
//                     key={job.id}
//                     className="border-b border-slate-900/80 last:border-0 hover:bg-slate-900/70"
//                   >
//                     <td className="px-3 py-2 text-slate-100">{job.id}</td>
//                     <td className="px-3 py-2">
//                       <span
//                         className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] ${statusColor}`}
//                       >
//                         {job.status}
//                       </span>
//                     </td>
//                     <td className="px-3 py-2 text-slate-100">{range}</td>
//                     <td className="px-3 py-2 text-slate-200">
//                       {fmtDate(job.postedDate)}
//                     </td>
//                     <td className="px-3 py-2 text-slate-200">
//                       {fmtDate(job.validUntil)}
//                     </td>
//                     <td className="px-3 py-2 text-right text-slate-100">
//                       {days != null ? `${days} ngày` : "—"}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </CardContent>
//     </SoftCard>
//   );
// }
//
// /* =========================================================================
//    8. RECOMMENDATIONS — quickWins / strategicMoves / risksToWatch (string[])
//    ========================================================================= */
//
// function RecommendationBadge({
//   text,
//   variant,
// }: {
//   text?: string | null;
//   variant: "quick" | "strategic" | "risk";
// }) {
//   if (!text) return null;
//
//   const map: {
//     quick: { bg: string; text: string };
//     strategic: { bg: string; text: string };
//     risk: { bg: string; text: string };
//   } = {
//     quick: {
//       bg: "bg-emerald-500/15",
//       text: "text-emerald-200",
//     },
//     strategic: {
//       bg: "bg-sky-500/15",
//       text: "text-sky-200",
//     },
//     risk: {
//       bg: "bg-amber-500/15",
//       text: "text-amber-200",
//     },
//   };
//
//   const cls = map[variant];
//
//   return (
//     <span
//       className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] ${cls.bg} ${cls.text}`}
//     >
//       {text}
//     </span>
//   );
// }
//
// function RecommendationColumn({
//   title,
//   icon,
//   colorDot,
//   items,
//   variant,
// }: {
//   title: string;
//   icon: React.ReactNode;
//   colorDot: string;
//   items?: RecommendationEntry[];
//   variant: "quick" | "strategic" | "risk";
// }) {
//   if (!items || !items.length) return null;
//
//   const normalized = items.map(normalizeRecommendation);
//
//   return (
//     <div className="w-fit space-y-2 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3 shadow-[0_18px_40px_-30px_rgba(15,23,42,1)]">
//       <div className="flex w-fit items-center gap-2 text-xs font-medium text-slate-100">
//         <span
//           className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${colorDot}`}
//         >
//           {icon}
//         </span>
//         {title}
//       </div>
//       <div className="space-y-2">
//         {normalized.map((item, idx) => (
//           <div
//             key={idx}
//             className="w-fit rounded-xl bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-slate-950/95 p-2.5 text-xs text-slate-200"
//           >
//             <div className="flex w-fit items-center justify-between gap-2">
//               <div className="flex items-center gap-1.5">
//                 <ArrowUpRight className="h-3 w-3 text-slate-400" />
//                 <span className="font-medium">
//                   {item.title ?? "Recommendation"}
//                 </span>
//               </div>
//               <div className="flex flex-wrap justify-end gap-1">
//                 <RecommendationBadge
//                   variant={variant}
//                   text={item.impact ?? undefined}
//                 />
//                 <RecommendationBadge
//                   variant={variant}
//                   text={item.priority ?? undefined}
//                 />
//               </div>
//             </div>
//             {item.description ? (
//               <p className="mt-1.5 text-[11px] text-slate-300">
//                 {item.description}
//               </p>
//             ) : null}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
//
// function RecommendationBoard({
//   recommendations,
// }: {
//   recommendations?: Recommendations | null;
// }) {
//   const hasQuick = recommendations?.quickWins?.length;
//   const hasStrategic = recommendations?.strategicMoves?.length;
//   const hasRisk = recommendations?.risksToWatch?.length;
//
//   if (!hasQuick && !hasStrategic && !hasRisk) {
//     return (
//       <SoftCard>
//         <CardHeader className="pb-3">
//           <CardTitle className="text-sm">AI Action Board</CardTitle>
//           <CardDescription className="text-xs text-slate-300">
//             Chưa có khuyến nghị cụ thể từ AI cho snapshot này.
//           </CardDescription>
//         </CardHeader>
//       </SoftCard>
//     );
//   }
//
//   return (
//     <SoftCard>
//       <CardHeader className="pb-3">
//         <div className="flex items-center justify-between gap-3">
//           <div>
//             <CardTitle className="text-sm">AI Action Board</CardTitle>
//             <CardDescription className="text-xs text-slate-300">
//               Hành động nhanh, chiến lược dài hạn và rủi ro cần theo dõi
//               (mapping trực tiếp từ{" "}
//               <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
//                 recommendations
//               </code>
//               ).
//             </CardDescription>
//           </div>
//           <Sparkles className="h-4 w-4 text-sky-300" />
//         </div>
//       </CardHeader>
//       <CardContent className="grid gap-3 md:grid-cols-3">
//         <RecommendationColumn
//           title="Quick wins"
//           icon={<ArrowUpRight className="h-3.5 w-3.5" />}
//           colorDot="bg-emerald-500/25 text-emerald-100"
//           items={recommendations?.quickWins}
//           variant="quick"
//         />
//         <RecommendationColumn
//           title="Strategic moves"
//           icon={<LineChartIcon className="h-3.5 w-3.5" />}
//           colorDot="bg-sky-500/25 text-sky-100"
//           items={recommendations?.strategicMoves}
//           variant="strategic"
//         />
//         <RecommendationColumn
//           title="Risks to watch"
//           icon={<AlertTriangle className="h-3.5 w-3.5" />}
//           colorDot="bg-amber-500/25 text-amber-100"
//           items={recommendations?.risksToWatch}
//           variant="risk"
//         />
//       </CardContent>
//     </SoftCard>
//   );
// }
//
// /* =========================================================================
//    9. ABOUT COMPANY — overview: descriptionCompany, locations, ...
//    ========================================================================= */
//
// function AboutCompanyPanel({
//   data,
// }: {
//   data: AiCompanyDashboardOutput | null;
// }) {
//   const overview = data?.overview;
//
//   const summary = overview?.summaryCompany ?? null;
//   const description = overview?.descriptionCompany ?? null;
//   const locations = overview?.locations ?? [];
//
//   if (!summary && !description && !locations.length) return null;
//
//   const paragraphs =
//     description
//       ?.split(/\n{2,}/)
//       .map((p) => p.trim())
//       .filter(Boolean) ?? [];
//
//   return (
//     <SoftCard>
//       <CardHeader className="pb-2">
//         <div className="flex items-center gap-2">
//           <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-sky-400/90 to-emerald-400 text-slate-950 shadow-md">
//             <Building2 className="h-3.5 w-3.5" />
//           </div>
//           <div>
//             <CardTitle className="text-sm">About the company</CardTitle>
//             <CardDescription className="text-xs text-slate-300">
//               Thông tin tổng quan & mô tả chi tiết từ{" "}
//               <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
//                 overview
//               </code>
//               .
//             </CardDescription>
//           </div>
//         </div>
//       </CardHeader>
//       <CardContent className="space-y-4 pb-4 text-xs text-slate-200">
//         {summary ? (
//           <p className="text-sm font-medium text-sky-100">{summary}</p>
//         ) : null}
//
//         {paragraphs.length
//           ? paragraphs.map((p, idx) => (
//               <p
//                 key={idx}
//                 className="leading-relaxed text-slate-200"
//               >
//                 {p}
//               </p>
//             ))
//           : null}
//
//         {locations.length ? (
//           <div className="space-y-1.5">
//             <div className="flex items-center gap-2 text-xs font-medium text-emerald-100">
//               <MapPin className="h-3.5 w-3.5 text-emerald-300" />
//               Office locations
//             </div>
//             {locations.map((loc, idx) => (
//               <div
//                 key={idx}
//                 className="flex gap-2 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-emerald-400/50"
//               >
//                 <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
//                 <span>{loc}</span>
//               </div>
//             ))}
//           </div>
//         ) : null}
//       </CardContent>
//     </SoftCard>
//   );
// }
//
// /* =========================================================================
//    10. RAW JOB INSIGHTS — hiển thị full payload jobInsights
//    ========================================================================= */
//
// function JobInsightsRawPanel({
//   data,
// }: {
//   data: AiCompanyDashboardOutput | null;
// }) {
//   const jobInsights = data?.jobInsights;
//
//   if (
//     !jobInsights ||
//     (typeof jobInsights === "object" &&
//       Object.keys(jobInsights as Record<string, unknown>).length === 0)
//   ) {
//     return null;
//   }
//
//   return (
//     <SoftCard>
//       <CardHeader className="pb-2">
//         <div className="flex items-center gap-2">
//           <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-violet-400/90 to-sky-400 text-slate-950 shadow-md">
//             <FileText className="h-3.5 w-3.5" />
//           </div>
//           <div>
//             <CardTitle className="text-sm">Raw jobInsights payload</CardTitle>
//             <CardDescription className="text-xs text-slate-300">
//               Toàn bộ{" "}
//               <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
//                 jobInsights
//               </code>{" "}
//               như backend trả về (debug / kiểm tra mapping dữ liệu).
//             </CardDescription>
//           </div>
//         </div>
//       </CardHeader>
//       <CardContent className="pb-4">
//         <pre className="max-h-72 overflow-auto rounded-2xl bg-slate-950/80 p-3 text-[11px] text-slate-200 ring-1 ring-violet-500/50">
//           {JSON.stringify(jobInsights, null, 2)}
//         </pre>
//       </CardContent>
//     </SoftCard>
//   );
// }
//
// /* =========================================================================
//    11. ENGAGEMENT DETAIL PANEL — minh hoạ metrics.view/saved/apply
//    ========================================================================= */
//
// function EngagementDetailPanel({
//   data,
// }: {
//   data: AiCompanyDashboardOutput | null;
// }) {
//   const m = data?.metrics ?? {};
//
//   const totalViews = m.totalViews ?? null;
//   const totalSaves = m.totalSaves ?? null;
//   const totalApplies = m.totalApplies ?? null;
//   const totalApplicants = m.totalApplicants ?? null;
//
//   if (
//     totalViews == null &&
//     totalSaves == null &&
//     totalApplies == null &&
//     totalApplicants == null
//   ) {
//     return null;
//   }
//
//   return (
//     <SoftCard>
//       <CardHeader className="pb-2">
//         <div className="flex items-center gap-2">
//           <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/90 to-sky-400 text-slate-950 shadow-md">
//             <Activity className="h-3.5 w-3.5" />
//           </div>
//           <div>
//             <CardTitle className="text-sm">Engagement overview</CardTitle>
//             <CardDescription className="text-xs text-slate-300">
//               Thống kê view / save / apply được tổng hợp trong{" "}
//               <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
//                 metrics
//               </code>
//               .
//             </CardDescription>
//           </div>
//         </div>
//       </CardHeader>
//       <CardContent className="grid grid-cols-2 gap-3 pb-4 text-xs md:grid-cols-4">
//         <div className="space-y-1 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-sky-500/50">
//           <div className="inline-flex items-center gap-1 text-[11px] text-sky-200">
//             <Eye className="h-3 w-3" /> Views
//           </div>
//           <div className="text-lg font-semibold text-sky-50">
//             {fmtInt(totalViews)}
//           </div>
//         </div>
//         <div className="space-y-1 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-emerald-500/50">
//           <div className="inline-flex items-center gap-1 text-[11px] text-emerald-200">
//             <Bookmark className="h-3 w-3" /> Saves
//           </div>
//           <div className="text-lg font-semibold text-emerald-50">
//             {fmtInt(totalSaves)}
//           </div>
//         </div>
//         <div className="space-y-1 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-amber-500/60">
//           <div className="inline-flex items-center gap-1 text-[11px] text-amber-200">
//             <Send className="h-3 w-3" /> Applies
//           </div>
//           <div className="text-lg font-semibold text-amber-50">
//             {fmtInt(totalApplies)}
//           </div>
//         </div>
//         <div className="space-y-1 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-violet-500/60">
//           <div className="inline-flex items-center gap-1 text-[11px] text-violet-200">
//             <Users className="h-3 w-3" /> Applicants
//           </div>
//           <div className="text-lg font-semibold text-violet-50">
//             {fmtInt(totalApplicants)}
//           </div>
//         </div>
//       </CardContent>
//     </SoftCard>
//   );
// }
//
// /* =========================================================================
//    12. PAGE SHELL
//    ========================================================================= */
//
// export function CompanyAiDashboardShell({ companyId }: { companyId: number }) {
//   const { data, loading, error, reload } = useCompanyDashboard(companyId);
//
//   return (
//     <>
//       <Toaster
//         richColors
//         closeButton
//         position="top-right"
//       />
//
//       <div className="min-h-screen bg-slate-950 text-slate-50">
//         {/* lớp gradient nền toàn trang */}
//         <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(45,212,191,0.23),_transparent_55%),radial-gradient(circle_at_center,_rgba(129,140,248,0.2),_transparent_55%)]" />
//         <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 lg:px-8 lg:py-8">
//           {/* HEADER */}
//           <Section delay={0.02}>
//             <HeaderHero
//               data={data}
//               loading={loading}
//               onRefresh={reload}
//             />
//           </Section>
//
//           {/* ERROR BANNER */}
//           {error ? (
//             <Section>
//               <SoftCard>
//                 <CardContent className="flex items-center justify-between gap-4 rounded-3xl bg-rose-950/70 p-4 ring-1 ring-rose-500/70">
//                   <div className="flex items-center gap-2 text-sm text-rose-100">
//                     <AlertTriangle className="h-4 w-4" />
//                     <span>{error}</span>
//                   </div>
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     className="rounded-full border-rose-400/80 bg-rose-900/60 text-xs text-rose-100 hover:bg-rose-800/70"
//                     onClick={reload}
//                   >
//                     Thử lại
//                   </Button>
//                 </CardContent>
//               </SoftCard>
//             </Section>
//           ) : null}
//
//           {/* KPI STRIP */}
//           <Section delay={0.05}>
//             <KpiStrip data={data} />
//           </Section>
//
//           {/* CHARTS */}
//           <Section delay={0.07}>
//             <div className="grid gap-4 lg:grid-cols-12">
//               <SoftCard className="lg:col-span-7">
//                 <CardHeader className="pb-2">
//                   <div className="flex items-center gap-2">
//                     <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/90 to-sky-400 text-slate-950 shadow-md">
//                       <Briefcase className="h-3.5 w-3.5" />
//                     </div>
//                     <div>
//                       <CardTitle className="text-sm">
//                         Recruiting pulse
//                       </CardTitle>
//                       <CardDescription className="text-xs text-slate-300">
//                         Trạng thái job & phân phối dải lương theo dữ liệu{" "}
//                         <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
//                           charts
//                         </code>
//                         .
//                       </CardDescription>
//                     </div>
//                   </div>
//                 </CardHeader>
//                 <CardContent className="space-y-4 pb-4">
//                   <JobStatusChart data={data} />
//                   <Separator className="my-1 bg-slate-800/70" />
//                   <SalaryDistributionCharts data={data} />
//                 </CardContent>
//               </SoftCard>
//
//               <SoftCard className="lg:col-span-5">
//                 <CardHeader className="pb-2">
//                   <div className="flex items-center gap-2">
//                     <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-sky-400/90 to-violet-400 text-slate-950 shadow-md">
//                       <LineChartIcon className="h-3.5 w-3.5" />
//                     </div>
//                     <div>
//                       <CardTitle className="text-sm">
//                         Job posting timeline
//                       </CardTitle>
//                       <CardDescription className="text-xs text-slate-300">
//                         Lịch sử số lượng job theo ngày từ{" "}
//                         <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
//                           charts.postingTimeline
//                         </code>
//                         .
//                       </CardDescription>
//                     </div>
//                   </div>
//                 </CardHeader>
//                 <CardContent className="pb-4">
//                   <PostingTimelineChart data={data} />
//                 </CardContent>
//               </SoftCard>
//             </div>
//           </Section>
//
//           {/* JOBS + ACTION BOARD */}
//           <Section delay={0.09}>
//             <div className="grid gap-4 lg:grid-cols-12">
//               <div className="space-y-4 lg:col-span-7">
//                 <JobPostsTable data={data} />
//                 <EngagementDetailPanel data={data} />
//               </div>
//               <div className="lg:col-span-5">
//                 <RecommendationBoard recommendations={data?.recommendations} />
//               </div>
//             </div>
//           </Section>
//
//           {/* ABOUT + RAW INSIGHTS */}
//           <Section delay={0.11}>
//             <div className="grid gap-4 lg:grid-cols-12">
//               <div className="space-y-4 lg:col-span-7">
//                 <AboutCompanyPanel data={data} />
//               </div>
//               <div className="space-y-4 lg:col-span-5">
//                 <JobInsightsRawPanel data={data} />
//               </div>
//             </div>
//           </Section>
//         </main>
//       </div>
//     </>
//   );
// }
"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Toaster, toast } from "sonner";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

import {
  Briefcase,
  Building2,
  Star,
  RefreshCw,
  Sparkles,
  AlertTriangle,
  ArrowUpRight,
  MapPin,
  Users,
  LineChart as LineChartIcon,
  CalendarDays,
  FileText,
  Activity,
  Eye,
  Bookmark,
  Send,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip as RTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart as RLineChart,
  Line,
} from "recharts";

import { getAccessToken } from "@/api/token";

/* =========================================================================
   1. TYPES — bám sát JSON backend (CompanyService.finalizeDashboardResult)
   ========================================================================= */

/** overview */
type Overview = {
  name?: string | null;
  industry?: string | null;
  typeCompany?: string | null;
  sizeCompany?: number | null;
  locations?: string[] | null;
  summaryCompany?: string | null;
  descriptionCompany?: string | null;
  foundedYear?: number | null;
};

/** metrics: gồm job, review, engagement, scores */
type Metrics = {
  totalJobPosts?: number | null;
  openJobPosts?: number | null;
  closedJobPosts?: number | null;
  avgSalaryFrom?: number | null;
  avgSalaryTo?: number | null;
  currencyHint?: string | null;
  avgRating?: number | null;
  reviewCount?: number | null;

  // engagement
  totalViews?: number | null;
  totalSaves?: number | null;
  totalApplies?: number | null;
  totalApplicants?: number | null;

  // scores
  hiringHealthScore?: number | null; // 0–100
  employerBrandScore?: number | null; // 0–100

  [key: string]: unknown;
};

/** 1 item recommendation dạng đối tượng (tương lai AI có thể trả chi tiết). */
type RecommendationItem = {
  title?: string;
  description?: string;
  impact?: string | null;
  priority?: string | null;
};

/** AI hiện tại trả về mảng string, nhưng ta support luôn cả object. */
type RecommendationEntry = string | RecommendationItem;

type Recommendations = {
  quickWins?: RecommendationEntry[];
  strategicMoves?: RecommendationEntry[];
  risksToWatch?: RecommendationEntry[];
};

type JobInsights = Record<string, unknown>;

type DashboardMetadata = {
  companyId?: number;
  snapshotDate?: string;
  companyName?: string;
  logo?: string | null;
  banner?: string | null;
  email?: string | null;
};

type SalaryBucket = {
  bucket: string;
  count: number;
  avg?: number | null;
};

type JobStatusChart = {
  open?: number | null;
  closed?: number | null;
};

type PostingTimeline = Record<string, number>;

type Charts = {
  jobStatus?: JobStatusChart;
  salaryDistributionFrom?: SalaryBucket[];
  salaryDistributionTo?: SalaryBucket[];
  postingTimeline?: PostingTimeline;
};

type JobPostListItem = {
  id: number;
  status: string;
  postedDate: string;
  validUntil: string;
  salaryFrom?: number | null;
  salaryTo?: number | null;
};

/* =========================================================================
   1B. AI ASK + INDEX TYPES (router + retrieval + index)
   ========================================================================= */

type MetricGlossaryItem = {
  label?: string;
  definition?: string;
  formula?: string;
  caveats?: string[];
  tips?: string[];
};

type DataQuality = {
  warnings?: string[];
  missingSignals?: string[];
};

type Evidence = {
  metricKey?: string;
  value?: string | number | null;
  source?: string;
  relatedJobPostIds?: number[];
};

type InsightItem = {
  title: string;
  summary?: string;
  evidence?: Evidence[];
  implication?: string;
  suggestedActions?: string[];
};

type AiAskInput = {
  question: string;
  context?: { metricKey?: string; jobPostId?: number };
};

type AiAskOutput =
  | {
      status: "needs_clarification";
      followUpQuestions: string[];
      answer?: string | null;
      evidence?: Evidence[] | null;
      assumptions?: string[];
      nextActions?: string[];
    }
  | {
      status: "answered";
      answer: string;
      evidence: Evidence[];
      assumptions?: string[];
      nextActions?: string[];
      followUpQuestions?: string[];
    };

type AiIndexJobsInput = {
  rebuild?: boolean;
  limit?: number;
};

type AiIndexJobsOutput = {
  status?: "ok" | "error";
  indexedCount?: number;
  upsertedCount?: number;
  message?: string;
};

/** Root JSON đúng với output từ backend (AiCompanyDashboardOutput). */
type AiCompanyDashboardOutput = {
  companyId: number;
  snapshotDate: string;

  overview?: Overview | null;
  metrics?: Metrics | null;
  jobInsights?: JobInsights | null;
  recommendations?: Recommendations | null;
  metadata?: DashboardMetadata | null;
  charts?: Charts | null;
  jobPostsList?: JobPostListItem[] | null;

  // New fields (router + RAG patch)
  metricGlossary?: Record<string, MetricGlossaryItem> | null;
  dataQuality?: DataQuality | null;
  suggestedQuestions?: string[] | null;
  insights?: InsightItem[] | null;

  [key: string]: unknown;
};

/* =========================================================================
   2. FETCH HOOK — /companies/:id/ai-dashboard
   ========================================================================= */

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

async function askAiDashboard(companyId: number, payload: AiAskInput) {
  const token = getAccessToken();
  const res = await fetch(
    `${API_BASE}/companies/${companyId}/ai-dashboard/ask`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
      body: JSON.stringify(payload),
    }
  );
  if (!res.ok)
    throw new Error(`Ask AI failed: ${res.status} ${res.statusText}`);
  return (await res.json()) as AiAskOutput;
}

async function indexCompanyJobs(companyId: number, payload: AiIndexJobsInput) {
  const token = getAccessToken();
  const res = await fetch(`${API_BASE}/companies/${companyId}/ai-index/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Index jobs failed: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as AiIndexJobsOutput;
}

function useCompanyDashboard(companyId: number | null) {
  const [data, setData] = React.useState<AiCompanyDashboardOutput | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [version, setVersion] = React.useState(0);

  React.useEffect(() => {
    if (!companyId) return;

    let cancelled = false;

    async function run() {
      setLoading(true);
      setError(null);

      try {
        const token = getAccessToken();
        const res = await fetch(
          `${API_BASE}/companies/${companyId}/ai-dashboard`,
          {
            credentials: "include",
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!res.ok) {
          throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
        }

        const json = (await res.json()) as AiCompanyDashboardOutput;

        if (!cancelled) {
          setData(json);
          toast.success(`AI dashboard đã sẵn sàng cho công ty #${companyId}`);
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError("Không tải được AI dashboard. Vui lòng thử lại.");
          toast.error("Không tải được dữ liệu AI dashboard");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [companyId, version]);

  const reload = React.useCallback(() => {
    setVersion((v) => v + 1);
  }, []);

  return { data, loading, error, reload };
}

/* =========================================================================
   3. UI HELPERS
   ========================================================================= */

const Section: React.FC<
  React.PropsWithChildren<{ className?: string; delay?: number }>
> = ({ children, className, delay = 0 }) => (
  <motion.section
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay }}
    className={className}
  >
    {children}
  </motion.section>
);

// Card có viền + halo gradient nhiều màu
const SoftCard: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className,
}) => (
  <div className={className}>
    <div className="group relative">
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.25),_transparent_55%),radial-gradient(circle_at_center,_rgba(45,212,191,0.2),_transparent_60%)] opacity-60 blur-2xl" />
      <Card className="relative rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950/95 via-slate-900/95 to-slate-950/95 text-slate-50 shadow-[0_24px_80px_-40px_rgba(15,23,42,1)] backdrop-blur-xl transition-transform duration-200 group-hover:-translate-y-[1px]">
        {children}
      </Card>
    </div>
  </div>
);

const fmtInt = (n: number | null | undefined) =>
  typeof n === "number" && !Number.isNaN(n)
    ? new Intl.NumberFormat("en-US").format(n)
    : "—";

const fmtCurrencyRange = (
  from?: number | null,
  to?: number | null,
  currency?: string | null
) => {
  if (from == null || to == null) return "—";
  const label = currency ?? "USD";
  return `${fmtInt(from)} – ${fmtInt(to)} ${label}`;
};

const fmtDate = (iso?: string | null) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const daysBetween = (from?: string | Date, to?: string | Date) => {
  if (!from || !to) return null;

  const fromDate = new Date(from);
  const toDate = new Date(to);

  if (Number.isNaN(fromDate.getTime()) || Number.isNaN(toDate.getTime())) {
    return null;
  }

  // So sánh theo ngày, bỏ phần giờ/phút để tránh lệch timezone
  fromDate.setHours(0, 0, 0, 0);
  toDate.setHours(0, 0, 0, 0);

  const diffMs = toDate.getTime() - fromDate.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  // Hết hạn thì trả về 0, không cho ra số âm
  return diffDays < 0 ? 0 : diffDays;
};

const normalizeRecommendation = (
  entry: RecommendationEntry
): RecommendationItem => {
  if (typeof entry === "string") {
    return { title: entry };
  }
  return entry ?? {};
};

/* =========================================================================
   4. HEADER HERO
   ========================================================================= */

function HeaderHero({
  data,
  loading,
  onRefresh,
}: {
  data: AiCompanyDashboardOutput | null;
  loading: boolean;
  onRefresh: () => void;
}) {
  const overview = data?.overview ?? {};
  const meta = data?.metadata ?? {};
  const metrics = data?.metrics ?? {};

  const snapshotDate = data?.snapshotDate
    ? new Date(data.snapshotDate)
    : meta.snapshotDate
      ? new Date(meta.snapshotDate)
      : null;

  const banner = meta.banner ?? null;
  const logo = meta.logo ?? null;

  const name =
    meta.companyName ?? overview.name ?? `Company #${data?.companyId ?? "—"}`;

  const primaryIndustry = overview.industry;
  const primaryType = overview.typeCompany;
  const primarySize = overview.sizeCompany;
  const founded = overview.foundedYear;

  const shortSummary =
    overview.summaryCompany ??
    "Ảnh chụp AI về tuyển dụng, thương hiệu và hiệu suất job của công ty.";

  const totalJobs = metrics.totalJobPosts ?? null;
  const openJobs = metrics.openJobPosts ?? null;
  const avgSalaryFrom = metrics.avgSalaryFrom ?? null;
  const avgSalaryTo = metrics.avgSalaryTo ?? null;
  const currency = metrics.currencyHint ?? "USD";
  const rating = metrics.avgRating ?? null;
  const reviewCount = metrics.reviewCount ?? null;

  const hiringHealthScore = metrics.hiringHealthScore ?? null;
  const employerBrandScore = metrics.employerBrandScore ?? null;

  return (
    <SoftCard className="relative border-slate-800/80">
      {/* banner + overlay màu */}
      <div className="relative h-32 w-full overflow-hidden rounded-t-3xl">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950" />
        {banner ? (
          <img
            src={banner}
            alt="Banner"
            className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
          />
        ) : null}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(45,212,191,0.3),_transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent" />
      </div>

      <CardContent className="-mt-12 flex flex-col gap-4 px-6 pb-6 pt-0 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-end gap-4">
          <Avatar className="relative z-10 h-20 w-20 border-4 border-slate-950 bg-slate-950 shadow-[0_18px_40px_-20px_rgba(56,189,248,0.8)]">
            {logo ? (
              <AvatarImage
                src={logo}
                alt={name}
              />
            ) : (
              <AvatarFallback className="bg-gradient-to-br from-sky-500 to-emerald-400 text-slate-950">
                {name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </AvatarFallback>
            )}
          </Avatar>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="py-5 text-xl font-semibold text-slate-50 lg:text-2xl">
                {name}
              </CardTitle>
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-500/20 via-emerald-400/20 to-violet-400/20 px-2.5 py-0.5 text-[11px] font-medium text-sky-100 ring-1 ring-sky-400/40">
                <Sparkles className="h-3 w-3 text-emerald-200" />
                AI Hiring Dashboard
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-200">
              {primaryIndustry ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-900/50 px-2 py-0.5 text-sky-100 ring-1 ring-sky-500/50">
                  <Building2 className="h-3 w-3" />
                  {primaryIndustry}
                </span>
              ) : null}
              {primaryType ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-900/50 px-2 py-0.5 text-violet-100 ring-1 ring-violet-500/50">
                  {primaryType}
                </span>
              ) : null}
              {primarySize ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-900/50 px-2 py-0.5 text-emerald-100 ring-1 ring-emerald-500/50">
                  {fmtInt(primarySize)} nhân sự
                </span>
              ) : null}
              {founded ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-900/40 px-2 py-0.5 text-amber-100 ring-1 ring-amber-400/60">
                  Thành lập {founded}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-slate-200 ring-1 ring-slate-700/70">
                ID: {data?.companyId}
              </span>
            </div>

            <p className="mt-1 max-w-xl text-xs text-slate-200">
              {shortSummary}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
              {meta.email ? (
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3 w-3 text-sky-300" />
                  {meta.email}
                </span>
              ) : null}
              {snapshotDate ? (
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="h-3 w-3 text-emerald-300" />
                  Snapshot:{" "}
                  {snapshotDate.toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        {/* mini KPI header */}
        <div className="grid min-w-[260px] gap-2 py-8 text-xs">
          <div className="mt-2 flex items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-500/25 via-emerald-500/10 to-slate-950 px-3 py-2 ring-1 ring-emerald-400/70">
            <span className="text-emerald-50">Open roles</span>
            <span className="text-sm font-semibold text-emerald-200">
              {openJobs != null && totalJobs != null
                ? `${fmtInt(openJobs)} / ${fmtInt(totalJobs)}`
                : fmtInt(totalJobs)}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-sky-500/25 via-sky-500/10 to-slate-950 px-3 py-2 ring-1 ring-sky-400/70">
            <span className="text-sky-50">Avg salary band</span>
            <span className="text-sm font-semibold text-sky-100">
              {fmtCurrencyRange(avgSalaryFrom, avgSalaryTo, currency)}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-amber-500/25 via-amber-500/10 to-slate-950 px-3 py-2 ring-1 ring-amber-400/70">
            <span className="flex items-center gap-1 text-amber-50">
              <Star className="h-3.5 w-3.5 text-amber-200" />
              Rating
            </span>
            <span className="text-sm font-semibold text-amber-50">
              {rating != null ? `${rating.toFixed(1)} / 5.0` : "Chưa có"}
              {reviewCount != null ? ` · ${fmtInt(reviewCount)} review` : ""}
            </span>
          </div>

          {(hiringHealthScore != null || employerBrandScore != null) && (
            <div className="mt-1 flex flex-wrap gap-2 text-[11px]">
              {hiringHealthScore != null && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-100 ring-1 ring-emerald-400/60">
                  <Activity className="h-3 w-3" />
                  Hiring health: {fmtInt(hiringHealthScore)}/100
                </span>
              )}
              {employerBrandScore != null && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-sky-100 ring-1 ring-sky-400/60">
                  <Star className="h-3 w-3" />
                  Employer brand: {fmtInt(employerBrandScore)}/100
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-2">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-sky-500/70 bg-slate-950/80 text-xs text-sky-100 hover:bg-slate-900"
            onClick={onRefresh}
            disabled={loading}
          >
            <RefreshCw
              className={`mr-1.5 h-3.5 w-3.5 ${
                loading ? "animate-spin text-sky-200" : "text-sky-300"
              }`}
            />
            Làm mới snapshot
          </Button>
          <Button
            asChild
            size="sm"
            className="rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-teal-300 px-3 text-xs font-semibold text-slate-950 shadow-lg hover:brightness-110"
          >
            <Link href="/admin/company">
              Quản lý hồ sơ công ty
              <ArrowUpRight className="ml-1.5 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   5. KPI STRIP — bao hết metrics (job, salary, engagement, scores)
   ========================================================================= */

function KpiStrip({ data }: { data: AiCompanyDashboardOutput | null }) {
  const m = data?.metrics ?? {};

  const totalJobs = m.totalJobPosts ?? null;
  const openJobs = m.openJobPosts ?? null;
  const closedJobs =
    m.closedJobPosts ??
    (totalJobs != null && openJobs != null ? totalJobs - openJobs : null);

  const salaryBand = fmtCurrencyRange(
    m.avgSalaryFrom ?? null,
    m.avgSalaryTo ?? null,
    m.currencyHint ?? "USD"
  );

  const rating = m.avgRating ?? null;
  const reviewCount = m.reviewCount ?? null;

  const totalViews = m.totalViews ?? null;
  const totalSaves = m.totalSaves ?? null;
  const totalApplies = m.totalApplies ?? null;
  const totalApplicants = m.totalApplicants ?? null;

  const hiringHealthScore = m.hiringHealthScore ?? null;
  const employerBrandScore = m.employerBrandScore ?? null;

  return (
    <SoftCard>
      <CardContent className="grid gap-3 px-5 py-4 md:grid-cols-2 xl:grid-cols-4">
        {/* jobs */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-50">
            Job posts
          </div>
          <div className="text-lg font-semibold text-emerald-50">
            {openJobs != null && totalJobs != null
              ? `${fmtInt(openJobs)} mở / ${fmtInt(totalJobs)} tổng`
              : fmtInt(totalJobs)}
          </div>
          <div className="text-[11px] text-emerald-100/80">
            {closedJobs != null ? `${fmtInt(closedJobs)} job đã đóng` : "—"}
          </div>
        </div>

        {/* salary */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-50">
            Salary band
          </div>
          <div className="text-lg font-semibold text-sky-100">{salaryBand}</div>
          <div className="text-[11px] text-sky-100/80">
            Dải lương trung bình dựa trên tất cả job của công ty.
          </div>
        </div>

        {/* engagement */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-50">
            Engagement (views / saves / applies)
          </div>
          <div className="text-lg font-semibold text-violet-50">
            {fmtInt(totalViews)} lượt xem · {fmtInt(totalSaves)} lưu
          </div>
          <div className="text-[11px] text-violet-100/80">
            {fmtInt(totalApplies)} lượt ứng tuyển từ {fmtInt(totalApplicants)}{" "}
            ứng viên unique.
          </div>
        </div>

        {/* scores */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-50">
            Scores
          </div>
          <div className="text-lg font-semibold text-amber-50">
            {hiringHealthScore != null
              ? `Hiring health ${fmtInt(hiringHealthScore)}/100`
              : "Hiring health —"}
          </div>
          <div className="text-[11px] text-amber-100/80">
            {employerBrandScore != null ? (
              <>
                Employer brand score {fmtInt(employerBrandScore)}/100. Dựa trên
                rating & volume review.
              </>
            ) : (
              "Cần thêm review để hệ thống chấm điểm Employer Brand."
            )}
          </div>
        </div>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   6. CHARTS — jobStatus, salaryDistributionFrom/To, postingTimeline
   ========================================================================= */

function JobStatusChart({ data }: { data: AiCompanyDashboardOutput | null }) {
  const charts = data?.charts;
  const metrics = data?.metrics ?? {};

  const open =
    charts?.jobStatus?.open ??
    metrics.openJobPosts ??
    metrics.totalJobPosts ??
    0;
  const closed =
    charts?.jobStatus?.closed ??
    metrics.closedJobPosts ??
    Math.max(0, (metrics.totalJobPosts ?? 0) - (metrics.openJobPosts ?? 0));

  const chartData = [
    { name: "Open", value: open },
    { name: "Closed", value: closed },
  ];

  const COLORS = ["#22c55e", "#fb7185"];

  return (
    <div className="flex items-center gap-4">
      <div className="h-40 w-40">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
            >
              {chartData.map((entry, idx) => (
                <Cell
                  key={idx}
                  fill={COLORS[idx % COLORS.length]}
                />
              ))}
            </Pie>
            <RTooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid rgba(56,189,248,0.5)",
                background:
                  "radial-gradient(circle at top, rgba(56,189,248,0.28), rgba(15,23,42,0.96))",
                color: "white",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 space-y-2 text-xs">
        {chartData.map((row, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 text-slate-200">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ${
                  idx === 0 ? "bg-emerald-400" : "bg-rose-400"
                }`}
              />
              {row.name}
            </div>
            <span className="font-semibold text-slate-50">
              {fmtInt(row.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SalaryDistributionCharts({
  data,
}: {
  data: AiCompanyDashboardOutput | null;
}) {
  const charts = data?.charts;
  const fromData = charts?.salaryDistributionFrom ?? [];
  const toData = charts?.salaryDistributionTo ?? [];

  if (!fromData.length && !toData.length) {
    return (
      <div className="rounded-2xl bg-slate-950/70 px-3 py-2 text-xs text-slate-300">
        Chưa đủ dữ liệu để vẽ phân phối lương.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fromData.length ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-sky-100">Salary From</span>
            <span className="text-slate-400">
              Bucket theo mức lương khởi điểm.
            </span>
          </div>
          <div className="h-36 w-full">
            <ResponsiveContainer>
              <BarChart data={fromData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="bucket"
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                />
                <RTooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid rgba(56,189,248,0.5)",
                    backgroundColor: "rgb(15,23,42)",
                    color: "white",
                  }}
                />
                <Bar
                  dataKey="count"
                  radius={[6, 6, 0, 0]}
                  fill="#38bdf8"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : null}

      {toData.length ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-violet-100">Salary To</span>
            <span className="text-slate-400">
              Bucket theo mức lương trần của job.
            </span>
          </div>
          <div className="h-36 w-full">
            <ResponsiveContainer>
              <BarChart data={toData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="bucket"
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                />
                <RTooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid rgba(192,132,252,0.6)",
                    backgroundColor: "rgb(15,23,42)",
                    color: "white",
                  }}
                />
                <Bar
                  dataKey="count"
                  radius={[6, 6, 0, 0]}
                  fill="#a855f7"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function PostingTimelineChart({
  data,
}: {
  data: AiCompanyDashboardOutput | null;
}) {
  const charts = data?.charts;
  const timeline = charts?.postingTimeline;

  if (!timeline || Object.keys(timeline).length === 0) {
    return (
      <div className="rounded-2xl bg-slate-950/70 px-3 py-2 text-[11px] text-slate-300">
        Chưa có lịch sử posting timeline trong snapshot này.
      </div>
    );
  }

  const chartData = Object.entries(timeline)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([date, value]) => ({
      date,
      value,
    }));

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs">
        <LineChartIcon className="h-3.5 w-3.5 text-sky-300" />
        <span className="font-medium text-sky-100">Posting timeline</span>
      </div>
      <div className="h-32 w-full">
        <ResponsiveContainer>
          <RLineChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "#9ca3af" }}
              tickFormatter={(value: string) => fmtDate(value)}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 10, fill: "#9ca3af" }}
            />
            <RTooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid rgba(56,189,248,0.5)",
                backgroundColor: "rgb(15,23,42)",
                color: "white",
              }}
              labelFormatter={(v: string) => fmtDate(v)}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#22d3ee"
              strokeWidth={2.2}
              dot={false}
            />
          </RLineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* =========================================================================
   7. JOB POSTS TABLE — jobPostsList[]
   ========================================================================= */

function JobPostsTable({ data }: { data: AiCompanyDashboardOutput | null }) {
  const jobs = data?.jobPostsList ?? [];
  const metrics = data?.metrics ?? {};
  const currency = metrics.currencyHint ?? "USD";

  if (!jobs.length) {
    return (
      <SoftCard>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Job posts</CardTitle>
          <CardDescription className="text-xs text-slate-300">
            Chưa có job nào trong snapshot này.
          </CardDescription>
        </CardHeader>
      </SoftCard>
    );
  }

  return (
    <SoftCard>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/90 to-sky-400 text-slate-950 shadow-md">
            <Briefcase className="h-3.5 w-3.5" />
          </div>
          <div>
            <CardTitle className="text-sm">Job posts</CardTitle>
            <CardDescription className="text-xs text-slate-300">
              Danh sách job chi tiết được hệ thống dùng để tổng hợp dashboard.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="overflow-x-auto rounded-2xl bg-slate-950/70 ring-1 ring-slate-800/80">
          <table className="min-w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800/80 bg-slate-900/90 text-[11px] uppercase tracking-wide text-slate-300">
                <th className="px-3 py-2">ID</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Salary</th>
                <th className="px-3 py-2">Posted</th>
                <th className="px-3 py-2">Valid until</th>
                <th className="px-3 py-2 text-right">Days left</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => {
                const baseDate = data?.snapshotDate
                  ? new Date(data.snapshotDate)
                  : new Date();

                const days = daysBetween(baseDate, job.validUntil) ?? null;

                const range = fmtCurrencyRange(
                  job.salaryFrom ?? null,
                  job.salaryTo ?? null,
                  currency
                );

                const statusUpper = job.status.toUpperCase();
                const statusColor =
                  statusUpper === "OPEN"
                    ? "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/60"
                    : "bg-rose-500/15 text-rose-100 ring-1 ring-rose-400/60";

                return (
                  <tr
                    key={job.id}
                    className="border-b border-slate-900/80 last:border-0 hover:bg-slate-900/70"
                  >
                    <td className="px-3 py-2 text-slate-100">{job.id}</td>
                    <td className="px-3 py-2">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] ${statusColor}`}
                      >
                        {job.status}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-slate-100">{range}</td>
                    <td className="px-3 py-2 text-slate-200">
                      {fmtDate(job.postedDate)}
                    </td>
                    <td className="px-3 py-2 text-slate-200">
                      {fmtDate(job.validUntil)}
                    </td>
                    <td className="px-3 py-2 text-right text-slate-100">
                      {days != null ? `${days} ngày` : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   8. RECOMMENDATIONS — quickWins / strategicMoves / risksToWatch (string[])
   ========================================================================= */

function RecommendationBadge({
  text,
  variant,
}: {
  text?: string | null;
  variant: "quick" | "strategic" | "risk";
}) {
  if (!text) return null;

  const map: {
    quick: { bg: string; text: string };
    strategic: { bg: string; text: string };
    risk: { bg: string; text: string };
  } = {
    quick: {
      bg: "bg-emerald-500/15",
      text: "text-emerald-200",
    },
    strategic: {
      bg: "bg-sky-500/15",
      text: "text-sky-200",
    },
    risk: {
      bg: "bg-amber-500/15",
      text: "text-amber-200",
    },
  };

  const cls = map[variant];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] ${cls.bg} ${cls.text}`}
    >
      {text}
    </span>
  );
}

function RecommendationColumn({
  title,
  icon,
  colorDot,
  items,
  variant,
}: {
  title: string;
  icon: React.ReactNode;
  colorDot: string;
  items?: RecommendationEntry[];
  variant: "quick" | "strategic" | "risk";
}) {
  if (!items || !items.length) return null;

  const normalized = items.map(normalizeRecommendation);

  return (
    <div className="w-fit space-y-2 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3 shadow-[0_18px_40px_-30px_rgba(15,23,42,1)]">
      <div className="flex w-fit items-center gap-2 text-xs font-medium text-slate-100">
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${colorDot}`}
        >
          {icon}
        </span>
        {title}
      </div>
      <div className="space-y-2">
        {normalized.map((item, idx) => (
          <div
            key={idx}
            className="w-fit rounded-xl bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-slate-950/95 p-2.5 text-xs text-slate-200"
          >
            <div className="flex w-fit items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <ArrowUpRight className="h-3 w-3 text-slate-400" />
                <span className="font-medium">
                  {item.title ?? "Recommendation"}
                </span>
              </div>
              <div className="flex flex-wrap justify-end gap-1">
                <RecommendationBadge
                  variant={variant}
                  text={item.impact ?? undefined}
                />
                <RecommendationBadge
                  variant={variant}
                  text={item.priority ?? undefined}
                />
              </div>
            </div>
            {item.description ? (
              <p className="mt-1.5 text-[11px] text-slate-300">
                {item.description}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function RecommendationBoard({
  recommendations,
}: {
  recommendations?: Recommendations | null;
}) {
  const hasQuick = recommendations?.quickWins?.length;
  const hasStrategic = recommendations?.strategicMoves?.length;
  const hasRisk = recommendations?.risksToWatch?.length;

  if (!hasQuick && !hasStrategic && !hasRisk) {
    return (
      <SoftCard>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">AI Action Board</CardTitle>
          <CardDescription className="text-xs text-slate-300">
            Chưa có khuyến nghị cụ thể từ AI cho snapshot này.
          </CardDescription>
        </CardHeader>
      </SoftCard>
    );
  }

  return (
    <SoftCard>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle className="text-sm">AI Action Board</CardTitle>
            <CardDescription className="text-xs text-slate-300">
              Hành động nhanh, chiến lược dài hạn và rủi ro cần theo dõi
              (mapping trực tiếp từ{" "}
              <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
                recommendations
              </code>
              ).
            </CardDescription>
          </div>
          <Sparkles className="h-4 w-4 text-sky-300" />
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-3">
        <RecommendationColumn
          title="Quick wins"
          icon={<ArrowUpRight className="h-3.5 w-3.5" />}
          colorDot="bg-emerald-500/25 text-emerald-100"
          items={recommendations?.quickWins}
          variant="quick"
        />
        <RecommendationColumn
          title="Strategic moves"
          icon={<LineChartIcon className="h-3.5 w-3.5" />}
          colorDot="bg-sky-500/25 text-sky-100"
          items={recommendations?.strategicMoves}
          variant="strategic"
        />
        <RecommendationColumn
          title="Risks to watch"
          icon={<AlertTriangle className="h-3.5 w-3.5" />}
          colorDot="bg-amber-500/25 text-amber-100"
          items={recommendations?.risksToWatch}
          variant="risk"
        />
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   9. ABOUT COMPANY — overview: descriptionCompany, locations, ...
   ========================================================================= */

function AboutCompanyPanel({
  data,
}: {
  data: AiCompanyDashboardOutput | null;
}) {
  const overview = data?.overview;

  const summary = overview?.summaryCompany ?? null;
  const description = overview?.descriptionCompany ?? null;
  const locations = overview?.locations ?? [];

  if (!summary && !description && !locations.length) return null;

  const paragraphs =
    description
      ?.split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean) ?? [];

  return (
    <SoftCard>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-sky-400/90 to-emerald-400 text-slate-950 shadow-md">
            <Building2 className="h-3.5 w-3.5" />
          </div>
          <div>
            <CardTitle className="text-sm">About the company</CardTitle>
            <CardDescription className="text-xs text-slate-300">
              Thông tin tổng quan & mô tả chi tiết từ{" "}
              <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
                overview
              </code>
              .
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pb-4 text-xs text-slate-200">
        {summary ? (
          <p className="text-sm font-medium text-sky-100">{summary}</p>
        ) : null}

        {paragraphs.length
          ? paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="leading-relaxed text-slate-200"
              >
                {p}
              </p>
            ))
          : null}

        {locations.length ? (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-100">
              <MapPin className="h-3.5 w-3.5 text-emerald-300" />
              Office locations
            </div>
            {locations.map((loc, idx) => (
              <div
                key={idx}
                className="flex gap-2 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-emerald-400/50"
              >
                <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
                <span>{loc}</span>
              </div>
            ))}
          </div>
        ) : null}
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   10. RAW JOB INSIGHTS — hiển thị full payload jobInsights
   ========================================================================= */

function JobInsightsRawPanel({
  data,
}: {
  data: AiCompanyDashboardOutput | null;
}) {
  const jobInsights = data?.jobInsights;

  if (
    !jobInsights ||
    (typeof jobInsights === "object" &&
      Object.keys(jobInsights as Record<string, unknown>).length === 0)
  ) {
    return null;
  }

  return (
    <SoftCard>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-violet-400/90 to-sky-400 text-slate-950 shadow-md">
            <FileText className="h-3.5 w-3.5" />
          </div>
          <div>
            <CardTitle className="text-sm">Raw jobInsights payload</CardTitle>
            <CardDescription className="text-xs text-slate-300">
              Toàn bộ{" "}
              <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
                jobInsights
              </code>{" "}
              như backend trả về (debug / kiểm tra mapping dữ liệu).
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <pre className="max-h-72 overflow-auto rounded-2xl bg-slate-950/80 p-3 text-[11px] text-slate-200 ring-1 ring-violet-500/50">
          {JSON.stringify(jobInsights, null, 2)}
        </pre>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   11. ENGAGEMENT DETAIL PANEL — minh hoạ metrics.view/saved/apply
   ========================================================================= */

function EngagementDetailPanel({
  data,
}: {
  data: AiCompanyDashboardOutput | null;
}) {
  const m = data?.metrics ?? {};

  const totalViews = m.totalViews ?? null;
  const totalSaves = m.totalSaves ?? null;
  const totalApplies = m.totalApplies ?? null;
  const totalApplicants = m.totalApplicants ?? null;

  if (
    totalViews == null &&
    totalSaves == null &&
    totalApplies == null &&
    totalApplicants == null
  ) {
    return null;
  }

  return (
    <SoftCard>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/90 to-sky-400 text-slate-950 shadow-md">
            <Activity className="h-3.5 w-3.5" />
          </div>
          <div>
            <CardTitle className="text-sm">Engagement overview</CardTitle>
            <CardDescription className="text-xs text-slate-300">
              Thống kê view / save / apply được tổng hợp trong{" "}
              <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
                metrics
              </code>
              .
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3 pb-4 text-xs md:grid-cols-4">
        <div className="space-y-1 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-sky-500/50">
          <div className="inline-flex items-center gap-1 text-[11px] text-sky-200">
            <Eye className="h-3 w-3" /> Views
          </div>
          <div className="text-lg font-semibold text-sky-50">
            {fmtInt(totalViews)}
          </div>
        </div>
        <div className="space-y-1 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-emerald-500/50">
          <div className="inline-flex items-center gap-1 text-[11px] text-emerald-200">
            <Bookmark className="h-3 w-3" /> Saves
          </div>
          <div className="text-lg font-semibold text-emerald-50">
            {fmtInt(totalSaves)}
          </div>
        </div>
        <div className="space-y-1 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-amber-500/60">
          <div className="inline-flex items-center gap-1 text-[11px] text-amber-200">
            <Send className="h-3 w-3" /> Applies
          </div>
          <div className="text-lg font-semibold text-amber-50">
            {fmtInt(totalApplies)}
          </div>
        </div>
        <div className="space-y-1 rounded-2xl bg-slate-950/80 p-2 ring-1 ring-violet-500/60">
          <div className="inline-flex items-center gap-1 text-[11px] text-violet-200">
            <Users className="h-3 w-3" /> Applicants
          </div>
          <div className="text-lg font-semibold text-violet-50">
            {fmtInt(totalApplicants)}
          </div>
        </div>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   12. PAGE SHELL
   ========================================================================= */

export function CompanyAiDashboardShell({ companyId }: { companyId: number }) {
  const { data, loading, error, reload } = useCompanyDashboard(companyId);

  // AI Tools state (index + ask)
  const [indexLoading, setIndexLoading] = React.useState(false);
  const [indexMsg, setIndexMsg] = React.useState<string | null>(null);

  const [askQuestion, setAskQuestion] = React.useState("");
  const [askLoading, setAskLoading] = React.useState(false);
  const [askError, setAskError] = React.useState<string | null>(null);
  const [askResult, setAskResult] = React.useState<AiAskOutput | null>(null);

  async function onIndexJobs(rebuild: boolean) {
    try {
      setIndexLoading(true);
      setIndexMsg(null);
      const out = await indexCompanyJobs(companyId, { rebuild, limit: 2000 });
      const msg =
        out.message ??
        `Indexed=${out.indexedCount ?? 0}, Upserted=${out.upsertedCount ?? 0}`;
      setIndexMsg(msg);
      toast.success(msg);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setIndexMsg(msg);
      toast.error(msg);
    } finally {
      setIndexLoading(false);
    }
  }

  async function onAsk(q: string) {
    try {
      setAskLoading(true);
      setAskError(null);
      const out = await askAiDashboard(companyId, { question: q });
      setAskResult(out);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setAskError(msg);
      toast.error(msg);
    } finally {
      setAskLoading(false);
    }
  }

  return (
    <>
      <Toaster
        richColors
        closeButton
        position="top-right"
      />

      <div className="min-h-screen bg-slate-950 text-slate-50">
        {/* lớp gradient nền toàn trang */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(45,212,191,0.23),_transparent_55%),radial-gradient(circle_at_center,_rgba(129,140,248,0.2),_transparent_55%)]" />
        <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 lg:px-8 lg:py-8">
          {/* HEADER */}
          <Section delay={0.02}>
            <HeaderHero
              data={data}
              loading={loading}
              onRefresh={reload}
            />
          </Section>

          {/* ERROR BANNER */}
          {error ? (
            <Section>
              <SoftCard>
                <CardContent className="flex items-center justify-between gap-4 rounded-3xl bg-rose-950/70 p-4 ring-1 ring-rose-500/70">
                  <div className="flex items-center gap-2 text-sm text-rose-100">
                    <AlertTriangle className="h-4 w-4" />
                    <span>{error}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-rose-400/80 bg-rose-900/60 text-xs text-rose-100 hover:bg-rose-800/70"
                    onClick={reload}
                  >
                    Thử lại
                  </Button>
                </CardContent>
              </SoftCard>
            </Section>
          ) : null}

          {/* KPI STRIP */}
          <Section delay={0.05}>
            <KpiStrip data={data} />
          </Section>

          {/* AI TOOLS: INDEX + ASK (router + retrieval) */}
          <Section delay={0.06}>
            <div className="grid gap-4 lg:grid-cols-12">
              <SoftCard className="lg:col-span-5">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-sky-400/90 to-violet-400 text-slate-950 shadow-md">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <CardTitle className="text-sm">AI Index (Jobs)</CardTitle>
                      <CardDescription className="text-xs text-slate-300">
                        Build vector index để AI truy xuất toàn bộ jobs của công
                        ty.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 pb-4">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      className="rounded-full"
                      disabled={indexLoading}
                      onClick={() => onIndexJobs(false)}
                    >
                      {indexLoading ? "Đang index…" : "Index jobs"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full border-slate-700/80 bg-slate-950/40 text-slate-100 hover:bg-slate-900/60"
                      disabled={indexLoading}
                      onClick={() => onIndexJobs(true)}
                    >
                      Rebuild
                    </Button>
                  </div>

                  {indexMsg ? (
                    <div className="rounded-2xl bg-slate-950/60 p-3 text-xs text-slate-200 ring-1 ring-slate-800/70">
                      {indexMsg}
                    </div>
                  ) : null}

                  <div className="text-[11px] text-slate-400">
                    Gợi ý: chạy <b>Rebuild</b> sau khi import dữ liệu hoặc thay
                    đổi job descriptions/skills.
                  </div>
                </CardContent>
              </SoftCard>

              <SoftCard className="lg:col-span-7">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/90 to-sky-400 text-slate-950 shadow-md">
                      <Send className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <CardTitle className="text-sm">Ask AI</CardTitle>
                      <CardDescription className="text-xs text-slate-300">
                        Router ưu tiên query dữ liệu thật (jobs/skills/time
                        window), và dùng RAG khi cần.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 pb-4">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={askQuestion}
                      onChange={(e) => setAskQuestion(e.target.value)}
                      placeholder='VD: "7 ngày gần đây có job nào có skills PLC programming không?"'
                      className="h-10 w-full rounded-2xl bg-slate-950/50 px-3 text-sm text-slate-100 ring-1 ring-slate-800/70 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
                    />
                    <Button
                      className="h-10 rounded-2xl"
                      disabled={askLoading || !askQuestion.trim()}
                      onClick={() => onAsk(askQuestion)}
                    >
                      {askLoading ? "Đang hỏi…" : "Ask"}
                    </Button>
                  </div>

                  {data?.suggestedQuestions?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {data.suggestedQuestions.slice(0, 6).map((q, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          size="sm"
                          className="h-8 rounded-full border-slate-800/80 bg-slate-950/30 text-xs text-slate-200 hover:bg-slate-900/60"
                          onClick={() => {
                            setAskQuestion(q);
                            void onAsk(q);
                          }}
                        >
                          {q}
                        </Button>
                      ))}
                    </div>
                  ) : null}

                  {data?.dataQuality?.warnings?.length ? (
                    <div className="rounded-2xl bg-amber-950/40 p-3 text-xs text-amber-100 ring-1 ring-amber-500/40">
                      <div className="mb-1 flex items-center gap-2 font-medium">
                        <AlertTriangle className="h-4 w-4" /> Data quality
                      </div>
                      <ul className="list-disc space-y-1 pl-5">
                        {data.dataQuality.warnings.slice(0, 5).map((w, i) => (
                          <li key={i}>{w}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {askError ? (
                    <div className="rounded-2xl bg-rose-950/50 p-3 text-xs text-rose-100 ring-1 ring-rose-500/50">
                      {askError}
                    </div>
                  ) : null}

                  {askResult?.status === "needs_clarification" ? (
                    <div className="rounded-2xl bg-slate-950/60 p-3 text-xs text-slate-200 ring-1 ring-slate-800/70">
                      <div className="mb-2 text-[11px] text-slate-400">
                        AI cần làm rõ:
                      </div>
                      <div className="flex flex-col gap-2">
                        {askResult.followUpQuestions.map((fq, i) => (
                          <Button
                            key={i}
                            variant="outline"
                            size="sm"
                            className="justify-start rounded-2xl border-slate-800/80 bg-slate-950/30 text-left text-xs text-slate-200 hover:bg-slate-900/60"
                            onClick={() => {
                              setAskQuestion(fq);
                              void onAsk(fq);
                            }}
                          >
                            {fq}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {askResult?.status === "answered" ? (
                    <div className="rounded-2xl bg-slate-950/60 p-3 text-sm text-slate-100 ring-1 ring-slate-800/70">
                      <div className="whitespace-pre-wrap leading-relaxed">
                        {askResult.answer}
                      </div>

                      {askResult.nextActions?.length ? (
                        <>
                          <div className="mt-3 text-[11px] font-medium text-slate-300">
                            Next actions
                          </div>
                          <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-200">
                            {askResult.nextActions.slice(0, 5).map((x, i) => (
                              <li key={i}>{x}</li>
                            ))}
                          </ul>
                        </>
                      ) : null}

                      {askResult.evidence?.length ? (
                        <>
                          <div className="mt-3 text-[11px] font-medium text-slate-300">
                            Evidence
                          </div>
                          <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-200">
                            {askResult.evidence.slice(0, 8).map((ev, i) => (
                              <li key={i}>
                                {(ev.source ?? "source").toString()}
                                {ev.relatedJobPostIds?.length ? (
                                  <>
                                    {" "}
                                    — jobPostIds:{" "}
                                    {ev.relatedJobPostIds.join(", ")}
                                  </>
                                ) : null}
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                    </div>
                  ) : null}
                </CardContent>
              </SoftCard>
            </div>
          </Section>

          {/* CHARTS */}
          <Section delay={0.07}>
            <div className="grid gap-4 lg:grid-cols-12">
              <SoftCard className="lg:col-span-7">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/90 to-sky-400 text-slate-950 shadow-md">
                      <Briefcase className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <CardTitle className="text-sm">
                        Recruiting pulse
                      </CardTitle>
                      <CardDescription className="text-xs text-slate-300">
                        Trạng thái job & phân phối dải lương theo dữ liệu{" "}
                        <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
                          charts
                        </code>
                        .
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pb-4">
                  <JobStatusChart data={data} />
                  <Separator className="my-1 bg-slate-800/70" />
                  <SalaryDistributionCharts data={data} />
                </CardContent>
              </SoftCard>

              <SoftCard className="lg:col-span-5">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-2xl bg-gradient-to-br from-sky-400/90 to-violet-400 text-slate-950 shadow-md">
                      <LineChartIcon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <CardTitle className="text-sm">
                        Job posting timeline
                      </CardTitle>
                      <CardDescription className="text-xs text-slate-300">
                        Lịch sử số lượng job theo ngày từ{" "}
                        <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[11px] text-sky-200">
                          charts.postingTimeline
                        </code>
                        .
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <PostingTimelineChart data={data} />
                </CardContent>
              </SoftCard>
            </div>
          </Section>

          {/* JOBS + ACTION BOARD */}
          <Section delay={0.09}>
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <JobPostsTable data={data} />
                <EngagementDetailPanel data={data} />
              </div>
              <div className="lg:col-span-5">
                <RecommendationBoard recommendations={data?.recommendations} />
              </div>
            </div>
          </Section>

          {/* ABOUT + RAW INSIGHTS */}
          <Section delay={0.11}>
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <AboutCompanyPanel data={data} />
              </div>
              <div className="space-y-4 lg:col-span-5">
                <JobInsightsRawPanel data={data} />
              </div>
            </div>
          </Section>
        </main>
      </div>
    </>
  );
}
