// "use client";
//
// import * as React from "react";
// import { useEffect, useMemo, useState } from "react";
// import { useSearchParams, useRouter } from "next/navigation";
// import { motion } from "motion/react";
// import { toast } from "sonner";
// import {
//   Sparkles,
//   Check,
//   CreditCard,
//   Clock,
//   ArrowRight,
//   ShieldCheck,
//   BadgeDollarSign,
//   Layers,
//   Search,
//   Building2,
//   PlusCircle,
// } from "lucide-react";
//
// // shadcn/ui
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
//   DialogDescription,
// } from "@/components/ui/dialog";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Badge } from "@/components/ui/badge";
// import { Separator } from "@/components/ui/separator";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import {
//   Command,
//   CommandEmpty,
//   CommandGroup,
//   CommandInput,
//   CommandItem,
//   CommandList,
// } from "@/components/ui/command";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { getAccessToken, getCurrentUserIdFromToken } from "@/api/token";
//
// // ---- Types ----
// type Plan = {
//   id?: string | number;
//   code: string;
//   name: string;
//   priceCents: number; // minor units
//   currency: string;
//   durationDays: number;
//   jobPostQuota: number | null;
//   features?: Record<string, unknown> | null;
// };
//
// type CompanyLite = {
//   id: number;
//   name: string;
//   logoCompany?: string | null;
// };
//
// type CheckoutBody = {
//   planCode: string;
//   successUrl: string;
//   cancelUrl: string;
//   companyId?: number;
//   userId?: number;
// };
//
// // ✅ Định dạng tiền tệ chuẩn cho zero-decimal currencies (VND, JPY, KRW, ...)
// const ZERO_DECIMAL = new Set([
//   "BIF",
//   "CLP",
//   "DJF",
//   "GNF",
//   "JPY",
//   "KMF",
//   "KRW",
//   "MGA",
//   "PYG",
//   "RWF",
//   "UGX",
//   "VND",
//   "VUV",
//   "XAF",
//   "XOF",
//   "XPF",
// ]);
//
// function money(amountMinor: number, currency: string) {
//   const cur = (currency || "").toUpperCase();
//   const isZero = ZERO_DECIMAL.has(cur);
//   const value = isZero ? amountMinor : amountMinor / 100;
//
//   return value.toLocaleString(cur === "VND" ? "vi-VN" : undefined, {
//     style: "currency",
//     currency: cur,
//     maximumFractionDigits: isZero ? 0 : 2,
//   });
// }
//
// // Helper API
// async function api<T>(path: string, init?: RequestInit): Promise<T> {
//   const base = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";
//   const token = getAccessToken();
//   const res = await fetch(`${base}${path}`, {
//     ...init,
//     headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//   });
//   if (!res.ok)
//     throw new Error(`${res.status} ${res.statusText} - ${await res.text()}`);
//   if (res.status === 204) return undefined as unknown as T;
//   return (await res.json()) as T;
// }
//
// // ---- Company search helpers (fallback qua nhiều endpoint/param) ----
// async function tryFetchCompanies(q: string): Promise<CompanyLite[]> {
//   const candidates = [
//     `/companies?query=${encodeURIComponent(q)}&limit=10`,
//     `/companies?name=${encodeURIComponent(q)}&limit=10`,
//     `/companies?q=${encodeURIComponent(q)}&limit=10`,
//     `/companies/search?name=${encodeURIComponent(q)}&limit=10`,
//     `/companies/search?q=${encodeURIComponent(q)}&limit=10`,
//   ];
//
//   for (const path of candidates) {
//     try {
//       const res = await api<any>(path);
//       const arr: CompanyLite[] | null = Array.isArray(res)
//         ? res
//         : res && typeof res === "object" && Array.isArray(res.items)
//           ? (res.items as CompanyLite[])
//           : null;
//
//       if (arr && arr.length) return arr;
//       if (
//         arr &&
//         Array.isArray(arr) &&
//         candidates[candidates.length - 1] === path
//       )
//         return arr; // mảng rỗng ở endpoint cuối cùng
//     } catch {
//       // thử endpoint kế tiếp
//     }
//   }
//   return [];
// }
//
// function GradientHalo() {
//   return (
//     <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//       <motion.div
//         className="absolute -top-20 left-1/2 h-[900px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
//         style={{
//           background:
//             "conic-gradient(from 120deg at 50% 50%, #22d3ee, #a78bfa, #f472b6, #f59e0b, #22d3ee)",
//         }}
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 0.55 }}
//         transition={{ duration: 0.8 }}
//       />
//     </div>
//   );
// }
//
// function FeatureRow({
//   icon,
//   title,
//   desc,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   desc: string;
// }) {
//   return (
//     <div className="flex items-start gap-3">
//       <div className="mt-0.5">{icon}</div>
//       <div>
//         <div className="font-medium leading-none">{title}</div>
//         <div className="text-muted-foreground text-xs">{desc}</div>
//       </div>
//     </div>
//   );
// }
//
// function initials(name?: string) {
//   if (!name) return "C";
//   const parts = name.split(" ").filter(Boolean);
//   if (!parts.length) return "C";
//   const a = parts[0][0],
//     b = parts.length > 1 ? parts[parts.length - 1][0] : "";
//   return `${a}${b}`.toUpperCase();
// }
//
// export default function CheckoutLauncher({
//   companyId,
//   triggerText = "Mua gói",
//   className,
//   // Uncontrolled:
//   defaultOpen = false,
//   prefillPlanCode,
//   // Controlled (mở từ Pricing):
//   open: openProp,
//   onOpenChange,
//   successPath,
//   cancelPath,
// }: {
//   companyId?: number;
//   triggerText?: string;
//   className?: string;
//   defaultOpen?: boolean;
//   prefillPlanCode?: string;
//   open?: boolean;
//   onOpenChange?: (v: boolean) => void;
//   successPath?: string;
//   cancelPath?: string;
// }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//
//   // Controlled / Uncontrolled
//   const [openUncontrolled, setOpenUncontrolled] = useState(false);
//   const isControlled = openProp !== undefined;
//   const open = isControlled ? (openProp as boolean) : openUncontrolled;
//   const setOpen = isControlled
//     ? (onOpenChange as (b: boolean) => void)
//     : setOpenUncontrolled;
//
//   const [plans, setPlans] = useState<Plan[]>([]);
//   const [loadingPlans, setLoadingPlans] = useState(false);
//   const [selected, setSelected] = useState<string>("");
//
//   // Company search/select state
//   const [companyMode, setCompanyMode] = useState<"select" | "create">("select");
//   const [companyPopoverOpen, setCompanyPopoverOpen] = useState(false);
//   const [companyQuery, setCompanyQuery] = useState("");
//   const [companyResults, setCompanyResults] = useState<CompanyLite[]>([]);
//   const [loadingCompanies, setLoadingCompanies] = useState(false);
//   const [selectedCompany, setSelectedCompany] = useState<CompanyLite | null>(
//     null
//   );
//   const [companyInputRef, setCompanyInputRef] =
//     useState<HTMLInputElement | null>(null);
//
//   // 🔑 Tabs state (fix nút Tiếp tục/Quay lại)
//   const [activeTab, setActiveTab] = useState<"plans" | "details" | "confirm">(
//     "plans"
//   );
//   useEffect(() => {
//     if (open) setActiveTab("plans"); // reset mỗi lần mở dialog
//   }, [open]);
//
//   // Success/Cancel URL
//   const origin = typeof window !== "undefined" ? window.location.origin : "";
//   const successUrl = `${origin}/billing/success`;
//   const cancelUrl = `${origin}/billing/cancel`;
//
//   // 1) Load plans
//   useEffect(() => {
//     (async () => {
//       try {
//         setLoadingPlans(true);
//         const list = await api<Plan[]>(`/plans`);
//         setPlans(list || []);
//       } catch (e: any) {
//         toast.error("Không tải được danh sách gói", { description: e.message });
//       } finally {
//         setLoadingPlans(false);
//       }
//     })();
//   }, []);
//
//   // 2) Preselect plan
//   useEffect(() => {
//     if (!plans.length) return;
//     const qsPlan = searchParams.get("planCode")?.trim() || "";
//     const propPlan = prefillPlanCode?.trim() || "";
//
//     let lsCode = "";
//     try {
//       lsCode = localStorage.getItem("selectedPlanCode") || "";
//     } catch {}
//
//     const planId =
//       searchParams.get("planId") ||
//       (() => {
//         try {
//           return localStorage.getItem("selectedPlanId") || "";
//         } catch {
//           return "";
//         }
//       })();
//
//     let code = qsPlan || propPlan || lsCode || "";
//     if (!code && planId) {
//       const found = plans.find((p) => String(p.id ?? "") === String(planId));
//       if (found) code = found.code;
//     }
//     if (!code && plans[0]) code = plans[0].code;
//     setSelected(code);
//   }, [plans, searchParams, prefillPlanCode]);
//
//   // 3) Auto-open
//   useEffect(() => {
//     if (isControlled) return;
//     const wantOpen = defaultOpen || searchParams.get("open") === "1";
//     if (wantOpen) setOpen(true);
//   }, [defaultOpen, searchParams, isControlled, setOpen]);
//
//   // 4) Nếu có companyId prop → fetch tên để hiển thị
//   useEffect(() => {
//     (async () => {
//       if (!companyId) return;
//       try {
//         const data = await api<CompanyLite>(`/companies/${companyId}`);
//         setSelectedCompany({
//           id: data.id,
//           name: (data as any).name,
//           logoCompany: (data as any).logoCompany,
//         });
//       } catch {}
//     })();
//   }, [companyId]);
//
//   // 5) Search companies (debounce + fallback endpoints)
//   useEffect(() => {
//     const t = setTimeout(async () => {
//       const q = companyQuery.trim();
//       if (q.length < 2) {
//         setCompanyResults([]);
//         return;
//       }
//       try {
//         setLoadingCompanies(true);
//         const rows = await tryFetchCompanies(q);
//         setCompanyResults(Array.isArray(rows) ? rows : []);
//       } catch (e: any) {
//         toast.error("Không tải được danh sách công ty", {
//           description: e?.message ?? "",
//         });
//       } finally {
//         setLoadingCompanies(false);
//       }
//     }, 300);
//     return () => clearTimeout(t);
//   }, [companyQuery]);
//
//   // Khi chuyển tab sang "select": tự mở popover & focus ô input
//   useEffect(() => {
//     if (companyMode === "select") {
//       setCompanyPopoverOpen(true);
//       setTimeout(() => companyInputRef?.focus(), 50);
//     }
//   }, [companyMode, companyInputRef]);
//
//   // 🔒 Đảm bảo đóng popover & clear query khi đã chọn xong
//   useEffect(() => {
//     if (selectedCompany) {
//       setCompanyPopoverOpen(false);
//       setCompanyQuery("");
//       // tránh tự re-focus vào input
//       setTimeout(() => companyInputRef?.blur(), 0);
//     }
//   }, [selectedCompany, companyInputRef]);
//
//   const currentPlan = useMemo(
//     () => plans.find((p) => p.code === selected) || null,
//     [plans, selected]
//   );
//
//   async function launchCheckout() {
//     if (!currentPlan) {
//       toast.error("Chưa chọn gói");
//       return;
//     }
//
//     // lấy userId từ JWT
//     const uid = getCurrentUserIdFromToken();
//     const userId =
//       typeof uid === "string"
//         ? Number(uid)
//         : typeof uid === "number"
//           ? uid
//           : NaN;
//
//     if (!Number.isFinite(userId)) {
//       toast.error("Không xác định được userId từ JWT. Vui lòng đăng nhập lại.");
//       return;
//     }
//
//     try {
//       toast.loading("Đang tạo phiên thanh toán…", { id: "pay" });
//       const body: CheckoutBody = {
//         planCode: currentPlan.code,
//         successUrl,
//         cancelUrl,
//         companyId: selectedCompany?.id ?? companyId,
//         userId,
//       };
//       const res = await api<{ checkoutUrl: string }>(
//         `/subscriptions/checkout`,
//         { method: "POST", body: JSON.stringify(body) }
//       );
//       toast.success("Mở Stripe Checkout", { id: "pay" });
//       window.location.href = res.checkoutUrl;
//     } catch (e: any) {
//       toast.error("Tạo phiên thanh toán thất bại", {
//         id: "pay",
//         description: e?.message ?? "Vui lòng thử lại",
//       });
//     }
//   }
//
//   const selectedCompanyName =
//     selectedCompany?.name ||
//     (companyId ? "Đang tải tên công ty…" : "Chưa chọn công ty");
//
//   function goCreateCompany() {
//     const returnUrl =
//       typeof window !== "undefined" ? window.location.href : "/";
//     const url = `/admin/company/onboarding?from=checkout&planCode=${encodeURIComponent(
//       selected || ""
//     )}&returnTo=${encodeURIComponent(returnUrl)}`;
//     router.push(url);
//   }
//
//   return (
//     <TooltipProvider>
//       <Dialog
//         open={open}
//         onOpenChange={setOpen}
//       >
//         {!isControlled && (
//           <DialogTrigger asChild>
//             <Button className={className}>
//               <Sparkles className="mr-2 h-4 w-4" />
//               {triggerText}
//             </Button>
//           </DialogTrigger>
//         )}
//
//         <DialogContent className="sm:max-w-4xl">
//           <GradientHalo />
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2">
//               <Badge
//                 variant="secondary"
//                 className="rounded-full"
//               >
//                 <CreditCard className="mr-1 h-3.5 w-3.5" /> Checkout
//               </Badge>
//               <span>Chọn gói & Thanh toán</span>
//             </DialogTitle>
//             <DialogDescription>
//               Giao diện rực rỡ (motion) – tuân thủ shadcn/ui.
//             </DialogDescription>
//           </DialogHeader>
//
//           {/* 🔑 Tabs controlled bằng state */}
//           <Tabs
//             value={activeTab}
//             onValueChange={(v) => setActiveTab(v as any)}
//             className="relative"
//           >
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger value="plans">1. Chọn gói</TabsTrigger>
//               <TabsTrigger value="details">2. Chi tiết</TabsTrigger>
//               <TabsTrigger value="confirm">3. Xác nhận</TabsTrigger>
//             </TabsList>
//
//             {/* Step 1 */}
//             <TabsContent
//               value="plans"
//               className="mt-4"
//             >
//               <ScrollArea className="h-[360px] pr-3">
//                 {loadingPlans ? (
//                   <div className="text-muted-foreground p-6 text-sm">
//                     Đang tải gói…
//                   </div>
//                 ) : plans.length === 0 ? (
//                   <div className="text-muted-foreground p-6 text-sm">
//                     Chưa có gói nào.
//                   </div>
//                 ) : (
//                   <RadioGroup
//                     value={selected}
//                     onValueChange={setSelected}
//                     className="grid grid-cols-1 gap-4 md:grid-cols-2"
//                   >
//                     {plans.map((p) => {
//                       const price = money(p.priceCents, p.currency);
//                       const quota =
//                         p.jobPostQuota ??
//                         (p.features as any)?.jobPostQuota ??
//                         null;
//                       const maxActive = (p.features as any)
//                         ?.maxActiveJobPosts as number | undefined;
//                       return (
//                         <Card
//                           key={p.code}
//                           className="relative overflow-hidden"
//                         >
//                           <motion.div
//                             initial={{ opacity: 0, scale: 0.98 }}
//                             animate={{ opacity: 1, scale: 1 }}
//                             transition={{ duration: 0.35 }}
//                           >
//                             <CardHeader className="pb-2">
//                               <div className="flex items-start justify-between">
//                                 <div>
//                                   <CardTitle className="text-lg">
//                                     {p.name}
//                                   </CardTitle>
//                                   <CardDescription className="flex items-center gap-2">
//                                     <BadgeDollarSign className="h-4 w-4" />
//                                     {price} / {p.durationDays} ngày
//                                   </CardDescription>
//                                 </div>
//                                 <Badge variant="outline">{p.code}</Badge>
//                               </div>
//                             </CardHeader>
//                             <CardContent className="grid gap-3">
//                               <div className="grid grid-cols-1 gap-3">
//                                 <FeatureRow
//                                   icon={<Layers className="h-4 w-4" />}
//                                   title="Chỉ tiêu đăng bài"
//                                   desc={
//                                     quota != null
//                                       ? `${quota} bài / kỳ`
//                                       : "Không giới hạn"
//                                   }
//                                 />
//                                 {typeof maxActive === "number" && (
//                                   <FeatureRow
//                                     icon={<ShieldCheck className="h-4 w-4" />}
//                                     title="Số bài đang mở tối đa"
//                                     desc={`${maxActive} bài`}
//                                   />
//                                 )}
//                                 <FeatureRow
//                                   icon={<Clock className="h-4 w-4" />}
//                                   title="Hiệu lực"
//                                   desc={`${p.durationDays} ngày kể từ khi kích hoạt`}
//                                 />
//                               </div>
//                               <Separator />
//                               <div className="flex items-center justify-between">
//                                 <Label
//                                   htmlFor={`pick-${p.code}`}
//                                   className="text-sm font-medium"
//                                 >
//                                   Chọn gói này
//                                 </Label>
//                                 <RadioGroupItem
//                                   id={`pick-${p.code}`}
//                                   value={p.code}
//                                 />
//                               </div>
//                             </CardContent>
//                           </motion.div>
//                           <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl ring-1 ring-transparent [background:linear-gradient(120deg,theme(colors.cyan.400/.35),theme(colors.fuchsia.400/.35),theme(colors.amber.400/.35))_border-box] [mask-composite:exclude]" />
//                         </Card>
//                       );
//                     })}
//                   </RadioGroup>
//                 )}
//               </ScrollArea>
//
//               <div className="mt-4 flex justify-end">
//                 <Button onClick={() => setActiveTab("details")}>
//                   Tiếp tục <ArrowRight className="ml-2 h-4 w-4" />
//                 </Button>
//               </div>
//             </TabsContent>
//
//             {/* Step 2 */}
//             <TabsContent
//               value="details"
//               className="mt-4"
//             >
//               <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                 <Card>
//                   <CardHeader className="pb-2">
//                     <CardTitle>Thông tin thanh toán</CardTitle>
//                     <CardDescription>
//                       Stripe Checkout sẽ mở ở bước kế tiếp.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="grid gap-4">
//                     <div className="grid gap-2">
//                       <Label>Công ty (tuỳ chọn)</Label>
//
//                       {/* ⬇️ 2 LỰA CHỌN: ĐÃ CÓ vs TẠO MỚI */}
//                       <Tabs
//                         value={companyMode}
//                         onValueChange={(v) =>
//                           setCompanyMode(v as "select" | "create")
//                         }
//                       >
//                         <TabsList className="mb-2 grid w-full grid-cols-2">
//                           <TabsTrigger value="select">
//                             Đã có công ty
//                           </TabsTrigger>
//                           <TabsTrigger value="create">
//                             Chưa có – Tạo mới
//                           </TabsTrigger>
//                         </TabsList>
//
//                         {/* Lựa chọn 1: TÌM & CHỌN THEO TÊN */}
//                         <TabsContent
//                           value="select"
//                           className="mt-0"
//                         >
//                           <Popover
//                             open={companyPopoverOpen}
//                             onOpenChange={setCompanyPopoverOpen}
//                           >
//                             <PopoverTrigger asChild>
//                               <Button
//                                 variant="outline"
//                                 role="combobox"
//                                 className="w-full justify-between"
//                               >
//                                 <div className="flex items-center gap-2">
//                                   <Avatar className="h-5 w-5">
//                                     <AvatarImage
//                                       src={selectedCompany?.logoCompany || ""}
//                                     />
//                                     <AvatarFallback className="text-[10px]">
//                                       {initials(selectedCompany?.name)}
//                                     </AvatarFallback>
//                                   </Avatar>
//                                   <span className="truncate">
//                                     {selectedCompany
//                                       ? selectedCompany.name
//                                       : "Chọn công ty theo tên"}
//                                   </span>
//                                 </div>
//                                 <Search className="h-4 w-4 opacity-60" />
//                               </Button>
//                             </PopoverTrigger>
//                             <PopoverContent
//                               className="w-[--radix-popover-trigger-width] p-0"
//                               onPointerDownOutside={() =>
//                                 setCompanyPopoverOpen(false)
//                               }
//                               onEscapeKeyDown={() =>
//                                 setCompanyPopoverOpen(false)
//                               }
//                             >
//                               {/* ❗️Tắt filter nội bộ vì đã lọc qua API */}
//                               <Command shouldFilter={false}>
//                                 <CommandInput
//                                   ref={setCompanyInputRef}
//                                   placeholder="Tìm theo tên công ty..."
//                                   value={companyQuery}
//                                   onValueChange={setCompanyQuery}
//                                 />
//                                 <CommandList>
//                                   {loadingCompanies && (
//                                     <div className="text-muted-foreground p-3 text-xs">
//                                       Đang tìm…
//                                     </div>
//                                   )}
//                                   {/* ❗️Chỉ hiện khi thực sự rỗng */}
//                                   {!loadingCompanies &&
//                                     companyResults.length === 0 && (
//                                       <CommandEmpty>
//                                         Không có kết quả phù hợp
//                                       </CommandEmpty>
//                                     )}
//                                   <CommandGroup>
//                                     {companyResults.map((c) => (
//                                       <CommandItem
//                                         key={c.id}
//                                         value={c.name} // dùng name để filter nội bộ (nếu bật) khớp text
//                                         onSelect={() => {
//                                           setSelectedCompany(c);
//                                           // đóng triệt để + dọn dẹp focus & query
//                                           requestAnimationFrame(() =>
//                                             setCompanyPopoverOpen(false)
//                                           );
//                                           setCompanyQuery("");
//                                           companyInputRef?.blur();
//                                         }}
//                                       >
//                                         <div className="flex items-center gap-2">
//                                           <Avatar className="h-5 w-5">
//                                             <AvatarImage
//                                               src={c.logoCompany || ""}
//                                             />
//                                             <AvatarFallback className="text-[10px]">
//                                               {initials(c.name)}
//                                             </AvatarFallback>
//                                           </Avatar>
//                                           <span className="truncate">
//                                             {c.name}
//                                           </span>
//                                         </div>
//                                       </CommandItem>
//                                     ))}
//                                   </CommandGroup>
//                                 </CommandList>
//                               </Command>
//                             </PopoverContent>
//                           </Popover>
//                           <p className="text-muted-foreground mt-2 text-xs">
//                             Sẽ gửi <code>companyId</code> tương ứng (ẩn) khi
//                             thanh toán.
//                           </p>
//                         </TabsContent>
//
//                         {/* Lựa chọn 2: TẠO MỚI (đi tới trang admin onboarding) */}
//                         <TabsContent
//                           value="create"
//                           className="mt-0"
//                         >
//                           <Card className="bg-muted/40">
//                             <CardContent className="pt-4">
//                               <div className="flex items-start gap-3">
//                                 <div className="mt-0.5">
//                                   <Building2 className="h-5 w-5" />
//                                 </div>
//                                 <div className="space-y-1">
//                                   <div className="font-medium leading-none">
//                                     Tạo công ty mới trong Admin
//                                   </div>
//                                   <div className="text-muted-foreground text-xs">
//                                     Bạn sẽ được chuyển sang trang onboarding của
//                                     admin để điền đầy đủ thông tin công ty, sau
//                                     đó quay lại thanh toán.
//                                   </div>
//                                   <div className="pt-2">
//                                     <Button
//                                       type="button"
//                                       onClick={goCreateCompany}
//                                       className="gap-2"
//                                     >
//                                       <PlusCircle className="h-4 w-4" />
//                                       Tạo công ty (admin)
//                                     </Button>
//                                   </div>
//                                   <div className="text-muted-foreground pt-2 text-[11px]">
//                                     Trang đích:{" "}
//                                     <code>/admin/company/onboarding</code>
//                                   </div>
//                                 </div>
//                               </div>
//                             </CardContent>
//                           </Card>
//                           <div className="text-muted-foreground mt-2 text-xs">
//                             Hoặc dùng trang onboarding công ty chung:{" "}
//                             <code>/onboarding/company</code>.
//                           </div>
//                         </TabsContent>
//                       </Tabs>
//                     </div>
//
//                     <Separator />
//                     <div className="text-sm">
//                       <div className="text-muted-foreground">
//                         Sau khi thanh toán:
//                       </div>
//                       <ul className="mt-2 grid gap-2">
//                         <li className="flex items-start gap-2">
//                           <Check className="mt-0.5 h-4 w-4 text-green-600" />{" "}
//                           Webhook Stripe cập nhật Payment = PAID và kích hoạt
//                           CompanySubscription.
//                         </li>
//                         <li className="flex items-start gap-2">
//                           <Check className="mt-0.5 h-4 w-4 text-green-600" />{" "}
//                           Điều hướng về <code>/billing/success</code> hoặc{" "}
//                           <code>/billing/cancel</code>.
//                         </li>
//                       </ul>
//                     </div>
//                   </CardContent>
//                   <CardFooter className="justify-end">
//                     <Tooltip>
//                       <TooltipTrigger asChild>
//                         <Button
//                           variant="secondary"
//                           onClick={() => setActiveTab("confirm")}
//                         >
//                           Tiếp tục <ArrowRight className="ml-2 h-4 w-4" />
//                         </Button>
//                       </TooltipTrigger>
//                       <TooltipContent>Bước xác nhận</TooltipContent>
//                     </Tooltip>
//                   </CardFooter>
//                 </Card>
//
//                 <Card className="relative overflow-hidden">
//                   <CardHeader className="pb-2">
//                     <CardTitle>Gói đã chọn</CardTitle>
//                     <CardDescription>
//                       Kiểm tra lại trước khi thanh toán
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="grid gap-2">
//                     {currentPlan ? (
//                       <>
//                         <div className="text-lg font-semibold">
//                           {currentPlan.name}
//                         </div>
//                         <div className="text-muted-foreground text-sm">
//                           Mã gói:{" "}
//                           <Badge variant="outline">{currentPlan.code}</Badge>
//                         </div>
//                         <div className="text-xl font-bold">
//                           {money(currentPlan.priceCents, currentPlan.currency)}
//                           <span className="text-muted-foreground ml-1 text-xs">
//                             /{currentPlan.durationDays} ngày
//                           </span>
//                         </div>
//                         <Separator className="my-2" />
//                         <div className="text-muted-foreground text-xs">
//                           Lượt đăng bài:{" "}
//                           {currentPlan.jobPostQuota != null
//                             ? `${currentPlan.jobPostQuota} / kỳ`
//                             : "Không giới hạn"}
//                         </div>
//                         <div className="text-muted-foreground text-xs">
//                           Công ty: <strong>{selectedCompanyName}</strong>
//                         </div>
//                       </>
//                     ) : (
//                       <div className="text-muted-foreground text-sm">
//                         Chưa chọn gói.
//                       </div>
//                     )}
//                   </CardContent>
//                   <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl ring-1 ring-transparent [background:linear-gradient(120deg,theme(colors.cyan.400/.35),theme(colors.fuchsia.400/.35),theme(colors.amber.400/.35))_border-box] [mask-composite:exclude]" />
//                 </Card>
//               </div>
//             </TabsContent>
//
//             {/* Step 3 */}
//             <TabsContent
//               value="confirm"
//               className="mt-4"
//             >
//               <Card className="relative overflow-hidden">
//                 <CardHeader className="pb-2">
//                   <CardTitle className="flex items-center gap-2">
//                     <ShieldCheck className="h-5 w-5" /> Xác nhận thanh toán
//                   </CardTitle>
//                   <CardDescription>
//                     Nhấn “Thanh toán” để mở Stripe Checkout.
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent className="grid gap-3">
//                   <div className="text-sm">
//                     <div className="text-muted-foreground">
//                       URL sau thanh toán
//                     </div>
//                     <div className="mt-1">
//                       <Badge variant="secondary">success</Badge>{" "}
//                       <code className="text-xs">{successUrl}</code>
//                     </div>
//                     <div className="mt-1">
//                       <Badge variant="secondary">cancel</Badge>{" "}
//                       <code className="text-xs">{cancelUrl}</code>
//                     </div>
//                   </div>
//                 </CardContent>
//                 <CardFooter className="flex items-center justify-between">
//                   <Button
//                     variant="outline"
//                     onClick={() => setActiveTab("details")}
//                   >
//                     Quay lại
//                   </Button>
//                   <Button
//                     onClick={launchCheckout}
//                     className="gap-2"
//                   >
//                     Thanh toán <ArrowRight className="h-4 w-4" />
//                   </Button>
//                 </CardFooter>
//                 <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl ring-1 ring-transparent [background:linear-gradient(120deg,theme(colors.cyan.400/.35),theme(colors.fuchsia.400/.35),theme(colors.amber.400/.35))_border-box] [mask-composite:exclude]" />
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>
//     </TooltipProvider>
//   );
// }
"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  Sparkles,
  Check,
  CreditCard,
  Clock,
  ArrowRight,
  ShieldCheck,
  BadgeDollarSign,
  Layers,
  Search,
  Building2,
  PlusCircle,
} from "lucide-react";

// shadcn/ui
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAccessToken, getCurrentUserIdFromToken } from "@/api/token";

// ---- Types ----
export type Plan = {
  id?: string | number;
  code: string;
  name: string;
  priceCents: number; // minor units
  currency: string;
  durationDays: number;
  jobPostQuota: number | null;
  features?: Record<string, unknown> | null;
  // NEW: khớp Stripe Price.type
  planType?: "one_time" | "recurring" | string;
};

type CompanyLite = {
  id: number;
  name: string;
  logoCompany?: string | null;
};

type CheckoutBody = {
  planCode: string;
  successUrl: string;
  cancelUrl: string;
  companyId?: number;
  userId?: number;
  // NEW: gửi mode tương ứng cho BE
  billing?: "payment" | "subscription";
};

// ✅ Định dạng tiền tệ chuẩn cho zero-decimal currencies (VND, JPY, KRW, ...)
const ZERO_DECIMAL = new Set([
  "BIF",
  "CLP",
  "DJF",
  "GNF",
  "JPY",
  "KMF",
  "KRW",
  "MGA",
  "PYG",
  "RWF",
  "UGX",
  "VND",
  "VUV",
  "XAF",
  "XOF",
  "XPF",
]);

function money(amountMinor: number, currency: string) {
  const cur = (currency || "").toUpperCase();
  const isZero = ZERO_DECIMAL.has(cur);
  const value = isZero ? amountMinor : amountMinor / 100;

  return value.toLocaleString(cur === "VND" ? "vi-VN" : undefined, {
    style: "currency",
    currency: cur,
    maximumFractionDigits: isZero ? 0 : 2,
  });
}

// Helper API
async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const base = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";
  const token = getAccessToken();
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  });
  if (!res.ok)
    throw new Error(`${res.status} ${res.statusText} - ${await res.text()}`);
  if (res.status === 204) return undefined as unknown as T;
  return (await res.json()) as T;
}

// ---- Company search helpers (fallback qua nhiều endpoint/param) ----
async function tryFetchCompanies(q: string): Promise<CompanyLite[]> {
  const candidates = [
    `/companies?query=${encodeURIComponent(q)}&limit=10`,
    `/companies?name=${encodeURIComponent(q)}&limit=10`,
    `/companies?q=${encodeURIComponent(q)}&limit=10`,
    `/companies/search?name=${encodeURIComponent(q)}&limit=10`,
    `/companies/search?q=${encodeURIComponent(q)}&limit=10`,
  ];

  for (const path of candidates) {
    try {
      const res = await api<any>(path);
      const arr: CompanyLite[] | null = Array.isArray(res)
        ? res
        : res && typeof res === "object" && Array.isArray(res.items)
          ? (res.items as CompanyLite[])
          : null;

      if (arr && arr.length) return arr;
      if (
        arr &&
        Array.isArray(arr) &&
        candidates[candidates.length - 1] === path
      )
        return arr; // mảng rỗng ở endpoint cuối cùng
    } catch {
      // thử endpoint kế tiếp
    }
  }
  return [];
}

function GradientHalo() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-20 left-1/2 h-[900px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "conic-gradient(from 120deg at 50% 50%, #22d3ee, #a78bfa, #f472b6, #f59e0b, #22d3ee)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ duration: 0.8 }}
      />
    </div>
  );
}

function FeatureRow({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5">{icon}</div>
      <div>
        <div className="font-medium leading-none">{title}</div>
        <div className="text-muted-foreground text-xs">{desc}</div>
      </div>
    </div>
  );
}

function initials(name?: string) {
  if (!name) return "C";
  const parts = name.split(" ").filter(Boolean);
  if (!parts.length) return "C";
  const a = parts[0][0],
    b = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${a}${b}`.toUpperCase();
}

export default function CheckoutLauncher({
  companyId,
  triggerText = "Mua gói",
  className,
  // Uncontrolled:
  defaultOpen = false,
  prefillPlanCode,
  // Controlled (mở từ Pricing):
  open: openProp,
  onOpenChange,
  successPath,
  cancelPath,
}: {
  companyId?: number;
  triggerText?: string;
  className?: string;
  defaultOpen?: boolean;
  prefillPlanCode?: string;
  open?: boolean;
  onOpenChange?: (v: boolean) => void;
  successPath?: string;
  cancelPath?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Controlled / Uncontrolled
  const [openUncontrolled, setOpenUncontrolled] = useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? (openProp as boolean) : openUncontrolled;
  const setOpen = isControlled
    ? (onOpenChange as (b: boolean) => void)
    : setOpenUncontrolled;

  const [plans, setPlans] = useState<Plan[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(false);
  const [selected, setSelected] = useState<string>("");

  // Company search/select state
  const [companyMode, setCompanyMode] = useState<"select" | "create">("select");
  const [companyPopoverOpen, setCompanyPopoverOpen] = useState(false);
  const [companyQuery, setCompanyQuery] = useState("");
  const [companyResults, setCompanyResults] = useState<CompanyLite[]>([]);
  const [loadingCompanies, setLoadingCompanies] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<CompanyLite | null>(
    null
  );
  const [companyInputRef, setCompanyInputRef] =
    useState<HTMLInputElement | null>(null);

  // 🔑 Tabs state (fix nút Tiếp tục/Quay lại)
  const [activeTab, setActiveTab] = useState<"plans" | "details" | "confirm">(
    "plans"
  );
  useEffect(() => {
    if (open) setActiveTab("plans"); // reset mỗi lần mở dialog
  }, [open]);

  // Success/Cancel URL (cho phép override qua props)
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const successUrl = `${origin}${successPath ?? "/billing/success"}`;
  const cancelUrl = `${origin}${cancelPath ?? "/billing/cancel"}`;

  // 1) Load plans
  useEffect(() => {
    (async () => {
      try {
        setLoadingPlans(true);
        const list = await api<Plan[]>(`/plans`);
        setPlans(list || []);
      } catch (e: any) {
        toast.error("Không tải được danh sách gói", { description: e.message });
      } finally {
        setLoadingPlans(false);
      }
    })();
  }, []);

  // 2) Preselect plan
  useEffect(() => {
    if (!plans.length) return;
    const qsPlan = searchParams.get("planCode")?.trim() || "";
    const propPlan = prefillPlanCode?.trim() || "";

    let lsCode = "";
    try {
      lsCode = localStorage.getItem("selectedPlanCode") || "";
    } catch {}

    const planId =
      searchParams.get("planId") ||
      (() => {
        try {
          return localStorage.getItem("selectedPlanId") || "";
        } catch {
          return "";
        }
      })();

    let code = qsPlan || propPlan || lsCode || "";
    if (!code && planId) {
      const found = plans.find((p) => String(p.id ?? "") === String(planId));
      if (found) code = found.code;
    }
    if (!code && plans[0]) code = plans[0].code;
    setSelected(code);
  }, [plans, searchParams, prefillPlanCode]);

  // 3) Auto-open
  useEffect(() => {
    if (isControlled) return;
    const wantOpen = defaultOpen || searchParams.get("open") === "1";
    if (wantOpen) setOpen(true);
  }, [defaultOpen, searchParams, isControlled, setOpen]);

  // 4) Nếu có companyId prop → fetch tên để hiển thị
  useEffect(() => {
    (async () => {
      if (!companyId) return;
      try {
        const data = await api<CompanyLite>(`/companies/${companyId}`);
        setSelectedCompany({
          id: data.id,
          name: (data as any).name,
          logoCompany: (data as any).logoCompany,
        });
      } catch {}
    })();
  }, [companyId]);

  // 5) Search companies (debounce + fallback endpoints)
  useEffect(() => {
    const t = setTimeout(async () => {
      const q = companyQuery.trim();
      if (q.length < 2) {
        setCompanyResults([]);
        return;
      }
      try {
        setLoadingCompanies(true);
        const rows = await tryFetchCompanies(q);
        setCompanyResults(Array.isArray(rows) ? rows : []);
      } catch (e: any) {
        toast.error("Không tải được danh sách công ty", {
          description: e?.message ?? "",
        });
      } finally {
        setLoadingCompanies(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [companyQuery]);

  // Khi chuyển tab sang "select": tự mở popover & focus ô input
  useEffect(() => {
    if (companyMode === "select") {
      setCompanyPopoverOpen(true);
      setTimeout(() => companyInputRef?.focus(), 50);
    }
  }, [companyMode, companyInputRef]);

  // 🔒 Đảm bảo đóng popover & clear query khi đã chọn xong
  useEffect(() => {
    if (selectedCompany) {
      setCompanyPopoverOpen(false);
      setCompanyQuery("");
      // tránh tự re-focus vào input
      setTimeout(() => companyInputRef?.blur(), 0);
    }
  }, [selectedCompany, companyInputRef]);

  const currentPlan = useMemo(
    () => plans.find((p) => p.code === selected) || null,
    [plans, selected]
  );

  async function launchCheckout() {
    if (!currentPlan) {
      toast.error("Chưa chọn gói");
      return;
    }

    // lấy userId từ JWT
    const uid = getCurrentUserIdFromToken();
    const userId =
      typeof uid === "string"
        ? Number(uid)
        : typeof uid === "number"
          ? uid
          : NaN;

    if (!Number.isFinite(userId)) {
      toast.error("Không xác định được userId từ JWT. Vui lòng đăng nhập lại.");
      return;
    }

    // NEW: Suy ra billing theo planType để tránh mismatch với Stripe Price.type
    const billing =
      currentPlan?.planType === "recurring"
        ? "subscription"
        : currentPlan?.planType === "one_time"
          ? "payment"
          : undefined;

    try {
      toast.loading("Đang tạo phiên thanh toán…", { id: "pay" });
      const body: CheckoutBody = {
        planCode: currentPlan.code,
        successUrl,
        cancelUrl,
        companyId: selectedCompany?.id ?? companyId,
        userId,
        ...(billing ? { billing } : {}),
      };
      const res = await api<{ checkoutUrl: string }>(
        `/subscriptions/checkout`,
        { method: "POST", body: JSON.stringify(body) }
      );
      toast.success("Mở Stripe Checkout", { id: "pay" });
      window.location.href = res.checkoutUrl;
    } catch (e: any) {
      toast.error("Tạo phiên thanh toán thất bại", {
        id: "pay",
        description: e?.message ?? "Vui lòng thử lại",
      });
    }
  }

  const selectedCompanyName =
    selectedCompany?.name ||
    (companyId ? "Đang tải tên công ty…" : "Chưa chọn công ty");

  function goCreateCompany() {
    const returnUrl =
      typeof window !== "undefined" ? window.location.href : "/";
    const url = `/admin/company/onboarding?from=checkout&planCode=${encodeURIComponent(
      selected || ""
    )}&returnTo=${encodeURIComponent(returnUrl)}`;
    router.push(url);
  }

  return (
    <TooltipProvider>
      <Dialog
        open={open}
        onOpenChange={setOpen}
      >
        {!isControlled && (
          <DialogTrigger asChild>
            <Button className={className}>
              <Sparkles className="mr-2 h-4 w-4" />
              {triggerText}
            </Button>
          </DialogTrigger>
        )}

        <DialogContent className="sm:max-w-4xl">
          <GradientHalo />
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="rounded-full"
              >
                <CreditCard className="mr-1 h-3.5 w-3.5" /> Checkout
              </Badge>
              <span>Chọn gói & Thanh toán</span>
            </DialogTitle>
            <DialogDescription>
              Giao diện rực rỡ (motion) – tuân thủ shadcn/ui.
            </DialogDescription>
          </DialogHeader>

          {/* 🔑 Tabs controlled bằng state */}
          <Tabs
            value={activeTab}
            onValueChange={(v) => setActiveTab(v as any)}
            className="relative"
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="plans">1. Chọn gói</TabsTrigger>
              <TabsTrigger value="details">2. Chi tiết</TabsTrigger>
              <TabsTrigger value="confirm">3. Xác nhận</TabsTrigger>
            </TabsList>

            {/* Step 1 */}
            <TabsContent
              value="plans"
              className="mt-4"
            >
              <ScrollArea className="h-[360px] pr-3">
                {loadingPlans ? (
                  <div className="text-muted-foreground p-6 text-sm">
                    Đang tải gói…
                  </div>
                ) : plans.length === 0 ? (
                  <div className="text-muted-foreground p-6 text-sm">
                    Chưa có gói nào.
                  </div>
                ) : (
                  <RadioGroup
                    value={selected}
                    onValueChange={setSelected}
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    {plans.map((p) => {
                      const price = money(p.priceCents, p.currency);
                      const quota =
                        p.jobPostQuota ??
                        (p.features as any)?.jobPostQuota ??
                        null;
                      const maxActive = (p.features as any)
                        ?.maxActiveJobPosts as number | undefined;
                      return (
                        <Card
                          key={p.code}
                          className="relative overflow-hidden"
                        >
                          <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.35 }}
                          >
                            <CardHeader className="pb-2">
                              <div className="flex items-start justify-between">
                                <div>
                                  <CardTitle className="text-lg">
                                    {p.name}
                                  </CardTitle>
                                  <CardDescription className="flex items-center gap-2">
                                    <BadgeDollarSign className="h-4 w-4" />
                                    {price} / {p.durationDays} ngày
                                  </CardDescription>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline">{p.code}</Badge>
                                  {p.planType && (
                                    <Badge variant="secondary">
                                      {p.planType}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="grid gap-3">
                              <div className="grid grid-cols-1 gap-3">
                                <FeatureRow
                                  icon={<Layers className="h-4 w-4" />}
                                  title="Chỉ tiêu đăng bài"
                                  desc={
                                    quota != null
                                      ? `${quota} bài / kỳ`
                                      : "Không giới hạn"
                                  }
                                />
                                {typeof maxActive === "number" && (
                                  <FeatureRow
                                    icon={<ShieldCheck className="h-4 w-4" />}
                                    title="Số bài đang mở tối đa"
                                    desc={`${maxActive} bài`}
                                  />
                                )}
                                <FeatureRow
                                  icon={<Clock className="h-4 w-4" />}
                                  title="Hiệu lực"
                                  desc={`${p.durationDays} ngày kể từ khi kích hoạt`}
                                />
                              </div>
                              <Separator />
                              <div className="flex items-center justify-between">
                                <Label
                                  htmlFor={`pick-${p.code}`}
                                  className="text-sm font-medium"
                                >
                                  Chọn gói này
                                </Label>
                                <RadioGroupItem
                                  id={`pick-${p.code}`}
                                  value={p.code}
                                />
                              </div>
                            </CardContent>
                          </motion.div>
                          <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl ring-1 ring-transparent [background:linear-gradient(120deg,theme(colors.cyan.400/.35),theme(colors.fuchsia.400/.35),theme(colors.amber.400/.35))_border-box] [mask-composite:exclude]" />
                        </Card>
                      );
                    })}
                  </RadioGroup>
                )}
              </ScrollArea>

              <div className="mt-4 flex justify-end">
                <Button onClick={() => setActiveTab("details")}>
                  Tiếp tục <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </TabsContent>

            {/* Step 2 */}
            <TabsContent
              value="details"
              className="mt-4"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>Thông tin thanh toán</CardTitle>
                    <CardDescription>
                      Stripe Checkout sẽ mở ở bước kế tiếp.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    <div className="grid gap-2">
                      <Label>Công ty (tuỳ chọn)</Label>

                      {/* ⬇️ 2 LỰA CHỌN: ĐÃ CÓ vs TẠO MỚI */}
                      <Tabs
                        value={companyMode}
                        onValueChange={(v) =>
                          setCompanyMode(v as "select" | "create")
                        }
                      >
                        <TabsList className="mb-2 grid w-full grid-cols-2">
                          <TabsTrigger value="select">
                            Đã có công ty
                          </TabsTrigger>
                          <TabsTrigger value="create">
                            Chưa có – Tạo mới
                          </TabsTrigger>
                        </TabsList>

                        {/* Lựa chọn 1: TÌM & CHỌN THEO TÊN */}
                        <TabsContent
                          value="select"
                          className="mt-0"
                        >
                          <Popover
                            open={companyPopoverOpen}
                            onOpenChange={setCompanyPopoverOpen}
                          >
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                role="combobox"
                                className="w-full justify-between"
                              >
                                <div className="flex items-center gap-2">
                                  <Avatar className="h-5 w-5">
                                    <AvatarImage
                                      src={selectedCompany?.logoCompany || ""}
                                    />
                                    <AvatarFallback className="text-[10px]">
                                      {initials(selectedCompany?.name)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="truncate">
                                    {selectedCompany
                                      ? selectedCompany.name
                                      : "Chọn công ty theo tên"}
                                  </span>
                                </div>
                                <Search className="h-4 w-4 opacity-60" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-[--radix-popover-trigger-width] p-0"
                              onPointerDownOutside={() =>
                                setCompanyPopoverOpen(false)
                              }
                              onEscapeKeyDown={() =>
                                setCompanyPopoverOpen(false)
                              }
                            >
                              {/* ❗️Tắt filter nội bộ vì đã lọc qua API */}
                              <Command shouldFilter={false}>
                                <CommandInput
                                  ref={setCompanyInputRef}
                                  placeholder="Tìm theo tên công ty..."
                                  value={companyQuery}
                                  onValueChange={setCompanyQuery}
                                />
                                <CommandList>
                                  {loadingCompanies && (
                                    <div className="text-muted-foreground p-3 text-xs">
                                      Đang tìm…
                                    </div>
                                  )}
                                  {/* ❗️Chỉ hiện khi thực sự rỗng */}
                                  {!loadingCompanies &&
                                    companyResults.length === 0 && (
                                      <CommandEmpty>
                                        Không có kết quả phù hợp
                                      </CommandEmpty>
                                    )}
                                  <CommandGroup>
                                    {companyResults.map((c) => (
                                      <CommandItem
                                        key={c.id}
                                        value={c.name} // dùng name để filter nội bộ (nếu bật) khớp text
                                        onSelect={() => {
                                          setSelectedCompany(c);
                                          // đóng triệt để + dọn dẹp focus & query
                                          requestAnimationFrame(() =>
                                            setCompanyPopoverOpen(false)
                                          );
                                          setCompanyQuery("");
                                          companyInputRef?.blur();
                                        }}
                                      >
                                        <div className="flex items-center gap-2">
                                          <Avatar className="h-5 w-5">
                                            <AvatarImage
                                              src={c.logoCompany || ""}
                                            />
                                            <AvatarFallback className="text-[10px]">
                                              {initials(c.name)}
                                            </AvatarFallback>
                                          </Avatar>
                                          <span className="truncate">
                                            {c.name}
                                          </span>
                                        </div>
                                      </CommandItem>
                                    ))}
                                  </CommandGroup>
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          <p className="text-muted-foreground mt-2 text-xs">
                            Sẽ gửi <code>companyId</code> tương ứng (ẩn) khi
                            thanh toán.
                          </p>
                        </TabsContent>

                        {/* Lựa chọn 2: TẠO MỚI (đi tới trang admin onboarding) */}
                        <TabsContent
                          value="create"
                          className="mt-0"
                        >
                          <Card className="bg-muted/40">
                            <CardContent className="pt-4">
                              <div className="flex items-start gap-3">
                                <div className="mt-0.5">
                                  <Building2 className="h-5 w-5" />
                                </div>
                                <div className="space-y-1">
                                  <div className="font-medium leading-none">
                                    Tạo công ty mới trong Admin
                                  </div>
                                  <div className="text-muted-foreground text-xs">
                                    Bạn sẽ được chuyển sang trang onboarding của
                                    admin để điền đầy đủ thông tin công ty, sau
                                    đó quay lại thanh toán.
                                  </div>
                                  <div className="pt-2">
                                    <Button
                                      type="button"
                                      onClick={goCreateCompany}
                                      className="gap-2"
                                    >
                                      <PlusCircle className="h-4 w-4" />
                                      Tạo công ty (admin)
                                    </Button>
                                  </div>
                                  <div className="text-muted-foreground pt-2 text-[11px]">
                                    Trang đích:{" "}
                                    <code>/admin/company/onboarding</code>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                          <div className="text-muted-foreground mt-2 text-xs">
                            Hoặc dùng trang onboarding công ty chung:{" "}
                            <code>/onboarding/company</code>.
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>

                    <Separator />
                    <div className="text-sm">
                      <div className="text-muted-foreground">
                        Sau khi thanh toán:
                      </div>
                      <ul className="mt-2 grid gap-2">
                        <li className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 text-green-600" />{" "}
                          Webhook Stripe cập nhật Payment = PAID và kích hoạt
                          CompanySubscription.
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 text-green-600" />{" "}
                          Điều hướng về <code>/billing/success</code> hoặc{" "}
                          <code>/billing/cancel</code>.
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="justify-end">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="secondary"
                          onClick={() => setActiveTab("confirm")}
                        >
                          Tiếp tục <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Bước xác nhận</TooltipContent>
                    </Tooltip>
                  </CardFooter>
                </Card>

                <Card className="relative overflow-hidden">
                  <CardHeader className="pb-2">
                    <CardTitle>Gói đã chọn</CardTitle>
                    <CardDescription>
                      Kiểm tra lại trước khi thanh toán
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-2">
                    {currentPlan ? (
                      <>
                        <div className="text-lg font-semibold">
                          {currentPlan.name}
                        </div>
                        <div className="text-muted-foreground text-sm">
                          Mã gói:{" "}
                          <Badge variant="outline">{currentPlan.code}</Badge>
                        </div>
                        <div className="text-xl font-bold">
                          {money(currentPlan.priceCents, currentPlan.currency)}
                          <span className="text-muted-foreground ml-1 text-xs">
                            /{currentPlan.durationDays} ngày
                          </span>
                        </div>
                        <Separator className="my-2" />
                        <div className="text-muted-foreground text-xs">
                          Lượt đăng bài:{" "}
                          {currentPlan.jobPostQuota != null
                            ? `${currentPlan.jobPostQuota} / kỳ`
                            : "Không giới hạn"}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          Công ty: <strong>{selectedCompanyName}</strong>
                        </div>
                        {currentPlan.planType && (
                          <div className="text-muted-foreground text-xs">
                            Loại giá Stripe:{" "}
                            <strong>{currentPlan.planType}</strong>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-muted-foreground text-sm">
                        Chưa chọn gói.
                      </div>
                    )}
                  </CardContent>
                  <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl ring-1 ring-transparent [background:linear-gradient(120deg,theme(colors.cyan.400/.35),theme(colors.fuchsia.400/.35),theme(colors.amber.400/.35))_border-box] [mask-composite:exclude]" />
                </Card>
              </div>
            </TabsContent>

            {/* Step 3 */}
            <TabsContent
              value="confirm"
              className="mt-4"
            >
              <Card className="relative overflow-hidden">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5" /> Xác nhận thanh toán
                  </CardTitle>
                  <CardDescription>
                    Nhấn “Thanh toán” để mở Stripe Checkout.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                  <div className="text-sm">
                    <div className="text-muted-foreground">
                      URL sau thanh toán
                    </div>
                    <div className="mt-1">
                      <Badge variant="secondary">success</Badge>{" "}
                      <code className="text-xs">{successUrl}</code>
                    </div>
                    <div className="mt-1">
                      <Badge variant="secondary">cancel</Badge>{" "}
                      <code className="text-xs">{cancelUrl}</code>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab("details")}
                  >
                    Quay lại
                  </Button>
                  <Button
                    onClick={launchCheckout}
                    className="gap-2"
                  >
                    Thanh toán <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardFooter>
                <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl ring-1 ring-transparent [background:linear-gradient(120deg,theme(colors.cyan.400/.35),theme(colors.fuchsia.400/.35),theme(colors.amber.400/.35))_border-box] [mask-composite:exclude]" />
              </Card>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
}
