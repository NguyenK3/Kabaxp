// // "use client";
// //
// // import * as React from "react";
// // import { useMemo, useState } from "react";
// //
// // import {
// //   Card,
// //   CardContent,
// //   CardDescription,
// //   CardHeader,
// //   CardTitle,
// // } from "@/components/ui/card";
// // // shadcn
// // import { Button } from "@/components/ui/button";
// // import { Badge } from "@/components/ui/badge";
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// //
// // // icons
// // import { Plus, GitBranch, BarChart3 } from "lucide-react";
// //
// // import {
// //   ResponsiveContainer,
// //   AreaChart,
// //   Area,
// //   CartesianGrid,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   BarChart,
// //   Bar,
// //   PieChart,
// //   Pie,
// //   Cell,
// //   Line,
// // } from "recharts";
// // import {
// //   activityFeed,
// //   Approval,
// //   Candidate,
// //   initialApprovals,
// //   initialCandidates,
// //   initialJobs,
// //   initialTeam,
// //   Job,
// //   newId,
// //   performanceDaily,
// //   pipelinePie,
// //   sourceBar,
// //   Stage,
// //   TeamMember,
// // } from "@/components/admins/jobs/types";
// // import {
// //   currencySymbol,
// //   jobStatusColor,
// //   useClientMounted,
// // } from "@/components/admins/jobs/utils";
// // import { CandidatesTable } from "@/components/admins/jobs/CandidatesTable";
// // import { TeamApprovals } from "@/components/admins/jobs/TeamApprovals";
// // import { FilterBar, KPIGrid } from "@/components/admins/jobs/SubComponents";
// // import { JobSidebar } from "@/components/admins/jobs/SideBar";
// // import { JobSettings } from "@/components/admins/jobs/Job SettingsForm";
// // import { JDEditor } from "@/components/admins/jobs/JDEditor";
// // import { PipelineKanban } from "@/components/admins/jobs/Pipeline";
// //
// // /* ============================= PAGE ============================= */
// //
// // export default function JobsPage() {
// //   const [jobs, setJobs] = useState<Job[]>(initialJobs);
// //   const [cands, setCands] = useState<Candidate[]>(initialCandidates);
// //   const [team, setTeam] = useState<TeamMember[]>(initialTeam);
// //   const [approvals, setApprovals] = useState<Approval[]>(initialApprovals);
// //   const [selectedJobId, setSelectedJobId] = useState<number>(initialJobs[0].id);
// //
// //   const selectedJob = jobs.find((j) => j.id === selectedJobId)!;
// //   const candidatesByJob = useMemo(
// //     () => cands.filter((c) => c.jobId === selectedJobId),
// //     [cands, selectedJobId]
// //   );
// //   const mounted = useClientMounted();
// //
// //   const nowISO = () => new Date().toISOString();
// //
// //   function createJob(data: Partial<Job>) {
// //     const j: Job = {
// //       id: newId(),
// //       title: data.title ?? "New Job",
// //       department: data.department ?? "",
// //       location: data.location ?? "",
// //       salaryFrom: data.salaryFrom ?? null,
// //       salaryTo: data.salaryTo ?? null,
// //       currency: data.currency ?? "USD",
// //       status: data.status ?? "OPEN",
// //       recruiterId: data.recruiterId ?? 2,
// //       hiringManagerId: data.hiringManagerId ?? 3,
// //       jdHtml: data.jdHtml ?? "<p>Write job description...</p>",
// //       createdAt: nowISO(),
// //       updatedAt: nowISO(),
// //     };
// //     setJobs((arr) => [j, ...arr]);
// //     setSelectedJobId(j.id);
// //   }
// //
// //   function updateJob(idJob: number, patch: Partial<Job>) {
// //     setJobs((arr) =>
// //       arr.map((j) =>
// //         j.id === idJob ? { ...j, ...patch, updatedAt: nowISO() } : j
// //       )
// //     );
// //   }
// //
// //   function deleteJob(idJob: number) {
// //     setJobs((arr) => arr.filter((j) => j.id !== idJob));
// //     setCands((arr) => arr.filter((c) => c.jobId !== idJob));
// //     setTeam((arr) => arr.filter((t) => t.jobId !== idJob));
// //     setApprovals((arr) => arr.filter((a) => a.jobId !== idJob));
// //     const next = jobs.find((j) => j.id !== idJob)?.id;
// //     if (next) setSelectedJobId(next);
// //   }
// //
// //   function moveCandidate(idCand: number, toStage: Stage) {
// //     setCands((arr) =>
// //       arr.map((c) => (c.id === idCand ? { ...c, stage: toStage } : c))
// //     );
// //   }
// //
// //   function addCandidate(jobId: number, name: string, email: string) {
// //     setCands((arr) => [
// //       {
// //         id: newId(),
// //         jobId,
// //         name,
// //         email,
// //         source: "jobBoard",
// //         stage: "APPLIED",
// //         rating: 3,
// //       },
// //       ...arr,
// //     ]);
// //   }
// //
// //   function addTeamMember(
// //     jobId: number,
// //     userId: number,
// //     role: TeamMember["role"]
// //   ) {
// //     setTeam((arr) => [{ jobId, userId, role }, ...arr]);
// //   }
// //
// //   function setApproval(
// //     jobId: number,
// //     approverId: number,
// //     status: Approval["status"]
// //   ) {
// //     setApprovals((arr) => {
// //       const ex = arr.find(
// //         (a) => a.jobId === jobId && a.approverId === approverId
// //       );
// //       if (ex)
// //         return arr.map((a) =>
// //           a === ex
// //             ? { ...a, status, date: new Date().toISOString().slice(0, 10) }
// //             : a
// //         );
// //       return [
// //         {
// //           id: newId(),
// //           jobId,
// //           approverId,
// //           status,
// //           date: new Date().toISOString().slice(0, 10),
// //         },
// //         ...arr,
// //       ];
// //     });
// //   }
// //
// //   return (
// //     <div className="p-4">
// //       <div className="mx-auto grid max-w-[1600px] gap-4 xl:grid-cols-12">
// //         {/* LEFT: sidebar */}
// //         <div className="xl:col-span-3">
// //           <JobSidebar
// //             jobs={jobs}
// //             selectedId={selectedJobId}
// //             onSelect={setSelectedJobId}
// //             onCreate={createJob}
// //             onEdit={(j) => updateJob(j.id, j)}
// //             onDelete={deleteJob}
// //           />
// //         </div>
// //
// //         {/* RIGHT */}
// //         <div className="space-y-4 xl:col-span-9">
// //           <KPIGrid />
// //           <FilterBar onCreate={() => {}} />
// //
// //           <Card className="rounded-2xl">
// //             <CardHeader className="flex-row items-start justify-between space-y-0">
// //               <div>
// //                 <CardTitle className="text-xl">{selectedJob.title}</CardTitle>
// //                 <CardDescription>
// //                   {selectedJob.department} • {selectedJob.location} •{" "}
// //                   {selectedJob.salaryFrom
// //                     ? `${currencySymbol(selectedJob.currency)}${selectedJob.salaryFrom}-${selectedJob.salaryTo}`
// //                     : "Salary: TBD"}
// //                 </CardDescription>
// //               </div>
// //               <div className="flex items-center gap-2">
// //                 <Badge
// //                   className={`${jobStatusColor[selectedJob.status]} border-0`}
// //                 >
// //                   {selectedJob.status}
// //                 </Badge>
// //                 <Button
// //                   variant="outline"
// //                   size="sm"
// //                   onClick={() =>
// //                     updateJob(selectedJobId, {
// //                       status: selectedJob.status === "OPEN" ? "PAUSED" : "OPEN",
// //                     })
// //                   }
// //                 >
// //                   {selectedJob.status === "OPEN" ? "Pause" : "Reopen"}
// //                 </Button>
// //               </div>
// //             </CardHeader>
// //
// //             <CardContent>
// //               <Tabs
// //                 defaultValue="overview"
// //                 className="w-full"
// //               >
// //                 <TabsList className="mb-4 grid w-full grid-cols-6">
// //                   <TabsTrigger value="overview">Overview</TabsTrigger>
// //                   <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
// //                   <TabsTrigger value="candidates">Candidates</TabsTrigger>
// //                   <TabsTrigger value="team">Team & Approvals</TabsTrigger>
// //                   <TabsTrigger value="jd">JD Editor</TabsTrigger>
// //                   <TabsTrigger value="settings">Settings</TabsTrigger>
// //                 </TabsList>
// //
// //                 {/* OVERVIEW */}
// //                 <TabsContent value="overview">
// //                   <div className="grid gap-4 lg:grid-cols-12">
// //                     <Card className="rounded-2xl lg:col-span-8">
// //                       <CardHeader className="flex-row items-center justify-between space-y-0">
// //                         <div>
// //                           <CardTitle>Recruiting Performance</CardTitle>
// //                           <CardDescription>
// //                             Applications → Screens → Interviews → Offers
// //                           </CardDescription>
// //                         </div>
// //                         <Badge
// //                           variant="outline"
// //                           className="gap-1"
// //                         >
// //                           <BarChart3 className="h-4 w-4" /> Weekly
// //                         </Badge>
// //                       </CardHeader>
// //                       <CardContent className="h-[300px]">
// //                         {mounted ? (
// //                           <ResponsiveContainer
// //                             width="100%"
// //                             height="100%"
// //                           >
// //                             <AreaChart data={performanceDaily}>
// //                               <defs>
// //                                 <linearGradient
// //                                   id="apps"
// //                                   x1="0"
// //                                   y1="0"
// //                                   x2="0"
// //                                   y2="1"
// //                                 >
// //                                   <stop
// //                                     offset="5%"
// //                                     stopOpacity={0.6}
// //                                   />
// //                                   <stop
// //                                     offset="95%"
// //                                     stopOpacity={0}
// //                                   />
// //                                 </linearGradient>
// //                               </defs>
// //                               <CartesianGrid strokeDasharray="3 3" />
// //                               <XAxis dataKey="d" />
// //                               <YAxis allowDecimals={false} />
// //                               <Tooltip />
// //                               <Area
// //                                 type="monotone"
// //                                 dataKey="apps"
// //                                 strokeWidth={2}
// //                                 stroke="currentColor"
// //                                 fillOpacity={0.15}
// //                                 fill="url(#apps)"
// //                               />
// //                               <Line
// //                                 type="monotone"
// //                                 dataKey="screen"
// //                                 strokeWidth={2}
// //                               />
// //                               <Line
// //                                 type="monotone"
// //                                 dataKey="iv"
// //                                 strokeWidth={2}
// //                               />
// //                               <Line
// //                                 type="monotone"
// //                                 dataKey="offer"
// //                                 strokeWidth={2}
// //                               />
// //                             </AreaChart>
// //                           </ResponsiveContainer>
// //                         ) : (
// //                           <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
// //                         )}
// //                       </CardContent>
// //                     </Card>
// //
// //                     <div className="space-y-4 lg:col-span-4">
// //                       <Card className="rounded-2xl">
// //                         <CardHeader className="space-y-1">
// //                           <CardTitle>Pipeline Conversion</CardTitle>
// //                           <CardDescription>Applied → Hired</CardDescription>
// //                         </CardHeader>
// //                         <CardContent className="h-[220px]">
// //                           {mounted ? (
// //                             <ResponsiveContainer
// //                               width="100%"
// //                               height="100%"
// //                             >
// //                               <PieChart>
// //                                 <Pie
// //                                   data={pipelinePie}
// //                                   dataKey="value"
// //                                   nameKey="name"
// //                                   innerRadius={55}
// //                                   outerRadius={80}
// //                                 >
// //                                   {pipelinePie.map((_, idx) => (
// //                                     <Cell key={idx} />
// //                                   ))}
// //                                 </Pie>
// //                                 <Tooltip />
// //                               </PieChart>
// //                             </ResponsiveContainer>
// //                           ) : (
// //                             <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
// //                           )}
// //                         </CardContent>
// //                       </Card>
// //
// //                       <Card className="rounded-2xl">
// //                         <CardHeader className="space-y-1">
// //                           <CardTitle>Source Performance</CardTitle>
// //                           <CardDescription>
// //                             Top sources by candidates
// //                           </CardDescription>
// //                         </CardHeader>
// //                         <CardContent className="h-[220px]">
// //                           {mounted ? (
// //                             <ResponsiveContainer
// //                               width="100%"
// //                               height="100%"
// //                             >
// //                               <BarChart data={sourceBar}>
// //                                 <CartesianGrid strokeDasharray="3 3" />
// //                                 <XAxis dataKey="name" />
// //                                 <YAxis allowDecimals={false} />
// //                                 <Tooltip />
// //                                 <Bar dataKey="count" />
// //                               </BarChart>
// //                             </ResponsiveContainer>
// //                           ) : (
// //                             <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
// //                           )}
// //                         </CardContent>
// //                       </Card>
// //                     </div>
// //                   </div>
// //
// //                   <div className="mt-4 grid gap-4 lg:grid-cols-12">
// //                     <Card className="rounded-2xl lg:col-span-4">
// //                       <CardHeader className="flex-row items-center justify-between space-y-0">
// //                         <CardTitle>Activity</CardTitle>
// //                         <Badge
// //                           variant="outline"
// //                           className="gap-1"
// //                         >
// //                           <GitBranch className="h-4 w-4" /> Live
// //                         </Badge>
// //                       </CardHeader>
// //                       <CardContent>
// //                         <div className="space-y-3">
// //                           {activityFeed.map((a) => (
// //                             <div
// //                               key={a.id}
// //                               className="flex items-start gap-3 rounded-xl border p-3"
// //                             >
// //                               <a.icon className="text-muted-foreground mt-0.5 h-4 w-4" />
// //                               <div className="text-sm">
// //                                 <div className="font-medium">{a.text}</div>
// //                                 <div className="text-muted-foreground text-xs">
// //                                   {a.meta}
// //                                 </div>
// //                               </div>
// //                             </div>
// //                           ))}
// //                         </div>
// //                       </CardContent>
// //                     </Card>
// //
// //                     <Card className="rounded-2xl lg:col-span-8">
// //                       <CardHeader className="flex-row items-center justify-between space-y-0">
// //                         <div>
// //                           <CardTitle>Jobs (All)</CardTitle>
// //                           <CardDescription>
// //                             Quick view of jobs metadata
// //                           </CardDescription>
// //                         </div>
// //                         <Button size="sm">
// //                           <Plus className="mr-1.5 h-4 w-4" />
// //                           New
// //                         </Button>
// //                       </CardHeader>
// //                       <CardContent>
// //                         <div className="overflow-hidden rounded-2xl border">
// //                           <table className="w-full border-collapse text-sm">
// //                             <thead className="bg-muted/50">
// //                               <tr>
// //                                 <th className="p-3 text-left">Title</th>
// //                                 <th className="p-3 text-left">Dept</th>
// //                                 <th className="p-3 text-left">Location</th>
// //                                 <th className="p-3 text-left">Salary</th>
// //                                 <th className="p-3 text-left">Status</th>
// //                               </tr>
// //                             </thead>
// //                             <tbody>
// //                               {initialJobs.map((j) => (
// //                                 <tr
// //                                   key={j.id}
// //                                   className="border-t"
// //                                 >
// //                                   <td className="p-3">{j.title}</td>
// //                                   <td className="p-3">{j.department}</td>
// //                                   <td className="p-3">{j.location}</td>
// //                                   <td className="p-3">
// //                                     {j.salaryFrom
// //                                       ? `${currencySymbol(j.currency)}${j.salaryFrom}-${j.salaryTo}`
// //                                       : "TBD"}
// //                                   </td>
// //                                   <td className="p-3">
// //                                     <Badge
// //                                       className={`${jobStatusColor[j.status]} border-0`}
// //                                     >
// //                                       {j.status}
// //                                     </Badge>
// //                                   </td>
// //                                 </tr>
// //                               ))}
// //                             </tbody>
// //                           </table>
// //                         </div>
// //                       </CardContent>
// //                     </Card>
// //                   </div>
// //                 </TabsContent>
// //
// //                 {/* PIPELINE (only this UI changed to match your image) */}
// //                 <TabsContent value="pipeline">
// //                   <PipelineKanban
// //                     candidates={candidatesByJob}
// //                     onMove={moveCandidate}
// //                   />
// //                 </TabsContent>
// //
// //                 {/* CANDIDATES */}
// //                 <TabsContent value="candidates">
// //                   <CandidatesTable
// //                     rows={candidatesByJob}
// //                     onAdd={(name, email) =>
// //                       addCandidate(selectedJobId, name, email)
// //                     }
// //                   />
// //                 </TabsContent>
// //
// //                 {/* TEAM & APPROVALS */}
// //                 <TabsContent value="team">
// //                   <TeamApprovals
// //                     job={selectedJob}
// //                     team={team.filter((t) => t.jobId === selectedJobId)}
// //                     onAdd={(uid, role) =>
// //                       addTeamMember(selectedJobId, uid, role)
// //                     }
// //                     approvals={approvals.filter(
// //                       (a) => a.jobId === selectedJobId
// //                     )}
// //                     onSet={(uid, st) => setApproval(selectedJobId, uid, st)}
// //                   />
// //                 </TabsContent>
// //
// //                 {/* JD EDITOR */}
// //                 <TabsContent value="jd">
// //                   <JDEditor
// //                     html={selectedJob.jdHtml ?? ""}
// //                     onChange={(html) =>
// //                       updateJob(selectedJobId, { jdHtml: html })
// //                     }
// //                   />
// //                 </TabsContent>
// //
// //                 {/* SETTINGS */}
// //                 <TabsContent value="settings">
// //                   <JobSettings
// //                     job={selectedJob}
// //                     onUpdate={(p) => updateJob(selectedJobId, p)}
// //                   />
// //                 </TabsContent>
// //               </Tabs>
// //             </CardContent>
// //           </Card>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
//
// "use client";
//
// import * as React from "react";
// import { useEffect, useMemo, useState } from "react";
//
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// // shadcn
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
//
// // icons
// import { Plus, GitBranch, BarChart3 } from "lucide-react";
//
// import {
//   ResponsiveContainer,
//   AreaChart,
//   Area,
//   CartesianGrid,
//   XAxis,
//   YAxis,
//   Tooltip,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   Line,
// } from "recharts";
// import {
//   activityFeed,
//   Approval,
//   Candidate,
//   initialApprovals,
//   initialCandidates,
//   initialTeam,
//   Job,
//   newId,
//   performanceDaily,
//   pipelinePie,
//   sourceBar,
//   Stage,
//   TeamMember,
// } from "@/components/admins/jobs/types";
// import {
//   currencySymbol,
//   jobStatusColor,
//   useClientMounted,
// } from "@/components/admins/jobs/utils";
// import { CandidatesTable } from "@/components/admins/jobs/CandidatesTable";
// import { TeamApprovals } from "@/components/admins/jobs/TeamApprovals";
// import { FilterBar, KPIGrid } from "@/components/admins/jobs/SubComponents";
// import { JobSidebar } from "@/components/admins/jobs/SideBar";
// import {
//   CreateJobFormData,
//   JobExtras,
//   JobSettings,
// } from "@/components/admins/jobs/Job SettingsForm";
// import { PipelineKanban } from "@/components/admins/jobs/Pipeline";
// import {
//   BenefitFormItem,
//   checkCompanyEligibility,
//   CreateFullJobInput,
//   createJobFull,
//   deleteJobApi,
//   getJobDetail,
//   isEmployee,
//   isEmployeeWithToken,
//   searchJobs,
//   Subtitle,
//   updateJobFull,
// } from "@/components/admins/jobs/jobsApi";
// import { toast } from "sonner";
// import PlanGate from "@/components/admins/jobs/PlanGate";
// import { useRouter, useSearchParams } from "next/navigation";
//
// function mapToJob(j: any): Job {
//   return {
//     id: j.id,
//     title: j.title,
//     department: j.department ?? "",
//     location: j.location ?? "",
//     salaryFrom: j.salaryFrom ?? null,
//     salaryTo: j.salaryTo ?? null,
//     currency: j.currency ?? "USD",
//     status: (j.status ?? "OPEN") as Job["status"],
//     recruiterId: j.recruiterId ?? 2,
//     hiringManagerId: j.hiringManagerId ?? 3,
//     jdHtml: j.jdHtml ?? "<p>Write job description...</p>",
//     createdAt: j.createdAt ?? new Date().toISOString(),
//     updatedAt: j.updatedAt ?? new Date().toISOString(),
//   } as Job;
// }
//
// function subtitleToJson(s: any) {
//   if (!s) return undefined;
//   if (s.kind === "array") return s.items;
//   if (s.kind === "object") {
//     const o: any = {};
//     for (const e of s.entries ?? []) {
//       if (!e?.key) continue;
//       if (e.type === "number") o[e.key] = Number(e.value || 0);
//       else if (e.type === "boolean")
//         o[e.key] = String(e.value).toLowerCase() === "true";
//       else o[e.key] = e.value ?? "";
//     }
//     return o;
//   }
//   if (s.kind === "raw") {
//     try {
//       return JSON.parse(s.json || "{}");
//     } catch {
//       return undefined;
//     }
//   }
//   return undefined;
// }
//
// function benefitsToPayload(items?: any[]) {
//   return (
//     (items ?? [])
//       // ✅ bỏ item rỗng (code trống) để không bắn rác lên BE
//       .filter((b) => !(b.mode === "create" && !String(b.code || "").trim()))
//       .map((b) =>
//         b.mode === "existing"
//           ? { benefitId: b.benefitId }
//           : {
//               create: {
//                 code: String(b.code || "").trim(),
//                 ...(b.titleBenefits ? { titleBenefits: b.titleBenefits } : {}),
//                 ...(b.icon ? { icon: b.icon } : {}),
//                 ...(b.subtitle
//                   ? { subtitleBenefit: subtitleToJson(b.subtitle) }
//                   : {}),
//               },
//             }
//       )
//   );
// }
//
// // ===== Helpers (đặt trên cùng file SubscriptionDashboardPage.tsx, trước component) =====
// const isCurrency = (v: unknown): v is Job["currency"] =>
//   v === "USD" || v === "VND";
// const isStatus = (v: unknown): v is Job["status"] =>
//   v === "OPEN" || v === "PAUSED" || v === "CLOSED";
// const toCsv = (v: unknown) =>
//   Array.isArray(v) ? v.map(String).join(", ") : typeof v === "string" ? v : "";
// const toStrArr = (v: unknown): string[] =>
//   Array.isArray(v) ? v.map(String) : [];
// const toNumOr = (v: unknown, def?: number | null) =>
//   typeof v === "number" && Number.isFinite(v) ? v : def;
//
// // API UI shape ta nhận được (cho phép field mở rộng)
// type UiShape = Partial<Job> & Partial<JobExtras> & Record<string, unknown>;
//
// // Chuẩn hoá dữ liệu UI về đúng kiểu để merge vào Job
// function normalizeUiForMerge(
//   ui: UiShape,
//   base: Job
// ): Partial<Job> & Partial<JobExtras> {
//   return {
//     // --- Job "cứng" (giữ đúng kiểu) ---
//     title: ui.title,
//     department:
//       typeof ui.department === "string" ? ui.department : base.department,
//     location: ui.location,
//     salaryFrom: toNumOr(ui.salaryFrom, base.salaryFrom ?? null),
//     salaryTo: toNumOr(ui.salaryTo, base.salaryTo ?? null),
//     currency: isCurrency(ui.currency) ? ui.currency : base.currency,
//     status: isStatus(ui.status) ? ui.status : base.status,
//     recruiterId:
//       typeof ui.recruiterId === "number" ? ui.recruiterId : base.recruiterId,
//     hiringManagerId:
//       typeof ui.hiringManagerId === "number"
//         ? ui.hiringManagerId
//         : base.hiringManagerId,
//     jdHtml: typeof ui.jdHtml === "string" ? ui.jdHtml : base.jdHtml,
//
//     // --- Extras (phục vụ JobSettings) ---
//     typeJob: typeof ui.typeJob === "string" ? ui.typeJob : undefined,
//     domain: typeof ui.domain === "string" ? ui.domain : undefined,
//     skills: toCsv(ui.skills),
//
//     scheduleWorkDays: toStrArr(
//       ui.scheduleWorkDays ?? (ui as any).schedule?.workDays
//     ),
//     scheduleWeeklyHours:
//       typeof ui.scheduleWeeklyHours === "number"
//         ? ui.scheduleWeeklyHours
//         : typeof (ui as any).schedule?.weeklyHours === "number"
//           ? (ui as any).schedule.weeklyHours
//           : 40,
//
//     shiftHours: typeof ui.shiftHours === "string" ? ui.shiftHours : "",
//     shiftDates: toStrArr(ui.shiftDates),
//     startedDate: typeof ui.startedDate === "string" ? ui.startedDate : "",
//     expiredDate: typeof ui.expiredDate === "string" ? ui.expiredDate : "",
//
//     summaryJob: typeof ui.summaryJob === "string" ? ui.summaryJob : "",
//     describeJob: typeof ui.describeJob === "string" ? ui.describeJob : "",
//     requirementMandatory:
//       typeof ui.requirementMandatory === "string"
//         ? ui.requirementMandatory
//         : "",
//     primitiveSkills:
//       typeof ui.primitiveSkills === "string" ? ui.primitiveSkills : "",
//
//     experienceYearsMin:
//       typeof ui.experienceYearsMin === "number"
//         ? ui.experienceYearsMin
//         : undefined,
//     experienceYearsMax:
//       typeof ui.experienceYearsMax === "number"
//         ? ui.experienceYearsMax
//         : undefined,
//     numberOfHires:
//       typeof ui.numberOfHires === "number" ? ui.numberOfHires : undefined,
//
//     companyId: typeof ui.companyId === "number" ? ui.companyId : undefined,
//     postedDate: typeof ui.postedDate === "string" ? ui.postedDate : "",
//     validUntil: typeof ui.validUntil === "string" ? ui.validUntil : "",
//
//     benefits: Array.isArray(ui.benefits) ? (ui.benefits as any[]) : undefined,
//   };
// }
//
// /* ============================= PAGE ============================= */
//
// export default function JobsPage({
//   companyId: companyIdFromServer,
//   companyName: companyNameFromServer,
// }: {
//   companyId: number;
//   companyName: string;
// }) {
//   // Jobs come from backend
//   const [jobs, setJobs] = useState<(Job & Partial<JobExtras>)[]>([]);
//   const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // NEW
//
//   // Local demo states kept as-is
//   const [cands, setCands] = useState<Candidate[]>(initialCandidates);
//   const [team, setTeam] = useState<TeamMember[]>(initialTeam);
//   const [approvals, setApprovals] = useState<Approval[]>(initialApprovals);
//
//   const selectedJob = useMemo(
//     () => jobs.find((j) => j.id === selectedJobId) ?? null,
//     [jobs, selectedJobId]
//   );
//   const mounted = useClientMounted();
//   const [companyId, setCompanyId] = useState<number | null>(
//     companyIdFromServer
//   );
//   const [companyName, setCompanyName] = useState<string>(companyNameFromServer);
//   const [eligibility, setEligibility] = useState<{
//     loading: boolean;
//     ok: boolean;
//     postsRemaining: number | null;
//   }>({
//     loading: false,
//     ok: true,
//     postsRemaining: null,
//   });
//   const [submitting, setSubmitting] = useState(false);
//
//   // Boot company từ URL hoặc localStorage
//   const searchParams = useSearchParams();
//   const router = useRouter();
//
//   useEffect(() => {
//     const idFromUrl = searchParams.get("companyId");
//     const nameFromUrl = searchParams.get("companyName");
//
//     if (idFromUrl) {
//       setCompanyId(Number(idFromUrl));
//       if (nameFromUrl) setCompanyName(decodeURIComponent(nameFromUrl));
//       // (tùy bạn) nếu vẫn muốn lưu phục vụ lần REFRESH trong chính session:
//       // localStorage.setItem("companyId", idFromUrl);
//       // if (nameFromUrl) localStorage.setItem("companyName", decodeURIComponent(nameFromUrl));
//       return;
//     }
//
//     // ❗ Không có companyId trên URL -> luôn đưa về màn chọn công ty
//     router.replace("/admin/jobs/select-company");
//   }, [router, searchParams]);
//
//   useEffect(() => {
//     const idFromUrl = searchParams.get("companyId");
//     const nameFromUrl = searchParams.get("companyName");
//     if (idFromUrl) {
//       setCompanyId(Number(idFromUrl));
//       if (nameFromUrl) setCompanyName(decodeURIComponent(nameFromUrl));
//       // lưu lại để lần sau vào thẳng
//       localStorage.setItem("companyId", idFromUrl);
//       if (nameFromUrl)
//         localStorage.setItem("companyName", decodeURIComponent(nameFromUrl));
//     } else {
//       // không có trong URL -> thử localStorage
//       const idLS = localStorage.getItem("companyId");
//       const nameLS = localStorage.getItem("companyName");
//       if (idLS) {
//         setCompanyId(Number(idLS));
//         setCompanyName(nameLS || "");
//       } else {
//         // chưa chọn công ty -> đưa về gate
//         router.replace("/admin/jobs/select-company");
//       }
//     }
//   }, [router, searchParams]);
//
//   useEffect(() => {
//     if (!companyId) return;
//     let cancelled = false;
//     (async () => {
//       const ok = await isEmployeeWithToken(companyId);
//       if (cancelled) return;
//       if (!ok) {
//         toast.error("Bạn không có quyền với công ty này.");
//         router.replace("/admin/jobs/select-company");
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [companyId, router]);
//
//   // Khi user đổi company → pre-check
//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       if (!companyId) return;
//       setEligibility((s) => ({ ...s, loading: true }));
//       const rs = await checkCompanyEligibility(companyId);
//       if (!cancelled) {
//         setEligibility({
//           loading: false,
//           ok: rs.ok,
//           postsRemaining: rs.postsRemaining,
//         });
//         if (!rs.ok) {
//           toast.warning(
//             "Gói của công ty chưa sẵn sàng đăng tuyển. Vui lòng mua/gia hạn."
//           );
//         }
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [companyId]);
//
//   // Submit tạo Job
//   async function handleCreateJob(payload: any) {
//     if (!companyId) {
//       toast.error("Vui lòng chọn công ty trước khi đăng tuyển.");
//       return;
//     }
//     if (!eligibility.ok) {
//       toast.info("Bạn cần mua/gia hạn gói trước khi đăng tuyển.");
//       return;
//     }
//
//     try {
//       setSubmitting(true);
//       const data = await createJobFull({ ...payload, companyId });
//       toast.success("Tạo job thành công!");
//       // TODO: điều hướng sang trang chi tiết job
//     } catch (e: any) {
//       if (e?.code === 403) {
//         // Đúng thông điệp từ backend
//         const msg = e?.message ?? "Gói đã hết hạn hoặc chưa kích hoạt.";
//         toast.error(msg);
//         // gợi ý: bật PlanGate (nếu bạn muốn mở dialog ngay ở đây,
//         // có thể dùng một state nâng lên hoặc bắn sự kiện để mở CheckoutLauncher)
//       } else {
//         toast.error(e?.message ?? "Lỗi không xác định khi tạo job.");
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   }
//
//   // ===== Helpers =====
//   const nowISO = () => new Date().toISOString();
//   const toJob = React.useCallback(mapToJob, []);
//   // ===== Load list on mount =====
//   useEffect(() => {
//     (async () => {
//       try {
//         const params = new URLSearchParams({
//           ...(companyId != null ? { companyId: String(companyId) } : {}),
//           onlyOpen: "true",
//           sort: "newest",
//           limit: "50",
//           page: "1",
//         });
//         const list = (await searchJobs(params)).map(toJob);
//         setJobs(list);
//         setSelectedJobId(list[0]?.id ?? null);
//       } catch (e) {
//         console.error(e);
//       }
//     })();
//   }, [toJob]);
//
//   // ===== Load detail when selecting a job (to get JD/company/status freshness) =====
//   useEffect(() => {
//     if (!selectedJobId) return;
//     (async () => {
//       try {
//         const { ui } = await getJobDetail(selectedJobId, {
//           include: {
//             descriptions: true,
//             posts: true,
//             company: true,
//             benefits: true,
//           },
//         });
//         // Giữ nguyên extras từ ui
//         // ... trong useEffect(() => { if (!selectedJobId) return; (async () => { ... })(); }, [selectedJobId])
//         setJobs((prev) =>
//           prev.map((j) =>
//             j.id === ui.id
//               ? ((): Job & Partial<JobExtras> => {
//                   const safe = normalizeUiForMerge(ui as UiShape, j);
//                   return { ...j, ...safe };
//                 })()
//               : j
//           )
//         );
//       } catch (e) {
//         console.error(e);
//       }
//     })();
//   }, [selectedJobId]);
//
//   // ===== CRUD wired to backend =====
//   // async function createJob(data: CreateJobFormData) {
//   //   const skillsArr = data.skills
//   //     .split(",")
//   //     .map((s) => s.trim())
//   //     .filter(Boolean);
//   //   const payload: CreateFullJobInput = {
//   //     job: {
//   //       nameJob: data.title,
//   //       typeJob: data.typeJob,
//   //       schedule: {
//   //         workDays: data.scheduleWorkDays,
//   //         weeklyHours: data.scheduleWeeklyHours,
//   //       },
//   //       skills: skillsArr,
//   //       domain: data.domain,
//   //       major: data.department,
//   //       experienceYearsMin: data.experienceYearsMin ?? null,
//   //       experienceYearsMax: data.experienceYearsMax ?? null,
//   //       salaryFrom: data.salaryFrom ?? null,
//   //       salaryTo: data.salaryTo ?? null,
//   //       currency: data.currency ?? "USD",
//   //       summaryJob: data.summaryJob ?? null,
//   //       shiftHours: data.shiftHours ?? null,
//   //       shiftDates: data.shiftDates ?? [],
//   //       numberOfHires: data.numberOfHires ?? null,
//   //       startedDate: data.startedDate ?? null,
//   //       expiredDate: data.expiredDate ?? null,
//   //     },
//   //     description: {
//   //       createdBy: data.createdBy,
//   //       describeJob: data.describeJob ?? "",
//   //       requirementMandatory: data.requirementMandatory ?? "",
//   //       primitiveSkills: data.primitiveSkills ?? "",
//   //     },
//   //     benefits: benefitsToPayload(data.benefits),
//   //     post: {
//   //       companyId: data.companyId,
//   //       recruiterId: data.recruiterId,
//   //       hiringManagerId: data.hiringManagerId,
//   //       status: data.status,
//   //       postedDate: data.postedDate ?? new Date().toISOString(),
//   //       validUntil: data.validUntil ?? null,
//   //     },
//   //   };
//   //
//   //   const res = await createJobFull(payload);
//   //   console.log("payload", res);
//   //   // refresh list and select the new job
//   //   const list = (
//   //     await searchJobs(
//   //       new URLSearchParams({ onlyOpen: "true", sort: "newest" })
//   //     )
//   //   ).map(toJob);
//   //   setJobs(list);
//   //   setSelectedJobId(res.jobId);
//   // }
//
//   // ❌ phiên bản cũ không có try/catch → Error bật lên UI
//
//   // ✅ thay bằng phiên bản có toast
//   async function createJob(data: CreateJobFormData) {
//     try {
//       const skillsArr = data.skills
//         .split(",")
//         .map((s) => s.trim())
//         .filter(Boolean);
//
//       const payload: CreateFullJobInput = {
//         job: {
//           nameJob: data.title,
//           typeJob: data.typeJob,
//           schedule: {
//             workDays: data.scheduleWorkDays,
//             weeklyHours: data.scheduleWeeklyHours,
//           },
//           skills: skillsArr,
//           domain: data.domain,
//           major: data.department,
//           experienceYearsMin: data.experienceYearsMin ?? null,
//           experienceYearsMax: data.experienceYearsMax ?? null,
//           salaryFrom: data.salaryFrom ?? null,
//           salaryTo: data.salaryTo ?? null,
//           currency: data.currency ?? "USD",
//           summaryJob: data.summaryJob ?? null,
//           shiftHours: data.shiftHours ?? null,
//           shiftDates: data.shiftDates ?? [],
//           numberOfHires: data.numberOfHires ?? null,
//           startedDate: data.startedDate ?? null,
//           expiredDate: data.expiredDate ?? null,
//         },
//         description: {
//           createdBy: data.createdBy,
//           describeJob: data.describeJob ?? "",
//           requirementMandatory: data.requirementMandatory ?? "",
//           primitiveSkills: data.primitiveSkills ?? "",
//         },
//         benefits: benefitsToPayload(data.benefits),
//         post: {
//           companyId: data.companyId,
//           recruiterId: data.recruiterId,
//           hiringManagerId: data.hiringManagerId,
//           status: data.status,
//           postedDate: data.postedDate ?? new Date().toISOString(),
//           validUntil: data.validUntil ?? null,
//         },
//       };
//
//       const res = await createJobFull(payload);
//       toast.success("Tạo job thành công!");
//
//       // Làm mới danh sách & chọn job vừa tạo
//       const list = (
//         await searchJobs(
//           new URLSearchParams({ onlyOpen: "true", sort: "newest" })
//         )
//       ).map(mapToJob);
//       setJobs(list);
//       setSelectedJobId(res.jobId);
//     } catch (e: any) {
//       const msg =
//         e?.detail?.message ||
//         e?.message ||
//         "Không thể tạo job. Vui lòng thử lại.";
//       // Ưu tiên hiển thị đúng message 403 từ backend
//       if (e?.code === 403) {
//         toast.error(msg); // "Gói đã hết hạn hoặc chưa kích hoạt."
//         // (tuỳ chọn) có thể mở CheckoutLauncher/PlanGate tại đây nếu muốn
//       } else {
//         toast.error(msg);
//       }
//     }
//   }
//
//   // SubscriptionDashboardPage.tsx
//   async function updateJob(
//     idJob: number,
//     patch: Partial<Job> & Partial<JobExtras>
//   ) {
//     const jobPatch: Partial<CreateFullJobInput["job"]> = {};
//     if (patch.title != null) jobPatch.nameJob = patch.title;
//     if (patch.department != null) jobPatch.major = patch.department;
//     if (patch.salaryFrom != null) jobPatch.salaryFrom = patch.salaryFrom;
//     if (patch.salaryTo != null) jobPatch.salaryTo = patch.salaryTo;
//     if (patch.currency != null) jobPatch.currency = String(patch.currency);
//     if (patch.summaryJob != null) jobPatch.summaryJob = patch.summaryJob;
//
//     const descPatch: Partial<CreateFullJobInput["description"]> = {};
//     if (patch.describeJob != null) descPatch.describeJob = patch.describeJob;
//     if (patch.requirementMandatory != null)
//       descPatch.requirementMandatory = patch.requirementMandatory;
//     if (patch.primitiveSkills != null)
//       descPatch.primitiveSkills = patch.primitiveSkills;
//     if (patch.createdBy != null) descPatch.createdBy = patch.createdBy!;
//
//     const postPatch: Partial<CreateFullJobInput["post"]> = {};
//     if (patch.status != null)
//       postPatch.status = patch.status as "OPEN" | "PAUSED" | "CLOSED";
//     if (patch.companyId != null) postPatch.companyId = patch.companyId!;
//     if (patch.recruiterId != null) postPatch.recruiterId = patch.recruiterId!;
//     if (patch.hiringManagerId != null)
//       postPatch.hiringManagerId = patch.hiringManagerId!;
//     if (patch.postedDate != null) postPatch.postedDate = patch.postedDate!;
//     if (patch.validUntil != null) postPatch.validUntil = patch.validUntil!;
//
//     await updateJobFull(idJob, {
//       job: jobPatch,
//       description: Object.keys(descPatch).length ? descPatch : undefined,
//       benefits: patch.benefits
//         ? benefitsToPayload(patch.benefits as any)
//         : undefined,
//       post: Object.keys(postPatch).length ? postPatch : undefined,
//     });
//
//     // refresh lại detail để sync UI
//     const { ui } = await getJobDetail(idJob, {
//       include: {
//         descriptions: true,
//         posts: true,
//         company: true,
//         benefits: true,
//         counts: true,
//       },
//     });
//     setJobs((prev) =>
//       prev.map((j) =>
//         j.id === idJob
//           ? ((): Job & Partial<JobExtras> => {
//               const safe = normalizeUiForMerge(ui as UiShape, j);
//               return { ...j, ...safe };
//             })()
//           : j
//       )
//     );
//   }
//
//   async function deleteJob(idJob: number) {
//     await deleteJobApi(idJob);
//     const refreshed = (
//       await searchJobs(
//         new URLSearchParams({ onlyOpen: "true", sort: "newest" })
//       )
//     ).map(toJob);
//     setJobs(refreshed);
//     setSelectedJobId(refreshed[0]?.id ?? null);
//   }
//
//   function moveCandidate(idCand: number, toStage: Stage) {
//     setCands((arr) =>
//       arr.map((c) => (c.id === idCand ? { ...c, stage: toStage } : c))
//     );
//   }
//
//   function addCandidate(jobId: number, name: string, email: string) {
//     setCands((arr) => [
//       {
//         id: newId(),
//         jobId,
//         name,
//         email,
//         source: "jobBoard",
//         stage: "APPLIED",
//         rating: 3,
//       },
//       ...arr,
//     ]);
//   }
//
//   function addTeamMember(
//     jobId: number,
//     userId: number,
//     role: TeamMember["role"]
//   ) {
//     setTeam((arr) => [{ jobId, userId, role }, ...arr]);
//   }
//
//   function setApproval(
//     jobId: number,
//     approverId: number,
//     status: Approval["status"]
//   ) {
//     setApprovals((arr) => {
//       const ex = arr.find(
//         (a) => a.jobId === jobId && a.approverId === approverId
//       );
//       if (ex)
//         return arr.map((a) =>
//           a === ex
//             ? { ...a, status, date: new Date().toISOString().slice(0, 10) }
//             : a
//         );
//       return [
//         {
//           id: newId(),
//           jobId,
//           approverId,
//           status,
//           date: new Date().toISOString().slice(0, 10),
//         },
//         ...arr,
//       ];
//     });
//   }
//
//   return (
//     <div className="p-4">
//       <div
//         className="mx-auto grid max-w-[1600px] gap-4"
//         style={{
//           gridTemplateColumns: `${sidebarCollapsed ? "80px" : "360px"} 1fr`,
//         }}
//       >
//         {/* LEFT: sidebar */}
//         <div className="">
//           <JobSidebar
//             jobs={jobs}
//             selectedId={selectedJobId ?? -1}
//             onSelect={(id) => setSelectedJobId(id)}
//             onCreate={createJob}
//             onEdit={(j) => updateJob(j.id, j)}
//             onDelete={deleteJob}
//             collapsed={sidebarCollapsed}
//             onToggle={() => setSidebarCollapsed((v) => !v)}
//             // ⬇️ THÊM 4 PROP NÀY
//             companyId={companyId ?? null}
//             companyName={companyName}
//             canPost={eligibility.ok}
//             postsRemaining={eligibility.postsRemaining}
//           />
//         </div>
//
//         {/* RIGHT */}
//         <div className="space-y-4">
//           <KPIGrid />
//           <FilterBar onCreate={() => {}} />
//
//           {/* ⬇️ PlanGate đặt ở đây */}
//           {!eligibility.loading && (
//             <PlanGate
//               companyId={companyId}
//               companyName={companyName}
//               eligible={eligibility.ok}
//               postsRemaining={eligibility.postsRemaining}
//             />
//           )}
//
//           <Card className="rounded-2xl">
//             <CardHeader className="flex-row items-start justify-between space-y-0">
//               <div>
//                 <CardTitle className="text-xl">
//                   {selectedJob?.title ?? "—"}
//                 </CardTitle>
//                 <CardDescription>
//                   {selectedJob?.department ?? ""} •{" "}
//                   {selectedJob?.location ?? ""} •{" "}
//                   {selectedJob?.salaryFrom
//                     ? `${currencySymbol(selectedJob.currency)}${selectedJob.salaryFrom}-${selectedJob.salaryTo}`
//                     : "Salary: TBD"}
//                 </CardDescription>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Badge
//                   className={`${selectedJob ? jobStatusColor[selectedJob.status] : ""} border-0`}
//                 >
//                   {selectedJob?.status ?? "—"}
//                 </Badge>
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   disabled={!selectedJob}
//                   onClick={() =>
//                     selectedJob &&
//                     updateJob(selectedJob.id, {
//                       status:
//                         selectedJob.status === "OPEN"
//                           ? ("PAUSED" as any)
//                           : ("OPEN" as any),
//                     })
//                   }
//                 >
//                   {selectedJob?.status === "OPEN" ? "Pause" : "Reopen"}
//                 </Button>
//               </div>
//             </CardHeader>
//
//             <CardContent>
//               <Tabs
//                 defaultValue="overview"
//                 className="w-full"
//               >
//                 <TabsList className="mb-4 grid w-full grid-cols-6">
//                   <TabsTrigger value="overview">Overview</TabsTrigger>
//                   <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
//                   <TabsTrigger value="candidates">Candidates</TabsTrigger>
//                   <TabsTrigger value="team">Team & Approvals</TabsTrigger>
//                   <TabsTrigger value="settings">Settings</TabsTrigger>
//                 </TabsList>
//
//                 {/* OVERVIEW */}
//                 <TabsContent value="overview">
//                   <div className="grid gap-4 lg:grid-cols-12">
//                     <Card className="rounded-2xl lg:col-span-8">
//                       <CardHeader className="flex-row items-center justify-between space-y-0">
//                         <div>
//                           <CardTitle>Recruiting Performance</CardTitle>
//                           <CardDescription>
//                             Applications → Screens → Interviews → Offers
//                           </CardDescription>
//                         </div>
//                         <Badge
//                           variant="outline"
//                           className="gap-1"
//                         >
//                           <BarChart3 className="h-4 w-4" /> Weekly
//                         </Badge>
//                       </CardHeader>
//                       <CardContent className="h-[300px]">
//                         {mounted ? (
//                           <ResponsiveContainer
//                             width="100%"
//                             height="100%"
//                           >
//                             <AreaChart data={performanceDaily}>
//                               <defs>
//                                 <linearGradient
//                                   id="apps"
//                                   x1="0"
//                                   y1="0"
//                                   x2="0"
//                                   y2="1"
//                                 >
//                                   <stop
//                                     offset="5%"
//                                     stopOpacity={0.6}
//                                   />
//                                   <stop
//                                     offset="95%"
//                                     stopOpacity={0}
//                                   />
//                                 </linearGradient>
//                               </defs>
//                               <CartesianGrid strokeDasharray="3 3" />
//                               <XAxis dataKey="d" />
//                               <YAxis allowDecimals={false} />
//                               <Tooltip />
//                               <Area
//                                 type="monotone"
//                                 dataKey="apps"
//                                 strokeWidth={2}
//                                 stroke="currentColor"
//                                 fillOpacity={0.15}
//                                 fill="url(#apps)"
//                               />
//                               <Line
//                                 type="monotone"
//                                 dataKey="screen"
//                                 strokeWidth={2}
//                               />
//                               <Line
//                                 type="monotone"
//                                 dataKey="iv"
//                                 strokeWidth={2}
//                               />
//                               <Line
//                                 type="monotone"
//                                 dataKey="offer"
//                                 strokeWidth={2}
//                               />
//                             </AreaChart>
//                           </ResponsiveContainer>
//                         ) : (
//                           <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
//                         )}
//                       </CardContent>
//                     </Card>
//
//                     <div className="space-y-4 lg:col-span-4">
//                       <Card className="rounded-2xl">
//                         <CardHeader className="space-y-1">
//                           <CardTitle>Pipeline Conversion</CardTitle>
//                           <CardDescription>Applied → Hired</CardDescription>
//                         </CardHeader>
//                         <CardContent className="h-[220px]">
//                           {mounted ? (
//                             <ResponsiveContainer
//                               width="100%"
//                               height="100%"
//                             >
//                               <PieChart>
//                                 <Pie
//                                   data={pipelinePie}
//                                   dataKey="value"
//                                   nameKey="name"
//                                   innerRadius={55}
//                                   outerRadius={80}
//                                 >
//                                   {pipelinePie.map((_, idx) => (
//                                     <Cell key={idx} />
//                                   ))}
//                                 </Pie>
//                                 <Tooltip />
//                               </PieChart>
//                             </ResponsiveContainer>
//                           ) : (
//                             <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
//                           )}
//                         </CardContent>
//                       </Card>
//
//                       <Card className="rounded-2xl">
//                         <CardHeader className="space-y-1">
//                           <CardTitle>Source Performance</CardTitle>
//                           <CardDescription>
//                             Top sources by candidates
//                           </CardDescription>
//                         </CardHeader>
//                         <CardContent className="h-[220px]">
//                           {mounted ? (
//                             <ResponsiveContainer
//                               width="100%"
//                               height="100%"
//                             >
//                               <BarChart data={sourceBar}>
//                                 <CartesianGrid strokeDasharray="3 3" />
//                                 <XAxis dataKey="name" />
//                                 <YAxis allowDecimals={false} />
//                                 <Tooltip />
//                                 <Bar dataKey="count" />
//                               </BarChart>
//                             </ResponsiveContainer>
//                           ) : (
//                             <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
//                           )}
//                         </CardContent>
//                       </Card>
//                     </div>
//                   </div>
//
//                   <div className="mt-4 grid gap-4 lg:grid-cols-12">
//                     <Card className="rounded-2xl lg:col-span-4">
//                       <CardHeader className="flex-row items-center justify-between space-y-0">
//                         <CardTitle>Activity</CardTitle>
//                         <Badge
//                           variant="outline"
//                           className="gap-1"
//                         >
//                           <GitBranch className="h-4 w-4" /> Live
//                         </Badge>
//                       </CardHeader>
//                       <CardContent>
//                         <div className="space-y-3">
//                           {activityFeed.map((a) => (
//                             <div
//                               key={a.id}
//                               className="flex items-start gap-3 rounded-xl border p-3"
//                             >
//                               <a.icon className="text-muted-foreground mt-0.5 h-4 w-4" />
//                               <div className="text-sm">
//                                 <div className="font-medium">{a.text}</div>
//                                 <div className="text-muted-foreground text-xs">
//                                   {a.meta}
//                                 </div>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </CardContent>
//                     </Card>
//
//                     <Card className="rounded-2xl lg:col-span-8">
//                       {/*<CardHeader className="flex-row items-center justify-between space-y-0">*/}
//                       {/*  <div>*/}
//                       {/*    <CardTitle>Jobs (All)</CardTitle>*/}
//                       {/*    <CardDescription>*/}
//                       {/*      Quick view of jobs metadata*/}
//                       {/*    </CardDescription>*/}
//                       {/*  </div>*/}
//                       {/*  <Button*/}
//                       {/*    size="sm"*/}
//                       {/*    onClick={() => createJob()}*/}
//                       {/*  >*/}
//                       {/*    <Plus className="mr-1.5 h-4 w-4" />*/}
//                       {/*    New*/}
//                       {/*  </Button>*/}
//                       {/*</CardHeader>*/}
//                       <CardContent>
//                         <div className="overflow-hidden rounded-2xl border">
//                           <table className="w-full border-collapse text-sm">
//                             <thead className="bg-muted/50">
//                               <tr>
//                                 <th className="p-3 text-left">Title</th>
//                                 <th className="p-3 text-left">Dept</th>
//                                 <th className="p-3 text-left">Location</th>
//                                 <th className="p-3 text-left">Salary</th>
//                                 <th className="p-3 text-left">Status</th>
//                               </tr>
//                             </thead>
//                             <tbody>
//                               {jobs.map((j) => (
//                                 <tr
//                                   key={j.id}
//                                   className="border-t"
//                                 >
//                                   <td className="p-3">{j.title}</td>
//                                   <td className="p-3">{j.department}</td>
//                                   <td className="p-3">{j.location}</td>
//                                   <td className="p-3">
//                                     {j.salaryFrom
//                                       ? `${currencySymbol(j.currency)}${j.salaryFrom}-${j.salaryTo}`
//                                       : "TBD"}
//                                   </td>
//                                   <td className="p-3">
//                                     <Badge
//                                       className={`${jobStatusColor[j.status]} border-0`}
//                                     >
//                                       {j.status}
//                                     </Badge>
//                                   </td>
//                                 </tr>
//                               ))}
//                             </tbody>
//                           </table>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </div>
//                 </TabsContent>
//
//                 {/* PIPELINE */}
//                 <TabsContent value="pipeline">
//                   <PipelineKanban
//                     candidates={cands.filter((c) => c.jobId === selectedJobId)}
//                     onMove={moveCandidate}
//                   />
//                 </TabsContent>
//
//                 {/* CANDIDATES */}
//                 <TabsContent value="candidates">
//                   <CandidatesTable
//                     rows={cands.filter((c) => c.jobId === selectedJobId)}
//                     onAdd={(name, email) =>
//                       selectedJobId && addCandidate(selectedJobId, name, email)
//                     }
//                   />
//                 </TabsContent>
//
//                 {/* TEAM & APPROVALS */}
//                 <TabsContent value="team">
//                   {selectedJob && (
//                     <TeamApprovals
//                       job={selectedJob}
//                       team={team.filter((t) => t.jobId === selectedJobId)}
//                       onAdd={(uid, role) =>
//                         selectedJobId && addTeamMember(selectedJobId, uid, role)
//                       }
//                       approvals={approvals.filter(
//                         (a) => a.jobId === selectedJobId
//                       )}
//                       onSet={(uid, st) =>
//                         selectedJobId && setApproval(selectedJobId, uid, st)
//                       }
//                     />
//                   )}
//                 </TabsContent>
//
//                 {/*/!* JD EDITOR *!/*/}
//                 {/*<TabsContent value="jd">*/}
//                 {/*  <JDEditor*/}
//                 {/*    html={selectedJob?.jdHtml ?? "<p>Loading…</p>"}*/}
//                 {/*    onChange={(html) =>*/}
//                 {/*      selectedJob &&*/}
//                 {/*      setJobs((arr) =>*/}
//                 {/*        arr.map((j) =>*/}
//                 {/*          j.id === selectedJob.id*/}
//                 {/*            ? {*/}
//                 {/*                ...j,*/}
//                 {/*                jdHtml: html,*/}
//                 {/*              }*/}
//                 {/*            : j*/}
//                 {/*        )*/}
//                 {/*      )*/}
//                 {/*    }*/}
//                 {/*  />*/}
//                 {/*</TabsContent>*/}
//
//                 {/* SETTINGS */}
//                 <TabsContent value="settings">
//                   {!eligibility.loading && (
//                     <PlanGate
//                       companyId={companyId}
//                       companyName={companyName}
//                       eligible={eligibility.ok}
//                       postsRemaining={eligibility.postsRemaining}
//                     />
//                   )}
//                   {selectedJob && (
//                     <JobSettings
//                       job={selectedJob}
//                       onUpdate={(p) => updateJob(selectedJob.id, p)}
//                     />
//                   )}
//                 </TabsContent>
//               </Tabs>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  Edit3,
  Loader2,
  MoreVertical,
  Plus,
  Rocket,
  Search,
  Trash2,
  UserRoundCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { toast, Toaster } from "sonner";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  currencySymbol,
  jobStatusColor,
  useClientMounted,
} from "@/components/admins/jobs/utils";
import {
  JobStatus,
  kpi,
  performanceDaily,
  pipelinePie,
  sourceBar,
} from "@/components/admins/jobs/types";
import { getCurrentUserIdFromToken } from "@/api/token";
import {
  checkCompanyEligibility,
  type CreateFullJobInput,
  createJobFull,
  deleteJobApi,
  getJobDetail,
  isEmployeeWithToken,
  listCompaniesLite,
  listUsersLite,
  searchJobs,
  UIJob,
  type UpdateFullJobInput,
  updateJobFull,
} from "@/components/admins/jobs/jobsApi";

/* =============================================================
   JobsPage (revamped):
   - Thiết kế lại Quyền lợi (Benefits) + Lịch làm việc (Schedule)
   - Nâng cấp textarea với thanh công cụ & đếm ký tự
   - Sửa lỗi TS2339 & TS7053
   - Bảo đảm POST có đầy đủ companyId, recruiterId, hiringManagerId, status
   ============================================================= */

export default function JobsPage({
  companyId,
  companyName,
}: {
  companyId: number;
  companyName?: string;
}) {
  const mounted = useClientMounted();

  // Bộ lọc
  const [q, setQ] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [sort, setSort] = useState<string>("newest");

  // State danh sách
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState<UIJob[]>([]);
  const [selected, setSelected] = useState<number | null>(null); // Job.id

  // Sheet/dialog
  const [detailOpen, setDetailOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState<null | number>(null);

  // Form
  const uid = useMemo(() => getCurrentUserIdFromToken(), []);
  const nowIso = useMemo(() => new Date().toISOString(), []);
  const [form, setForm] = useState<CreateJobForm>(() => ({
    nameJob: "",
    typeJob: "FULL_TIME",
    domain: "",
    major: "",
    scheduleWorkDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    scheduleWeeklyHours: 40,
    skillsCsv: "",
    experienceYearsMin: 0,
    experienceYearsMax: 0,
    salaryFrom: 0,
    salaryTo: 0,
    currency: "USD",
    summaryJob: "",
    shiftHours: "",
    shiftDates: [],
    numberOfHires: 1,
    describeJob: "",
    requirementMandatory: "",
    primitiveSkills: "",
    postedDate: nowIso,
    validUntil: "",
    status: "OPEN",
    benefits: [],
    companyId,
  }));

  // Tải danh sách
  async function load() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("onlyOpen", String(onlyOpen));
      params.set("sort", sort);
      params.set("companyId", String(companyId));
      if (q.trim()) params.set("q", q.trim());
      const data = await searchJobs(params);
      setJobs(data);
    } catch (err: any) {
      toast.error(`Không thể tải danh sách jobs: ${err?.message ?? err}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onlyOpen, sort, companyId]);

  // Eligibility + quyền tạo
  const onOpenCreate = async () => {
    const [elig, member] = await Promise.all([
      checkCompanyEligibility(companyId),
      isEmployeeWithToken(companyId),
    ]);
    if (!member)
      return toast.warning("Bạn không thuộc công ty này – không thể tạo job.");
    if (!elig.ok)
      return toast.error("Gói đăng tuyển của công ty đã hết/chưa kích hoạt.");
    setCreateOpen(true);
  };

  const onSubmitCreate = async () => {
    try {
      const payload = buildCreatePayload(form, companyId, uid);
      const res = await createJobFull(payload);
      toast.success(
        `Đã tạo job #${res.jobId} và post #${res.jobPostId} cho công ty ${companyName ?? companyId}`
      );
      setCreateOpen(false);
      resetForm();
      await load();
    } catch (e: any) {
      if (e?.code === 403)
        toast.error("Không thể tạo: gói của công ty không hợp lệ.");
      else toast.error(`Tạo job thất bại: ${e?.message ?? e}`);
    }
  };

  const onOpenDetail = (jobId: number) => {
    setSelected(jobId);
    setDetailOpen(true);
  };

  const onOpenEdit = async (jobId: number) => {
    try {
      // 🔧 Dùng "ui" từ getJobDetail để có scheduleWorkDays & scheduleWeeklyHours đã chuẩn hoá
      const { ui } = await getJobDetail(jobId, {
        include: {
          descriptions: true,
          posts: true,
          benefits: true,
          company: true,
          recruiter: true,
          hiringManager: true,
        },
      });

      setForm((f) => ({
        ...f,
        nameJob: ui.title ?? "",
        typeJob: (ui as any).typeJob ?? "FULL_TIME",
        domain: (ui as any).domain ?? "",
        major: ui.department ?? "",
        scheduleWorkDays: (ui as any).scheduleWorkDays ?? [],
        scheduleWeeklyHours: (ui as any).scheduleWeeklyHours ?? 40,
        skillsCsv:
          typeof (ui as any).skills === "string" ? (ui as any).skills : "",
        experienceYearsMin: (ui as any).experienceYearsMin ?? 0,
        experienceYearsMax: (ui as any).experienceYearsMax ?? 0,
        salaryFrom: ui.salaryFrom ?? 0,
        salaryTo: ui.salaryTo ?? 0,
        currency: (ui.currency as any) ?? "USD",
        summaryJob: (ui as any).summaryJob ?? "",
        shiftHours: (ui as any).shiftHours ?? "",
        shiftDates: (ui as any).shiftDates ?? [],
        numberOfHires: (ui as any).numberOfHires ?? 1,
        describeJob: (ui as any).describeJob ?? "",
        requirementMandatory: (ui as any).requirementMandatory ?? "",
        primitiveSkills: (ui as any).primitiveSkills ?? "",
        postedDate: (ui as any).postedDate ?? nowIso,
        validUntil: (ui as any).validUntil ?? "",
        status: (ui.status as any) ?? "OPEN",
        benefits: (ui as any).benefits ?? [],
        companyId: (ui as any).companyId ?? companyId,
      }));
      setSelected(jobId);
      setEditOpen(true);
    } catch (e: any) {
      toast.error(`Không thể tải chi tiết job: ${e?.message ?? e}`);
    }
  };

  const onSubmitEdit = async () => {
    if (!selected) return;
    try {
      const payload: UpdateFullJobInput = buildUpdatePayload(form, uid);
      await updateJobFull(selected, payload);
      toast.success(`Đã cập nhật job #${selected}`);
      setEditOpen(false);
      await load();
    } catch (e: any) {
      toast.error(`Cập nhật thất bại: ${e?.message ?? e}`);
    }
  };

  const onConfirmDelete = async () => {
    if (!deleteOpen) return;
    try {
      await deleteJobApi(deleteOpen);
      toast.success(`Đã xoá job #${deleteOpen}`);
      setDeleteOpen(null);
      await load();
    } catch (e: any) {
      toast.error(`Xoá thất bại: ${e?.message ?? e}`);
    }
  };

  const resetForm = () =>
    setForm((f) => ({
      ...f,
      nameJob: "",
      summaryJob: "",
      describeJob: "",
      requirementMandatory: "",
      primitiveSkills: "",
      skillsCsv: "",
      salaryFrom: 0,
      salaryTo: 0,
      status: "OPEN",
    }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-violet-800">
            <Building2 className="h-4 w-4" />
            <span className="text-sm font-medium">
              {companyName ?? `Company #${companyId}`}
            </span>
          </div>
          <Badge
            variant="secondary"
            className="bg-sky-100 text-sky-800"
          >
            <Briefcase className="mr-1 h-3 w-3" /> Admin • Jobs
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => load()}
          >
            <Loader2 className="h-4 w-4 animate-spin" />
          </Button>
          <Button
            onClick={onOpenCreate}
            className="gap-2"
          >
            <Plus className="h-4 w-4" /> Tạo Job
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => toast("Bạn sẽ nhận thông báo khi có ứng viên mới.")}
          >
            <Bell className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="list"
        className="w-full"
      >
        <TabsList>
          <TabsTrigger
            value="list"
            className="gap-1"
          >
            <Briefcase className="h-4 w-4" /> Danh sách công ty
          </TabsTrigger>
          {/*<TabsTrigger*/}
          {/*  value="dash"*/}
          {/*  className="gap-1"*/}
          {/*>*/}
          {/*  <BarChart3 className="h-4 w-4" /> Dashboard*/}
          {/*</TabsTrigger>*/}
        </TabsList>

        {/* LIST TAB */}
        <TabsContent
          value="list"
          className="space-y-4"
        >
          <FiltersBar
            q={q}
            setQ={setQ}
            onlyOpen={onlyOpen}
            setOnlyOpen={setOnlyOpen}
            sort={sort}
            setSort={setSort}
            onSearch={load}
          />

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Briefcase className="h-5 w-5" /> Jobs ({jobs.length})
              </CardTitle>
              <CardDescription>
                Các job thuộc công ty này. Nhấn vào hàng để xem chi tiết.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-muted-foreground flex items-center justify-center py-12">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang tải…
                </div>
              ) : (
                <ScrollArea className="h-[520px] pr-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Chức danh</TableHead>
                        <TableHead>Phòng ban</TableHead>
                        <TableHead>Địa điểm</TableHead>
                        <TableHead>Lương</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead className="w-16" />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {jobs.map((j, idx) => (
                        <motion.tr
                          key={j.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.02 }}
                          className="hover:bg-muted/40 cursor-pointer"
                          onClick={() => onOpenDetail(j.id)}
                        >
                          <TableCell className="font-medium">
                            {j.title}
                          </TableCell>
                          <TableCell>{j.department}</TableCell>
                          <TableCell>{j.location || "—"}</TableCell>
                          <TableCell>
                            {j.salaryFrom != null && j.salaryTo != null ? (
                              <span>
                                {currencySymbol((j.currency as any) ?? "USD")}{" "}
                                {j.salaryFrom} – {j.salaryTo}
                              </span>
                            ) : (
                              "—"
                            )}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs ${statusClass(j.status)}`}
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              {String(j.status)}
                            </span>
                          </TableCell>
                          <TableCell onClick={(e) => e.stopPropagation()}>
                            <RowActions
                              onView={() => onOpenDetail(j.id)}
                              onEdit={() => onOpenEdit(j.id)}
                              onDelete={() => setDeleteOpen(j.id)}
                            />
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* DASHBOARD TAB */}
        <TabsContent value="dash">
          <DashboardCards />
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <ChartCard
              title="Daily pipeline"
              subtitle="Applications → Offers"
            >
              {mounted && (
                <ResponsiveContainer
                  width="100%"
                  height={260}
                >
                  <LineChart data={performanceDaily}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="d" />
                    <YAxis />
                    <RTooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="apps"
                    />
                    <Line
                      type="monotone"
                      dataKey="screen"
                    />
                    <Line
                      type="monotone"
                      dataKey="iv"
                    />
                    <Line
                      type="monotone"
                      dataKey="offer"
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </ChartCard>

            <ChartCard
              title="Sources"
              subtitle="Ứng viên theo nguồn"
            >
              {mounted && (
                <ResponsiveContainer
                  width="100%"
                  height={260}
                >
                  <BarChart data={sourceBar}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RTooltip />
                    <Bar dataKey="count" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </ChartCard>

            <ChartCard
              title="Pipeline ratio"
              subtitle="Phân bổ theo giai đoạn"
            >
              {mounted && (
                <ResponsiveContainer
                  width="100%"
                  height={260}
                >
                  <PieChart>
                    <Pie
                      data={pipelinePie}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={90}
                    >
                      {pipelinePie.map((_, i) => (
                        <Cell key={i} />
                      ))}
                    </Pie>
                    <Legend />
                    <RTooltip />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </ChartCard>

            <ChartCard
              title="Trend"
              subtitle="Jobs mở/đóng"
            >
              {mounted && (
                <ResponsiveContainer
                  width="100%"
                  height={260}
                >
                  <LineChart data={performanceDaily}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="d" />
                    <YAxis />
                    <RTooltip />
                    <Line
                      type="monotone"
                      dataKey="apps"
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </ChartCard>
          </div>
        </TabsContent>
      </Tabs>

      {/* DETAIL SHEET */}
      <DetailSheet
        open={detailOpen}
        onOpenChange={setDetailOpen}
        jobId={selected}
      />

      {/* CREATE SHEET */}
      <Sheet
        open={createOpen}
        onOpenChange={setCreateOpen}
      >
        <SheetContent className="w-full overflow-y-auto sm:max-w-full">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Rocket className="h-5 w-5" /> Đăng job mới
            </SheetTitle>
            <SheetDescription>
              Recruiter/hiring/createdBy sẽ lấy từ token. Company lấy từ lựa
              chọn hiện tại.
            </SheetDescription>
          </SheetHeader>
          <JobForm
            form={form}
            setForm={setForm}
          />
          <div className="mt-4 flex items-center justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setCreateOpen(false)}
            >
              Huỷ
            </Button>
            <Button
              onClick={onSubmitCreate}
              className="gap-2"
            >
              <Rocket className="h-4 w-4" /> Đăng job
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* EDIT SHEET */}
      <Sheet
        open={editOpen}
        onOpenChange={setEditOpen}
      >
        <SheetContent className="w-full overflow-y-auto sm:max-w-full">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Edit3 className="h-5 w-5" /> Chỉnh sửa job
            </SheetTitle>
          </SheetHeader>
          <JobForm
            form={form}
            setForm={setForm}
          />
          <div className="mt-4 flex items-center justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setEditOpen(false)}
            >
              Đóng
            </Button>
            <Button
              onClick={onSubmitEdit}
              className="gap-2"
            >
              <CheckCircle2 className="h-4 w-4" /> Lưu thay đổi
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* DELETE CONFIRM */}
      <Dialog
        open={!!deleteOpen}
        onOpenChange={() => setDeleteOpen(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Xoá job?</DialogTitle>
            <DialogDescription>
              Thao tác này không thể hoàn tác.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteOpen(null)}
            >
              Huỷ
            </Button>
            <Button
              variant="destructive"
              onClick={onConfirmDelete}
              className="gap-2"
            >
              <Trash2 className="h-4 w-4" /> Xoá
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toaster
        richColors
        position="top-right"
      />
    </div>
  );
}

/* =============================== Filters =============================== */
function FiltersBar({
  q,
  setQ,
  onlyOpen,
  setOnlyOpen,
  sort,
  setSort,
  onSearch,
}: {
  q: string;
  setQ: (v: string) => void;
  onlyOpen: boolean;
  setOnlyOpen: (v: boolean) => void;
  sort: string;
  setSort: (v: string) => void;
  onSearch: () => void;
}) {
  return (
    <Card>
      <CardContent className="py-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <Label className="sr-only">Tìm kiếm</Label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="text-muted-foreground absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Từ khoá (tên job, công ty, tóm tắt)"
                  className="pl-8"
                  onKeyDown={(e) => e.key === "Enter" && onSearch()}
                />
              </div>
              <Button onClick={onSearch}>Tìm</Button>
            </div>
          </div>

          <div className="md:col-span-3">
            <Label className="text-muted-foreground mb-1 block text-sm">
              Sắp xếp
            </Label>
            <Select
              value={sort}
              onValueChange={setSort}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn sắp xếp" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Mới nhất</SelectItem>
                <SelectItem value="postedDate_asc">Cũ nhất</SelectItem>
                <SelectItem value="salary_desc">Lương cao → thấp</SelectItem>
                <SelectItem value="salary_asc">Lương thấp → cao</SelectItem>
                <SelectItem value="validUntil_desc">
                  Hết hạn xa → gần
                </SelectItem>
                <SelectItem value="validUntil_asc">Hết hạn gần → xa</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end justify-between md:col-span-3">
            <div className="flex items-center gap-2">
              <Switch
                id="onlyOpen"
                checked={onlyOpen}
                onCheckedChange={setOnlyOpen}
              />
              <Label htmlFor="onlyOpen">Chỉ hiển thị job đang mở</Label>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ============================== Row actions ============================== */
function RowActions({
  onView,
  onEdit,
  onDelete,
}: {
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Thao tác</DropdownMenuLabel>
        <DropdownMenuItem onClick={onView}>
          <EyeDot />
          Xem chi tiết
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onEdit}>
          <Edit3 className="mr-2 h-4 w-4" />
          Chỉnh sửa
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-red-600"
          onClick={onDelete}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Xoá
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function EyeDot() {
  return (
    <svg
      className="mr-2 h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle
        cx="12"
        cy="12"
        r="3"
      />
    </svg>
  );
}

/* ============================= Detail sheet ============================= */
function DetailSheet({
  open,
  onOpenChange,
  jobId,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  jobId: number | null;
}) {
  const [loading, setLoading] = useState(false);
  const [html, setHtml] = useState<string>("");
  const [meta, setMeta] = useState<any>(null);

  useEffect(() => {
    if (!open || !jobId) return;
    (async () => {
      setLoading(true);
      try {
        const data = await getJobDetail(jobId, {
          include: {
            descriptions: true,
            posts: true,
            benefits: true,
            counts: true,
            company: true,
            recruiter: true,
            hiringManager: true,
          },
        });
        setHtml(data.ui.jdHtml ?? "");
        setMeta(data.raw);
      } catch (e: any) {
        toast.error(`Không thể tải chi tiết: ${e?.message ?? e}`);
        onOpenChange(false);
      } finally {
        setLoading(false);
      }
    })();
  }, [open, jobId, onOpenChange]);

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent
        side="right"
        className="w-[760px] sm:max-w-[760px]"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" /> Thông tin job #{jobId}
          </SheetTitle>
          <SheetDescription>
            Chi tiết, mô tả, quyền lợi và bài đăng gần nhất.
          </SheetDescription>
        </SheetHeader>
        {loading ? (
          <div className="text-muted-foreground flex items-center justify-center py-16">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang tải…
          </div>
        ) : (
          <ScrollArea className="h-[86vh] pr-4">
            {/* Meta cards */}
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              <InfoCard
                icon={<CalendarDays className="h-4 w-4" />}
                label="Ngày đăng"
                value={fmtDate(meta?.posts?.[0]?.postedDate)}
              />
              <InfoCard
                icon={<CalendarDays className="h-4 w-4" />}
                label="Hết hạn"
                value={fmtDate(meta?.posts?.[0]?.validUntil) || "—"}
              />
              <InfoCard
                icon={<UserRoundCheck className="h-4 w-4" />}
                label="Recruiter"
                value={
                  meta?.posts?.[0]?.recruiter?.displayName ??
                  meta?.posts?.[0]?.recruiterId ??
                  "—"
                }
              />
            </div>

            {/* Description */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Mô tả công việc</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              </CardContent>
            </Card>

            {/* Benefits */}
            {Array.isArray(meta?.benefits) && meta?.benefits.length > 0 && (
              <Card className="mt-4">
                <CardHeader>
                  <CardTitle>Quyền lợi</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {meta.benefits.map((b: any, i: number) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="bg-pink-100 text-pink-800"
                    >
                      {b?.benefit?.group?.titleBenefits ??
                        b?.benefit?.group?.code}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Counts */}
            {meta?.counts && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                <StatPill
                  label="Mô tả"
                  value={meta.counts.descriptions}
                />
                <StatPill
                  label="Bài đăng"
                  value={meta.counts.posts}
                />
                <StatPill
                  label="Quyền lợi"
                  value={meta.counts.benefits}
                />
              </div>
            )}
            <div className="h-8" />
          </ScrollArea>
        )}
      </SheetContent>
    </Sheet>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="mb-20">
        <CardDescription className="flex items-center gap-2 text-xs uppercase tracking-wide">
          {icon} {label}
        </CardDescription>
        <CardTitle className="text-lg">{value}</CardTitle>
      </CardHeader>
    </Card>
  );
}

function StatPill({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-indigo-50 to-sky-50 px-4 py-3">
      <span className="text-muted-foreground text-sm">{label}</span>
      <span className="text-xl font-semibold">{value}</span>
    </div>
  );
}

function fmtDate(iso?: string | null) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return String(iso);
  }
}

/* ========================= Dashboard KPI + Cards ========================= */
function DashboardCards() {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
      {kpi.map((x, i) => (
        <motion.div
          key={x.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <Card className="h-full">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription>{x.label}</CardDescription>
                <x.icon className="h-4 w-4" />
              </div>
              <CardTitle className="text-2xl">{x.value}</CardTitle>
              <p className="text-xs text-emerald-600">{x.delta}</p>
            </CardHeader>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <BarChart3 className="h-4 w-4" /> {title}
        </CardTitle>
        {subtitle && <CardDescription>{subtitle}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

/* ============================== Create/Edit form ============================== */
export type CreateJobForm = {
  nameJob: string;
  typeJob: string;
  domain: string;
  major: string;
  scheduleWorkDays: string[];
  scheduleWeeklyHours: number;
  skillsCsv: string;
  experienceYearsMin: number;
  experienceYearsMax: number;
  salaryFrom: number;
  salaryTo: number;
  currency: "USD" | "VND" | string;
  summaryJob: string;
  shiftHours: string;
  shiftDates: string[];
  numberOfHires: number;
  describeJob: string;
  requirementMandatory: string;
  primitiveSkills: string;
  postedDate: string;
  validUntil: string;
  status: "OPEN" | "PAUSED" | "CLOSED";
  benefits: Array<{
    mode: "create";
    code: string;
    titleBenefits?: string;
    icon?: string;
    subtitle?: any;
  }>;
  companyId: number;
};

function JobForm({
  form,
  setForm,
}: {
  form: CreateJobForm;
  setForm: React.Dispatch<React.SetStateAction<CreateJobForm>>;
}) {
  const [users, setUsers] = useState<{ id: number; name: string }[]>([]);
  const [companies, setCompanies] = useState<{ id: number; name: string }[]>(
    []
  );

  useEffect(() => {
    listUsersLite()
      .then(setUsers)
      .catch(() => {});
    listCompaniesLite()
      .then(setCompanies)
      .catch(() => {});
  }, []);

  const change = (k: keyof CreateJobForm, v: any) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="mt-4 space-y-6">
      {/* BASIC */}
      <Section
        title="Thông tin cơ bản"
        icon={<Briefcase className="h-4 w-4" />}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <Label>Chức danh *</Label>
            <Input
              value={form.nameJob}
              onChange={(e) => change("nameJob", e.target.value)}
              placeholder="VD: Senior QA Engineer"
              className={"mt-5"}
            />
          </div>
          <div>
            <Label className={"mb-5"}>Loại công việc</Label>
            <Select
              value={form.typeJob}
              onValueChange={(v) => change("typeJob", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="FULL_TIME" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="FULL_TIME">Full-time</SelectItem>
                <SelectItem value="PART_TIME">Part-time</SelectItem>
                <SelectItem value="CONTRACT">Hợp đồng</SelectItem>
                <SelectItem value="INTERN">Thực tập</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Ngành / Domain</Label>
            <Input
              value={form.domain}
              onChange={(e) => change("domain", e.target.value)}
              placeholder="VD: Banking"
              className={"mt-5"}
            />
          </div>
          <div>
            <Label>Chuyên môn / Major</Label>
            <Input
              value={form.major}
              onChange={(e) => change("major", e.target.value)}
              placeholder="VD: IT"
              className={"mt-5"}
            />
          </div>
          <div>
            <Label>Kỹ năng (CSV)</Label>
            <Input
              value={form.skillsCsv}
              onChange={(e) => change("skillsCsv", e.target.value)}
              placeholder="QA, Cypress, Selenium"
              className={"mt-5"}
            />
          </div>
          <div>
            <Label className={"mb-5"}>Tóm tắt</Label>
            <FancyTextarea
              value={form.summaryJob}
              onChange={(v) => change("summaryJob", v)}
              rows={3}
              placeholder="Tóm tắt ngắn gọn về vị trí..."
            />
          </div>
        </div>
      </Section>

      {/* SCHEDULE (thiết kế lại) */}
      <Section
        title="Lịch làm việc"
        icon={<CalendarDays className="h-4 w-4" />}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <Label>Ngày làm</Label>
            <div className="mt-5 flex flex-wrap gap-2">
              {WEEK_DAYS.map((d) => (
                <Button
                  key={d}
                  type="button"
                  variant={
                    form.scheduleWorkDays.includes(d) ? "default" : "outline"
                  }
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      scheduleWorkDays: f.scheduleWorkDays.includes(d)
                        ? f.scheduleWorkDays.filter((x) => x !== d)
                        : [...f.scheduleWorkDays, d],
                    }))
                  }
                >
                  {d}
                </Button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  change("scheduleWorkDays", [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri",
                  ])
                }
              >
                5 ngày/tuần
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  change("scheduleWorkDays", ["Mon", "Tue", "Wed"])
                }
              >
                3 ngày/tuần
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  change("scheduleWorkDays", [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri",
                    "Sat",
                  ])
                }
              >
                6 ngày/tuần
              </Button>
            </div>
          </div>
          <div>
            <Label>Giờ/tuần</Label>
            <Input
              type="number"
              min={1}
              value={form.scheduleWeeklyHours}
              onChange={(e) =>
                change("scheduleWeeklyHours", Number(e.target.value))
              }
              className={"mt-5"}
            />
            <div className="mt-2 grid grid-cols-3 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => change("scheduleWeeklyHours", 40)}
              >
                40
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => change("scheduleWeeklyHours", 32)}
              >
                32
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => change("scheduleWeeklyHours", 24)}
              >
                24
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div>
            <Label>Giờ/ca</Label>
            <Input
              value={form.shiftHours}
              onChange={(e) => change("shiftHours", e.target.value)}
              placeholder="Day or 8h"
              className={"mt-5"}
            />
          </div>
          <div className="md:col-span-2">
            <Label>Ngày nghỉ (CSV)</Label>
            <Input
              value={form.shiftDates.join(", ")}
              onChange={(e) =>
                change(
                  "shiftDates",
                  e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                )
              }
              placeholder="Sat, Sun"
              className={"mt-5"}
            />
          </div>
        </div>
      </Section>

      {/* COMPENSATION + EXP */}
      <Section
        title="Lương & Kinh nghiệm"
        icon={<Rocket className="h-4 w-4" />}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div>
            <Label>Lương từ</Label>
            <Input
              type="number"
              value={form.salaryFrom}
              onChange={(e) => change("salaryFrom", Number(e.target.value))}
              className={"mt-5"}
            />
          </div>
          <div>
            <Label>Lương đến</Label>
            <Input
              type="number"
              value={form.salaryTo}
              onChange={(e) => change("salaryTo", Number(e.target.value))}
              className={"mt-5"}
            />
          </div>
          <div>
            <Label className={"mb-5"}>Tiền tệ</Label>
            <Select
              value={form.currency}
              onValueChange={(v) => change("currency", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="USD" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="VND">VND</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Số lượng tuyển</Label>
            <Input
              type="number"
              min={1}
              value={form.numberOfHires}
              onChange={(e) => change("numberOfHires", Number(e.target.value))}
              className={"mt-5"}
            />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <Label>Yêu cầu tối thiểu (năm)</Label>
            <Input
              type="number"
              min={0}
              value={form.experienceYearsMin}
              onChange={(e) =>
                change("experienceYearsMin", Number(e.target.value))
              }
              className={"mt-5"}
            />
          </div>
          <div>
            <Label>Yêu cầu tối đa (năm)</Label>
            <Input
              type="number"
              min={0}
              value={form.experienceYearsMax}
              onChange={(e) =>
                change("experienceYearsMax", Number(e.target.value))
              }
              className={"mt-5"}
            />
          </div>
        </div>
      </Section>

      {/* DESCRIPTION (textarea đẹp hơn) */}
      <Section
        title="Mô tả chi tiết"
        icon={<Edit3 className="h-4 w-4" />}
      >
        <div className="grid grid-cols-1 gap-3">
          <FancyTextarea
            label="Mô tả"
            value={form.describeJob}
            onChange={(v) => change("describeJob", v)}
            rows={5}
            placeholder="Mô tả tổng quan nhiệm vụ, phạm vi, team..."
          />
          <FancyTextarea
            label="Yêu cầu bắt buộc"
            value={form.requirementMandatory}
            onChange={(v) => change("requirementMandatory", v)}
            rows={5}
            placeholder="Kinh nghiệm, công cụ, framework, ngoại ngữ..."
          />
          <FancyTextarea
            label="Kỹ năng ưu tiên"
            value={form.primitiveSkills}
            onChange={(v) => change("primitiveSkills", v)}
            rows={4}
            placeholder="Các kỹ năng cộng điểm như AWS, Performance, v.v."
          />
        </div>
      </Section>

      {/* POSTING */}
      <Section
        title="Bài đăng"
        icon={<CalendarDays className="h-4 w-4" />}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div>
            <Label>Ngày đăng</Label>
            <Input
              type="datetime-local"
              value={toLocalInput(form.postedDate)}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  postedDate: new Date(e.target.value).toISOString(),
                }))
              }
            />
          </div>
          <div>
            <Label>Hết hạn</Label>
            <Input
              type="datetime-local"
              value={toLocalInput(form.validUntil)}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  validUntil: new Date(e.target.value).toISOString(),
                }))
              }
            />
          </div>
          <div>
            <Label>Trạng thái</Label>
            <Select
              value={form.status}
              onValueChange={(v) =>
                setForm((f) => ({ ...f, status: v as any }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="OPEN" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OPEN">OPEN</SelectItem>
                <SelectItem value="PAUSED">PAUSED</SelectItem>
                <SelectItem value="CLOSED">CLOSED</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Công ty</Label>
            <Select
              value={String(form.companyId)}
              onValueChange={(v) =>
                setForm((f) => ({ ...f, companyId: Number(v) }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn công ty" />
              </SelectTrigger>
              <SelectContent>
                {companies.map((c) => (
                  <SelectItem
                    key={c.id}
                    value={String(c.id)}
                  >
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Section>

      {/* BENEFITS (thiết kế lại) */}
      <Section
        title="Quyền lợi (Benefit Groups)"
        icon={<CheckCircle2 className="h-4 w-4" />}
      >
        <BenefitsEditor
          form={form}
          setForm={setForm}
        />
      </Section>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

function toLocalInput(iso?: string) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);
  } catch {
    return "";
  }
}

/* ============================= Benefits Editor (new) ============================= */
const BENEFIT_CODES = [
  { code: "INSURANCE", label: "Bảo hiểm", icon: "health" },
  { code: "MEAL", label: "Phụ cấp ăn", icon: "meal" },
  { code: "BONUS", label: "Thưởng", icon: "bonus" },
  { code: "HEALTHCARE", label: "Khám sức khoẻ", icon: "med" },
];

type BenefitItem = CreateJobForm["benefits"][number];

type SubtitleMode = "array" | "object" | "raw";

function BenefitsEditor({
  form,
  setForm,
}: {
  form: CreateJobForm;
  setForm: React.Dispatch<React.SetStateAction<CreateJobForm>>;
}) {
  const add = () =>
    setForm((f) => ({
      ...f,
      benefits: [
        ...f.benefits,
        {
          mode: "create",
          code: "INSURANCE",
          titleBenefits: "Bảo hiểm",
          icon: "health",
          subtitle: { kind: "array", items: ["Sức khoẻ", "Tai nạn"] },
        },
      ],
    }));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          Tạo nhóm quyền lợi theo <code>code</code>. Có thể thêm nhiều nhóm.
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={add}
          className="gap-2"
        >
          <Plus className="h-4 w-4" /> Thêm nhóm quyền lợi
        </Button>
      </div>
      <div className="space-y-3">
        {form.benefits.map((b, idx) => (
          <Card key={idx}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">
                  {b.titleBenefits || labelOfCode(b.code) || b.code}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeBenefit(setForm, idx)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription>Code: {b.code}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div>
                <Label className={"mb-5"}>Mã nhóm</Label>
                <Select
                  value={b.code}
                  onValueChange={(v) => updateBen(setForm, idx, { code: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn code" />
                  </SelectTrigger>
                  <SelectContent>
                    {BENEFIT_CODES.map((c) => (
                      <SelectItem
                        key={c.code}
                        value={c.code}
                      >
                        {c.label} ({c.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Tiêu đề</Label>
                <Input
                  value={b.titleBenefits ?? ""}
                  onChange={(e) =>
                    updateBen(setForm, idx, { titleBenefits: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Icon</Label>
                <Input
                  value={b.icon ?? ""}
                  onChange={(e) =>
                    updateBen(setForm, idx, { icon: e.target.value })
                  }
                />
              </div>

              {/* Subtitle editor */}
              <div className="md:col-span-3">
                <Label className={"mb-5"}>Subtitle</Label>
                <SubtitleEditor
                  value={b.subtitle}
                  onChange={(v) => updateBen(setForm, idx, { subtitle: v })}
                />
              </div>
            </CardContent>
          </Card>
        ))}
        {form.benefits.length === 0 && (
          <div className="bg-muted/30 text-muted-foreground rounded-lg border p-4 text-sm">
            Chưa có quyền lợi. Nhấn "Thêm nhóm quyền lợi" để bắt đầu.
          </div>
        )}
      </div>
    </div>
  );
}

function labelOfCode(code: string) {
  return BENEFIT_CODES.find((c) => c.code === code)?.label ?? "";
}

function removeBenefit(
  setForm: React.Dispatch<React.SetStateAction<CreateJobForm>>,
  idx: number
) {
  setForm((f) => ({ ...f, benefits: f.benefits.filter((_, i) => i !== idx) }));
}

function updateBen(
  setForm: React.Dispatch<React.SetStateAction<CreateJobForm>>,
  idx: number,
  patch: Partial<BenefitItem>
) {
  setForm((f) => ({
    ...f,
    benefits: f.benefits.map((it, i) => (i === idx ? { ...it, ...patch } : it)),
  }));
}

function SubtitleEditor({
  value,
  onChange,
}: {
  value: any;
  onChange: (v: any) => void;
}) {
  const mode: SubtitleMode = value?.kind ?? guessMode(value);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant={mode === "array" ? "default" : "outline"}
          onClick={() =>
            onChange({ kind: "array", items: toStrArr(value?.items) })
          }
        >
          Dạng danh sách
        </Button>
        <Button
          type="button"
          variant={mode === "object" ? "default" : "outline"}
          onClick={() =>
            onChange({ kind: "object", entries: toEntries(value?.entries) })
          }
        >
          Dạng key/value
        </Button>
        <Button
          type="button"
          variant={mode === "raw" ? "default" : "outline"}
          onClick={() =>
            onChange({ kind: "raw", json: toJsonText(value?.json ?? value) })
          }
        >
          Raw JSON
        </Button>
      </div>

      {mode === "array" && (
        <SubtitleArrayEditor
          items={toStrArr(value?.items)}
          onChange={(items) => onChange({ kind: "array", items })}
        />
      )}
      {mode === "object" && (
        <SubtitleObjectEditor
          entries={toEntries(value?.entries)}
          onChange={(entries) => onChange({ kind: "object", entries })}
        />
      )}
      {mode === "raw" && (
        <FancyTextarea
          value={toJsonText(value?.json ?? value)}
          onChange={(v) => onChange({ kind: "raw", json: v })}
          rows={4}
          placeholder='{"lunch":true,"amount":5000}'
        />
      )}
    </div>
  );
}

function SubtitleArrayEditor({
  items,
  onChange,
}: {
  items: string[];
  onChange: (v: string[]) => void;
}) {
  const [draft, setDraft] = useState("");
  return (
    <div>
      <div className="flex items-center gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Nhập mục và nhấn Thêm"
        />
        <Button
          type="button"
          onClick={() =>
            draft.trim() && (onChange([...items, draft.trim()]), setDraft(""))
          }
        >
          Thêm
        </Button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((it, i) => (
          <Badge
            key={i}
            variant="secondary"
            className="bg-pink-100 text-pink-800"
          >
            {it}
            <button
              className="ml-1"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            >
              ×
            </button>
          </Badge>
        ))}
      </div>
    </div>
  );
}

type Entry = {
  key: string;
  type: "string" | "number" | "boolean";
  value: string;
};

function SubtitleObjectEditor({
  entries,
  onChange,
}: {
  entries: Entry[];
  onChange: (v: Entry[]) => void;
}) {
  const add = () =>
    onChange([...entries, { key: "", type: "string", value: "" }]);
  const update = (i: number, p: Partial<Entry>) =>
    onChange(entries.map((e, idx) => (idx === i ? { ...e, ...p } : e)));
  const remove = (i: number) => onChange(entries.filter((_, idx) => idx !== i));
  return (
    <div className="space-y-2">
      {entries.map((e, i) => (
        <div
          key={i}
          className="grid grid-cols-1 gap-2 md:grid-cols-6"
        >
          <div className="md:col-span-2">
            <Input
              value={e.key}
              onChange={(ev) => update(i, { key: ev.target.value })}
              placeholder="key"
            />
          </div>
          <div className="md:col-span-2">
            <Select
              value={e.type}
              onValueChange={(v) => update(i, { type: v as Entry["type"] })}
            >
              <SelectTrigger>
                <SelectValue placeholder="string" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="string">string</SelectItem>
                <SelectItem value="number">number</SelectItem>
                <SelectItem value="boolean">boolean</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 md:col-span-2">
            <Input
              value={e.value}
              onChange={(ev) => update(i, { value: ev.target.value })}
              placeholder="value"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => remove(i)}
            >
              Xoá
            </Button>
          </div>
        </div>
      ))}
      <Button
        type="button"
        variant="secondary"
        onClick={add}
      >
        Thêm dòng
      </Button>
    </div>
  );
}

/* ============================= Fancy Textarea ============================= */
function FancyTextarea({
  label,
  value,
  onChange,
  rows = 4,
  placeholder,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  const count = value?.length ?? 0;
  return (
    <div>
      {label && <Label className="mb-1 block">{label}</Label>}
      <div className="rounded-lg border">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onChange(value + (value ? "\n\n" : "") + TEMPLATE_BLURB)
              }
            >
              Thêm template
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onChange(value + (value ? "\n\n" : "") + "• ")}
            >
              Bullet
            </Button>
          </div>
          <div className="text-muted-foreground text-xs">{count} ký tự</div>
        </div>
        <div className="border-t px-3 py-2">
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={rows}
            placeholder={placeholder}
          />
        </div>
      </div>
    </div>
  );
}

const TEMPLATE_BLURB = `Mục tiêu: ...\nTrách nhiệm chính:\n• ...\n• ...\nYêu cầu:\n• ...\nQuyền lợi:\n• ...`;

/* ============================= Helpers ============================= */
function toStrArr(u: any): string[] {
  return Array.isArray(u) ? u.map(String) : [];
}

function guessMode(v: any): SubtitleMode {
  if (!v) return "array";
  if (v.kind === "array" || v.kind === "object" || v.kind === "raw")
    return v.kind;
  if (Array.isArray(v)) return "array";
  if (typeof v === "object") return "object";
  return "raw";
}

function toEntries(u: any): Entry[] {
  if (Array.isArray(u)) return u as Entry[];
  if (u && typeof u === "object")
    return Object.entries(u).map(([k, v]) => ({
      key: String(k),
      type:
        typeof v === "number"
          ? "number"
          : typeof v === "boolean"
            ? "boolean"
            : "string",
      value: String(v ?? ""),
    }));
  return [];
}

function toJsonText(u: any): string {
  try {
    return typeof u === "string"
      ? JSON.stringify(JSON.parse(u), null, 2)
      : JSON.stringify(u ?? {}, null, 2);
  } catch {
    return String(u ?? "{}");
  }
}

function statusClass(st: unknown) {
  const s =
    st === "OPEN" || st === "PAUSED" || st === "CLOSED"
      ? (st as JobStatus)
      : ("OPEN" as JobStatus);
  return jobStatusColor[s];
}

/* ============================= Payload builders ============================= */
function toNumberId(u: unknown, fallback: number) {
  const n = Number(u);
  return Number.isFinite(n) ? n : fallback;
}

function buildCreatePayload(
  form: CreateJobForm,
  companyId: number,
  uidLike: string | number | null
): CreateFullJobInput {
  const skillsArr = form.skillsCsv
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const uid = toNumberId(uidLike, 1);

  return {
    job: {
      nameJob: form.nameJob,
      typeJob: form.typeJob,
      schedule: {
        workDays: form.scheduleWorkDays,
        weeklyHours: form.scheduleWeeklyHours,
      },
      skills: skillsArr,
      domain: form.domain,
      major: form.major,
      experienceYearsMin: form.experienceYearsMin ?? null,
      experienceYearsMax: form.experienceYearsMax ?? null,
      salaryFrom: form.salaryFrom ?? null,
      salaryTo: form.salaryTo ?? null,
      currency: form.currency ?? "USD",
      summaryJob: form.summaryJob || null,
      shiftHours: form.shiftHours || null,
      shiftDates: form.shiftDates ?? [],
      numberOfHires: form.numberOfHires ?? null,
      startedDate: form.postedDate ?? null,
      expiredDate: form.validUntil ?? null,
    },
    description: {
      createdBy: uid,
      describeJob: form.describeJob ?? "",
      requirementMandatory: form.requirementMandatory ?? "",
      primitiveSkills: form.primitiveSkills ?? "",
    },
    benefits: benefitsToPayload(form.benefits),
    post: {
      companyId: companyId,
      recruiterId: uid,
      hiringManagerId: uid,
      status: form.status,
      postedDate: form.postedDate ?? new Date().toISOString(),
      validUntil: form.validUntil || null,
    },
  };
}

function buildUpdatePayload(
  form: CreateJobForm,
  uidLike: string | number | null
): UpdateFullJobInput {
  const skillsArr = form.skillsCsv
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const uid = toNumberId(uidLike, 1);
  return {
    job: {
      nameJob: form.nameJob,
      typeJob: form.typeJob,
      schedule: {
        workDays: form.scheduleWorkDays,
        weeklyHours: form.scheduleWeeklyHours,
      },
      skills: skillsArr,
      domain: form.domain,
      major: form.major,
      experienceYearsMin: form.experienceYearsMin ?? null,
      experienceYearsMax: form.experienceYearsMax ?? null,
      salaryFrom: form.salaryFrom ?? null,
      salaryTo: form.salaryTo ?? null,
      currency: form.currency ?? "USD",
      summaryJob: form.summaryJob || null,
      shiftHours: form.shiftHours || null,
      shiftDates: form.shiftDates ?? [],
      numberOfHires: form.numberOfHires ?? null,
      startedDate: form.postedDate ?? null,
      expiredDate: form.validUntil ?? null,
    },
    description: {
      createdBy: uid,
      describeJob: form.describeJob ?? "",
      requirementMandatory: form.requirementMandatory ?? "",
      primitiveSkills: form.primitiveSkills ?? "",
    },
    benefits: benefitsToPayload(form.benefits),
    post: {
      companyId: form.companyId,
      recruiterId: uid,
      hiringManagerId: uid,
      status: form.status,
      postedDate: form.postedDate ?? new Date().toISOString(),
      validUntil: form.validUntil || null,
    },
  };
}

function benefitsToPayload(items?: BenefitItem[]) {
  return (items ?? [])
    .filter((b) => !(b.mode === "create" && !String(b.code || "").trim()))
    .map((b) => ({
      create: {
        code: String(b.code || "").trim(),
        ...(b.titleBenefits ? { titleBenefits: b.titleBenefits } : {}),
        ...(b.icon ? { icon: b.icon } : {}),
        ...(b.subtitle ? { subtitleBenefit: subtitleToJson(b.subtitle) } : {}),
      },
    }));
}

function subtitleToJson(s: any) {
  if (!s) return undefined;
  if (s.kind === "array") return toStrArr(s.items);
  if (s.kind === "object") {
    const o: any = {};
    for (const e of s.entries ?? []) {
      if (!e?.key) continue;
      if (e.type === "number") o[e.key] = Number(e.value || 0);
      else if (e.type === "boolean")
        o[e.key] = String(e.value).toLowerCase() === "true";
      else o[e.key] = e.value ?? "";
    }
    return o;
  }
  if (s.kind === "raw") {
    try {
      return JSON.parse(s.json || "{}");
    } catch {
      return undefined;
    }
  }
  return undefined;
}
