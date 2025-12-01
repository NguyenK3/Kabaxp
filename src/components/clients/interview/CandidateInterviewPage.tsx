// // "use client";
// //
// // import React, { useEffect, useMemo, useState } from "react";
// // import useSWR from "swr";
// //
// // import {
// //   Card,
// //   CardHeader,
// //   CardTitle,
// //   CardDescription,
// //   CardContent,
// // } from "@/components/ui/card";
// // import { Badge } from "@/components/ui/badge";
// // import { Button } from "@/components/ui/button";
// // import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// // import { ScrollArea } from "@/components/ui/scroll-area";
// // import { Separator } from "@/components/ui/separator";
// // import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// // import { CalendarDays, Clock, ExternalLink, Info, Users } from "lucide-react";
// //
// // import {
// //   ApplicationSummary,
// //   Stage,
// //   STAGE_LABEL,
// //   STAGE_ORDER,
// // } from "@/components/admins/interviews/type";
// // import {
// //   API_BASE,
// //   authFetcher,
// //   startAssessment,
// //   useAssessmentTest,
// //   useInterviews,
// //   useStatus,
// // } from "@/components/admins/interviews/api";
// // import { DateText, FeedbackList } from "@/components/admins/interviews/helper";
// //
// // /* =====================
// //    Helper hiển thị Stage
// //    ===================== */
// //
// // function stageColor(stage: Stage): string {
// //   switch (stage) {
// //     case "applied":
// //       return "bg-sky-100 text-sky-700 border-sky-200";
// //     case "application_review":
// //       return "bg-slate-100 text-slate-700 border-slate-200";
// //     case "screening":
// //       return "bg-emerald-100 text-emerald-700 border-emerald-200";
// //     case "assessment":
// //       return "bg-violet-100 text-violet-700 border-violet-200";
// //     case "interview_tech":
// //       return "bg-indigo-100 text-indigo-700 border-indigo-200";
// //     case "interview_manager":
// //       return "bg-orange-100 text-orange-700 border-orange-200";
// //     case "offer_extended":
// //     case "offer_accepted":
// //       return "bg-green-100 text-green-700 border-green-200";
// //     case "rejected":
// //     case "withdrawn":
// //       return "bg-rose-100 text-rose-700 border-rose-200";
// //     default:
// //       return "bg-muted text-foreground border-border";
// //   }
// // }
// //
// // function StagePill({ stage }: { stage: Stage }) {
// //   return (
// //     <span
// //       className={
// //         "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium " +
// //         stageColor(stage)
// //       }
// //     >
// //       {STAGE_LABEL[stage]}
// //     </span>
// //   );
// // }
// //
// // /* =====================
// //    Hook riêng cho candidate
// //    GET /applications/my
// //    ===================== */
// //
// // function useMyApplications(page = 1, limit = 50) {
// //   const url = `${API_BASE}/applications/my?page=${page}&limit=${limit}`;
// //   return useSWR<{ items: ApplicationSummary[]; page: number; limit: number }>(
// //     url,
// //     authFetcher
// //   );
// // }
// //
// // function AssessmentPanel({ jobPostId }: { jobPostId: number }) {
// //   const { data: statusData } = useStatus(jobPostId);
// //   const stage = statusData?.stages?.at(-1)?.stage;
// //
// //   const { data: testData, mutate } = useAssessmentTest(jobPostId);
// //   const [loading, setLoading] = useState(false);
// //
// //   // NEW
// //   const [completed, setCompleted] = useState(false);
// //
// //   useEffect(() => {
// //     const v = localStorage.getItem(`assessment_completed_${jobPostId}`);
// //     setCompleted(v === "true");
// //   }, [jobPostId]);
// //
// //   const handleStart = async () => {
// //     setLoading(true);
// //     try {
// //       const bankId = prompt("Nhập QuestionBankId bạn muốn dùng:");
// //       if (!bankId) return alert("Bạn phải nhập bankId");
// //
// //       await startAssessment(jobPostId, Number(bankId));
// //       await mutate();
// //       alert("Assessment Test đã được tạo!");
// //     } catch (err) {
// //       console.error(err);
// //       alert("Lỗi khi tạo test");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };
// //
// //   if (stage !== "assessment") {
// //     return (
// //       <div className="text-muted-foreground text-sm">
// //         Stage hiện tại không phải Assessment.
// //       </div>
// //     );
// //   }
// //
// //   return (
// //     <div className="space-y-4 text-sm">
// //       <p>
// //         Đây là bài test online cho vòng Assessment. Khi bạn nhấn “Bắt đầu”, hệ
// //         thống sẽ tạo test và chuyển bạn đến giao diện làm bài.
// //       </p>
// //
// //       {/* CHƯA CÓ TEST */}
// //       {!testData && !completed && (
// //         <Button
// //           disabled={loading}
// //           onClick={handleStart}
// //         >
// //           {loading ? "Đang tạo..." : "Bắt đầu Assessment"}
// //         </Button>
// //       )}
// //
// //       {/* ĐÃ CÓ TEST NHƯNG CHƯA NỘP */}
// //       {testData && !completed && (
// //         <div className="space-y-3">
// //           <Alert className="border-violet-300 bg-violet-50">
// //             <AlertTitle>Assessment Test đã sẵn sàng</AlertTitle>
// //             <AlertDescription>
// //               QuestionBankId: {testData.questionBankId}
// //               <br />
// //               RubricTemplateId: {testData.rubricTemplateId}
// //             </AlertDescription>
// //           </Alert>
// //
// //           <Button asChild>
// //             <a href={`/candidate/test/${testData.jobPostId}`}>
// //               Bắt đầu bài test
// //             </a>
// //           </Button>
// //         </div>
// //       )}
// //
// //       {/* ĐÃ NỘP BÀI */}
// //       {completed && (
// //         <Alert className="border-emerald-300 bg-emerald-50">
// //           <AlertTitle>Bạn đã hoàn thành bài test</AlertTitle>
// //           <AlertDescription>
// //             Bài test của bạn đã được nộp. Vui lòng đợi kết quả từ hệ thống hoặc
// //             recruiter.
// //           </AlertDescription>
// //
// //           <div className="mt-3">
// //             <Button
// //               disabled
// //               variant="secondary"
// //             >
// //               Bạn đã hoàn thành bài test
// //             </Button>
// //           </div>
// //         </Alert>
// //       )}
// //     </div>
// //   );
// // }
// //
// // /* =====================
// //    Trang Interview Hub cho ứng viên
// //    ===================== */
// //
// // export default function CandidateInterviewPage() {
// //   const { data, isLoading } = useMyApplications(1, 50); // lấy tất cả application của current user
// //   const list = useMemo(() => data?.items ?? [], [data]);
// //   const [selectedJobPostId, setSelectedJobPostId] = useState<number | null>(
// //     () => (list[0]?.jobPostId ?? null) as number | null
// //   );
// //
// //   const currentApp: ApplicationSummary | undefined = useMemo(
// //     () => list.find((x) => x.jobPostId === selectedJobPostId),
// //     [list, selectedJobPostId]
// //   );
// //
// //   return (
// //     <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:px-8">
// //       {/* Header */}
// //       <div className="flex flex-col gap-2">
// //         <h1 className="text-2xl font-semibold">Interview Hub cho ứng viên</h1>
// //         <p className="text-muted-foreground text-sm">
// //           Xem trạng thái từng đơn ứng tuyển, lịch phỏng vấn, bài test và kết quả
// //           – mô phỏng cổng candidate của các công ty big tech.
// //         </p>
// //       </div>
// //
// //       <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
// //         {/* Cột trái: danh sách applications */}
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Applications của bạn</CardTitle>
// //             <CardDescription>
// //               Mỗi dòng tương ứng với một job / vị trí mà bạn đã apply.
// //             </CardDescription>
// //           </CardHeader>
// //           <CardContent>
// //             {isLoading && <div>Đang tải danh sách…</div>}
// //             {!isLoading && list.length === 0 && (
// //               <div className="text-muted-foreground text-sm">
// //                 Bạn chưa có application nào.
// //               </div>
// //             )}
// //
// //             {!isLoading && list.length > 0 && (
// //               <ScrollArea className="max-h-[480px] pr-2">
// //                 <div className="space-y-3">
// //                   {list.map((app) => (
// //                     <button
// //                       key={app.jobPostId}
// //                       onClick={() => setSelectedJobPostId(app.jobPostId)}
// //                       className={`hover:bg-muted/60 w-full rounded-xl border p-3 text-left transition ${
// //                         selectedJobPostId === app.jobPostId
// //                           ? "border-primary bg-primary/5"
// //                           : "border-border"
// //                       }`}
// //                     >
// //                       <div className="flex flex-col gap-1">
// //                         <div className="flex items-center justify-between gap-2">
// //                           <div className="font-medium">
// //                             {app.job?.title ?? "(No title)"}
// //                           </div>
// //                           <StagePill stage={app.latestStage} />
// //                         </div>
// //                         <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
// //                           <span>{app.job?.company?.name ?? "—"}</span>
// //                           <span>•</span>
// //                           <span>
// //                             Applied: <DateText value={app.appliedAt} />
// //                           </span>
// //                           {app.jobPostId && (
// //                             <>
// //                               <span>•</span>
// //                               <span>JobPostId: {app.jobPostId}</span>
// //                             </>
// //                           )}
// //                         </div>
// //                       </div>
// //                     </button>
// //                   ))}
// //                 </div>
// //               </ScrollArea>
// //             )}
// //           </CardContent>
// //         </Card>
// //
// //         {/* Cột phải: chi tiết application được chọn */}
// //         <ApplicationDetailPanel application={currentApp} />
// //       </div>
// //     </div>
// //   );
// // }
// //
// // /* =====================
// //    Panel chi tiết 1 application
// //    ===================== */
// //
// // function ApplicationDetailPanel({
// //   application,
// // }: {
// //   application?: ApplicationSummary;
// // }) {
// //   const jobPostId = application?.jobPostId ?? null;
// //
// //   // Dùng hook admin hiện có để lấy status & interviews
// //   const { data: statusData } = useStatus(jobPostId);
// //   const { data: interviews } = useInterviews(jobPostId);
// //   console.log("interviews", interviews);
// //
// //   if (!application || !jobPostId) {
// //     return (
// //       <Card className="flex items-center justify-center">
// //         <CardContent>
// //           <div className="text-muted-foreground text-sm">
// //             Chọn một application ở cột bên trái để xem chi tiết.
// //           </div>
// //         </CardContent>
// //       </Card>
// //     );
// //   }
// //
// //   const currentStage: Stage = application.latestStage;
// //   const stages = statusData?.stages ?? [];
// //   const sortedStages = [...stages].sort(
// //     (a, b) => STAGE_ORDER[a.stage] - STAGE_ORDER[b.stage]
// //   );
// //
// //   return (
// //     <Card className="flex flex-col">
// //       <CardHeader className="space-y-2">
// //         <div className="flex flex-wrap items-center justify-between gap-2">
// //           <div>
// //             <CardTitle>{application.job?.title ?? "(No title)"}</CardTitle>
// //             <CardDescription className="mt-1">
// //               {application.job?.company?.name ?? "—"} • JobPostId: {jobPostId}
// //             </CardDescription>
// //           </div>
// //           <StagePill stage={currentStage} />
// //         </div>
// //
// //         {currentStage === "assessment" && (
// //           <Alert className="mt-2 border-violet-200">
// //             <Info className="h-4 w-4" />
// //             <AlertTitle>Stage Assessment</AlertTitle>
// //             <AlertDescription>
// //               Bạn sẽ nhận được bài test online (coding / quiz). Hãy chuẩn bị môi
// //               trường yên tĩnh, đường truyền ổn định trước khi bắt đầu.
// //             </AlertDescription>
// //           </Alert>
// //         )}
// //
// //         {currentStage === "interview_tech" && (
// //           <Alert className="mt-2 border-indigo-200">
// //             <Info className="h-4 w-4" />
// //             <AlertTitle>Stage Technical Interview</AlertTitle>
// //             <AlertDescription>
// //               Đây là vòng phỏng vấn kỹ thuật chính. Hãy xem kỹ lịch ở tab{" "}
// //               <b>Interviews</b> bên dưới.
// //             </AlertDescription>
// //           </Alert>
// //         )}
// //
// //         {currentStage === "offer_extended" && (
// //           <Alert className="mt-2 border-emerald-300 bg-emerald-50">
// //             <Info className="h-4 w-4" />
// //             <AlertTitle>Chúc mừng! Offer đã được gửi.</AlertTitle>
// //             <AlertDescription>
// //               Tuyển dụng sẽ liên hệ để trao đổi chi tiết hợp đồng, lương, stock
// //               và thời gian bắt đầu.
// //             </AlertDescription>
// //           </Alert>
// //         )}
// //
// //         {currentStage === "rejected" && (
// //           <Alert
// //             variant="destructive"
// //             className="mt-2"
// //           >
// //             <AlertTitle>Kết quả: Rejected</AlertTitle>
// //             <AlertDescription>
// //               Rất tiếc application này không được chọn. Bạn vẫn có thể apply cho
// //               các vị trí khác phù hợp hơn trong tương lai.
// //             </AlertDescription>
// //           </Alert>
// //         )}
// //       </CardHeader>
// //
// //       <CardContent className="flex flex-1 flex-col">
// //         <Tabs
// //           defaultValue="timeline"
// //           className="flex flex-1 flex-col"
// //         >
// //           <TabsList className="mb-3 w-fit">
// //             <TabsTrigger value="timeline">Timeline</TabsTrigger>
// //             <TabsTrigger value="interviews">Interviews</TabsTrigger>
// //             <TabsTrigger value="assessment">Assessment</TabsTrigger>
// //             <TabsTrigger value="feedback">Feedback (read-only)</TabsTrigger>
// //           </TabsList>
// //
// //           {/* TAB TIMELINE */}
// //           <TabsContent
// //             value="timeline"
// //             className="flex-1"
// //           >
// //             {!sortedStages.length && (
// //               <div className="text-muted-foreground text-sm">
// //                 Chưa có dữ liệu timeline cho application này.
// //               </div>
// //             )}
// //             {sortedStages.length > 0 && (
// //               <div className="space-y-3">
// //                 {sortedStages.map((s) => (
// //                   <div
// //                     key={`${s.stage}-${s.sequence}-${s.enteredAt}`}
// //                     className="bg-muted/40 relative rounded-lg border p-3 pl-9 text-sm"
// //                   >
// //                     <div className="bg-background absolute left-0 top-4 flex h-6 w-6 items-center justify-center rounded-full border">
// //                       <CalendarDays className="h-4 w-4" />
// //                     </div>
// //                     <div className="flex flex-wrap items-center gap-2">
// //                       <StagePill stage={s.stage} />
// //                       <span className="text-muted-foreground text-xs">
// //                         Entered: <DateText value={s.enteredAt} />
// //                       </span>
// //                       {s.exitedAt && (
// //                         <span className="text-muted-foreground text-xs">
// //                           • Exited: <DateText value={s.exitedAt} />
// //                         </span>
// //                       )}
// //                       <span className="text-muted-foreground text-xs">
// //                         • Seq #{s.sequence}
// //                       </span>
// //                     </div>
// //                     <StageCopy stage={s.stage} />
// //                   </div>
// //                 ))}
// //               </div>
// //             )}
// //           </TabsContent>
// //
// //           {/* TAB INTERVIEWS */}
// //           <TabsContent
// //             value="interviews"
// //             className="flex-1"
// //           >
// //             {!interviews?.length && (
// //               <div className="text-muted-foreground text-sm">
// //                 Hiện chưa có lịch phỏng vấn nào được tạo cho application này.
// //               </div>
// //             )}
// //             {interviews?.length ? (
// //               <div className="space-y-4">
// //                 {interviews.map((iv) => (
// //                   <div
// //                     key={iv.id}
// //                     className="rounded-xl border p-3 text-sm shadow-sm"
// //                   >
// //                     <div className="flex flex-wrap items-center justify-between gap-2">
// //                       <div className="flex flex-col gap-1">
// //                         <div className="flex flex-wrap items-center gap-2">
// //                           <Badge variant="outline">
// //                             #{iv.id} • {iv.stageType} • {iv.status}
// //                           </Badge>
// //                           {iv.locationType === "ONLINE" && (
// //                             <Badge variant="secondary">Online</Badge>
// //                           )}
// //                         </div>
// //                         <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
// //                           <Clock className="h-3 w-3" />
// //                           <span>
// //                             <DateText value={iv.scheduledStart ?? null} /> →{" "}
// //                             <DateText value={iv.scheduledEnd ?? null} />
// //                           </span>
// //                           <span>({iv.timezone ?? "UTC"})</span>
// //                         </div>
// //                       </div>
// //                       {iv.meetingLink && (
// //                         <Button
// //                           size="sm"
// //                           variant="outline"
// //                           asChild
// //                           className="flex items-center gap-1"
// //                         >
// //                           <a
// //                             href={iv.meetingLink}
// //                             target="_blank"
// //                             rel="noreferrer"
// //                           >
// //                             Join meeting
// //                             <ExternalLink className="h-3 w-3" />
// //                           </a>
// //                         </Button>
// //                       )}
// //                     </div>
// //
// //                     {iv.assignments?.length ? (
// //                       <div className="mt-2 flex items-start gap-1 text-xs">
// //                         <Users className="mt-[2px] h-3 w-3" />
// //                         <span>
// //                           Panel:{" "}
// //                           {iv.assignments
// //                             .map(
// //                               (a) =>
// //                                 `${a.role}#${a.interviewerId}${
// //                                   a.required ? "*" : ""
// //                                 }`
// //                             )
// //                             .join(", ")}
// //                         </span>
// //                       </div>
// //                     ) : null}
// //
// //                     {/* Feedback read-only cho interview này */}
// //                     <FeedbackList ivId={iv.id} />
// //                   </div>
// //                 ))}
// //               </div>
// //             ) : null}
// //           </TabsContent>
// //
// //           {/* TAB ASSESSMENT */}
// //           <TabsContent
// //             value="assessment"
// //             className="flex-1"
// //           >
// //             {/*<div className="space-y-3 text-sm">*/}
// //             {/*  <p>*/}
// //             {/*    Nếu job này có bài test online (coding / quiz), link sẽ được*/}
// //             {/*    hiển thị tại đây hoặc gửi qua email.*/}
// //             {/*  </p>*/}
// //             {/*  <Separator />*/}
// //             {/*  <p className="text-muted-foreground text-xs">*/}
// //             {/*    Backend hiện đã hỗ trợ tạo Assessment Test từ admin. FE cho*/}
// //             {/*    candidate chỉ cần:*/}
// //             {/*  </p>*/}
// //             {/*  <ul className="text-muted-foreground list-disc pl-5 text-xs">*/}
// //             {/*    <li>*/}
// //             {/*      Đọc stage <code>assessment</code> từ <code>statusData</code>.*/}
// //             {/*    </li>*/}
// //             {/*    <li>*/}
// //             {/*      Gắn nút “Bắt đầu test” trỏ tới URL của nền tảng test (hoặc*/}
// //             {/*      endpoint internal tuỳ anh triển khai).*/}
// //             {/*    </li>*/}
// //             {/*  </ul>*/}
// //             {/*  <Button*/}
// //             {/*    disabled*/}
// //             {/*    className="mt-1"*/}
// //             {/*  >*/}
// //             {/*    Bắt đầu Assessment (demo – cần gắn URL thật)*/}
// //             {/*  </Button>*/}
// //             {/*</div>*/}
// //             <AssessmentPanel jobPostId={jobPostId} />
// //           </TabsContent>
// //
// //           {/* TAB FEEDBACK */}
// //           <TabsContent
// //             value="feedback"
// //             className="flex-1"
// //           >
// //             <p className="text-muted-foreground mb-2 text-sm">
// //               Đây là tổng hợp feedback đã ghi cho các vòng interview của
// //               application này (chỉ đọc, backend đã áp dụng rule lock).
// //             </p>
// //             {!interviews?.length && (
// //               <div className="text-muted-foreground text-xs">
// //                 Chưa có interview nên chưa có feedback.
// //               </div>
// //             )}
// //             {interviews?.length ? (
// //               <div className="space-y-4">
// //                 {interviews.map((iv) => (
// //                   <div
// //                     key={iv.id}
// //                     className="rounded-xl border p-3 text-sm"
// //                   >
// //                     <div className="mb-1 flex items-center justify-between gap-2">
// //                       <div className="flex flex-wrap items-center gap-2 text-xs">
// //                         <Badge variant="outline">
// //                           #{iv.id} • {iv.stageType}
// //                         </Badge>
// //                         <span className="text-muted-foreground">
// //                           <Clock className="mr-1 inline-block h-3 w-3" />
// //                           <DateText value={iv.scheduledStart ?? null} />
// //                         </span>
// //                       </div>
// //                     </div>
// //                     <FeedbackList ivId={iv.id} />
// //                   </div>
// //                 ))}
// //               </div>
// //             ) : null}
// //           </TabsContent>
// //         </Tabs>
// //       </CardContent>
// //     </Card>
// //   );
// // }
// //
// // /* =====================
// //    Copy mô tả từng stage (big-tech style)
// //    ===================== */
// //
// // function StageCopy({ stage }: { stage: Stage }) {
// //   let text: string | null = null;
// //   if (stage === "applied") {
// //     text =
// //       "Hệ thống đã nhận application của bạn. Recruiter sẽ review CV trong vài ngày làm việc.";
// //   } else if (stage === "application_review") {
// //     text =
// //       "Team tuyển dụng đang review hồ sơ. Ở các công ty lớn giai đoạn này thường kéo dài 3–7 ngày.";
// //   } else if (stage === "screening") {
// //     text =
// //       "Vòng screening (recruiter / HR phone screen): trao đổi tổng quan về kinh nghiệm, kỳ vọng và quy trình phỏng vấn.";
// //   } else if (stage === "assessment") {
// //     text =
// //       "Vòng assessment: online test (coding / logic / personality). Link bài test thường gửi qua email hoặc làm trực tiếp trên portal.";
// //   } else if (stage === "interview_tech") {
// //     text =
// //       "Vòng phỏng vấn kỹ thuật (1 hoặc nhiều session). Có thể gồm coding interview, system design, bug-fix hoặc code review.";
// //   } else if (stage === "interview_manager") {
// //     text =
// //       "Vòng manager / hiring manager: tập trung vào team fit, ownership, cách làm việc và văn hoá.";
// //   } else if (stage === "offer_extended") {
// //     text =
// //       "Offer đã được gửi. Bạn sẽ thương lượng chi tiết package (base, bonus, stock) và thời gian onboard.";
// //   } else if (stage === "offer_accepted") {
// //     text =
// //       "Bạn đã nhận offer. HR sẽ gửi các bước tiếp theo về background check và onboarding.";
// //   } else if (stage === "rejected") {
// //     text =
// //       "Application này không được chọn. Bạn có thể tiếp tục apply cho các vị trí khác trong tương lai.";
// //   } else if (stage === "withdrawn") {
// //     text = "Application đã được rút bởi bạn hoặc theo trao đổi với recruiter.";
// //   }
// //
// //   if (!text) return null;
// //   return (
// //     <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{text}</p>
// //   );
// // }
//
// "use client";
//
// import React, { useEffect, useMemo, useState } from "react";
// import useSWR from "swr";
//
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// import { CalendarDays, Clock, ExternalLink, Info, Users } from "lucide-react";
//
// import {
//   ApplicationSummary,
//   Stage,
//   STAGE_LABEL,
//   STAGE_ORDER,
// } from "@/components/admins/interviews/type";
// import {
//   API_BASE,
//   authFetcher,
//   startAssessment,
//   useAssessmentTest,
//   useAssessmentResult, // NEW
//   useInterviews,
//   useStatus,
// } from "@/components/admins/interviews/api";
// import { DateText, FeedbackList } from "@/components/admins/interviews/helper";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
//
// /* =====================
//    Helper hiển thị Stage
//    ===================== */
// const queryClient = new QueryClient();
//
// function stageColor(stage: Stage): string {
//   switch (stage) {
//     case "applied":
//       return "bg-sky-100 text-sky-700 border-sky-200";
//     case "application_review":
//       return "bg-slate-100 text-slate-700 border-slate-200";
//     case "screening":
//       return "bg-emerald-100 text-emerald-700 border-emerald-200";
//     case "assessment":
//       return "bg-violet-100 text-violet-700 border-violet-200";
//     case "interview_tech":
//       return "bg-indigo-100 text-indigo-700 border-indigo-200";
//     case "interview_manager":
//       return "bg-orange-100 text-orange-700 border-orange-200";
//     case "offer_extended":
//     case "offer_accepted":
//       return "bg-green-100 text-green-700 border-green-200";
//     case "rejected":
//     case "withdrawn":
//       return "bg-rose-100 text-rose-700 border-rose-200";
//     default:
//       return "bg-muted text-foreground border-border";
//   }
// }
//
// function StagePill({ stage }: { stage: Stage }) {
//   return (
//     <span
//       className={
//         "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium " +
//         stageColor(stage)
//       }
//     >
//       {STAGE_LABEL[stage]}
//     </span>
//   );
// }
//
// /* =====================
//    Hook riêng cho candidate
//    GET /applications/my
//    ===================== */
//
// function useMyApplications(page = 1, limit = 50) {
//   const url = `${API_BASE}/applications/my?page=${page}&limit=${limit}`;
//   return useSWR<{ items: ApplicationSummary[]; page: number; limit: number }>(
//     url,
//     authFetcher
//   );
// }
//
// /* =====================
//    Panel Assessment cho candidate
//    ===================== */
//
// function AssessmentPanel({ jobPostId }: { jobPostId: number }) {
//   const { data: statusData } = useStatus(jobPostId);
//   const stage = statusData?.stages?.at(-1)?.stage;
//
//   const { data: testData, mutate } = useAssessmentTest(jobPostId);
//   const [loading, setLoading] = useState(false);
//
//   const { data: assessmentResult, isLoading: loadingResult } =
//     useAssessmentResult(jobPostId);
//
//   // completed là server-truth: có result là completed
//   const completed = !!assessmentResult?.result;
//
//   const review = assessmentResult?.result?.resultData?.review;
//   const finalScore = assessmentResult?.result?.score;
//
//   useEffect(() => {
//     if (completed) {
//       localStorage.setItem(`assessment_completed_${jobPostId}`, "true");
//     }
//   }, [completed, jobPostId]);
//
//   const handleStart = async () => {
//     setLoading(true);
//     try {
//       const bankId = prompt("Nhập QuestionBankId bạn muốn dùng:");
//       if (!bankId) return alert("Bạn phải nhập bankId");
//
//       await startAssessment(jobPostId, Number(bankId));
//       await mutate();
//       alert("Assessment Test đã được tạo!");
//     } catch (err) {
//       console.error(err);
//       alert("Lỗi khi tạo test");
//     } finally {
//       setLoading(false);
//     }
//   };
//
//   if (stage !== "assessment") {
//     return (
//       <div className="text-muted-foreground text-sm">
//         Stage hiện tại không phải Assessment.
//       </div>
//     );
//   }
//
//   return (
//     <div className="space-y-4 text-sm">
//       <p>
//         Đây là bài test online cho vòng Assessment. Khi bạn nhấn “Bắt đầu”, hệ
//         thống sẽ tạo test và chuyển bạn đến giao diện làm bài.
//       </p>
//
//       {/* CHƯA CÓ TEST */}
//       {!testData && !completed && (
//         <Button
//           disabled={loading}
//           onClick={handleStart}
//         >
//           {loading ? "Đang tạo..." : "Bắt đầu Assessment"}
//         </Button>
//       )}
//
//       {/* ĐÃ CÓ TEST NHƯNG CHƯA NỘP */}
//       {testData && !completed && (
//         <div className="space-y-3">
//           <Alert className="border-violet-300 bg-violet-50">
//             <AlertTitle>Assessment Test đã sẵn sàng</AlertTitle>
//             <AlertDescription>
//               QuestionBankId: {testData.questionBankId}
//               <br />
//               RubricTemplateId: {testData.rubricTemplateId}
//             </AlertDescription>
//           </Alert>
//
//           <Button asChild>
//             <a href={`/candidate/test/${testData.jobPostId}`}>
//               Bắt đầu bài test
//             </a>
//           </Button>
//         </div>
//       )}
//
//       {/* ĐÃ NỘP BÀI */}
//       {completed && (
//         <Alert className="border-emerald-300 bg-emerald-50">
//           <AlertTitle>Bạn đã hoàn thành bài test</AlertTitle>
//
//           {/* loading kết quả */}
//           {loadingResult && (
//             <AlertDescription>Đang tải kết quả…</AlertDescription>
//           )}
//
//           {/* chưa có review */}
//           {!loadingResult && !review && (
//             <AlertDescription>
//               Bài test của bạn đã được nộp. Vui lòng đợi recruiter review.
//             </AlertDescription>
//           )}
//
//           {/* đã có review */}
//           {!loadingResult && review && (
//             <AlertDescription className="space-y-2">
//               <div>
//                 <span className="font-semibold">Điểm đánh giá: </span>
//                 {finalScore ?? review.score ?? "—"}
//               </div>
//               <div>
//                 <span className="font-semibold">Nhận xét: </span>
//                 {review.comment ?? "—"}
//               </div>
//               {review.reviewedAt && (
//                 <div className="text-muted-foreground text-xs">
//                   Reviewed at: {new Date(review.reviewedAt).toLocaleString()}
//                 </div>
//               )}
//             </AlertDescription>
//           )}
//
//           <div className="mt-3">
//             <Button
//               disabled
//               variant="secondary"
//             >
//               Bạn đã hoàn thành bài test
//             </Button>
//           </div>
//         </Alert>
//       )}
//     </div>
//   );
// }
//
// /* =====================
//    Trang Interview Hub cho ứng viên
//    ===================== */
//
// export function CandidateInterviewPage() {
//   const { data, isLoading } = useMyApplications(1, 50);
//   const list = useMemo(() => data?.items ?? [], [data]);
//   const [selectedJobPostId, setSelectedJobPostId] = useState<number | null>(
//     () => (list[0]?.jobPostId ?? null) as number | null
//   );
//
//   const currentApp: ApplicationSummary | undefined = useMemo(
//     () => list.find((x) => x.jobPostId === selectedJobPostId),
//     [list, selectedJobPostId]
//   );
//
//   return (
//     <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:px-8">
//       <div className="flex flex-col gap-2">
//         <h1 className="text-2xl font-semibold">Interview Hub cho ứng viên</h1>
//         <p className="text-muted-foreground text-sm">
//           Xem trạng thái từng đơn ứng tuyển, lịch phỏng vấn, bài test và kết quả
//           – mô phỏng cổng candidate của các công ty big tech.
//         </p>
//       </div>
//
//       <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
//         <Card>
//           <CardHeader>
//             <CardTitle>Applications của bạn</CardTitle>
//             <CardDescription>
//               Mỗi dòng tương ứng với một job / vị trí mà bạn đã apply.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             {isLoading && <div>Đang tải danh sách…</div>}
//             {!isLoading && list.length === 0 && (
//               <div className="text-muted-foreground text-sm">
//                 Bạn chưa có application nào.
//               </div>
//             )}
//
//             {!isLoading && list.length > 0 && (
//               <ScrollArea className="max-h-[480px] pr-2">
//                 <div className="space-y-3">
//                   {list.map((app) => (
//                     <button
//                       key={app.jobPostId}
//                       onClick={() => setSelectedJobPostId(app.jobPostId)}
//                       className={`hover:bg-muted/60 w-full rounded-xl border p-3 text-left transition ${
//                         selectedJobPostId === app.jobPostId
//                           ? "border-primary bg-primary/5"
//                           : "border-border"
//                       }`}
//                     >
//                       <div className="flex flex-col gap-1">
//                         <div className="flex items-center justify-between gap-2">
//                           <div className="font-medium">
//                             {app.job?.title ?? "(No title)"}
//                           </div>
//                           <StagePill stage={app.latestStage} />
//                         </div>
//                         <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
//                           <span>{app.job?.company?.name ?? "—"}</span>
//                           <span>•</span>
//                           <span>
//                             Applied: <DateText value={app.appliedAt} />
//                           </span>
//                           {app.jobPostId && (
//                             <>
//                               <span>•</span>
//                               <span>JobPostId: {app.jobPostId}</span>
//                             </>
//                           )}
//                         </div>
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               </ScrollArea>
//             )}
//           </CardContent>
//         </Card>
//
//         <ApplicationDetailPanel application={currentApp} />
//       </div>
//     </div>
//   );
// }
//
// /* =====================
//    Panel chi tiết 1 application
//    ===================== */
//
// function ApplicationDetailPanel({
//   application,
// }: {
//   application?: ApplicationSummary;
// }) {
//   const jobPostId = application?.jobPostId ?? null;
//
//   const { data: statusData } = useStatus(jobPostId);
//   const { data: interviews } = useInterviews(jobPostId);
//
//   if (!application || !jobPostId) {
//     return (
//       <Card className="flex items-center justify-center">
//         <CardContent>
//           <div className="text-muted-foreground text-sm">
//             Chọn một application ở cột bên trái để xem chi tiết.
//           </div>
//         </CardContent>
//       </Card>
//     );
//   }
//
//   const currentStage: Stage = application.latestStage;
//   const stages = statusData?.stages ?? [];
//   const sortedStages = [...stages].sort(
//     (a, b) => STAGE_ORDER[a.stage] - STAGE_ORDER[b.stage]
//   );
//
//   return (
//     <Card className="flex flex-col">
//       <CardHeader className="space-y-2">
//         <div className="flex flex-wrap items-center justify-between gap-2">
//           <div>
//             <CardTitle>{application.job?.title ?? "(No title)"}</CardTitle>
//             <CardDescription className="mt-1">
//               {application.job?.company?.name ?? "—"} • JobPostId: {jobPostId}
//             </CardDescription>
//           </div>
//           <StagePill stage={currentStage} />
//         </div>
//
//         {currentStage === "assessment" && (
//           <Alert className="mt-2 border-violet-200">
//             <Info className="h-4 w-4" />
//             <AlertTitle>Stage Assessment</AlertTitle>
//             <AlertDescription>
//               Bạn sẽ nhận được bài test online (coding / quiz). Hãy chuẩn bị môi
//               trường yên tĩnh, đường truyền ổn định trước khi bắt đầu.
//             </AlertDescription>
//           </Alert>
//         )}
//
//         {currentStage === "interview_tech" && (
//           <Alert className="mt-2 border-indigo-200">
//             <Info className="h-4 w-4" />
//             <AlertTitle>Stage Technical Interview</AlertTitle>
//             <AlertDescription>
//               Đây là vòng phỏng vấn kỹ thuật chính. Hãy xem kỹ lịch ở tab{" "}
//               <b>Interviews</b> bên dưới.
//             </AlertDescription>
//           </Alert>
//         )}
//
//         {currentStage === "offer_extended" && (
//           <Alert className="mt-2 border-emerald-300 bg-emerald-50">
//             <Info className="h-4 w-4" />
//             <AlertTitle>Chúc mừng! Offer đã được gửi.</AlertTitle>
//             <AlertDescription>
//               Tuyển dụng sẽ liên hệ để trao đổi chi tiết hợp đồng, lương, stock
//               và thời gian bắt đầu.
//             </AlertDescription>
//           </Alert>
//         )}
//
//         {currentStage === "rejected" && (
//           <Alert
//             variant="destructive"
//             className="mt-2"
//           >
//             <AlertTitle>Kết quả: Rejected</AlertTitle>
//             <AlertDescription>
//               Rất tiếc application này không được chọn. Bạn vẫn có thể apply cho
//               các vị trí khác phù hợp hơn trong tương lai.
//             </AlertDescription>
//           </Alert>
//         )}
//       </CardHeader>
//
//       <CardContent className="flex flex-1 flex-col">
//         <Tabs
//           defaultValue="timeline"
//           className="flex flex-1 flex-col"
//         >
//           <TabsList className="mb-3 w-fit">
//             <TabsTrigger value="timeline">Timeline</TabsTrigger>
//             <TabsTrigger value="interviews">Interviews</TabsTrigger>
//             <TabsTrigger value="assessment">Assessment</TabsTrigger>
//             <TabsTrigger value="feedback">Feedback (read-only)</TabsTrigger>
//           </TabsList>
//
//           {/* TAB TIMELINE */}
//           <TabsContent
//             value="timeline"
//             className="flex-1"
//           >
//             {!sortedStages.length && (
//               <div className="text-muted-foreground text-sm">
//                 Chưa có dữ liệu timeline cho application này.
//               </div>
//             )}
//             {sortedStages.length > 0 && (
//               <div className="space-y-3">
//                 {sortedStages.map((s) => (
//                   <div
//                     key={`${s.stage}-${s.sequence}-${s.enteredAt}`}
//                     className="bg-muted/40 relative rounded-lg border p-3 pl-9 text-sm"
//                   >
//                     <div className="bg-background absolute left-0 top-4 flex h-6 w-6 items-center justify-center rounded-full border">
//                       <CalendarDays className="h-4 w-4" />
//                     </div>
//                     <div className="flex flex-wrap items-center gap-2">
//                       <StagePill stage={s.stage} />
//                       <span className="text-muted-foreground text-xs">
//                         Entered: <DateText value={s.enteredAt} />
//                       </span>
//                       {s.exitedAt && (
//                         <span className="text-muted-foreground text-xs">
//                           • Exited: <DateText value={s.exitedAt} />
//                         </span>
//                       )}
//                       <span className="text-muted-foreground text-xs">
//                         • Seq #{s.sequence}
//                       </span>
//                     </div>
//                     <StageCopy stage={s.stage} />
//                   </div>
//                 ))}
//               </div>
//             )}
//           </TabsContent>
//
//           {/* TAB INTERVIEWS */}
//           <TabsContent
//             value="interviews"
//             className="flex-1"
//           >
//             {!interviews?.length && (
//               <div className="text-muted-foreground text-sm">
//                 Hiện chưa có lịch phỏng vấn nào được tạo cho application này.
//               </div>
//             )}
//             {interviews?.length ? (
//               <div className="space-y-4">
//                 {interviews.map((iv) => (
//                   <div
//                     key={iv.id}
//                     className="rounded-xl border p-3 text-sm shadow-sm"
//                   >
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                       <div className="flex flex-col gap-1">
//                         <div className="flex flex-wrap items-center gap-2">
//                           <Badge variant="outline">
//                             #{iv.id} • {iv.stageType} • {iv.status}
//                           </Badge>
//                           {iv.locationType === "ONLINE" && (
//                             <Badge variant="secondary">Online</Badge>
//                           )}
//                         </div>
//                         <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
//                           <Clock className="h-3 w-3" />
//                           <span>
//                             <DateText value={iv.scheduledStart ?? null} /> →{" "}
//                             <DateText value={iv.scheduledEnd ?? null} />
//                           </span>
//                           <span>({iv.timezone ?? "UTC"})</span>
//                         </div>
//                       </div>
//                       {iv.meetingLink && (
//                         <Button
//                           size="sm"
//                           variant="outline"
//                           asChild
//                           className="flex items-center gap-1"
//                         >
//                           <a
//                             href={iv.meetingLink}
//                             target="_blank"
//                             rel="noreferrer"
//                           >
//                             Join meeting
//                             <ExternalLink className="h-3 w-3" />
//                           </a>
//                         </Button>
//                       )}
//                     </div>
//
//                     {iv.assignments?.length ? (
//                       <div className="mt-2 flex items-start gap-1 text-xs">
//                         <Users className="mt-[2px] h-3 w-3" />
//                         <span>
//                           Panel:{" "}
//                           {iv.assignments
//                             .map(
//                               (a) =>
//                                 `${a.role}#${a.interviewerId}${
//                                   a.required ? "*" : ""
//                                 }`
//                             )
//                             .join(", ")}
//                         </span>
//                       </div>
//                     ) : null}
//
//                     <FeedbackList ivId={iv.id} />
//                   </div>
//                 ))}
//               </div>
//             ) : null}
//           </TabsContent>
//
//           {/* TAB ASSESSMENT */}
//           <TabsContent
//             value="assessment"
//             className="flex-1"
//           >
//             <AssessmentPanel jobPostId={jobPostId} />
//           </TabsContent>
//
//           {/* TAB FEEDBACK */}
//           <TabsContent
//             value="feedback"
//             className="flex-1"
//           >
//             <p className="text-muted-foreground mb-2 text-sm">
//               Đây là tổng hợp feedback đã ghi cho các vòng interview của
//               application này (chỉ đọc, backend đã áp dụng rule lock).
//             </p>
//             {!interviews?.length && (
//               <div className="text-muted-foreground text-xs">
//                 Chưa có interview nên chưa có feedback.
//               </div>
//             )}
//             {interviews?.length ? (
//               <div className="space-y-4">
//                 {interviews.map((iv) => (
//                   <div
//                     key={iv.id}
//                     className="rounded-xl border p-3 text-sm"
//                   >
//                     <div className="mb-1 flex items-center justify-between gap-2">
//                       <div className="flex flex-wrap items-center gap-2 text-xs">
//                         <Badge variant="outline">
//                           #{iv.id} • {iv.stageType}
//                         </Badge>
//                         <span className="text-muted-foreground">
//                           <Clock className="mr-1 inline-block h-3 w-3" />
//                           <DateText value={iv.scheduledStart ?? null} />
//                         </span>
//                       </div>
//                     </div>
//                     <FeedbackList ivId={iv.id} />
//                   </div>
//                 ))}
//               </div>
//             ) : null}
//           </TabsContent>
//         </Tabs>
//       </CardContent>
//     </Card>
//   );
// }
//
// export default function CandidateInterviewPageWrapper() {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <CandidateInterviewPage />
//     </QueryClientProvider>
//   );
// }
//
// /* =====================
//    Copy mô tả từng stage
//    ===================== */
//
// function StageCopy({ stage }: { stage: Stage }) {
//   let text: string | null = null;
//   if (stage === "applied") {
//     text =
//       "Hệ thống đã nhận application của bạn. Recruiter sẽ review CV trong vài ngày làm việc.";
//   } else if (stage === "application_review") {
//     text =
//       "Team tuyển dụng đang review hồ sơ. Ở các công ty lớn giai đoạn này thường kéo dài 3–7 ngày.";
//   } else if (stage === "screening") {
//     text =
//       "Vòng screening (recruiter / HR phone screen): trao đổi tổng quan về kinh nghiệm, kỳ vọng và quy trình phỏng vấn.";
//   } else if (stage === "assessment") {
//     text =
//       "Vòng assessment: online test (coding / logic / personality). Link bài test thường gửi qua email hoặc làm trực tiếp trên portal.";
//   } else if (stage === "interview_tech") {
//     text =
//       "Vòng phỏng vấn kỹ thuật (1 hoặc nhiều session). Có thể gồm coding interview, system design, bug-fix hoặc code review.";
//   } else if (stage === "interview_manager") {
//     text =
//       "Vòng manager / hiring manager: tập trung vào team fit, ownership, cách làm việc và văn hoá.";
//   } else if (stage === "offer_extended") {
//     text =
//       "Offer đã được gửi. Bạn sẽ thương lượng chi tiết package (base, bonus, stock) và thời gian onboard.";
//   } else if (stage === "offer_accepted") {
//     text =
//       "Bạn đã nhận offer. HR sẽ gửi các bước tiếp theo về background check và onboarding.";
//   } else if (stage === "rejected") {
//     text =
//       "Application này không được chọn. Bạn có thể tiếp tục apply cho các vị trí khác trong tương lai.";
//   } else if (stage === "withdrawn") {
//     text = "Application đã được rút bởi bạn hoặc theo trao đổi với recruiter.";
//   }
//
//   if (!text) return null;
//   return (
//     <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{text}</p>
//   );
// }
"use client";

import React, { useEffect, useMemo, useState } from "react";
import useSWR from "swr";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CalendarDays, Clock, ExternalLink, Info, Users } from "lucide-react";

import {
  ApplicationSummary,
  Stage,
  STAGE_LABEL,
  STAGE_ORDER,
} from "@/components/admins/interviews/type";
import {
  API_BASE,
  authFetcher,
  startAssessment,
  useAssessmentTest,
  useAssessmentResult, // candidate hook đã sửa: luôn fetch theo current user
  useInterviews,
  useStatus,
} from "@/components/admins/interviews/api";
import { DateText, FeedbackList } from "@/components/admins/interviews/helper";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/* =====================
   Query client (vá nhanh)
   ===================== */
const queryClient = new QueryClient();

/* =====================
   Helper hiển thị Stage
   ===================== */

function stageColor(stage: Stage): string {
  switch (stage) {
    case "applied":
      return "bg-sky-100 text-sky-700 border-sky-200";
    case "application_review":
      return "bg-slate-100 text-slate-700 border-slate-200";
    case "screening":
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "assessment":
      return "bg-violet-100 text-violet-700 border-violet-200";
    case "interview_tech":
      return "bg-indigo-100 text-indigo-700 border-indigo-200";
    case "interview_manager":
      return "bg-orange-100 text-orange-700 border-orange-200";
    case "offer_extended":
    case "offer_accepted":
      return "bg-green-100 text-green-700 border-green-200";
    case "rejected":
    case "withdrawn":
      return "bg-rose-100 text-rose-700 border-rose-200";
    default:
      return "bg-muted text-foreground border-border";
  }
}

function StagePill({ stage }: { stage: Stage }) {
  return (
    <span
      className={
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium " +
        stageColor(stage)
      }
    >
      {STAGE_LABEL[stage]}
    </span>
  );
}

/* =====================
   Hook riêng cho candidate
   GET /applications/my
   ===================== */

function useMyApplications(page = 1, limit = 50) {
  const url = `${API_BASE}/applications/my?page=${page}&limit=${limit}`;
  return useSWR<{ items: ApplicationSummary[]; page: number; limit: number }>(
    url,
    authFetcher
  );
}

/* =====================
   Panel Assessment cho candidate
   ===================== */

function AssessmentPanel({ jobPostId }: { jobPostId: number }) {
  const { data: statusData } = useStatus(jobPostId);
  const stage = statusData?.stages?.at(-1)?.stage;

  const { data: testData, mutate } = useAssessmentTest(jobPostId);
  const [loading, setLoading] = useState(false);

  // SERVER-TRUTH: luôn fetch result để biết đã nộp/review chưa
  const { data: assessmentResult, isLoading: loadingResult } =
    useAssessmentResult(jobPostId);

  const completed = !!assessmentResult?.result;
  const review = assessmentResult?.result?.resultData?.review;
  const finalScore = assessmentResult?.result?.score;

  // lưu lại cho UX (không dùng để quyết định)
  useEffect(() => {
    if (completed) {
      localStorage.setItem(`assessment_completed_${jobPostId}`, "true");
    }
  }, [completed, jobPostId]);

  const handleStart = async () => {
    setLoading(true);
    try {
      const bankId = prompt("Nhập QuestionBankId bạn muốn dùng:");
      if (!bankId) return alert("Bạn phải nhập bankId");

      await startAssessment(jobPostId, Number(bankId));
      await mutate();
      alert("Assessment Test đã được tạo!");
    } catch (err: any) {
      // nếu backend chặn start lại => show message rõ
      const msg =
        err?.response?.data?.message ??
        "Không thể bắt đầu lại bài test vì bạn đã nộp hoặc đã được review.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  if (stage !== "assessment") {
    return (
      <div className="text-muted-foreground text-sm">
        Stage hiện tại không phải Assessment.
      </div>
    );
  }

  return (
    <div className="space-y-4 text-sm">
      <p>
        Đây là bài test online cho vòng Assessment. Khi bạn nhấn “Bắt đầu”, hệ
        thống sẽ tạo test và chuyển bạn đến giao diện làm bài.
      </p>

      {/* CHƯA CÓ TEST VÀ CHƯA NỘP */}
      {!testData && !completed && (
        <Button
          disabled={loading}
          onClick={handleStart}
        >
          {loading ? "Đang tạo..." : "Bắt đầu Assessment"}
        </Button>
      )}

      {/* ĐÃ CÓ TEST NHƯNG CHƯA NỘP */}
      {testData && !completed && (
        <div className="space-y-3">
          <Alert className="border-violet-300 bg-violet-50">
            <AlertTitle>Assessment Test đã sẵn sàng</AlertTitle>
            <AlertDescription>
              QuestionBankId: {testData.questionBankId}
              <br />
              RubricTemplateId: {testData.rubricTemplateId}
            </AlertDescription>
          </Alert>

          <Button asChild>
            <a href={`/candidate/test/${testData.jobPostId}`}>
              Bắt đầu bài test
            </a>
          </Button>
        </div>
      )}

      {/* ĐÃ NỘP / ĐÃ REVIEW */}
      {completed && (
        <Alert className="border-emerald-300 bg-emerald-50">
          <AlertTitle>Bạn đã hoàn thành bài test</AlertTitle>

          {loadingResult && (
            <AlertDescription>Đang tải kết quả…</AlertDescription>
          )}

          {!loadingResult && !review && (
            <AlertDescription>
              Bài test của bạn đã được nộp. Vui lòng đợi recruiter review.
            </AlertDescription>
          )}

          {!loadingResult && review && (
            <AlertDescription className="space-y-2">
              <div>
                <span className="font-semibold">Điểm đánh giá: </span>
                {Number(finalScore ?? review.score) || "—"}
              </div>
              <div>
                <span className="font-semibold">Nhận xét: </span>
                {review.comment ?? "—"}
              </div>
              {review.reviewedAt && (
                <div className="text-muted-foreground text-xs">
                  Reviewed at: {new Date(review.reviewedAt).toLocaleString()}
                </div>
              )}
            </AlertDescription>
          )}

          <div className="mt-3">
            <Button
              disabled
              variant="secondary"
            >
              Bạn đã hoàn thành bài test
            </Button>
          </div>
        </Alert>
      )}
    </div>
  );
}

/* =====================
   Trang Interview Hub cho ứng viên
   ===================== */

export function CandidateInterviewPage() {
  const { data, isLoading } = useMyApplications(1, 50);
  const list = useMemo(() => data?.items ?? [], [data]);
  const [selectedJobPostId, setSelectedJobPostId] = useState<number | null>(
    () => (list[0]?.jobPostId ?? null) as number | null
  );

  const currentApp: ApplicationSummary | undefined = useMemo(
    () => list.find((x) => x.jobPostId === selectedJobPostId),
    [list, selectedJobPostId]
  );

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:px-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Interview Hub cho ứng viên</h1>
        <p className="text-muted-foreground text-sm">
          Xem trạng thái từng đơn ứng tuyển, lịch phỏng vấn, bài test và kết quả
          – mô phỏng cổng candidate của các công ty big tech.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Applications của bạn</CardTitle>
            <CardDescription>
              Mỗi dòng tương ứng với một job / vị trí mà bạn đã apply.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && <div>Đang tải danh sách…</div>}
            {!isLoading && list.length === 0 && (
              <div className="text-muted-foreground text-sm">
                Bạn chưa có application nào.
              </div>
            )}

            {!isLoading && list.length > 0 && (
              <ScrollArea className="max-h-[480px] pr-2">
                <div className="space-y-3">
                  {list.map((app) => (
                    <button
                      key={app.jobPostId}
                      onClick={() => setSelectedJobPostId(app.jobPostId)}
                      className={`hover:bg-muted/60 w-full rounded-xl border p-3 text-left transition ${
                        selectedJobPostId === app.jobPostId
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-medium">
                            {app.job?.title ?? "(No title)"}
                          </div>
                          <StagePill stage={app.latestStage} />
                        </div>
                        <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
                          <span>{app.job?.company?.name ?? "—"}</span>
                          <span>•</span>
                          <span>
                            Applied: <DateText value={app.appliedAt} />
                          </span>
                          {app.jobPostId && (
                            <>
                              <span>•</span>
                              <span>JobPostId: {app.jobPostId}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>

        <ApplicationDetailPanel application={currentApp} />
      </div>
    </div>
  );
}

/* =====================
   Panel chi tiết 1 application
   ===================== */

function ApplicationDetailPanel({
  application,
}: {
  application?: ApplicationSummary;
}) {
  const jobPostId = application?.jobPostId ?? null;

  const { data: statusData } = useStatus(jobPostId);
  const { data: interviews } = useInterviews(jobPostId);

  if (!application || !jobPostId) {
    return (
      <Card className="flex items-center justify-center">
        <CardContent>
          <div className="text-muted-foreground text-sm">
            Chọn một application ở cột bên trái để xem chi tiết.
          </div>
        </CardContent>
      </Card>
    );
  }

  const currentStage: Stage = application.latestStage;
  const stages = statusData?.stages ?? [];
  const sortedStages = [...stages].sort(
    (a, b) => STAGE_ORDER[a.stage] - STAGE_ORDER[b.stage]
  );

  return (
    <Card className="flex flex-col">
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>{application.job?.title ?? "(No title)"}</CardTitle>
            <CardDescription className="mt-1">
              {application.job?.company?.name ?? "—"} • JobPostId: {jobPostId}
            </CardDescription>
          </div>
          <StagePill stage={currentStage} />
        </div>

        {currentStage === "assessment" && (
          <Alert className="mt-2 border-violet-200">
            <Info className="h-4 w-4" />
            <AlertTitle>Stage Assessment</AlertTitle>
            <AlertDescription>
              Bạn sẽ nhận được bài test online (coding / quiz). Hãy chuẩn bị môi
              trường yên tĩnh, đường truyền ổn định trước khi bắt đầu.
            </AlertDescription>
          </Alert>
        )}

        {currentStage === "interview_tech" && (
          <Alert className="mt-2 border-indigo-200">
            <Info className="h-4 w-4" />
            <AlertTitle>Stage Technical Interview</AlertTitle>
            <AlertDescription>
              Đây là vòng phỏng vấn kỹ thuật chính. Hãy xem kỹ lịch ở tab{" "}
              <b>Interviews</b> bên dưới.
            </AlertDescription>
          </Alert>
        )}

        {currentStage === "offer_extended" && (
          <Alert className="mt-2 border-emerald-300 bg-emerald-50">
            <Info className="h-4 w-4" />
            <AlertTitle>Chúc mừng! Offer đã được gửi.</AlertTitle>
            <AlertDescription>
              Tuyển dụng sẽ liên hệ để trao đổi chi tiết hợp đồng, lương, stock
              và thời gian bắt đầu.
            </AlertDescription>
          </Alert>
        )}

        {currentStage === "rejected" && (
          <Alert
            variant="destructive"
            className="mt-2"
          >
            <AlertTitle>Kết quả: Rejected</AlertTitle>
            <AlertDescription>
              Rất tiếc application này không được chọn. Bạn có thể apply cho các
              vị trí khác phù hợp hơn trong tương lai.
            </AlertDescription>
          </Alert>
        )}
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <Tabs
          defaultValue="timeline"
          className="flex flex-1 flex-col"
        >
          <TabsList className="mb-3 w-fit">
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="interviews">Interviews</TabsTrigger>
            <TabsTrigger value="assessment">Assessment</TabsTrigger>
            <TabsTrigger value="feedback">Feedback (read-only)</TabsTrigger>
          </TabsList>

          <TabsContent
            value="timeline"
            className="flex-1"
          >
            {!sortedStages.length && (
              <div className="text-muted-foreground text-sm">
                Chưa có dữ liệu timeline cho application này.
              </div>
            )}
            {sortedStages.length > 0 && (
              <div className="space-y-3">
                {sortedStages.map((s) => (
                  <div
                    key={`${s.stage}-${s.sequence}-${s.enteredAt}`}
                    className="bg-muted/40 relative rounded-lg border p-3 pl-9 text-sm"
                  >
                    <div className="bg-background absolute left-0 top-4 flex h-6 w-6 items-center justify-center rounded-full border">
                      <CalendarDays className="h-4 w-4" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StagePill stage={s.stage} />
                      <span className="text-muted-foreground text-xs">
                        Entered: <DateText value={s.enteredAt} />
                      </span>
                      {s.exitedAt && (
                        <span className="text-muted-foreground text-xs">
                          • Exited: <DateText value={s.exitedAt} />
                        </span>
                      )}
                      <span className="text-muted-foreground text-xs">
                        • Seq #{s.sequence}
                      </span>
                    </div>
                    <StageCopy stage={s.stage} />
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent
            value="interviews"
            className="flex-1"
          >
            {!interviews?.length && (
              <div className="text-muted-foreground text-sm">
                Hiện chưa có lịch phỏng vấn nào được tạo cho application này.
              </div>
            )}
            {interviews?.length ? (
              <div className="space-y-4">
                {interviews.map((iv) => (
                  <div
                    key={iv.id}
                    className="rounded-xl border p-3 text-sm shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline">
                            #{iv.id} • {iv.stageType} • {iv.status}
                          </Badge>
                          {iv.locationType === "ONLINE" && (
                            <Badge variant="secondary">Online</Badge>
                          )}
                        </div>
                        <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
                          <Clock className="h-3 w-3" />
                          <span>
                            <DateText value={iv.scheduledStart ?? null} /> →{" "}
                            <DateText value={iv.scheduledEnd ?? null} />
                          </span>
                          <span>({iv.timezone ?? "UTC"})</span>
                        </div>
                      </div>
                      {iv.meetingLink && (
                        <Button
                          size="sm"
                          variant="outline"
                          asChild
                          className="flex items-center gap-1"
                        >
                          <a
                            href={iv.meetingLink}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Join meeting
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      )}
                    </div>

                    {iv.assignments?.length ? (
                      <div className="mt-2 flex items-start gap-1 text-xs">
                        <Users className="mt-[2px] h-3 w-3" />
                        <span>
                          Panel:{" "}
                          {iv.assignments
                            .map(
                              (a) =>
                                `${a.role}#${a.interviewerId}${
                                  a.required ? "*" : ""
                                }`
                            )
                            .join(", ")}
                        </span>
                      </div>
                    ) : null}

                    <FeedbackList ivId={iv.id} />
                  </div>
                ))}
              </div>
            ) : null}
          </TabsContent>

          <TabsContent
            value="assessment"
            className="flex-1"
          >
            <AssessmentPanel jobPostId={jobPostId} />
          </TabsContent>

          <TabsContent
            value="feedback"
            className="flex-1"
          >
            <p className="text-muted-foreground mb-2 text-sm">
              Đây là tổng hợp feedback đã ghi cho các vòng interview của
              application này (chỉ đọc, backend đã áp dụng rule lock).
            </p>
            {!interviews?.length && (
              <div className="text-muted-foreground text-xs">
                Chưa có interview nên chưa có feedback.
              </div>
            )}
            {interviews?.length ? (
              <div className="space-y-4">
                {interviews.map((iv) => (
                  <div
                    key={iv.id}
                    className="rounded-xl border p-3 text-sm"
                  >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Badge variant="outline">
                          #{iv.id} • {iv.stageType}
                        </Badge>
                        <span className="text-muted-foreground">
                          <Clock className="mr-1 inline-block h-3 w-3" />
                          <DateText value={iv.scheduledStart ?? null} />
                        </span>
                      </div>
                    </div>
                    <FeedbackList ivId={iv.id} />
                  </div>
                ))}
              </div>
            ) : null}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

/* =====================
   Wrapper bọc QueryClientProvider
   ===================== */

export default function CandidateInterviewPageWrapper() {
  return (
    <QueryClientProvider client={queryClient}>
      <CandidateInterviewPage />
    </QueryClientProvider>
  );
}

/* =====================
   Copy mô tả từng stage
   ===================== */

function StageCopy({ stage }: { stage: Stage }) {
  let text: string | null = null;
  if (stage === "applied") {
    text =
      "Hệ thống đã nhận application của bạn. Recruiter sẽ review CV trong vài ngày làm việc.";
  } else if (stage === "application_review") {
    text =
      "Team tuyển dụng đang review hồ sơ. Ở các công ty lớn giai đoạn này thường kéo dài 3–7 ngày.";
  } else if (stage === "screening") {
    text =
      "Vòng screening (recruiter / HR phone screen): trao đổi tổng quan về kinh nghiệm, kỳ vọng và quy trình phỏng vấn.";
  } else if (stage === "assessment") {
    text =
      "Vòng assessment: online test (coding / logic / personality). Link bài test thường gửi qua email hoặc làm trực tiếp trên portal.";
  } else if (stage === "interview_tech") {
    text =
      "Vòng phỏng vấn kỹ thuật (1 hoặc nhiều session). Có thể gồm coding interview, system design, bug-fix hoặc code review.";
  } else if (stage === "interview_manager") {
    text =
      "Vòng manager / hiring manager: tập trung vào team fit, ownership, cách làm việc và văn hoá.";
  } else if (stage === "offer_extended") {
    text =
      "Offer đã được gửi. Bạn sẽ thương lượng chi tiết package (base, bonus, stock) và thời gian onboard.";
  } else if (stage === "offer_accepted") {
    text =
      "Bạn đã nhận offer. HR sẽ gửi các bước tiếp theo về background check và onboarding.";
  } else if (stage === "rejected") {
    text =
      "Application này không được chọn. Bạn có thể tiếp tục apply cho các vị trí khác trong tương lai.";
  } else if (stage === "withdrawn") {
    text = "Application đã được rút bởi bạn hoặc theo trao đổi với recruiter.";
  }

  if (!text) return null;
  return (
    <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{text}</p>
  );
}
