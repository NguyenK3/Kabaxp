// // // ========== Redesigned FilterPanel (complex, icon-rich, collapsible, no Switch bugs) ==========
// // import {
// //   Briefcase,
// //   Clock,
// //   Coins,
// //   DollarSign,
// //   Gift,
// //   GraduationCap,
// //   Home,
// //   Laptop,
// //   Plane,
// //   Search,
// //   ShieldCheck,
// //   SlidersHorizontal,
// //   X,
// // } from "lucide-react";
// // import { Button, Chip, Input } from "@heroui/react";
// // import React from "react";
// // import CollapsibleSection from "@/components/clients/search/CollapsibleSection";
// // import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// // import { Checkbox } from "@/components/ui/checkbox";
// // import { categories, expOptions } from "@/components/clients/search/mockData";
// //
// // function FilterPanel({
// //   onApply,
// // }: {
// //   onApply?: (payload: {
// //     categories: Set<string>;
// //     exp: string;
// //     salary: { min: string; max: string };
// //     work: Record<WorkKey, boolean>;
// //     benefits: Set<string>;
// //   }) => void;
// // }) {
// //   // Local states (independent from hero search bar)
// //   const [selectedCategories, setSelectedCategories] = React.useState<
// //     Set<string>
// //   >(new Set(["se"]));
// //   const [exp, setExp] = React.useState("all");
// //   const [salary, setSalary] = React.useState<{ min: string; max: string }>({
// //     min: "",
// //     max: "",
// //   });
// //   const [work, setWork] = React.useState<Record<WorkKey, boolean>>({
// //     fullTime: true,
// //     partTime: false,
// //     remote: false,
// //     hybrid: false,
// //   });
// //   const benefits = [
// //     { key: "ins", label: "Bảo hiểm đầy đủ", Icon: ShieldCheck },
// //     { key: "t13", label: "Lương tháng 13", Icon: Gift },
// //     { key: "esop", label: "Stock/ESOP", Icon: Coins },
// //     { key: "train", label: "Đào tạo", Icon: GraduationCap },
// //     { key: "device", label: "Thiết bị riêng", Icon: Laptop },
// //     { key: "trip", label: "Du lịch công ty", Icon: Plane },
// //   ] as const;
// //   const [selectedBenefits, setSelectedBenefits] = React.useState<Set<string>>(
// //     new Set()
// //   );
// //
// //   type ToggleFn = (value: string, nextChecked?: boolean) => void;
// //
// //   const toggleCategory: ToggleFn = (value, nextChecked) => {
// //     setSelectedCategories((prev) => {
// //       const next = new Set(prev); // không mutate trực tiếp prev
// //       const shouldAdd = nextChecked ?? !next.has(value);
// //       if (shouldAdd) next.add(value);
// //       else next.delete(value);
// //       return next; // luôn return Set mới
// //     });
// //   };
// //
// //   const toggleBenefit: ToggleFn = (value, nextChecked) => {
// //     setSelectedBenefits((prev) => {
// //       const next = new Set(prev);
// //       const shouldAdd = nextChecked ?? !next.has(value);
// //       if (shouldAdd) next.add(value);
// //       else next.delete(value);
// //       return next;
// //     });
// //   };
// //
// //   const toggleWork = (key: WorkKey) => {
// //     setWork((prev) => ({ ...prev, [key]: !prev[key] }));
// //   };
// //
// //   const resetAll = () => {
// //     setSelectedCategories(new Set(["se"]));
// //     setExp("all");
// //     setSalary({ min: "", max: "" });
// //     setWork({ fullTime: true, partTime: false, remote: false, hybrid: false });
// //     setSelectedBenefits(new Set());
// //   };
// //
// //   // Build selected chips summary
// //   const chips: Array<{ key: string; label: string; onClear: () => void }> = [];
// //   selectedCategories.forEach((c) => {
// //     const item = categories.find((x) => x.value === c);
// //     if (item)
// //       chips.push({
// //         key: `cat-${c}`,
// //         label: item.label,
// //         onClear: () => toggleCategory(c),
// //       });
// //   });
// //   if (exp !== "all")
// //     chips.push({
// //       key: `exp-${exp}`,
// //       label: expOptions.find((e) => e.value === exp)?.label || "Kinh nghiệm",
// //       onClear: () => setExp("all"),
// //     });
// //   if (salary.min)
// //     chips.push({
// //       key: "smin",
// //       label: `≥ ${salary.min} triệu`,
// //       onClear: () => setSalary((s) => ({ ...s, min: "" })),
// //     });
// //   if (salary.max)
// //     chips.push({
// //       key: "smax",
// //       label: `≤ ${salary.max} triệu`,
// //       onClear: () => setSalary((s) => ({ ...s, max: "" })),
// //     });
// //   (Object.entries(work) as Array<[WorkKey, boolean]>).forEach(([k, v]) => {
// //     if (v)
// //       chips.push({
// //         key: `work-${k}`,
// //         label: (
// //           {
// //             fullTime: "Full-time",
// //             partTime: "Part-time",
// //             remote: "Remote",
// //             hybrid: "Hybrid",
// //           } as any
// //         )[k],
// //         onClear: () => toggleWork(k),
// //       });
// //   });
// //   selectedBenefits.forEach((b) => {
// //     const it = (benefits as any).find((x: any) => x.key === b);
// //     if (it)
// //       chips.push({
// //         key: `ben-${b}`,
// //         label: it.label,
// //         onClear: () => toggleBenefit(b),
// //       });
// //   });
// //
// //   return (
// //     <div className="space-y-4">
// //       {/* Selected summary */}
// //       <div className="rounded-2xl border border-sky-100 bg-white/70 p-3">
// //         <div className="mb-2 flex items-center gap-2">
// //           <SlidersHorizontal className="h-4 w-4 text-sky-600" />
// //           <div className="fonts-medium">Bộ lọc đã chọn</div>
// //         </div>
// //         {chips.length === 0 ? (
// //           <div className="text-foreground/60 text-sm">
// //             Chưa chọn bộ lọc nào.
// //           </div>
// //         ) : (
// //           <div className="flex flex-wrap gap-2">
// //             {chips.map((c) => (
// //               <Chip
// //                 key={c.key}
// //                 variant="flat"
// //                 color="primary"
// //                 endContent={
// //                   <button
// //                     onClick={c.onClear}
// //                     aria-label={`Bỏ ${c.label}`}
// //                     className="ml-1 opacity-70 hover:opacity-100"
// //                   >
// //                     <X className="h-3.5 w-3.5" />
// //                   </button>
// //                 }
// //               >
// //                 {c.label}
// //               </Chip>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //
// //       {/* Categories */}
// //       <CollapsibleSection
// //         title="Theo danh mục nghề"
// //         Icon={Briefcase}
// //         defaultOpen
// //       >
// //         <div className="space-y-2">
// //           {categories.map((c) => (
// //             <label
// //               key={c.value}
// //               className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
// //             >
// //               <div className="flex items-center gap-2">
// //                 <Briefcase className="h-4 w-4 text-sky-600" />
// //                 <span className="text-sm">{c.label}</span>
// //               </div>
// //               <Checkbox
// //                 id={`cat-${c.value}`}
// //                 checked={selectedCategories.has(c.value)}
// //                 onCheckedChange={() => toggleCategory(c.value)}
// //               />
// //             </label>
// //           ))}
// //         </div>
// //       </CollapsibleSection>
// //
// //       {/* Experience */}
// //       <CollapsibleSection
// //         title="Kinh nghiệm"
// //         Icon={GraduationCap}
// //       >
// //         <RadioGroup
// //           value={exp}
// //           onValueChange={setExp}
// //           className="space-y-2"
// //         >
// //           {expOptions.map((r) => (
// //             <label
// //               key={r.value}
// //               className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
// //             >
// //               <div className="flex items-center gap-2">
// //                 <GraduationCap className="h-4 w-4 text-sky-600" />
// //                 <span className="text-sm">{r.label}</span>
// //               </div>
// //               <RadioGroupItem
// //                 id={`exp-${r.value}`}
// //                 value={r.value}
// //               />
// //             </label>
// //           ))}
// //         </RadioGroup>
// //       </CollapsibleSection>
// //
// //       {/* Salary */}
// //       <CollapsibleSection
// //         title="Mức lương (triệu)"
// //         Icon={DollarSign}
// //       >
// //         <div className="space-y-3">
// //           <div className="grid grid-cols-2 gap-2">
// //             <Input
// //               type="number"
// //               aria-label="Lương tối thiểu"
// //               placeholder="Tối thiểu"
// //               value={salary.min}
// //               onValueChange={(v) => setSalary((s) => ({ ...s, min: v }))}
// //               startContent={<DollarSign className="h-4 w-4 text-sky-600" />}
// //             />
// //             <Input
// //               type="number"
// //               aria-label="Lương tối đa"
// //               placeholder="Tối đa"
// //               value={salary.max}
// //               onValueChange={(v) => setSalary((s) => ({ ...s, max: v }))}
// //               startContent={<DollarSign className="h-4 w-4 text-sky-600" />}
// //             />
// //           </div>
// //           {/* Visual range bar */}
// //           <div className="relative h-2 w-full rounded-full bg-sky-100">
// //             <div
// //               className="absolute h-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500"
// //               style={{
// //                 left: `${Math.max(0, Math.min(100, Number(salary.min) || 0))}%`,
// //                 width: `${Math.max(0, (Number(salary.max) || 100) - (Number(salary.min) || 0))}%`,
// //               }}
// //             />
// //           </div>
// //           <div className="flex flex-wrap gap-2">
// //             {[
// //               { k: "lt15", label: "< 15", min: "", max: "15" },
// //               { k: "15-30", label: "15 - 30", min: "15", max: "30" },
// //               { k: "30-50", label: "30 - 50", min: "30", max: "50" },
// //               { k: ">50", label: "> 50", min: "50", max: "" },
// //             ].map((q) => (
// //               <Button
// //                 key={q.k}
// //                 size="sm"
// //                 variant="flat"
// //                 onPress={() => setSalary({ min: q.min, max: q.max })}
// //               >
// //                 {q.label}
// //               </Button>
// //             ))}
// //           </div>
// //         </div>
// //       </CollapsibleSection>
// //
// //       {/* Work types */}
// //       <CollapsibleSection
// //         title="Hình thức làm việc"
// //         Icon={Home}
// //       >
// //         <div className="grid grid-cols-2 gap-2">
// //           <button
// //             onClick={() => toggleWork("fullTime")}
// //             className={`flex items-center gap-2 rounded-xl border p-2 ${work.fullTime ? "border-sky-400 bg-sky-50" : "border-sky-100 bg-white/60 hover:bg-white"}`}
// //           >
// //             <Briefcase className="h-4 w-4 text-sky-600" />
// //             <span className="text-sm">Full-time</span>
// //           </button>
// //           <button
// //             onClick={() => toggleWork("partTime")}
// //             className={`flex items-center gap-2 rounded-xl border p-2 ${work.partTime ? "border-sky-400 bg-sky-50" : "border-sky-100 bg-white/60 hover:bg-white"}`}
// //           >
// //             <Clock className="h-4 w-4 text-sky-600" />
// //             <span className="text-sm">Part-time</span>
// //           </button>
// //           <button
// //             onClick={() => toggleWork("remote")}
// //             className={`flex items-center gap-2 rounded-xl border p-2 ${work.remote ? "border-sky-400 bg-sky-50" : "border-sky-100 bg-white/60 hover:bg-white"}`}
// //           >
// //             <Laptop className="h-4 w-4 text-sky-600" />
// //             <span className="text-sm">Remote</span>
// //           </button>
// //           <button
// //             onClick={() => toggleWork("hybrid")}
// //             className={`flex items-center gap-2 rounded-xl border p-2 ${work.hybrid ? "border-sky-400 bg-sky-50" : "border-sky-100 bg-white/60 hover:bg-white"}`}
// //           >
// //             <Home className="h-4 w-4 text-sky-600" />
// //             <span className="text-sm">Hybrid</span>
// //           </button>
// //         </div>
// //       </CollapsibleSection>
// //
// //       {/* Benefits */}
// //       <CollapsibleSection
// //         title="Phúc lợi"
// //         Icon={ShieldCheck}
// //       >
// //         <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
// //           {benefits.map(({ key, label, Icon }) => (
// //             <label
// //               key={key}
// //               className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
// //             >
// //               <div className="flex items-center gap-2">
// //                 <Icon className="h-4 w-4 text-sky-600" />
// //                 <span className="text-sm">{label}</span>
// //               </div>
// //               <Checkbox
// //                 checked={selectedBenefits.has(key)}
// //                 onCheckedChange={() => toggleBenefit(key)}
// //               />
// //             </label>
// //           ))}
// //         </div>
// //       </CollapsibleSection>
// //
// //       {/* Actions */}
// //       <div className="flex gap-2">
// //         <Button
// //           variant="flat"
// //           className="flex-1"
// //           onPress={resetAll}
// //         >
// //           Xoá lọc
// //         </Button>
// //         <Button
// //           color="primary"
// //           className="flex-1"
// //           startContent={<Search className="h-4 w-4" />}
// //           onPress={() =>
// //             onApply?.({
// //               categories: selectedCategories,
// //               exp,
// //               salary,
// //               work,
// //               benefits: selectedBenefits,
// //             })
// //           }
// //         >
// //           Áp dụng
// //         </Button>
// //       </div>
// //     </div>
// //   );
// // }
// //
// // export default FilterPanel;
// import React from "react";
// import {
//   Briefcase,
//   Clock,
//   Coins,
//   DollarSign,
//   Gift,
//   GraduationCap,
//   Home,
//   Laptop,
//   Search,
//   ShieldCheck,
//   SlidersHorizontal,
//   X,
// } from "lucide-react";
// import { categories, expOptions } from "@/components/clients/search/mockData";
// import { Button, Chip, Input } from "@heroui/react";
// import CollapsibleSection from "@/components/clients/search/CollapsibleSection";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Checkbox } from "@/components/ui/checkbox";
//
// export type WorkKey = "remote" | "hybrid" | "on_site"; // khớp Job.typeJob
//
// function FilterPanel({
//   onApply,
// }: {
//   onApply?: (payload: {
//     categories: Set<string>; // UI -> parent map sang industries
//     exp: string; // UI -> parent map sang experienceYearsMin/Max
//     salary: { min: string; max: string }; // triệu VND
//     work: Record<WorkKey, boolean>; // -> workTypes[]
//     benefits: Set<string>; // đã dùng code backend
//   }) => void;
// }) {
//   const [selectedCategories, setSelectedCategories] = React.useState<
//     Set<string>
//   >(new Set(["all"]));
//   const [exp, setExp] = React.useState("all");
//   const [salary, setSalary] = React.useState<{ min: string; max: string }>({
//     min: "",
//     max: "",
//   });
//   const [work, setWork] = React.useState<Record<WorkKey, boolean>>({
//     remote: false,
//     hybrid: false,
//     on_site: false,
//   });
//
//   // benefits: dùng code backend/seed
//   const benefits = [
//     { key: "health_insurance", label: "Bảo hiểm sức khoẻ", Icon: ShieldCheck },
//     { key: "13th_salary", label: "Lương tháng 13", Icon: Gift },
//     { key: "stock_option", label: "Cổ phiếu ESOP", Icon: Coins },
//     { key: "training_budget", label: "Ngân sách đào tạo", Icon: GraduationCap },
//     { key: "paid_leave", label: "Nghỉ phép có lương", Icon: Clock },
//     { key: "remote_allowance", label: "Trợ cấp remote", Icon: Laptop },
//   ] as const;
//   const [selectedBenefits, setSelectedBenefits] = React.useState<Set<string>>(
//     new Set()
//   );
//
//   type ToggleFn = (value: string, nextChecked?: boolean) => void;
//
//   const toggleCategory: ToggleFn = (value, nextChecked) => {
//     setSelectedCategories((prev) => {
//       const next = new Set(prev);
//       const shouldAdd = nextChecked ?? !next.has(value);
//       if (shouldAdd) next.add(value);
//       else next.delete(value);
//       return next;
//     });
//   };
//
//   const toggleBenefit: ToggleFn = (value, nextChecked) => {
//     setSelectedBenefits((prev) => {
//       const next = new Set(prev);
//       const shouldAdd = nextChecked ?? !next.has(value);
//       if (shouldAdd) next.add(value);
//       else next.delete(value);
//       return next;
//     });
//   };
//
//   const toggleWork = (key: WorkKey) => {
//     setWork((prev) => ({ ...prev, [key]: !prev[key] }));
//   };
//
//   const resetAll = () => {
//     setSelectedCategories(new Set(["all"]));
//     setExp("all");
//     setSalary({ min: "", max: "" });
//     setWork({ remote: false, hybrid: false, on_site: false });
//     setSelectedBenefits(new Set());
//   };
//
//   // summary chips
//   const chips: Array<{ key: string; label: string; onClear: () => void }> = [];
//   selectedCategories.forEach((c) => {
//     if (c === "all") return;
//     const item = categories.find((x) => x.value === c);
//     if (item)
//       chips.push({
//         key: `cat-${c}`,
//         label: item.label,
//         onClear: () => toggleCategory(c),
//       });
//   });
//   if (exp !== "all")
//     chips.push({
//       key: `exp-${exp}`,
//       label: expOptions.find((e) => e.value === exp)?.label || "Kinh nghiệm",
//       onClear: () => setExp("all"),
//     });
//   if (salary.min)
//     chips.push({
//       key: "smin",
//       label: `≥ ${salary.min} triệu`,
//       onClear: () => setSalary((s) => ({ ...s, min: "" })),
//     });
//   if (salary.max)
//     chips.push({
//       key: "smax",
//       label: `≤ ${salary.max} triệu`,
//       onClear: () => setSalary((s) => ({ ...s, max: "" })),
//     });
//   (Object.entries(work) as Array<[WorkKey, boolean]>).forEach(([k, v]) => {
//     if (v)
//       chips.push({
//         key: `work-${k}`,
//         label: k.replace("_", "-"),
//         onClear: () => toggleWork(k),
//       });
//   });
//   selectedBenefits.forEach((b) => {
//     const it = (benefits as any).find((x: any) => x.key === b);
//     if (it)
//       chips.push({
//         key: `ben-${b}`,
//         label: it.label,
//         onClear: () => toggleBenefit(b),
//       });
//   });
//
//   return (
//     <div className="space-y-4">
//       <div className="rounded-2xl border border-sky-100 bg-white/70 p-3">
//         <div className="mb-2 flex items-center gap-2">
//           <SlidersHorizontal className="h-4 w-4 text-sky-600" />
//           <div className="fonts-medium">Bộ lọc đã chọn</div>
//         </div>
//         {chips.length === 0 ? (
//           <div className="text-foreground/60 text-sm">
//             Chưa chọn bộ lọc nào.
//           </div>
//         ) : (
//           <div className="flex flex-wrap gap-2">
//             {chips.map((c) => (
//               <Chip
//                 key={c.key}
//                 variant="flat"
//                 color="primary"
//                 endContent={
//                   <button
//                     onClick={c.onClear}
//                     aria-label={`Bỏ ${c.label}`}
//                     className="ml-1 opacity-70 hover:opacity-100"
//                   >
//                     <X className="h-3.5 w-3.5" />
//                   </button>
//                 }
//               >
//                 {c.label}
//               </Chip>
//             ))}
//           </div>
//         )}
//       </div>
//
//       {/* Categories */}
//       <CollapsibleSection
//         title="Theo danh mục/ngành"
//         Icon={Briefcase}
//         defaultOpen
//       >
//         <div className="space-y-2">
//           {categories.map((c) => (
//             <label
//               key={c.value}
//               className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
//             >
//               <div className="flex items-center gap-2">
//                 <Briefcase className="h-4 w-4 text-sky-600" />
//                 <span className="text-sm">{c.label}</span>
//               </div>
//               <Checkbox
//                 id={`cat-${c.value}`}
//                 checked={selectedCategories.has(c.value)}
//                 onCheckedChange={() => toggleCategory(c.value)}
//               />
//             </label>
//           ))}
//         </div>
//       </CollapsibleSection>
//
//       {/* Experience */}
//       <CollapsibleSection
//         title="Kinh nghiệm"
//         Icon={GraduationCap}
//       >
//         <RadioGroup
//           value={exp}
//           onValueChange={setExp}
//           className="space-y-2"
//         >
//           {expOptions.map((r) => (
//             <label
//               key={r.value}
//               className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
//             >
//               <div className="flex items-center gap-2">
//                 <GraduationCap className="h-4 w-4 text-sky-600" />
//                 <span className="text-sm">{r.label}</span>
//               </div>
//               <RadioGroupItem
//                 id={`exp-${r.value}`}
//                 value={r.value}
//               />
//             </label>
//           ))}
//         </RadioGroup>
//       </CollapsibleSection>
//
//       {/* Salary */}
//       <CollapsibleSection
//         title="Mức lương (triệu)"
//         Icon={DollarSign}
//       >
//         <div className="space-y-3">
//           <div className="grid grid-cols-2 gap-2">
//             <Input
//               type="number"
//               aria-label="Lương tối thiểu"
//               placeholder="Tối thiểu"
//               value={salary.min}
//               onValueChange={(v) => setSalary((s) => ({ ...s, min: v }))}
//               startContent={<DollarSign className="h-4 w-4 text-sky-600" />}
//             />
//             <Input
//               type="number"
//               aria-label="Lương tối đa"
//               placeholder="Tối đa"
//               value={salary.max}
//               onValueChange={(v) => setSalary((s) => ({ ...s, max: v }))}
//               startContent={<DollarSign className="h-4 w-4 text-sky-600" />}
//             />
//           </div>
//         </div>
//       </CollapsibleSection>
//
//       {/* Work types */}
//       <CollapsibleSection
//         title="Hình thức làm việc"
//         Icon={Home}
//       >
//         <div className="grid grid-cols-2 gap-2">
//           <button
//             onClick={() => toggleWork("remote")}
//             className={`flex items-center gap-2 rounded-xl border p-2 ${work.remote ? "border-sky-400 bg-sky-50" : "border-sky-100 bg-white/60 hover:bg-white"}`}
//           >
//             <Laptop className="h-4 w-4 text-sky-600" />
//             <span className="text-sm">Remote</span>
//           </button>
//           <button
//             onClick={() => toggleWork("hybrid")}
//             className={`flex items-center gap-2 rounded-xl border p-2 ${work.hybrid ? "border-sky-400 bg-sky-50" : "border-sky-100 bg-white/60 hover:bg-white"}`}
//           >
//             <Home className="h-4 w-4 text-sky-600" />
//             <span className="text-sm">Hybrid</span>
//           </button>
//           <button
//             onClick={() => toggleWork("on_site")}
//             className={`flex items-center gap-2 rounded-xl border p-2 ${work.on_site ? "border-sky-400 bg-sky-50" : "border-sky-100 bg-white/60 hover:bg-white"}`}
//           >
//             <Home className="h-4 w-4 text-sky-600" />
//             <span className="text-sm">On-site</span>
//           </button>
//         </div>
//       </CollapsibleSection>
//
//       {/* Benefits */}
//       <CollapsibleSection
//         title="Phúc lợi"
//         Icon={ShieldCheck}
//       >
//         <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
//           {benefits.map(({ key, label, Icon }) => (
//             <label
//               key={key}
//               className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
//             >
//               <div className="flex items-center gap-2">
//                 <Icon className="h-4 w-4 text-sky-600" />
//                 <span className="text-sm">{label}</span>
//               </div>
//               <Checkbox
//                 checked={selectedBenefits.has(key)}
//                 onCheckedChange={() => toggleBenefit(key)}
//               />
//             </label>
//           ))}
//         </div>
//       </CollapsibleSection>
//
//       {/* Actions */}
//       <div className="flex gap-2">
//         <Button
//           variant="flat"
//           className="flex-1"
//           onPress={resetAll}
//         >
//           Xoá lọc
//         </Button>
//         <Button
//           color="primary"
//           className="flex-1"
//           startContent={<Search className="h-4 w-4" />}
//           onPress={() =>
//             onApply?.({
//               categories: selectedCategories,
//               exp,
//               salary,
//               work,
//               benefits: selectedBenefits,
//             })
//           }
//         >
//           Áp dụng
//         </Button>
//       </div>
//     </div>
//   );
// }
//
// export default FilterPanel;

import React from "react";
import {
  Briefcase,
  Clock,
  Coins,
  DollarSign,
  Gift,
  GraduationCap,
  Home,
  Laptop,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { categories, expOptions } from "@/components/clients/search/mockData";
import { Button, Chip, Input } from "@heroui/react";
import CollapsibleSection from "@/components/clients/search/CollapsibleSection";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

export type WorkKey = "remote" | "hybrid" | "on_site"; // khớp Job.typeJob

function FilterPanel({
  onApply,
}: {
  onApply?: (payload: {
    categories: Set<string>; // UI -> parent map sang industries
    exp: string; // UI -> parent map sang experienceYearsMin/Max
    salary: { min: string; max: string }; // triệu VND
    work: Record<WorkKey, boolean>; // -> workTypes[]
    benefits: Set<string>; // đã dùng code backend
  }) => void;
}) {
  const [selectedCategories, setSelectedCategories] = React.useState<
    Set<string>
  >(new Set(["all"]));
  const [exp, setExp] = React.useState("all");
  const [salary, setSalary] = React.useState<{ min: string; max: string }>({
    min: "",
    max: "",
  });
  const [work, setWork] = React.useState<Record<WorkKey, boolean>>({
    remote: false,
    hybrid: false,
    on_site: false,
  });

  // benefits: dùng code backend/seed
  const benefits = [
    { key: "health_insurance", label: "Bảo hiểm sức khoẻ", Icon: ShieldCheck },
    { key: "13th_salary", label: "Lương tháng 13", Icon: Gift },
    { key: "stock_option", label: "Cổ phiếu ESOP", Icon: Coins },
    { key: "training_budget", label: "Ngân sách đào tạo", Icon: GraduationCap },
    { key: "paid_leave", label: "Nghỉ phép có lương", Icon: Clock },
    { key: "remote_allowance", label: "Trợ cấp remote", Icon: Laptop },
  ] as const;
  const [selectedBenefits, setSelectedBenefits] = React.useState<Set<string>>(
    new Set()
  );

  type ToggleFn = (value: string, nextChecked?: boolean) => void;

  const toggleCategory: ToggleFn = (value, nextChecked) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      const shouldAdd = nextChecked ?? !next.has(value);
      if (shouldAdd) next.add(value);
      else next.delete(value);
      return next;
    });
  };

  const toggleBenefit: ToggleFn = (value, nextChecked) => {
    setSelectedBenefits((prev) => {
      const next = new Set(prev);
      const shouldAdd = nextChecked ?? !next.has(value);
      if (shouldAdd) next.add(value);
      else next.delete(value);
      return next;
    });
  };

  const toggleWork = (key: WorkKey) => {
    setWork((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAll = () => {
    setSelectedCategories(new Set(["all"]));
    setExp("all");
    setSalary({ min: "", max: "" });
    setWork({ remote: false, hybrid: false, on_site: false });
    setSelectedBenefits(new Set());
  };

  // summary chips
  const chips: Array<{ key: string; label: string; onClear: () => void }> = [];
  selectedCategories.forEach((c) => {
    if (c === "all") return;
    const item = categories.find((x) => x.value === c);
    if (item)
      chips.push({
        key: `cat-${c}`,
        label: item.label,
        onClear: () => toggleCategory(c),
      });
  });
  if (exp !== "all")
    chips.push({
      key: `exp-${exp}`,
      label: expOptions.find((e) => e.value === exp)?.label || "Kinh nghiệm",
      onClear: () => setExp("all"),
    });
  if (salary.min)
    chips.push({
      key: "smin",
      label: `≥ ${salary.min} triệu`,
      onClear: () => setSalary((s) => ({ ...s, min: "" })),
    });
  if (salary.max)
    chips.push({
      key: "smax",
      label: `≤ ${salary.max} triệu`,
      onClear: () => setSalary((s) => ({ ...s, max: "" })),
    });
  (Object.entries(work) as Array<[WorkKey, boolean]>).forEach(([k, v]) => {
    if (v)
      chips.push({
        key: `work-${k}`,
        label: k.replace("_", "-"),
        onClear: () => toggleWork(k),
      });
  });
  selectedBenefits.forEach((b) => {
    const it = (benefits as any).find((x: any) => x.key === b);
    if (it)
      chips.push({
        key: `ben-${b}`,
        label: it.label,
        onClear: () => toggleBenefit(b),
      });
  });

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-sky-100 bg-white/70 p-3">
        <div className="mb-2 flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-sky-600" />
          <div className="font-medium">Bộ lọc đã chọn</div>
        </div>
        {chips.length === 0 ? (
          <div className="text-foreground/60 text-sm">
            Chưa chọn bộ lọc nào.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <Chip
                key={c.key}
                variant="flat"
                color="primary"
                endContent={
                  <button
                    onClick={c.onClear}
                    aria-label={`Bỏ ${c.label}`}
                    className="ml-1 opacity-70 hover:opacity-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                }
              >
                {c.label}
              </Chip>
            ))}
          </div>
        )}
      </div>

      {/* Categories */}
      <CollapsibleSection
        title="Theo danh mục/ngành"
        Icon={Briefcase}
        defaultOpen
      >
        <div className="space-y-2">
          {categories.map((c) => (
            <label
              key={c.value}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
            >
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-sky-600" />
                <span className="text-sm">{c.label}</span>
              </div>
              <Checkbox
                id={`cat-${c.value}`}
                checked={selectedCategories.has(c.value)}
                onCheckedChange={() => toggleCategory(c.value)}
              />
            </label>
          ))}
        </div>
      </CollapsibleSection>

      {/* Experience */}
      <CollapsibleSection
        title="Kinh nghiệm"
        Icon={GraduationCap}
      >
        <RadioGroup
          value={exp}
          onValueChange={setExp}
          className="space-y-2"
        >
          {expOptions.map((r) => (
            <label
              key={r.value}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
            >
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-sky-600" />
                <span className="text-sm">{r.label}</span>
              </div>
              <RadioGroupItem
                id={`exp-${r.value}`}
                value={r.value}
              />
            </label>
          ))}
        </RadioGroup>
      </CollapsibleSection>

      {/* Salary */}
      <CollapsibleSection
        title="Mức lương (triệu)"
        Icon={DollarSign}
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              aria-label="Lương tối thiểu"
              placeholder="Tối thiểu"
              value={salary.min}
              onValueChange={(v) => setSalary((s) => ({ ...s, min: v }))}
              startContent={<DollarSign className="h-4 w-4 text-sky-600" />}
            />
            <Input
              type="number"
              aria-label="Lương tối đa"
              placeholder="Tối đa"
              value={salary.max}
              onValueChange={(v) => setSalary((s) => ({ ...s, max: v }))}
              startContent={<DollarSign className="h-4 w-4 text-sky-600" />}
            />
          </div>
        </div>
      </CollapsibleSection>

      {/* Work types */}
      <CollapsibleSection
        title="Hình thức làm việc"
        Icon={Home}
      >
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => toggleWork("remote")}
            className={`flex items-center gap-2 rounded-xl border p-2 ${
              work.remote
                ? "border-sky-400 bg-sky-50"
                : "border-sky-100 bg-white/60 hover:bg-white"
            }`}
          >
            <Laptop className="h-4 w-4 text-sky-600" />
            <span className="text-sm">Remote</span>
          </button>
          <button
            onClick={() => toggleWork("hybrid")}
            className={`flex items-center gap-2 rounded-xl border p-2 ${
              work.hybrid
                ? "border-sky-400 bg-sky-50"
                : "border-sky-100 bg-white/60 hover:bg-white"
            }`}
          >
            <Home className="h-4 w-4 text-sky-600" />
            <span className="text-sm">Hybrid</span>
          </button>
          <button
            onClick={() => toggleWork("on_site")}
            className={`flex items-center gap-2 rounded-xl border p-2 ${
              work.on_site
                ? "border-sky-400 bg-sky-50"
                : "border-sky-100 bg-white/60 hover:bg-white"
            }`}
          >
            <Home className="h-4 w-4 text-sky-600" />
            <span className="text-sm">On-site</span>
          </button>
        </div>
      </CollapsibleSection>

      {/* Benefits */}
      <CollapsibleSection
        title="Phúc lợi"
        Icon={ShieldCheck}
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {benefits.map(({ key, label, Icon }) => (
            <label
              key={key}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
            >
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-sky-600" />
                <span className="text-sm">{label}</span>
              </div>
              <Checkbox
                checked={selectedBenefits.has(key)}
                onCheckedChange={() => toggleBenefit(key)}
              />
            </label>
          ))}
        </div>
      </CollapsibleSection>

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          variant="flat"
          className="flex-1"
          onPress={resetAll}
        >
          Xoá lọc
        </Button>
        <Button
          color="primary"
          className="flex-1"
          startContent={<Search className="h-4 w-4" />}
          onPress={() =>
            onApply?.({
              categories: selectedCategories,
              exp,
              salary,
              work,
              benefits: selectedBenefits,
            })
          }
        >
          Áp dụng
        </Button>
      </div>
    </div>
  );
}

export default FilterPanel;
