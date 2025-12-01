// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { toast } from "sonner";
// import useSWR from "swr";
// import React from "react";
// import { Button } from "@/components/ui/button";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Separator } from "@/components/ui/separator";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Checkbox } from "@/components/ui/checkbox";
// import {
//   API_BASE,
//   authFetcher,
//   createAssessmentTest,
// } from "@/components/admins/interviews/api";
// import { getAccessToken } from "@/api/token";
//
// /* =====================
//    Types: context từ ApplicationAdminPage
//    ===================== */
//
// type QuestionsApplicationContext = {
//   jobPostId: number;
//   candidate?: {
//     displayName?: string | null;
//     email?: string | null;
//   } | null;
//   job?: {
//     title?: string | null;
//   } | null;
// };
//
// type QuestionsSetupPageProps = {
//   jobPostId?: number | null;
//   application?: QuestionsApplicationContext | null;
// };
//
// /* =====================
//    Questions – Wizard 3 bước
//    ===================== */
//
// function QuestionsPanel({ jobPostId, application }: QuestionsSetupPageProps) {
//   const [q, setQ] = React.useState("");
//   const [step, setStep] = React.useState<1 | 2 | 3>(1);
//   const [newText, setNewText] = React.useState("");
//   const [newCompetency, setNewCompetency] = React.useState("");
//   const [bankIdForTest, setBankIdForTest] = React.useState<number | "">("");
//
//   const { data, mutate, isLoading } = useSWR(
//     () => `${API_BASE}/interviews${q ? `?q=${encodeURIComponent(q)}` : ""}`,
//     authFetcher
//   );
//
//   // Tạo question – chỉ gọi ở Bước 3
//   async function createQuestion() {
//     if (!newText.trim()) {
//       toast.error("Nhập nội dung câu hỏi");
//       return;
//     }
//     try {
//       await authFetcher(`${API_BASE}/interviews`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           text: newText.trim(),
//           competencyKey: newCompetency.trim() || undefined,
//         }),
//       });
//       toast.success("Đã tạo câu hỏi");
//       setNewText("");
//       setNewCompetency("");
//       setStep(1); // quay lại bước 1 sau khi tạo thành công
//       mutate();
//     } catch (e) {
//       toast.error("Lỗi tạo question", { description: String(e) });
//     }
//   }
//
//   // CHỈ PATCH NHỮNG FIELD THAY ĐỔI
//   async function updateQuestion(
//     id: number,
//     patch: { text?: string; comp?: string }
//   ) {
//     const body: Record<string, any> = {};
//     if (patch.text !== undefined) {
//       body.text = patch.text;
//     }
//     if (patch.comp !== undefined) {
//       body.competencyKey = patch.comp || null;
//     }
//
//     // Không có gì thay đổi => không gọi API, không hiện toast
//     if (Object.keys(body).length === 0) return;
//
//     try {
//       await authFetcher(`${API_BASE}/interviews/${id}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });
//       toast.success("Đã cập nhật câu hỏi");
//       mutate();
//     } catch (e) {
//       toast.error("Lỗi cập nhật", { description: String(e) });
//     }
//   }
//
//   const canNextFromStep1 = newText.trim().length > 0;
//
//   function goNext() {
//     if (step === 1 && !canNextFromStep1) {
//       toast.error("Hãy nhập nội dung câu hỏi trước khi tiếp tục");
//       return;
//     }
//     setStep((s) => (s < 3 ? ((s + 1) as 2 | 3) : s));
//   }
//
//   function goPrev() {
//     setStep((s) => (s > 1 ? ((s - 1) as 1 | 2) : s));
//   }
//
//   const steps = [
//     { id: 1, label: "Nhập câu hỏi" },
//     { id: 2, label: "Thêm competency" },
//     { id: 3, label: "Xem lại & tạo" },
//   ];
//
//   return (
//     <div className="space-y-4">
//       {/* Context: Application / Job (nếu có) */}
//       {application && (
//         <div className="bg-muted/40 flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs">
//           <div className="space-y-1">
//             <div className="font-medium">
//               Ứng viên: {application.candidate?.displayName || "N/A"}
//             </div>
//             <div className="text-muted-foreground">
//               Email: {application.candidate?.email || "N/A"}
//             </div>
//           </div>
//           <div className="text-muted-foreground text-right">
//             <div>Job: {application.job?.title || "N/A"}</div>
//             <div>JobPostId: {jobPostId ?? application.jobPostId}</div>
//           </div>
//         </div>
//       )}
//
//       {/* Hướng dẫn tổng quát */}
//       <div className="bg-muted/40 rounded-md border p-3 text-sm">
//         <div className="mb-1 font-medium">Hướng dẫn tạo câu hỏi</div>
//         <ol className="list-decimal space-y-1 pl-4">
//           <li>Bước 1: Nhập nội dung câu hỏi.</li>
//           <li>
//             Bước 2: (Tuỳ chọn) điền <code>competencyKey</code> để phân nhóm câu
//             hỏi.
//           </li>
//           <li>Bước 3: Xem lại thông tin và nhấn &quot;Tạo Question&quot;.</li>
//         </ol>
//       </div>
//
//       {/* Stepper */}
//       <div className="flex items-center gap-2 text-xs font-medium">
//         {steps.map((s, idx) => {
//           const isActive = s.id === step;
//           const isDone = s.id < step;
//           return (
//             <React.Fragment key={s.id}>
//               <div
//                 className={[
//                   "flex items-center gap-2 rounded-full border px-3 py-1",
//                   isActive
//                     ? "bg-primary text-primary-foreground"
//                     : isDone
//                       ? "bg-muted text-foreground"
//                       : "bg-muted text-muted-foreground",
//                 ].join(" ")}
//               >
//                 <span className="bg-background inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px]">
//                   {s.id}
//                 </span>
//                 <span>{s.label}</span>
//               </div>
//               {idx < steps.length - 1 && (
//                 <div className="bg-border h-px flex-1" />
//               )}
//             </React.Fragment>
//           );
//         })}
//       </div>
//
//       {/* Nội dung từng bước */}
//       <div className="rounded-md border p-3">
//         {step === 1 && (
//           <div className="space-y-2">
//             <div className="text-sm font-medium">
//               Bước 1: Nhập nội dung câu hỏi
//             </div>
//             <div className="grid gap-1">
//               <Label>Nội dung</Label>
//               <Input
//                 value={newText}
//                 onChange={(e) => setNewText(e.target.value)}
//                 placeholder="Ví dụ: Giải thích sự khác nhau giữa REST và gRPC…"
//               />
//             </div>
//             <p className="text-muted-foreground text-xs">
//               Đây là text chính của câu hỏi hiển thị cho ứng viên/interviewer.
//             </p>
//           </div>
//         )}
//
//         {step === 2 && (
//           <div className="space-y-2">
//             <div className="text-sm font-medium">
//               Bước 2: Thêm competency (tuỳ chọn)
//             </div>
//             <div className="grid gap-1">
//               <Label>Competency (optional)</Label>
//               <Input
//                 value={newCompetency}
//                 onChange={(e) => setNewCompetency(e.target.value)}
//                 placeholder="VD: system_design, coding, culture_fit…"
//               />
//             </div>
//             <p className="text-muted-foreground text-xs">
//               Dùng để nhóm câu hỏi theo kỹ năng (competency). Bạn có thể bỏ
//               trống nếu không cần.
//             </p>
//           </div>
//         )}
//
//         {step === 3 && (
//           <div className="space-y-3">
//             <div className="text-sm font-medium">Bước 3: Xem lại & tạo</div>
//             <div className="bg-muted/30 rounded-md border p-3 text-sm">
//               <div className="text-muted-foreground text-xs uppercase">
//                 Preview
//               </div>
//               <div className="mt-1 font-medium">
//                 {newText.trim() || "Chưa nhập nội dung câu hỏi"}
//               </div>
//               <div className="text-muted-foreground mt-1 text-xs">
//                 competencyKey:{" "}
//                 {newCompetency.trim() || (
//                   <span className="italic">không có</span>
//                 )}
//               </div>
//             </div>
//             <p className="text-muted-foreground text-xs">
//               Nếu mọi thứ ổn, nhấn &quot;Tạo Question&quot; để lưu vào hệ thống.
//             </p>
//           </div>
//         )}
//
//         {/* Nút điều hướng bước */}
//         <div className="mt-4 flex items-center justify-between">
//           <Button
//             type="button"
//             variant="outline"
//             disabled={step === 1}
//             onClick={goPrev}
//           >
//             Bước trước
//           </Button>
//
//           {step < 3 ? (
//             <Button
//               type="button"
//               onClick={goNext}
//               disabled={step === 1 && !canNextFromStep1}
//             >
//               Tiếp tục
//             </Button>
//           ) : (
//             <Button
//               type="button"
//               onClick={createQuestion}
//               disabled={!canNextFromStep1}
//             >
//               Tạo Question
//             </Button>
//           )}
//         </div>
//       </div>
//
//       <Separator />
//
//       {/* Application Test area – dùng jobPostId / application */}
//       <div className="bg-muted/40 flex flex-col gap-2 rounded-md border px-3 py-2 text-sm md:flex-row md:items-center md:justify-between">
//         <span className="text-muted-foreground">
//           Sau khi đã có bộ câu hỏi hoặc Question Bank phù hợp, bạn có thể tạo
//           Application Test cho ứng viên (dựa trên JobPost / Application hiện
//           tại).
//         </span>
//
//         <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-end">
//           <div className="grid gap-1">
//             <Label className="text-xs">Bank ID (tuỳ chọn)</Label>
//             <Input
//               type="number"
//               className="h-8 w-40"
//               value={bankIdForTest}
//               onChange={(e) =>
//                 setBankIdForTest(e.target.value ? Number(e.target.value) : "")
//               }
//               placeholder="VD: 12"
//             />
//             <p className="text-muted-foreground text-[10px]">
//               ID này là Question Bank bạn đã tìm ở tab &quot;Question
//               Banks&quot;. Nếu bỏ trống, hệ thống sẽ dùng các câu hỏi đang list
//               ở dưới.
//             </p>
//           </div>
//
//           <Button
//             variant="outline"
//             size="sm"
//             onClick={async () => {
//               const jpId = jobPostId ?? (application as any)?.jobPostId;
//               if (!jpId) {
//                 toast.error(
//                   "Thiếu jobPostId / application context để tạo Application Test"
//                 );
//                 return;
//               }
//
//               // Nếu có Bank ID -> dùng bank sẵn có, KHÔNG tạo bank mới
//               if (bankIdForTest) {
//                 try {
//                   await createAssessmentTest(jpId, {
//                     questionBankId: Number(bankIdForTest),
//                     rubric: {
//                       name: application?.job?.title
//                         ? `Rubric cho assessment - ${application.job.title}`
//                         : `Rubric cho assessment JD #${jpId}`,
//                       scaleMax: 4,
//                     },
//                   });
//
//                   toast.success(
//                     `Đã tạo Assessment Test với QuestionBank #${bankIdForTest}`
//                   );
//                 } catch (e) {
//                   console.error(e);
//                   toast.error("Lỗi tạo Assessment Test", {
//                     description: String(e),
//                   });
//                 }
//                 return;
//               }
//
//               // Nếu KHÔNG có Bank ID -> giữ nguyên flow cũ (tạo bank từ list interviews)
//               const source = (data ?? []) as any[];
//               const picked = source.slice(0, 10);
//               if (!picked.length) {
//                 toast.error("Chưa có câu hỏi nào để tạo Assessment Test");
//                 return;
//               }
//
//               const questionsForTest = picked.map((it: any) => ({
//                 text: it.text as string,
//                 competencyKey: it.competencyKey ?? undefined,
//                 roleTag: "ASSESSMENT",
//               }));
//
//               try {
//                 await createAssessmentTest(jpId, {
//                   questionBank: {
//                     name: application?.job?.title
//                       ? `Assessment cho ${application.job.title}`
//                       : `Assessment cho JD #${jpId}`,
//                     interviews: questionsForTest,
//                   },
//                   rubric: {
//                     name: application?.job?.title
//                       ? `Rubric cho assessment - ${application.job.title}`
//                       : `Rubric cho assessment JD #${jpId}`,
//                     scaleMax: 4,
//                   },
//                 });
//
//                 toast.success("Đã tạo Assessment Test cho ứng viên");
//               } catch (e) {
//                 console.error(e);
//                 toast.error("Lỗi tạo Assessment Test", {
//                   description: String(e),
//                 });
//               }
//             }}
//           >
//             Application Test
//           </Button>
//         </div>
//       </div>
//
//       {/* Search */}
//       <div className="grid gap-2 md:grid-cols-3">
//         <div className="grid gap-1">
//           <Label>Tìm kiếm</Label>
//           <Input
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             placeholder="từ khoá…"
//           />
//         </div>
//         <div className="flex items-end">
//           <Button
//             variant="secondary"
//             className="w-full"
//             onClick={() => mutate()}
//           >
//             Refresh
//           </Button>
//         </div>
//       </div>
//
//       {/* List */}
//       <ScrollArea className="h-72 w-full rounded-md border p-2">
//         {isLoading ? (
//           "Đang tải…"
//         ) : (
//           <div className="space-y-2">
//             {(data ?? []).map((it: any) => (
//               <div
//                 key={it.id}
//                 className="flex flex-col gap-2 rounded-md border p-2"
//               >
//                 <div className="text-muted-foreground text-sm">#{it.id}</div>
//                 <div className="grid gap-2 md:grid-cols-3">
//                   {/* Text – chỉ update nếu thay đổi */}
//                   <Input
//                     defaultValue={it.text}
//                     onBlur={(e) => {
//                       const next = e.target.value;
//                       const current = it.text ?? "";
//                       if (next === current) return;
//                       updateQuestion(it.id, { text: next });
//                     }}
//                   />
//                   {/* Competency – chỉ update nếu thay đổi */}
//                   <Input
//                     defaultValue={it.competencyKey ?? ""}
//                     onBlur={(e) => {
//                       const next = e.target.value;
//                       const current = it.competencyKey ?? "";
//                       if (next === current) return;
//                       updateQuestion(it.id, { comp: next });
//                     }}
//                     placeholder="competency…"
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </ScrollArea>
//     </div>
//   );
// }
//
// /* =====================
//    Question Banks
//    ===================== */
//
// function QuestionBanksPanel() {
//   const [title, setTitle] = React.useState("");
//   const [isActive, setIsActive] = React.useState(true);
//   // const [createdById, setCreatedById] = React.useState<number>(1);
//   const [bankSearchTitle, setBankSearchTitle] = React.useState("");
//
//   const [attachIds, setAttachIds] = React.useState<number[]>([]);
//   const { data: interviews } = useSWR(`${API_BASE}/interviews`, authFetcher);
//
//   const { data: bankDetail, mutate: mutateBank } = useSWR(
//     () =>
//       bankSearchTitle.trim()
//         ? `${API_BASE}/question-banks?title=${encodeURIComponent(
//             bankSearchTitle.trim()
//           )}`
//         : null,
//     authFetcher
//   );
//
//   async function createBank() {
//     if (!title.trim()) {
//       toast.error("Nhập tiêu đề & createdById");
//       return;
//     }
//     try {
//       await authFetcher(`${API_BASE}/question-banks`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ title: title.trim(), isActive }),
//       });
//       toast.success("Đã tạo Question Bank");
//       setTitle("");
//     } catch (e) {
//       toast.error("Lỗi tạo bank", { description: String(e) });
//     }
//   }
//
//   async function attachToBank() {
//     if (!bankDetail?.id || attachIds.length === 0) {
//       toast.error("Chọn bank (tìm theo tên) và ít nhất 1 câu hỏi");
//       return;
//     }
//     try {
//       await authFetcher(
//         `${API_BASE}/question-banks/${bankDetail.id}/interviews`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             items: attachIds.map((id, i) => ({
//               questionId: id,
//               orderIndex: i + 1,
//             })),
//           }),
//         }
//       );
//       toast.success("Đã gắn câu hỏi vào bank");
//       setAttachIds([]);
//       mutateBank();
//     } catch (e) {
//       toast.error("Lỗi attach", { description: String(e) });
//     }
//   }
//
//   return (
//     <div className="space-y-6">
//       {/* Create bank */}
//       <div className="grid gap-2 md:grid-cols-4">
//         <div className="grid gap-1">
//           <Label>Tiêu đề Bank</Label>
//           <Input
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             placeholder="VD: General SWE Bank"
//           />
//         </div>
//         <div className="grid gap-1">
//           <Label>isActive</Label>
//           <div className="flex h-10 items-center gap-2 rounded-md border px-3">
//             <Checkbox
//               checked={isActive}
//               onCheckedChange={(v) => setIsActive(Boolean(v))}
//             />
//             <span>Kích hoạt</span>
//           </div>
//         </div>
//         {/*<div className="grid gap-1">*/}
//         {/*  <Label>createdById</Label>*/}
//         {/*  <Input*/}
//         {/*    type="number"*/}
//         {/*    value={createdById}*/}
//         {/*    onChange={(e) => setCreatedById(Number(e.target.value || 0))}*/}
//         {/*  />*/}
//         {/*</div>*/}
//         <div className="flex items-end">
//           <Button
//             className="w-full"
//             onClick={createBank}
//           >
//             Tạo Bank
//           </Button>
//         </div>
//       </div>
//
//       <Separator />
//
//       {/* View/Attach – tìm bank theo tên */}
//       <div className="grid gap-2 md:grid-cols-3">
//         <div className="grid gap-1">
//           <Label>Tên Bank</Label>
//           <Input
//             value={bankSearchTitle}
//             onChange={(e) => setBankSearchTitle(e.target.value)}
//             placeholder="Nhập tên bank để tìm, ví dụ: General SWE Bank"
//           />
//         </div>
//         <div className="flex items-end">
//           <Button
//             variant="secondary"
//             className="w-full"
//             onClick={() => bankSearchTitle.trim() && mutateBank()}
//           >
//             Tìm & Xem Bank
//           </Button>
//         </div>
//       </div>
//
//       <div className="grid gap-6 md:grid-cols-2">
//         {/* Question list (chọn để attach) */}
//         <div>
//           <div className="mb-2 text-sm font-medium">
//             Chọn câu hỏi để gắn vào bank
//           </div>
//           <ScrollArea className="h-64 w-full rounded-md border p-2">
//             <div className="space-y-2">
//               {(interviews ?? []).map((q: any) => {
//                 const checked = attachIds.includes(q.id);
//                 return (
//                   <label
//                     key={q.id}
//                     className="flex items-start gap-2 rounded-md border p-2"
//                   >
//                     <Checkbox
//                       checked={checked}
//                       onCheckedChange={(v) => {
//                         const on = Boolean(v);
//                         setAttachIds((prev) =>
//                           on ? [...prev, q.id] : prev.filter((x) => x !== q.id)
//                         );
//                       }}
//                     />
//                     <div>
//                       <div className="text-sm font-medium">
//                         #{q.id} {q.text}
//                       </div>
//                       {q.competencyKey ? (
//                         <div className="text-muted-foreground text-xs">
//                           competency: {q.competencyKey}
//                         </div>
//                       ) : null}
//                     </div>
//                   </label>
//                 );
//               })}
//             </div>
//           </ScrollArea>
//           <div className="mt-2">
//             <Button onClick={attachToBank}>Gắn vào Bank</Button>
//           </div>
//         </div>
//
//         {/* Bank detail */}
//         <div>
//           <div className="mb-2 text-sm font-medium">Bank Detail</div>
//           <div className="rounded-md border p-3">
//             {bankDetail ? (
//               <>
//                 <div className="font-medium">
//                   {bankDetail.title} (#{bankDetail.id})
//                 </div>
//                 <div className="text-muted-foreground text-sm">
//                   createdById: {bankDetail.createdById}
//                 </div>
//                 <Separator className="my-2" />
//                 <div className="mb-1 text-sm font-medium">Questions</div>
//                 <ScrollArea className="h-56">
//                   <ul className="space-y-1 text-sm">
//                     {bankDetail.interviews?.map((q: any) => (
//                       <li
//                         key={q.id}
//                         className="rounded border px-2 py-1"
//                       >
//                         #{q.id} {q.text}
//                       </li>
//                     ))}
//                   </ul>
//                 </ScrollArea>
//               </>
//             ) : (
//               <div className="text-muted-foreground">Nhập Bank ID để xem</div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
//
// /* =====================
//    Rubrics
//    ===================== */
//
// function RubricsPanel() {
//   const [scaleMax, setScaleMax] = React.useState<number>(4);
//   const [stageType, setStageType] = React.useState<string>("TECH");
//   const [criteria, setCriteria] = React.useState<
//     { key: string; label: string; description?: string }[]
//   >([
//     { key: "problem_solving", label: "Problem Solving" },
//     { key: "system_design", label: "System Design" },
//   ]);
//
//   const [viewId, setViewId] = React.useState<number | "">("");
//   const { data: rubric, mutate } = useSWR(
//     () => (viewId ? `${API_BASE}/rubrics/${viewId}` : null),
//     authFetcher
//   );
//
//   function addCriterion() {
//     setCriteria((arr) => [...arr, { key: "", label: "" }]);
//   }
//
//   function updateCriterion(
//     i: number,
//     patch: Partial<{ key: string; label: string; description?: string }>
//   ) {
//     setCriteria((arr) =>
//       arr.map((c, idx) => (idx === i ? { ...c, ...patch } : c))
//     );
//   }
//
//   function removeCriterion(i: number) {
//     setCriteria((arr) => arr.filter((_, idx) => idx !== i));
//   }
//
//   async function createRubric() {
//     if (!stageType) {
//       toast.error("Chọn stageType");
//       return;
//     }
//     if (scaleMax < 1) {
//       toast.error("scaleMax phải >= 1");
//       return;
//     }
//     if (criteria.length === 0) {
//       toast.error("Thêm ít nhất 1 criteria");
//       return;
//     }
//     try {
//       await authFetcher(`${API_BASE}/rubrics`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           title: `${stageType} rubric`,
//           scaleMax,
//           stageType,
//           criteria,
//         }),
//       });
//       toast.success("Đã tạo rubric");
//     } catch (e) {
//       toast.error("Lỗi tạo rubric", { description: String(e) });
//     }
//   }
//
//   async function updateRubric() {
//     if (!viewId) {
//       toast.error("Nhập id rubric cần cập nhật");
//       return;
//     }
//     if (!rubric) {
//       toast.error("Không có dữ liệu rubric để cập nhật");
//       return;
//     }
//     try {
//       await authFetcher(`${API_BASE}/rubrics/${viewId}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           title: rubric.title,
//           scaleMax: rubric.scaleMax,
//           stageType: rubric.stageType,
//           criteria: rubric.criteria?.map((c: any) => ({
//             id: c.id,
//             key: c.key,
//             label: c.label,
//             description: c.description ?? undefined,
//           })),
//         }),
//       });
//       toast.success("Đã cập nhật rubric");
//       mutate();
//     } catch (e) {
//       toast.error("Lỗi cập nhật rubric", { description: String(e) });
//     }
//   }
//
//   return (
//     <div className="space-y-4">
//       {/* Create rubric */}
//       <div className="space-y-3 rounded-md border p-3">
//         <div className="grid gap-2 md:grid-cols-3">
//           <div className="grid gap-1">
//             <Label>StageType</Label>
//             <Input
//               value={stageType}
//               onChange={(e) => setStageType(e.target.value)}
//               placeholder="TECH / MANAGER / HR…"
//             />
//           </div>
//           <div className="grid gap-1">
//             <Label>scaleMax</Label>
//             <Input
//               type="number"
//               value={scaleMax}
//               onChange={(e) =>
//                 setScaleMax(
//                   e.target.value ? Number.parseInt(e.target.value, 10) : 1
//                 )
//               }
//             />
//           </div>
//           <div className="flex items-end">
//             <Button
//               className="w-full"
//               onClick={createRubric}
//             >
//               Tạo Rubric
//             </Button>
//           </div>
//         </div>
//
//         <Separator />
//
//         {/* Criteria builder */}
//         <div className="space-y-2">
//           <div className="flex items-center justify-between">
//             <div className="text-sm font-medium">Criteria</div>
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={addCriterion}
//             >
//               Thêm criterion
//             </Button>
//           </div>
//           <div className="space-y-2">
//             {criteria.map((c, idx) => (
//               <div
//                 key={idx}
//                 className="grid gap-2 md:grid-cols-3"
//               >
//                 <Input
//                   placeholder="key"
//                   value={c.key}
//                   onChange={(e) =>
//                     updateCriterion(idx, { key: e.target.value })
//                   }
//                 />
//                 <Input
//                   placeholder="label"
//                   value={c.label}
//                   onChange={(e) =>
//                     updateCriterion(idx, { label: e.target.value })
//                   }
//                 />
//                 <div className="flex gap-2">
//                   <Input
//                     className="flex-1"
//                     placeholder="description (optional)"
//                     defaultValue={c.description ?? ""}
//                     onBlur={(e) =>
//                       updateCriterion(idx, {
//                         description: e.target.value || undefined,
//                       })
//                     }
//                   />
//                   <Button
//                     variant="destructive"
//                     onClick={() => removeCriterion(idx)}
//                   >
//                     X
//                   </Button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//
//       <Separator />
//
//       {/* View / Update existing */}
//       <div className="grid gap-2 md:grid-cols-3">
//         <div className="grid gap-1">
//           <Label>Rubric ID</Label>
//           <Input
//             type="number"
//             value={viewId}
//             onChange={(e) =>
//               setViewId(e.target.value ? Number(e.target.value) : "")
//             }
//             placeholder="Nhập id để xem"
//           />
//         </div>
//         <div className="flex items-end">
//           <Button
//             variant="secondary"
//             className="w-full"
//             onClick={() => viewId && mutate()}
//           >
//             Xem rubric
//           </Button>
//         </div>
//         <div className="flex items-end">
//           <Button
//             className="w-full"
//             onClick={updateRubric}
//           >
//             Cập nhật rubric
//           </Button>
//         </div>
//       </div>
//
//       {rubric ? (
//         <div className="rounded-md border p-3">
//           <div className="font-medium">
//             {rubric.title} (#{rubric.id})
//           </div>
//           <div className="text-muted-foreground text-sm">
//             scaleMax: {rubric.scaleMax}
//           </div>
//           <Separator className="my-2" />
//           <div className="mb-1 text-sm font-medium">Criteria (DB)</div>
//           <ul className="space-y-1 text-sm">
//             {rubric.criteria?.map((c: any) => (
//               <li
//                 key={c.id}
//                 className="rounded border px-2 py-1"
//               >
//                 <span className="font-medium">{c.key}</span> — {c.label}
//                 {c.description ? (
//                   <span className="text-muted-foreground">
//                     {" "}
//                     ({c.description})
//                   </span>
//                 ) : null}
//               </li>
//             ))}
//           </ul>
//         </div>
//       ) : (
//         <div className="text-muted-foreground text-sm">
//           Nhập ID và bấm &quot;Xem rubric&quot; để load
//         </div>
//       )}
//     </div>
//   );
// }
//
// /* =====================
//    Wrapper
//    ===================== */
//
// const QuestionsSetupPage = ({
//   jobPostId,
//   application,
// }: QuestionsSetupPageProps) => {
//   return (
//     <Card className="border-dashed">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           Quản trị Interview: Question • Bank • Rubric
//         </CardTitle>
//         <CardDescription>
//           Tạo/sửa câu hỏi, ngân hàng câu hỏi và rubric để dùng trong các vòng
//           phỏng vấn.
//         </CardDescription>
//       </CardHeader>
//       <CardContent>
//         <Tabs
//           defaultValue="interviews"
//           className="w-full"
//         >
//           <TabsList>
//             <TabsTrigger value="interviews">Questions</TabsTrigger>
//             <TabsTrigger value="banks">Question Banks</TabsTrigger>
//             <TabsTrigger value="rubrics">Rubrics</TabsTrigger>
//           </TabsList>
//
//           <TabsContent
//             value="interviews"
//             className="mt-4"
//           >
//             <QuestionsPanel
//               jobPostId={jobPostId ?? undefined}
//               application={application ?? undefined}
//             />
//           </TabsContent>
//
//           <TabsContent
//             value="banks"
//             className="mt-4"
//           >
//             <QuestionBanksPanel />
//           </TabsContent>
//
//           <TabsContent
//             value="rubrics"
//             className="mt-4"
//           >
//             <RubricsPanel />
//           </TabsContent>
//         </Tabs>
//       </CardContent>
//     </Card>
//   );
// };
//
// export default QuestionsSetupPage;
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import useSWR from "swr";
import React from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import {
  API_BASE,
  authFetcher,
  createAssessmentTest,
} from "@/components/admins/interviews/api";
// import { getAccessToken } from "@/api/token";

/* =====================
   Types: context từ ApplicationAdminPage
   ===================== */

type QuestionsApplicationContext = {
  jobPostId: number;
  candidate?: {
    displayName?: string | null;
    email?: string | null;
  } | null;
  job?: {
    title?: string | null;
  } | null;
};

type QuestionsSetupPageProps = {
  jobPostId?: number | null;
  application?: QuestionsApplicationContext | null;
};

/* =====================
   Questions – Wizard 3 bước
   ===================== */

function QuestionsPanel({ jobPostId, application }: QuestionsSetupPageProps) {
  const [q, setQ] = React.useState("");
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [newText, setNewText] = React.useState("");
  const [newCompetency, setNewCompetency] = React.useState("");

  // User nhập TÊN Question Bank cho Application Test, FE sẽ tìm bank và dùng ID của bank đó
  const [bankTitleForTest, setBankTitleForTest] = React.useState("");

  const { data, mutate, isLoading } = useSWR(
    () => `${API_BASE}/questions${q ? `?q=${encodeURIComponent(q)}` : ""}`,
    authFetcher
  );

  // Tìm Question Bank theo tên để hiển thị preview + dùng lại khi bấm Application Test
  const { data: bankForTest, isLoading: isSearchingBank } = useSWR(
    () =>
      bankTitleForTest.trim()
        ? `${API_BASE}/question-banks?title=${encodeURIComponent(
            bankTitleForTest.trim()
          )}`
        : null,
    authFetcher
  );

  // Tạo question – chỉ gọi ở Bước 3
  async function createQuestion() {
    if (!newText.trim()) {
      toast.error("Nhập nội dung câu hỏi");
      return;
    }
    try {
      await authFetcher(`${API_BASE}/questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: newText.trim(),
          competencyKey: newCompetency.trim() || undefined,
        }),
      });
      toast.success("Đã tạo câu hỏi");
      setNewText("");
      setNewCompetency("");
      setStep(1); // quay lại bước 1 sau khi tạo thành công
      mutate();
    } catch (e) {
      toast.error("Lỗi tạo question", { description: String(e) });
    }
  }

  // CHỈ PATCH NHỮNG FIELD THAY ĐỔI
  async function updateQuestion(
    id: number,
    patch: { text?: string; comp?: string }
  ) {
    const body: Record<string, any> = {};
    if (patch.text !== undefined) {
      body.text = patch.text;
    }
    if (patch.comp !== undefined) {
      body.competencyKey = patch.comp || null;
    }

    // Không có gì thay đổi => không gọi API, không hiện toast
    if (Object.keys(body).length === 0) return;

    try {
      await authFetcher(`${API_BASE}/questions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      toast.success("Đã cập nhật câu hỏi");
      mutate();
    } catch (e) {
      toast.error("Lỗi cập nhật", { description: String(e) });
    }
  }

  const canNextFromStep1 = newText.trim().length > 0;

  function goNext() {
    if (step === 1 && !canNextFromStep1) {
      toast.error("Hãy nhập nội dung câu hỏi trước khi tiếp tục");
      return;
    }
    setStep((s) => (s < 3 ? ((s + 1) as 2 | 3) : s));
  }

  function goPrev() {
    setStep((s) => (s > 1 ? ((s - 1) as 1 | 2) : s));
  }

  const steps = [
    { id: 1, label: "Nhập câu hỏi" },
    { id: 2, label: "Thêm competency" },
    { id: 3, label: "Xem lại & tạo" },
  ];

  return (
    <div className="space-y-4">
      {/* Context: Application / Job (nếu có) */}
      {application && (
        <div className="bg-muted/40 flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs">
          <div className="space-y-1">
            <div className="font-medium">
              Ứng viên: {application.candidate?.displayName || "N/A"}
            </div>
            <div className="text-muted-foreground">
              Email: {application.candidate?.email || "N/A"}
            </div>
          </div>
          <div className="text-muted-foreground text-right">
            <div>Job: {application.job?.title || "N/A"}</div>
            <div>JobPostId: {jobPostId ?? application.jobPostId}</div>
          </div>
        </div>
      )}

      {/* Hướng dẫn tổng quát */}
      <div className="bg-muted/40 rounded-md border p-3 text-sm">
        <div className="mb-1 font-medium">Hướng dẫn tạo câu hỏi</div>
        <ol className="list-decimal space-y-1 pl-4">
          <li>Bước 1: Nhập nội dung câu hỏi.</li>
          <li>
            Bước 2: (Tuỳ chọn) điền <code>competencyKey</code> để phân nhóm câu
            hỏi.
          </li>
          <li>Bước 3: Xem lại thông tin và nhấn &quot;Tạo Question&quot;.</li>
        </ol>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2 text-xs font-medium">
        {steps.map((s, idx) => {
          const isActive = s.id === step;
          const isDone = s.id < step;
          return (
            <React.Fragment key={s.id}>
              <div
                className={[
                  "flex items-center gap-2 rounded-full border px-3 py-1",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : isDone
                      ? "bg-muted text-foreground"
                      : "bg-muted text-muted-foreground",
                ].join(" ")}
              >
                <span className="bg-background inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px]">
                  {s.id}
                </span>
                <span>{s.label}</span>
              </div>
              {idx < steps.length - 1 && (
                <div className="bg-border h-px flex-1" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Nội dung từng bước */}
      <div className="rounded-md border p-3">
        {step === 1 && (
          <div className="space-y-2">
            <div className="text-sm font-medium">
              Bước 1: Nhập nội dung câu hỏi
            </div>
            <div className="grid gap-1">
              <Label>Nội dung</Label>
              <Input
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder="Ví dụ: Giải thích sự khác nhau giữa REST và gRPC…"
              />
            </div>
            <p className="text-muted-foreground text-xs">
              Đây là text chính của câu hỏi hiển thị cho ứng viên/interviewer.
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-2">
            <div className="text-sm font-medium">
              Bước 2: Thêm competency (tuỳ chọn)
            </div>
            <div className="grid gap-1">
              <Label>Competency (optional)</Label>
              <Input
                value={newCompetency}
                onChange={(e) => setNewCompetency(e.target.value)}
                placeholder="VD: system_design, coding, culture_fit…"
              />
            </div>
            <p className="text-muted-foreground text-xs">
              Dùng để nhóm câu hỏi theo kỹ năng (competency). Bạn có thể bỏ
              trống nếu không cần.
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <div className="text-sm font-medium">Bước 3: Xem lại & tạo</div>
            <div className="bg-muted/30 rounded-md border p-3 text-sm">
              <div className="text-muted-foreground text-xs uppercase">
                Preview
              </div>
              <div className="mt-1 font-medium">
                {newText.trim() || "Chưa nhập nội dung câu hỏi"}
              </div>
              <div className="text-muted-foreground mt-1 text-xs">
                competencyKey:{" "}
                {newCompetency.trim() || (
                  <span className="italic">không có</span>
                )}
              </div>
            </div>
            <p className="text-muted-foreground text-xs">
              Nếu mọi thứ ổn, nhấn &quot;Tạo Question&quot; để lưu vào hệ thống.
            </p>
          </div>
        )}

        {/* Nút điều hướng bước */}
        <div className="mt-4 flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            disabled={step === 1}
            onClick={goPrev}
          >
            Bước trước
          </Button>

          {step < 3 ? (
            <Button
              type="button"
              onClick={goNext}
              disabled={step === 1 && !canNextFromStep1}
            >
              Tiếp tục
            </Button>
          ) : (
            <Button
              type="button"
              onClick={createQuestion}
              disabled={!canNextFromStep1}
            >
              Tạo Question
            </Button>
          )}
        </div>
      </div>

      <Separator />

      {/* Application Test area – dùng jobPostId / application */}
      <div className="bg-muted/40 flex flex-col gap-2 rounded-md border px-3 py-2 text-sm md:flex-row md:items-center md:justify-between">
        <span className="text-muted-foreground">
          Sau khi đã có bộ câu hỏi hoặc Question Bank phù hợp, bạn có thể tạo
          Application Test cho ứng viên (dựa trên JobPost / Application hiện
          tại).
        </span>

        <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-end">
          <div className="grid gap-1">
            <Label className="text-xs">
              Tên Question Bank (FE sẽ tìm ID tương ứng)
            </Label>
            <Input
              className="h-8 w-60"
              value={bankTitleForTest}
              onChange={(e) => setBankTitleForTest(e.target.value)}
              placeholder="VD: General SWE Bank"
            />

            {/* Trạng thái tìm kiếm bank theo tên */}
            {bankTitleForTest.trim() && (
              <div className="mt-1 text-[11px]">
                {isSearchingBank
                  ? "Đang tìm Question Bank..."
                  : bankForTest
                    ? `Đã tìm thấy: #${bankForTest.id} - ${bankForTest.title}`
                    : "Không tìm thấy Question Bank với tên này"}
              </div>
            )}

            <p className="text-muted-foreground text-[10px]">
              Bạn chỉ cần nhập tên Question Bank. Hệ thống sẽ tìm bank theo tên,
              lấy ID của bank đó và truyền xuống backend. Nếu để trống, hệ thống
              sẽ dùng các câu hỏi đang list ở dưới để tạo bank mới tạm thời.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              const jpId = jobPostId ?? (application as any)?.jobPostId;
              if (!jpId) {
                toast.error(
                  "Thiếu jobPostId / application context để tạo Application Test"
                );
                return;
              }

              // Nếu có TÊN Bank -> dùng kết quả đã search (bankForTest), truyền ID xuống backend
              if (bankTitleForTest.trim()) {
                if (!bankForTest || !bankForTest.id) {
                  toast.error(
                    "Không tìm thấy Question Bank phù hợp với tên đã nhập"
                  );
                  return;
                }

                try {
                  await createAssessmentTest(jpId, {
                    questionBankId: bankForTest.id,
                    rubric: {
                      name: application?.job?.title
                        ? `Rubric cho assessment - ${application.job.title}`
                        : `Rubric cho assessment JD #${jpId}`,
                      scaleMax: 4,
                    },
                  });

                  toast.success(
                    `Đã tạo Assessment Test với QuestionBank "${bankForTest.title}" (#${bankForTest.id})`
                  );
                } catch (e) {
                  console.error(e);
                  toast.error(
                    "Lỗi tạo Assessment Test với Question Bank đã chọn",
                    {
                      description: String(e),
                    }
                  );
                }
                return;
              }

              // Nếu KHÔNG nhập tên Bank -> giữ nguyên flow cũ (tạo bank từ list interviews)
              const source = (data ?? []) as any[];
              const picked = source.slice(0, 10);
              if (!picked.length) {
                toast.error("Chưa có câu hỏi nào để tạo Assessment Test");
                return;
              }

              const questionsForTest = picked.map((it: any) => ({
                text: it.text as string,
                competencyKey: it.competencyKey ?? undefined,
                roleTag: "ASSESSMENT",
              }));

              try {
                await createAssessmentTest(jpId, {
                  questionBank: {
                    name: application?.job?.title
                      ? `Assessment cho ${application.job.title}`
                      : `Assessment cho JD #${jpId}`,
                    questions: questionsForTest,
                  },
                  rubric: {
                    name: application?.job?.title
                      ? `Rubric cho assessment - ${application.job.title}`
                      : `Rubric cho assessment JD #${jpId}`,
                    scaleMax: 4,
                  },
                });

                toast.success("Đã tạo Application Test cho ứng viên");
              } catch (e) {
                console.error(e);
                toast.error("Lỗi tạo Application Test", {
                  description: String(e),
                });
              }
            }}
          >
            Application Test
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="grid gap-2 md:grid-cols-3">
        <div className="grid gap-1">
          <Label>Tìm kiếm</Label>
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="từ khoá…"
          />
        </div>
        <div className="flex items-end">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => mutate()}
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* List */}
      <ScrollArea className="h-72 w-full rounded-md border p-2">
        {isLoading ? (
          "Đang tải…"
        ) : (
          <div className="space-y-2">
            {(data ?? []).map((it: any) => (
              <div
                key={it.id}
                className="flex flex-col gap-2 rounded-md border p-2"
              >
                <div className="text-muted-foreground text-sm">#{it.id}</div>
                <div className="grid gap-2 md:grid-cols-3">
                  {/* Text – chỉ update nếu thay đổi */}
                  <Input
                    defaultValue={it.text}
                    onBlur={(e) => {
                      const next = e.target.value;
                      const current = it.text ?? "";
                      if (next === current) return;
                      updateQuestion(it.id, { text: next });
                    }}
                  />
                  {/* Competency – chỉ update nếu thay đổi */}
                  <Input
                    defaultValue={it.competencyKey ?? ""}
                    onBlur={(e) => {
                      const next = e.target.value;
                      const current = it.competencyKey ?? "";
                      if (next === current) return;
                      updateQuestion(it.id, { comp: next });
                    }}
                    placeholder="competency…"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

/* =====================
   Question Banks
   ===================== */

function QuestionBanksPanel() {
  const [title, setTitle] = React.useState("");
  const [isActive, setIsActive] = React.useState(true);
  const [bankSearchTitle, setBankSearchTitle] = React.useState("");

  const [attachIds, setAttachIds] = React.useState<number[]>([]);
  const { data: questions } = useSWR(`${API_BASE}/questions`, authFetcher);

  const { data: bankDetail, mutate: mutateBank } = useSWR(
    () =>
      bankSearchTitle.trim()
        ? `${API_BASE}/question-banks?title=${encodeURIComponent(
            bankSearchTitle.trim()
          )}`
        : null,
    authFetcher
  );

  async function createBank() {
    if (!title.trim()) {
      toast.error("Nhập tiêu đề");
      return;
    }
    try {
      await authFetcher(`${API_BASE}/question-banks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: title.trim(), isActive }),
      });
      toast.success("Đã tạo Question Bank");
      setTitle("");
    } catch (e) {
      toast.error("Lỗi tạo bank", { description: String(e) });
    }
  }

  async function attachToBank() {
    if (!bankDetail?.id || attachIds.length === 0) {
      toast.error("Chọn bank (tìm theo tên) và ít nhất 1 câu hỏi");
      return;
    }
    try {
      await authFetcher(
        `${API_BASE}/question-banks/${bankDetail.id}/questions`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: attachIds.map((id, i) => ({
              questionId: id,
              orderIndex: i + 1,
            })),
          }),
        }
      );
      toast.success("Đã gắn câu hỏi vào bank");
      setAttachIds([]);
      mutateBank();
    } catch (e) {
      toast.error("Lỗi attach", { description: String(e) });
    }
  }

  return (
    <div className="space-y-6">
      {/* Create bank */}
      <div className="grid gap-2 md:grid-cols-4">
        <div className="grid gap-1">
          <Label>Tiêu đề Bank</Label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="VD: General SWE Bank"
          />
        </div>
        <div className="grid gap-1">
          <Label>isActive</Label>
          <div className="flex h-10 items-center gap-2 rounded-md border px-3">
            <Checkbox
              checked={isActive}
              onCheckedChange={(v) => setIsActive(Boolean(v))}
            />
            <span>Kích hoạt</span>
          </div>
        </div>
        <div className="flex items-end">
          <Button
            className="w-full"
            onClick={createBank}
          >
            Tạo Bank
          </Button>
        </div>
      </div>

      <Separator />

      {/* View/Attach – tìm bank theo tên */}
      <div className="grid gap-2 md:grid-cols-3">
        <div className="grid gap-1">
          <Label>Tên Bank</Label>
          <Input
            value={bankSearchTitle}
            onChange={(e) => setBankSearchTitle(e.target.value)}
            placeholder="Nhập tên bank để tìm, ví dụ: General SWE Bank"
          />
        </div>
        <div className="flex items-end">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => bankSearchTitle.trim() && mutateBank()}
          >
            Tìm & Xem Bank
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Question list (chọn để attach) */}
        <div>
          <div className="mb-2 text-sm font-medium">
            Chọn câu hỏi để gắn vào bank
          </div>
          <ScrollArea className="h-64 w-full rounded-md border p-2">
            <div className="space-y-2">
              {(questions ?? []).map((q: any) => {
                const checked = attachIds.includes(q.id);
                return (
                  <label
                    key={q.id}
                    className="flex items-start gap-2 rounded-md border p-2"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(v) => {
                        const on = Boolean(v);
                        setAttachIds((prev) =>
                          on ? [...prev, q.id] : prev.filter((x) => x !== q.id)
                        );
                      }}
                    />
                    <div>
                      <div className="text-sm font-medium">
                        #{q.id} {q.text}
                      </div>
                      {q.competencyKey ? (
                        <div className="text-muted-foreground text-xs">
                          competency: {q.competencyKey}
                        </div>
                      ) : null}
                    </div>
                  </label>
                );
              })}
            </div>
          </ScrollArea>
          <div className="mt-2">
            <Button onClick={attachToBank}>Gắn vào Bank</Button>
          </div>
        </div>

        {/* Bank detail */}
        <div>
          <div className="mb-2 text-sm font-medium">Bank Detail</div>
          <div className="rounded-md border p-3">
            {bankDetail ? (
              <>
                <div className="font-medium">
                  {bankDetail.title} (#{bankDetail.id})
                </div>
                <div className="text-muted-foreground text-sm">
                  createdById: {bankDetail.createdById}
                </div>
                <Separator className="my-2" />
                <div className="mb-1 text-sm font-medium">Questions</div>
                <ScrollArea className="h-56">
                  <ul className="space-y-1 text-sm">
                    {bankDetail.questions?.map((q: any) => (
                      <li
                        key={q.id}
                        className="rounded border px-2 py-1"
                      >
                        #{q.id} {q.text}
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </>
            ) : (
              <div className="text-muted-foreground">
                Nhập tên Bank để tìm & xem chi tiết
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================
   Rubrics
   ===================== */

function RubricsPanel() {
  const [scaleMax, setScaleMax] = React.useState<number>(4);
  const [stageType, setStageType] = React.useState<string>("TECH");
  const [criteria, setCriteria] = React.useState<
    { key: string; label: string; description?: string }[]
  >([
    { key: "problem_solving", label: "Problem Solving" },
    { key: "system_design", label: "System Design" },
  ]);

  const [viewId, setViewId] = React.useState<number | "">("");
  const { data: rubric, mutate } = useSWR(
    () => (viewId ? `${API_BASE}/rubrics/${viewId}` : null),
    authFetcher
  );

  function addCriterion() {
    setCriteria((arr) => [...arr, { key: "", label: "" }]);
  }

  function updateCriterion(
    i: number,
    patch: Partial<{ key: string; label: string; description?: string }>
  ) {
    setCriteria((arr) =>
      arr.map((c, idx) => (idx === i ? { ...c, ...patch } : c))
    );
  }

  function removeCriterion(i: number) {
    setCriteria((arr) => arr.filter((_, idx) => idx !== i));
  }

  async function createRubric() {
    if (!stageType) {
      toast.error("Chọn stageType");
      return;
    }
    if (scaleMax < 1) {
      toast.error("scaleMax phải >= 1");
      return;
    }
    if (criteria.length === 0) {
      toast.error("Thêm ít nhất 1 criteria");
      return;
    }
    try {
      await authFetcher(`${API_BASE}/rubrics`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `${stageType} rubric`,
          scaleMax,
          stageType,
          criteria,
        }),
      });
      toast.success("Đã tạo rubric");
    } catch (e) {
      toast.error("Lỗi tạo rubric", { description: String(e) });
    }
  }

  async function updateRubric() {
    if (!viewId) {
      toast.error("Nhập id rubric cần cập nhật");
      return;
    }
    if (!rubric) {
      toast.error("Không có dữ liệu rubric để cập nhật");
      return;
    }
    try {
      await authFetcher(`${API_BASE}/rubrics/${viewId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: rubric.title,
          scaleMax: rubric.scaleMax,
          stageType: rubric.stageType,
          criteria: rubric.criteria?.map((c: any) => ({
            id: c.id,
            key: c.key,
            label: c.label,
            description: c.description ?? undefined,
          })),
        }),
      });
      toast.success("Đã cập nhật rubric");
      mutate();
    } catch (e) {
      toast.error("Lỗi cập nhật rubric", { description: String(e) });
    }
  }

  return (
    <div className="space-y-4">
      {/* Create rubric */}
      <div className="space-y-3 rounded-md border p-3">
        <div className="grid gap-2 md:grid-cols-3">
          <div className="grid gap-1">
            <Label>StageType</Label>
            <Input
              value={stageType}
              onChange={(e) => setStageType(e.target.value)}
              placeholder="TECH / MANAGER / HR…"
            />
          </div>
          <div className="grid gap-1">
            <Label>scaleMax</Label>
            <Input
              type="number"
              value={scaleMax}
              onChange={(e) =>
                setScaleMax(
                  e.target.value ? Number.parseInt(e.target.value, 10) : 1
                )
              }
            />
          </div>
          <div className="flex items-end">
            <Button
              className="w-full"
              onClick={createRubric}
            >
              Tạo Rubric
            </Button>
          </div>
        </div>

        <Separator />

        {/* Criteria builder */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Criteria</div>
            <Button
              variant="outline"
              size="sm"
              onClick={addCriterion}
            >
              Thêm criterion
            </Button>
          </div>
          <div className="space-y-2">
            {criteria.map((c, idx) => (
              <div
                key={idx}
                className="grid gap-2 md:grid-cols-3"
              >
                <Input
                  placeholder="key"
                  value={c.key}
                  onChange={(e) =>
                    updateCriterion(idx, { key: e.target.value })
                  }
                />
                <Input
                  placeholder="label"
                  value={c.label}
                  onChange={(e) =>
                    updateCriterion(idx, { label: e.target.value })
                  }
                />
                <div className="flex gap-2">
                  <Input
                    className="flex-1"
                    placeholder="description (optional)"
                    defaultValue={c.description ?? ""}
                    onBlur={(e) =>
                      updateCriterion(idx, {
                        description: e.target.value || undefined,
                      })
                    }
                  />
                  <Button
                    variant="destructive"
                    onClick={() => removeCriterion(idx)}
                  >
                    X
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Separator />

      {/* View / Update existing */}
      <div className="grid gap-2 md:grid-cols-3">
        <div className="grid gap-1">
          <Label>Rubric ID</Label>
          <Input
            type="number"
            value={viewId}
            onChange={(e) =>
              setViewId(e.target.value ? Number(e.target.value) : "")
            }
            placeholder="Nhập id để xem"
          />
        </div>
        <div className="flex items-end">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => viewId && mutate()}
          >
            Xem rubric
          </Button>
        </div>
        <div className="flex items-end">
          <Button
            className="w-full"
            onClick={updateRubric}
          >
            Cập nhật rubric
          </Button>
        </div>
      </div>

      {rubric ? (
        <div className="rounded-md border p-3">
          <div className="font-medium">
            {rubric.title} (#{rubric.id})
          </div>
          <div className="text-muted-foreground text-sm">
            scaleMax: {rubric.scaleMax}
          </div>
          <Separator className="my-2" />
          <div className="mb-1 text-sm font-medium">Criteria (DB)</div>
          <ul className="space-y-1 text-sm">
            {rubric.criteria?.map((c: any) => (
              <li
                key={c.id}
                className="rounded border px-2 py-1"
              >
                <span className="font-medium">{c.key}</span> — {c.label}
                {c.description ? (
                  <span className="text-muted-foreground">
                    {" "}
                    ({c.description})
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="text-muted-foreground text-sm">
          Nhập ID và bấm &quot;Xem rubric&quot; để load
        </div>
      )}
    </div>
  );
}

/* =====================
   Wrapper
   ===================== */

const QuestionsSetupPage = ({
  jobPostId,
  application,
}: QuestionsSetupPageProps) => {
  return (
    <Card className="w-full border-dashed">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Quản trị Interview: Question • Bank • Rubric
        </CardTitle>
        <CardDescription>
          Tạo/sửa câu hỏi, ngân hàng câu hỏi và rubric để dùng trong các vòng
          phỏng vấn.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          defaultValue="questions"
          className="w-full"
        >
          <TabsList>
            <TabsTrigger value="questions">Questions</TabsTrigger>
            <TabsTrigger value="banks">Question Banks</TabsTrigger>
            <TabsTrigger value="rubrics">Rubrics</TabsTrigger>
          </TabsList>

          <TabsContent
            value="questions"
            className="mt-4"
          >
            <QuestionsPanel
              jobPostId={jobPostId ?? undefined}
              application={application ?? undefined}
            />
          </TabsContent>

          <TabsContent
            value="banks"
            className="mt-4"
          >
            <QuestionBanksPanel />
          </TabsContent>

          <TabsContent
            value="rubrics"
            className="mt-4"
          >
            <RubricsPanel />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default QuestionsSetupPage;
