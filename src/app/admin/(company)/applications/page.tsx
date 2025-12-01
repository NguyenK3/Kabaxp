// "use client";
//
// import * as React from "react";
// import { useEffect, useMemo, useState } from "react";
// import { motion } from "motion/react";
//
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Separator } from "@/components/ui/separator";
// import { Textarea } from "@/components/ui/textarea";
//
// import {
//   Search,
//   Filter,
//   Download,
//   ChevronDown,
//   Briefcase,
//   Users,
//   UserRoundCheck,
//   Sparkle,
//   Mail,
//   Phone,
//   FileText,
//   Tag,
//   Minimize2,
//   Maximize2,
// } from "lucide-react";
// import {
//   Application,
//   BackendMyResp,
//   BackendStatusResp,
//   SortKey,
//   Source,
//   Stage,
//   Status,
// } from "@/components/admins/applications/types";
// import {
//   API_BASE,
//   apiGet,
//   getResumeBlobUrl,
//   mapSummaryToUI,
//   normalizeResumeLink,
//   openResumeWithAuth,
//   revokeBlobUrl,
//   toInlineIfSupported,
//   updateStage,
// } from "@/components/admins/applications/api";
// import {
//   cn,
//   deriveStatusFromStage,
//   sourcePretty,
//   stageMapToUI,
//   stageOrder,
//   stagePretty,
//   statusColor,
//   statusFromBackendLabel,
//   TimeText,
// } from "@/components/admins/applications/const";
// import { InfoRow, KPI } from "@/components/admins/applications/SubComponents";
// import { exportCSV } from "@/components/admins/applications/util";
// import { toast } from "sonner";
//
// /* =================================== PAGE =================================== */
//
// export default function ApplicationsPage() {
//   const [apps, setApps] = useState<Application[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [page, setPage] = useState(1);
//   const pageSize = 8;
//   // Meta từ backend (tương thích ngược)
//   const [total, setTotal] = useState<number | undefined>(undefined);
//   const [totalPages, setTotalPages] = useState<number | undefined>(undefined);
//
//   const [q, setQ] = useState("");
//   const [jobFilter, setJobFilter] = useState<string | "ALL">("ALL");
//   const [stageFilter, setStageFilter] = useState<Stage | "ALL">("ALL");
//   const [sourceFilter, setSourceFilter] = useState<Source | "ALL">("ALL");
//   const [statusFilter, setStatusFilter] = useState<Status | "ALL">("ALL");
//   // ... bên trong component ApplicationsPage():
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null);
//   const [previewMime, setPreviewMime] = useState<string | null>(null);
//   const [previewName, setPreviewName] = useState<string | undefined>(undefined);
//   const [previewFull, setPreviewFull] = useState(false); // <-- fullscreen toggle
//
//   const [sortKey, setSortKey] = useState<SortKey>("appliedAt");
//   const [sortAsc, setSortAsc] = useState(false);
//
//   const [openDetail, setOpenDetail] = useState(false);
//   const [detailApp, setDetailApp] = useState<Application | null>(null);
//
//   // Trước phần return, định nghĩa các lựa chọn stage từ backend:
//   // Dùng ngay được với StageEnum hiện tại trên backend
//   const BACKEND_STAGE_OPTIONS = [
//     // Ứng tuyển
//     { value: "applied", label: "Applied" },
//     { value: "application_review", label: "Application Review" },
//
//     // Sàng lọc
//     { value: "screening", label: "Screening (HR/Recruiter)" },
//     { value: "assessment", label: "Assessment / Online Test" },
//
//     // Phỏng vấn
//     { value: "interview_tech", label: "Interview – Technical" },
//     { value: "interview_manager", label: "Interview – Manager" },
//
//     // Offer / Kết quả
//     { value: "offer_extended", label: "Offer Extended" },
//     { value: "offer_accepted", label: "Offer Accepted (Hired)" },
//
//     // Kết thúc bởi công ty
//     { value: "rejected", label: "Rejected" },
//
//     // ⛔ Admin KHÔNG hiển thị lựa chọn này:
//     // { value: "withdrawn",        label: "Withdrawn (by candidate)" },
//   ];
//
//   // Thu hồi blob khi đóng modal
//   useEffect(() => {
//     return () => revokeBlobUrl(previewUrl);
//   }, [previewUrl]);
//
//   // fetch theo page/pageSize
//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const data = await apiGet<BackendMyResp>(
//           `/applications/my?page=${page}&limit=${pageSize}`
//         );
//         if (cancelled) return;
//         setApps(data.items.map(mapSummaryToUI));
//         setTotal(data.total); // có thể undefined nếu backend chưa trả
//         setTotalPages(data.totalPages); // tương tự
//       } catch (e) {
//         setError((e as Error).message);
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [page, pageSize]);
//
//   async function onPreviewResume(jobPostId: number, resumeUrl?: string) {
//     if (!resumeUrl) {
//       alert("No resume available");
//       return;
//     }
//     // Nếu là URL ngoài -> mở tab mới (tránh CORS)
//     if (/^https?:\/\//i.test(resumeUrl) && !resumeUrl.startsWith(API_BASE)) {
//       window.open(resumeUrl, "_blank", "noopener,noreferrer");
//       return;
//     }
//     try {
//       // Ưu tiên route inline nếu backend đã hỗ trợ ?mode=inline
//       const src = toInlineIfSupported(resumeUrl);
//       const { blobUrl, mime, filename } = await getResumeBlobUrl(src);
//       setPreviewUrl((old) => {
//         if (old) revokeBlobUrl(old);
//         return blobUrl;
//       });
//       setPreviewMime(mime);
//       setPreviewName(filename);
//       setPreviewOpen(true);
//     } catch (err) {
//       // Fallback: vẫn thử mở tab trực tiếp
//       const msg =
//         err && typeof err === "object" && "message" in err
//           ? (err as any).message
//           : "Có lỗi xảy ra khi tải CV.";
//       toast.error("Không thể xem CV", { description: msg });
//     }
//     // Download:
//     toast("Đang tải CV…");
//   }
//
//   /* load detail when open */
//   const detailId = detailApp?.id;
//   useEffect(() => {
//     if (!openDetail || !detailId) return;
//     let cancelled = false;
//     (async () => {
//       try {
//         const data = await apiGet<BackendStatusResp>(
//           `/applications/${detailId}/status`
//         );
//         if (cancelled) return;
//         const lastStageRaw = (
//           data?.stages?.[data.stages.length - 1]?.stage || ""
//         ).toLowerCase();
//         const nextStage = stageMapToUI[lastStageRaw] ?? "APPLIED";
//         const nextStatus = statusFromBackendLabel(lastStageRaw);
//         setDetailApp((prev) =>
//           prev
//             ? {
//                 ...prev,
//                 stage: nextStage,
//                 status:
//                   nextStatus === "ACTIVE"
//                     ? deriveStatusFromStage(nextStage)
//                     : nextStatus,
//                 resumeUrl:
//                   normalizeResumeLink(data?.resume?.linkCV) || prev.resumeUrl,
//                 appliedAt: data?.resume?.addedDate || prev.appliedAt,
//                 candidateName:
//                   data.candidate?.displayName ||
//                   data.candidate?.email ||
//                   prev.candidateName,
//                 email: data.candidate?.email || prev.email,
//                 jobTitle: data.job?.title ?? prev.jobTitle,
//                 companyName: data.job?.company?.name ?? prev.companyName,
//                 timeline:
//                   data?.stages?.map((s) => ({
//                     time: s.enteredAt,
//                     text: `Stage: ${s.stage} (seq ${s.sequence})`,
//                   })) || prev.timeline,
//               }
//             : prev
//         );
//       } catch {
//         /* giữ UI */
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [openDetail, detailId]);
//
//   /* job options */
//   const jobOptions = useMemo(() => {
//     const set = new Set<string>();
//     apps.forEach((a) => {
//       if (a.jobTitle) set.add(a.jobTitle);
//     });
//     return Array.from(set).sort();
//   }, [apps]);
//
//   /* filter + sort */
//   const filtered = useMemo(() => {
//     const base = apps.filter((a) => {
//       const matchesQ =
//         q.trim().length === 0 ||
//         a.candidateName.toLowerCase().includes(q.toLowerCase()) ||
//         a.email.toLowerCase().includes(q.toLowerCase()) ||
//         a.jobTitle.toLowerCase().includes(q.toLowerCase()) ||
//         (a.companyName || "").toLowerCase().includes(q.toLowerCase());
//
//       const matchesJob = jobFilter === "ALL" || a.jobTitle === jobFilter;
//       const matchesStage = stageFilter === "ALL" || a.stage === stageFilter;
//       const matchesSource = sourceFilter === "ALL" || a.source === sourceFilter;
//       const matchesStatus = statusFilter === "ALL" || a.status === statusFilter;
//
//       return (
//         matchesQ && matchesJob && matchesStage && matchesSource && matchesStatus
//       );
//     });
//
//     const sorters: Record<SortKey, (x: Application, y: Application) => number> =
//       {
//         candidateName: (x, y) => x.candidateName.localeCompare(y.candidateName),
//         email: (x, y) => x.email.localeCompare(y.email),
//         jobTitle: (x, y) => x.jobTitle.localeCompare(y.jobTitle),
//         stage: (x, y) => x.stage.localeCompare(y.stage),
//         status: (x, y) => x.status.localeCompare(y.status),
//         source: (x, y) => x.source.localeCompare(y.source),
//         appliedAt: (x, y) => Date.parse(x.appliedAt) - Date.parse(y.appliedAt),
//       };
//     const sign = sortAsc ? 1 : -1;
//     return [...base].sort((x, y) => sign * sorters[sortKey](x, y));
//   }, [
//     apps,
//     q,
//     jobFilter,
//     stageFilter,
//     sourceFilter,
//     statusFilter,
//     sortKey,
//     sortAsc,
//   ]);
//
//   useEffect(() => {
//     setPage(1);
//   }, [q, jobFilter, stageFilter, sourceFilter, statusFilter]);
//
//   const calcMaxPage =
//     totalPages ?? Math.max(1, Math.ceil(filtered.length / pageSize));
//   const rows = filtered.slice((page - 1) * pageSize, page * pageSize);
//
//   function onOpenDetail(a: Application) {
//     setDetailApp(a);
//     setOpenDetail(true);
//   }
//
//   async function onChangeStage(jobPostId: number, nextRaw: string) {
//     try {
//       const sum = await updateStage(jobPostId, nextRaw); // trả BackendSummary
//       // map sang Application để đồng bộ list
//       const mapped = mapSummaryToUI(sum);
//
//       // Cập nhật list
//       setApps((arr) =>
//         arr.map((a) =>
//           a.id === jobPostId
//             ? {
//                 ...a,
//                 stage: mapped.stage,
//                 status: mapped.status,
//                 appliedAt: mapped.appliedAt,
//                 resumeUrl: mapped.resumeUrl ?? a.resumeUrl,
//               }
//             : a
//         )
//       );
//
//       // Cập nhật detail
//       setDetailApp((prev) =>
//         prev && prev.id === jobPostId
//           ? {
//               ...prev,
//               stage: mapped.stage,
//               status: mapped.status,
//               appliedAt: mapped.appliedAt,
//               resumeUrl: mapped.resumeUrl ?? prev.resumeUrl,
//               timeline: [
//                 ...(prev.timeline ?? []),
//                 { time: sum.latestStageAt, text: `Stage: ${sum.latestStage}` },
//               ],
//             }
//           : prev
//       );
//
//       toast.success("Cập nhật stage thành công");
//     } catch (e) {
//       const msg = (e as Error)?.message ?? "Không thể cập nhật stage.";
//       toast.error("Lỗi cập nhật stage", { description: msg });
//     }
//   }
//
//   /* =================================== RENDER =================================== */
//
//   const sourceLabel =
//     sourceFilter === "ALL" ? "All" : sourcePretty[sourceFilter];
//   const stageLabel = stageFilter === "ALL" ? "All" : stagePretty[stageFilter];
//   const jobLabel = jobFilter === "ALL" ? "All" : jobFilter;
//
//   return (
//     <div className="p-4">
//       <div className="mx-auto max-w-[1600px] space-y-4">
//         {/* KPI Row */}
//         <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
//           <KPI
//             title="Total Applications"
//             value={apps.length}
//             icon={Users}
//             tone="from-indigo-50 dark:from-indigo-900/20"
//           />
//           <KPI
//             title="Pending Review"
//             value={
//               apps.filter((a) => a.stage === "APPLIED" || a.stage === "SCREEN")
//                 .length
//             }
//             icon={Briefcase}
//             tone="from-emerald-50 dark:from-emerald-900/20"
//           />
//           <KPI
//             title="Interviews"
//             value={apps.filter((a) => a.stage === "INTERVIEW").length}
//             icon={UserRoundCheck}
//             tone="from-amber-50 dark:from-amber-900/20"
//           />
//           <KPI
//             title="Offers / Hires"
//             value={`${apps.filter((a) => a.stage === "OFFER").length} / ${apps.filter((a) => a.stage === "HIRED").length}`}
//             icon={Sparkle}
//             tone="from-fuchsia-50 dark:from-fuchsia-900/20"
//           />
//         </div>
//
//         {/* Filters */}
//         <Card className="rounded-2xl">
//           <CardContent className="flex flex-wrap items-center gap-2 p-4">
//             <div className="relative">
//               <Search className="text-muted-foreground pointer-events-none absolute left-2 top-2.5 h-4 w-4" />
//               <Input
//                 placeholder="Search candidate / email / job…"
//                 className="w-80 pl-8"
//                 value={q}
//                 onChange={(e) => setQ(e.target.value)}
//               />
//             </div>
//
//             {/* Job */}
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="outline"
//                   className="gap-2"
//                 >
//                   <Filter className="h-4 w-4" /> Job: {jobLabel}
//                   <ChevronDown className="h-4 w-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent className="w-56">
//                 <DropdownMenuItem onClick={() => setJobFilter("ALL")}>
//                   All
//                 </DropdownMenuItem>
//                 {jobOptions.map((t) => (
//                   <DropdownMenuItem
//                     key={t}
//                     onClick={() => setJobFilter(t)}
//                   >
//                     {t}
//                   </DropdownMenuItem>
//                 ))}
//               </DropdownMenuContent>
//             </DropdownMenu>
//
//             {/* Stage */}
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="outline"
//                   className="gap-2"
//                 >
//                   Stage: {stageLabel}
//                   <ChevronDown className="h-4 w-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent className="w-48">
//                 <DropdownMenuItem onClick={() => setStageFilter("ALL")}>
//                   All
//                 </DropdownMenuItem>
//                 {stageOrder.map((s) => (
//                   <DropdownMenuItem
//                     key={s}
//                     onClick={() => setStageFilter(s)}
//                   >
//                     {stagePretty[s]}
//                   </DropdownMenuItem>
//                 ))}
//               </DropdownMenuContent>
//             </DropdownMenu>
//
//             {/* Source */}
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="outline"
//                   className="gap-2"
//                 >
//                   Source: {sourceLabel}
//                   <ChevronDown className="h-4 w-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent className="w-48">
//                 <DropdownMenuItem onClick={() => setSourceFilter("ALL")}>
//                   All
//                 </DropdownMenuItem>
//                 {(["jobBoard", "referral", "agency", "other"] as Source[]).map(
//                   (s) => (
//                     <DropdownMenuItem
//                       key={s}
//                       onClick={() => setSourceFilter(s)}
//                     >
//                       {sourcePretty[s]}
//                     </DropdownMenuItem>
//                   )
//                 )}
//               </DropdownMenuContent>
//             </DropdownMenu>
//
//             {/* Status */}
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="outline"
//                   className="gap-2"
//                 >
//                   Status: {statusFilter === "ALL" ? "All" : statusFilter}
//                   <ChevronDown className="h-4 w-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent className="w-48">
//                 <DropdownMenuItem onClick={() => setStatusFilter("ALL")}>
//                   All
//                 </DropdownMenuItem>
//                 {(["ACTIVE", "WITHDRAWN", "REJECTED", "HIRED"] as Status[]).map(
//                   (s) => (
//                     <DropdownMenuItem
//                       key={s}
//                       onClick={() => setStatusFilter(s)}
//                     >
//                       {s}
//                     </DropdownMenuItem>
//                   )
//                 )}
//               </DropdownMenuContent>
//             </DropdownMenu>
//
//             <div className="ml-auto">
//               <Button
//                 variant="outline"
//                 onClick={exportCSV}
//               >
//                 <Download className="mr-2 h-4 w-4" />
//                 Export CSV
//               </Button>
//             </div>
//           </CardContent>
//         </Card>
//
//         {/* Data Table */}
//         <Card className="rounded-2xl">
//           <CardHeader className="space-y-1">
//             <CardTitle>Applications</CardTitle>
//             <CardDescription>
//               Tất cả đơn ứng tuyển, click hàng để xem chi tiết
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             {error && (
//               <div className="mb-3 rounded-xl border bg-rose-50 p-3 text-rose-700">
//                 {error}
//               </div>
//             )}
//             <div className="overflow-hidden rounded-2xl border">
//               <table className="w-full border-collapse text-sm">
//                 <thead className="bg-muted/50">
//                   <tr>
//                     {[
//                       { key: "candidateName", label: "Candidate" },
//                       { key: "email", label: "Email" },
//                       { key: "jobTitle", label: "Job" },
//                       { key: "stage", label: "Stage" },
//                       { key: "status", label: "Status" },
//                       { key: "source", label: "Source" },
//                       { key: "appliedAt", label: "Applied At" },
//                     ].map((c) => (
//                       <th
//                         key={c.key}
//                         className="cursor-pointer select-none p-3 text-left"
//                         onClick={() => {
//                           const k = c.key as SortKey;
//                           if (sortKey === k) setSortAsc(!sortAsc);
//                           else {
//                             setSortKey(k);
//                             setSortAsc(true);
//                           }
//                         }}
//                       >
//                         <div className="inline-flex items-center gap-1">
//                           {c.label}
//                           {sortKey === (c.key as SortKey)
//                             ? sortAsc
//                               ? " ▲"
//                               : " ▼"
//                             : ""}
//                         </div>
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {loading &&
//                     Array.from({ length: 3 }).map((_, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t"
//                       >
//                         <td
//                           colSpan={8}
//                           className="text-muted-foreground p-3"
//                         >
//                           Loading…
//                         </td>
//                       </tr>
//                     ))}
//
//                   {!loading &&
//                     rows.map((a, idx) => (
//                       <tr
//                         key={a.id}
//                         onClick={() => onOpenDetail(a)}
//                         className={cn(
//                           "hover:bg-muted/40 border-t transition",
//                           idx % 2 === 1 && "bg-muted/20"
//                         )}
//                       >
//                         <td className="p-3">
//                           <div className="flex items-center gap-3">
//                             <Avatar className="h-8 w-8">
//                               <AvatarImage src="/avatars/placeholder.png" />
//                               <AvatarFallback>
//                                 {a.candidateName.slice(0, 1) || "?"}
//                               </AvatarFallback>
//                             </Avatar>
//                             <div className="font-medium">
//                               {a.candidateName || "—"}
//                             </div>
//                           </div>
//                         </td>
//                         <td className="p-3">{a.email || "—"}</td>
//                         <td className="p-3">
//                           {a.companyName
//                             ? `${a.jobTitle} — ${a.companyName}`
//                             : a.jobTitle}
//                         </td>
//                         <td className="p-3">{stagePretty[a.stage]}</td>
//                         <td className="p-3">
//                           <Badge
//                             className={`${statusColor[a.status]} border-0`}
//                           >
//                             {a.status}
//                           </Badge>
//                         </td>
//                         <td className="p-3">{sourcePretty[a.source]}</td>
//                         <td className="p-3">
//                           <TimeText iso={a.appliedAt} />
//                         </td>
//                       </tr>
//                     ))}
//
//                   {!loading && rows.length === 0 && (
//                     <tr>
//                       <td
//                         colSpan={8}
//                         className="text-muted-foreground p-8 text-center"
//                       >
//                         No applications
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//
//             {!loading && (
//               <div className="mt-3 flex items-center justify-between text-sm">
//                 <div>
//                   Showing <b>{rows.length}</b>
//                   {typeof total === "number" ? (
//                     <>
//                       {" "}
//                       of <b>{total}</b> total
//                     </>
//                   ) : null}
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     onClick={() => setPage((p) => Math.max(1, p - 1))}
//                     disabled={page === 1 || loading}
//                   >
//                     Prev
//                   </Button>
//                   <div>
//                     Page {page} / {calcMaxPage}
//                   </div>
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     onClick={() => setPage((p) => Math.min(calcMaxPage, p + 1))}
//                     disabled={page >= calcMaxPage || loading}
//                   >
//                     Next
//                   </Button>
//                 </div>
//               </div>
//             )}
//           </CardContent>
//         </Card>
//
//         {/* Drilldown Dialog (popup) */}
//         <Dialog
//           open={openDetail}
//           onOpenChange={setOpenDetail}
//         >
//           <DialogContent className="max-h-[90vh] overflow-hidden rounded-2xl p-0 sm:max-w-5xl">
//             {detailApp && (
//               <div className="grid gap-0 md:grid-cols-5">
//                 {/* LEFT */}
//                 <div className="border-r md:col-span-2">
//                   <DialogHeader className="p-4">
//                     <DialogTitle className="flex items-center gap-3">
//                       <Avatar className="h-10 w-10">
//                         <AvatarImage src="/avatars/placeholder.png" />
//                         <AvatarFallback>
//                           {detailApp.candidateName.slice(0, 1) || "?"}
//                         </AvatarFallback>
//                       </Avatar>
//                       <div>
//                         <div className="text-base font-semibold leading-tight">
//                           {detailApp.candidateName || "—"}
//                         </div>
//                         <div className="text-muted-foreground text-xs">
//                           {detailApp.jobTitle}
//                         </div>
//                       </div>
//                     </DialogTitle>
//                   </DialogHeader>
//                   <Separator />
//                   <div className="space-y-4 p-4">
//                     <InfoRow
//                       icon={Mail}
//                       label="Email"
//                       value={detailApp.email || "—"}
//                     />
//                     {detailApp.phone && (
//                       <InfoRow
//                         icon={Phone}
//                         label="Phone"
//                         value={detailApp.phone}
//                       />
//                     )}
//                     <InfoRow
//                       icon={Briefcase}
//                       label="Stage"
//                       value={stagePretty[detailApp.stage]}
//                     />
//                     <InfoRow
//                       icon={FileText}
//                       label="Resume"
//                       value={
//                         detailApp.resumeUrl ? (
//                           <div className="inline-flex items-center gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={(e) => {
//                                 e.preventDefault();
//                                 onPreviewResume(
//                                   detailApp.id,
//                                   detailApp.resumeUrl
//                                 );
//                               }}
//                             >
//                               View
//                             </Button>
//                             <Button
//                               size="sm"
//                               onClick={(e) => {
//                                 e.preventDefault();
//                                 openResumeWithAuth(detailApp.resumeUrl!);
//                               }}
//                             >
//                               Download
//                             </Button>
//                           </div>
//                         ) : (
//                           "—"
//                         )
//                       }
//                     />
//
//                     <InfoRow
//                       icon={Briefcase}
//                       label="Stage"
//                       value={
//                         <div className="inline-flex items-center gap-2">
//                           <span>{stagePretty[detailApp.stage]}</span>
//                           <DropdownMenu>
//                             <DropdownMenuTrigger asChild>
//                               <Button
//                                 size="sm"
//                                 variant="outline"
//                                 className="gap-1"
//                               >
//                                 Update
//                                 <ChevronDown className="h-4 w-4" />
//                               </Button>
//                             </DropdownMenuTrigger>
//                             <DropdownMenuContent className="w-56">
//                               {BACKEND_STAGE_OPTIONS.map((opt) => (
//                                 <DropdownMenuItem
//                                   key={opt.value}
//                                   onClick={() =>
//                                     onChangeStage(detailApp.id, opt.value)
//                                   }
//                                 >
//                                   {opt.label}
//                                 </DropdownMenuItem>
//                               ))}
//                             </DropdownMenuContent>
//                           </DropdownMenu>
//                         </div>
//                       }
//                     />
//
//                     {(detailApp.tags?.length ?? 0) > 0 && (
//                       <div className="flex flex-wrap gap-1">
//                         {(detailApp.tags ?? []).map((t) => (
//                           <Badge
//                             key={t}
//                             variant="secondary"
//                             className="gap-1"
//                           >
//                             <Tag className="h-3 w-3" /> {t}
//                           </Badge>
//                         ))}
//                       </div>
//                     )}
//                     {/* Optional local note/rating (client-only, not persisted) */}
//                     <div>
//                       <div className="mb-1 text-sm font-medium">Note</div>
//                       <Textarea
//                         defaultValue={detailApp.note ?? ""}
//                         placeholder="Add internal note…"
//                       />
//                     </div>
//                   </div>
//                 </div>
//
//                 {/* RIGHT */}
//                 <div className="md:col-span-3">
//                   <div className="p-4">
//                     <div className="mb-2 text-sm font-medium">Timeline</div>
//                     <ScrollArea className="h-[260px] rounded-xl border p-3">
//                       <div className="space-y-3">
//                         {detailApp.timeline.map((t, i) => (
//                           <motion.div
//                             key={`${t.time}-${i}`}
//                             initial={{ opacity: 0, y: 6 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: i * 0.03 }}
//                             className="rounded-lg border p-2"
//                           >
//                             <div className="text-muted-foreground text-xs">
//                               <TimeText iso={t.time} />
//                             </div>
//                             <div className="text-sm">{t.text}</div>
//                           </motion.div>
//                         ))}
//                         {detailApp.timeline.length === 0 && (
//                           <div className="text-muted-foreground text-sm">
//                             No timeline
//                           </div>
//                         )}
//                       </div>
//                     </ScrollArea>
//
//                     <div className="mt-4">
//                       <Card className="rounded-xl">
//                         <CardHeader className="py-3">
//                           <CardTitle className="text-base">Meta</CardTitle>
//                           <CardDescription>Source & status</CardDescription>
//                         </CardHeader>
//                         <CardContent className="space-y-2 text-sm">
//                           {detailApp.companyName && (
//                             <div className="flex items-center justify-between">
//                               <span>Company</span>
//                               <Badge variant="outline">
//                                 {detailApp.companyName}
//                               </Badge>
//                             </div>
//                           )}
//                           <div className="flex items-center justify-between">
//                             <span>Status</span>
//                             <Badge
//                               className={`${statusColor[detailApp.status]} border-0`}
//                             >
//                               {detailApp.status}
//                             </Badge>
//                           </div>
//                           <div className="flex items-center justify-between">
//                             <span>Applied at</span>
//                             <span>
//                               <TimeText iso={detailApp.appliedAt} />
//                             </span>
//                           </div>
//                         </CardContent>
//                       </Card>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </DialogContent>
//         </Dialog>
//         {/* Preview Dialog */}
//         <Dialog
//           open={previewOpen}
//           onOpenChange={(v) => {
//             if (!v) {
//               revokeBlobUrl(previewUrl);
//               setPreviewUrl(null);
//               setPreviewMime(null);
//               setPreviewFull(false);
//             }
//             setPreviewOpen(v);
//           }}
//         >
//           <DialogContent
//             className={`overflow-hidden p-0 ${
//               previewFull
//                 ? "h-[96vh] w-screen max-w-none sm:rounded-none" // Fullscreen-ish
//                 : "h-[90vh] w-[98vw] rounded-2xl sm:max-w-[95vw] lg:max-w-[85vw]" // Large modal
//             }`}
//           >
//             <div className="flex h-full flex-col">
//               <DialogHeader className="flex items-center justify-between gap-2 border-b p-4">
//                 <DialogTitle>{previewName || "Resume preview"}</DialogTitle>
//
//                 {/* Nút toggle fullscreen */}
//                 <button
//                   type="button"
//                   onClick={() => setPreviewFull((x) => !x)}
//                   className="hover:bg-muted inline-flex h-9 w-9 items-center justify-center rounded-md"
//                   aria-label={
//                     previewFull ? "Thoát toàn màn hình" : "Toàn màn hình"
//                   }
//                 >
//                   {previewFull ? (
//                     <Minimize2 className="h-4 w-4" />
//                   ) : (
//                     <Maximize2 className="h-4 w-4" />
//                   )}
//                 </button>
//               </DialogHeader>
//
//               {/* Khu vực viewer chiếm hết còn lại */}
//               <div className="flex-1">
//                 {previewUrl && (previewMime?.includes("pdf") ?? false) ? (
//                   // Ưu tiên PDF viewer của trình duyệt
//                   <object
//                     data={previewUrl}
//                     type={previewMime || "application/pdf"}
//                     className="h-full w-full"
//                   >
//                     <iframe
//                       src={previewUrl}
//                       className="h-full w-full"
//                     />
//                   </object>
//                 ) : previewUrl ? (
//                   // Không phải PDF -> hiển thị link để mở tab mới
//                   <div className="flex h-full items-center justify-center p-6 text-sm">
//                     File không xem được inline.{" "}
//                     <a
//                       className="ml-1 underline"
//                       href={previewUrl}
//                       target="_blank"
//                       rel="noreferrer"
//                     >
//                       Mở tab mới
//                     </a>
//                   </div>
//                 ) : (
//                   <div className="flex h-full items-center justify-center p-6 text-sm">
//                     Đang tải…
//                   </div>
//                 )}
//               </div>
//             </div>
//           </DialogContent>
//         </Dialog>
//       </div>
//     </div>
//   );
// }

import ApplicationsAdmin from "@/components/admins/applications/ApplicationAdminPage";
import { redirect } from "next/navigation";
import TopNav from "@/components/admins/home/TopNav";
import * as React from "react";

const AdminApplicationPage = ({
  searchParams,
}: {
  searchParams: { companyId?: string; companyName?: string };
}) => {
  const companyId = searchParams.companyId;
  const companyName = searchParams.companyName ?? "";

  // Không có companyId => bắt buộc qua chọn công ty (server-side)
  if (!companyId) {
    redirect("/admin/applications/select-company");
  }
  return (
    <>
      <TopNav />
      <ApplicationsAdmin />
    </>
  );
};

export default AdminApplicationPage;
