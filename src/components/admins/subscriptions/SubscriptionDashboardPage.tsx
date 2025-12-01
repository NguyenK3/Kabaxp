// "use client";
//
// import * as React from "react";
// import { useEffect, useMemo, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { motion } from "motion/react";
// import { toast } from "sonner";
//
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Progress } from "@/components/ui/progress";
// import { Separator } from "@/components/ui/separator";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
//
// import {
//   CalendarClock,
//   CheckCircle2,
//   CircleDollarSign,
//   Clock4,
//   CreditCard,
//   Info,
//   Loader2,
//   RefreshCw,
//   ShieldCheck,
//   Sparkles,
//   TrendingUp,
// } from "lucide-react";
// import CheckoutLauncher from "@/components/clients/checkout/CheckoutLauncher";
// import { getAccessToken } from "@/api/token";
//
// // ========= CONFIG =========
// const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";
// // helper
// const authHeaders = (): Record<string, string> => {
//   const t = getAccessToken();
//   const headers: Record<string, string> = {};
//   if (t) headers.Authorization = `Bearer ${t}`;
//   return headers;
// };
//
// // ========= TYPES =========
// type Plan = {
//   id: number;
//   code: string;
//   name: string;
//   priceCents: number;
//   currency: string; // "VND"
//   durationDays: number;
//   jobPostQuota: number | null;
//   features?: { maxActiveJobPosts?: number } | null;
//   stripePriceId?: string | null;
// };
//
// type ActiveSub = {
//   id: number;
//   companyId: number;
//   plan: Plan;
//   status: "ACTIVE" | "EXPIRED" | string;
//   startsAt: string; // ISO
//   endsAt: string; // ISO
//   jobPostsRemaining: number | null;
//   userId?: number; // nếu backend có serialize
//   user?: { id: number; name?: string | null };
// };
//
// type PaymentRow = {
//   id: number;
//   amount: number;
//   currency: string;
//   status: string;
//   createdAt: string;
// };
//
// // ========= HELPERS =========
// const isZeroDecimal = (ccy: string) => {
//   // VND là zero-decimal
//   return ["VND", "JPY", "KRW"].includes(ccy?.toUpperCase());
// };
//
// function formatMoney(amountCents: number, ccy: string) {
//   const n = isZeroDecimal(ccy) ? amountCents : amountCents / 100;
//   return new Intl.NumberFormat("vi-VN", {
//     style: "currency",
//     currency: ccy || "VND",
//     maximumFractionDigits: isZeroDecimal(ccy) ? 0 : 2,
//   }).format(n);
// }
//
// function daysLeft(isoEnd?: string | null) {
//   if (!isoEnd) return null;
//   const end = new Date(isoEnd);
//   const now = new Date();
//   const ms = end.getTime() - now.getTime();
//   return Math.ceil(ms / (1000 * 60 * 60 * 24));
// }
//
// // ========= API CALLS (giữ robust, nhiều fallback) =========
// async function fetchActive(companyId: number): Promise<ActiveSub | null> {
//   // Thử một vài endpoint “khả dĩ” của dự án
//   const candidates = [
//     `${API_BASE}/subscriptions/company/${companyId}/active`,
//     `${API_BASE}/subscriptions/active?companyId=${companyId}`,
//   ];
//   for (const url of candidates) {
//     try {
//       const res = await fetch(url, {
//         cache: "no-store",
//         headers: authHeaders(),
//       });
//       if (res.ok) {
//         const j = await res.json();
//         // cố gắng chuẩn hóa một chút
//         if (!j) continue;
//         const sub = j?.subscription ?? j ?? null;
//         if (!sub) continue;
//         if (sub?.plan && sub?.endsAt) return sub as ActiveSub;
//       }
//     } catch (_err) {
//       // Bỏ qua lỗi và thử endpoint kế tiếp
//       continue;
//     }
//   }
//   return null;
// }
//
// async function fetchPlans(): Promise<Plan[]> {
//   const res = await fetch(`${API_BASE}/plans`, {
//     cache: "no-store",
//     headers: authHeaders(),
//   });
//   if (!res.ok) return [];
//   const j = await res.json();
//   return Array.isArray(j?.items) ? j.items : Array.isArray(j) ? j : [];
// }
//
// async function fetchPayments(companyId: number): Promise<PaymentRow[]> {
//   const res = await fetch(
//     `${API_BASE}/subscriptions/payments?companyId=${companyId}`,
//     {
//       cache: "no-store",
//       headers: authHeaders(),
//     }
//   );
//   if (!res.ok) return [];
//   const j = await res.json();
//   return Array.isArray(j?.items) ? j.items : Array.isArray(j) ? j : [];
// }
//
// async function createCheckoutSession(planCode: string, companyId?: number) {
//   const body = {
//     planCode,
//     successUrl: `${window.location.origin}/billing/success`,
//     cancelUrl: `${window.location.origin}/billing/cancel`,
//     companyId: companyId ?? null,
//   };
//   const res = await fetch(`${API_BASE}/subscriptions/checkout`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json", ...authHeaders() },
//     body: JSON.stringify(body),
//   });
//   if (!res.ok) {
//     const j = await res.json().catch(() => ({}));
//     throw new Error(j?.message || `Checkout failed (${res.status})`);
//   }
//   return res.json() as Promise<{ checkoutUrl: string }>;
// }
//
// async function renewCompany(companyId: number, planCode?: string) {
//   const res = await fetch(`${API_BASE}/subscriptions/renew`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json", ...authHeaders() },
//     body: JSON.stringify({ companyId, planCode: planCode ?? null }),
//   });
//   if (!res.ok) {
//     const j = await res.json().catch(() => ({}));
//     throw new Error(j?.message || `Renew failed (${res.status})`);
//   }
//   return res.json();
// }
//
// // ========= PAGE =========
// export default function SubscriptionDashboardPage() {
//   const sp = useSearchParams();
//   const router = useRouter();
//
//   const companyId = Number(sp.get("companyId") || 0);
//   const companyName = sp.get("companyName") ?? "";
//
//   const [loading, setLoading] = useState(true);
//   const [active, setActive] = useState<ActiveSub | null>(null);
//   const [plans, setPlans] = useState<Plan[]>([]);
//   const [payments, setPayments] = useState<PaymentRow[]>([]);
//   const [openCheckout, setOpenCheckout] = useState(false);
//   const [prefillPlanCode, setPrefillPlanCode] = useState<string | undefined>(
//     undefined
//   );
//   const [doing, setDoing] = useState<"renew" | "checkout" | null>(null);
//
//   // boot data
//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         if (!companyId) {
//           toast.error("Thiếu companyId — vui lòng chọn công ty.");
//           router.replace("/admin/subscriptions/select-company");
//           return;
//         }
//         setLoading(true);
//         const [sub, list, pays] = await Promise.all([
//           fetchActive(companyId),
//           fetchPlans(),
//           fetchPayments(companyId).catch(() => []),
//         ]);
//         if (!cancelled) {
//           setActive(sub);
//           setPlans(list);
//           setPayments(pays);
//         }
//       } catch (e: any) {
//         toast.error("Không tải được dữ liệu subscription", {
//           description: e?.message,
//         });
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [companyId, router]);
//
//   const currentPlan = active?.plan ?? null;
//   const dLeft = useMemo(
//     () => daysLeft(active?.endsAt ?? null),
//     [active?.endsAt]
//   );
//
//   // Progress hiển thị quota job post (fix TS: never null trong nhánh limited)
//   const quotaTotal = currentPlan?.jobPostQuota ?? null; // có thể null = unlimited
//   const quotaRemaining = active?.jobPostsRemaining ?? null;
//   const quota = useMemo(() => {
//     if (quotaTotal != null && quotaRemaining != null && quotaTotal > 0) {
//       const used = Math.max(quotaTotal - quotaRemaining, 0);
//       const pct = Math.min(Math.round((used / quotaTotal) * 100), 100);
//       return { limited: true, used, pct };
//     }
//     return {
//       limited: false,
//       used: null as number | null,
//       pct: null as number | null,
//     };
//   }, [quotaTotal, quotaRemaining]);
//
//   function openBuy(planCode?: string) {
//     setPrefillPlanCode(planCode);
//     setOpenCheckout(true);
//   }
//
//   async function doRenew(planCode?: string) {
//     try {
//       setDoing("renew");
//       await renewCompany(companyId, planCode);
//       toast.success(
//         "Gia hạn thành công. Vui lòng F5 sau vài giây nếu chưa thấy cập nhật."
//       );
//       // reload sub
//       const sub = await fetchActive(companyId);
//       setActive(sub);
//     } catch (e: any) {
//       toast.error("Gia hạn thất bại", { description: e?.message });
//     } finally {
//       setDoing(null);
//     }
//   }
//
//   async function doQuickCheckout(planCode: string) {
//     try {
//       setDoing("checkout");
//       const { checkoutUrl } = await createCheckoutSession(planCode, companyId);
//       window.location.href = checkoutUrl; // chuyển thẳng sang Stripe
//     } catch (e: any) {
//       toast.error("Không tạo được checkout", { description: e?.message });
//     } finally {
//       setDoing(null);
//     }
//   }
//
//   return (
//     <TooltipProvider>
//       <div className="relative overflow-hidden">
//         {/* Halo màu sắc lộng lẫy */}
//         <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35%_40%_at_10%_10%,theme(colors.pink.400/.25),transparent),radial-gradient(35%_40%_at_90%_10%,theme(colors.violet.400/.25),transparent),radial-gradient(35%_50%_at_50%_100%,theme(colors.cyan.400/.25),transparent)]" />
//
//         <div className="mx-auto max-w-7xl space-y-6 p-6">
//           {/* Header */}
//           <motion.div
//             initial={{ opacity: 0, y: -6 }}
//             animate={{ opacity: 1, y: 0 }}
//           >
//             <div className="flex flex-wrap items-center justify-between gap-3">
//               <div className="space-y-1">
//                 <h1 className="text-2xl font-semibold tracking-tight">
//                   Subscription Dashboard
//                 </h1>
//                 <p className="text-muted-foreground">
//                   Công ty:{" "}
//                   <span className="font-medium">
//                     {companyName || `#${companyId}`}
//                   </span>
//                 </p>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Button
//                   variant="outline"
//                   onClick={() =>
//                     router.push(
//                       `/admin/subscriptions?companyId=${companyId}&companyName=${encodeURIComponent(companyName)}`
//                     )
//                   }
//                 >
//                   Về Jobs
//                 </Button>
//               </div>
//             </div>
//           </motion.div>
//
//           {/* Status Strip */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//           >
//             <Alert>
//               <ShieldCheck className="h-4 w-4" />
//               <AlertTitle>Trạng thái gói</AlertTitle>
//               <AlertDescription className="mt-1">
//                 {active ? (
//                   <div className="flex flex-wrap items-center gap-2">
//                     <Badge
//                       variant="default"
//                       className="gap-1"
//                     >
//                       <CheckCircle2 className="h-4 w-4" /> {active.status}
//                     </Badge>
//                     <Separator
//                       orientation="vertical"
//                       className="mx-1 h-4"
//                     />
//                     <span className="inline-flex items-center gap-1">
//                       <CalendarClock className="h-4 w-4" /> Kết thúc:{" "}
//                       {new Date(active.endsAt).toLocaleString("vi-VN")}
//                     </span>
//                     {typeof dLeft === "number" && dLeft >= 0 && (
//                       <Badge
//                         variant="secondary"
//                         className="ml-1"
//                       >
//                         Còn {dLeft} ngày
//                       </Badge>
//                     )}
//                   </div>
//                 ) : (
//                   <div className="flex items-center gap-2">
//                     <Info className="h-4 w-4" />
//                     Hiện chưa có gói đang hoạt động. Hãy mua gói để bắt đầu.
//                   </div>
//                 )}
//               </AlertDescription>
//             </Alert>
//           </motion.div>
//
//           <Tabs
//             defaultValue="overview"
//             className="w-full"
//           >
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger
//                 value="overview"
//                 className="gap-2"
//               >
//                 <TrendingUp className="h-4 w-4" /> Tổng quan
//               </TabsTrigger>
//               <TabsTrigger
//                 value="plans"
//                 className="gap-2"
//               >
//                 <CircleDollarSign className="h-4 w-4" /> Gói & Mua
//               </TabsTrigger>
//               <TabsTrigger
//                 value="payments"
//                 className="gap-2"
//               >
//                 <CreditCard className="h-4 w-4" /> Thanh toán
//               </TabsTrigger>
//             </TabsList>
//
//             {/* OVERVIEW */}
//             <TabsContent
//               value="overview"
//               className="space-y-4 pt-4"
//             >
//               <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//                 <Card className="rounded-2xl">
//                   <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                       <Sparkles className="h-5 w-5" /> Gói hiện tại
//                     </CardTitle>
//                     <CardDescription>
//                       Thông tin gói đang kích hoạt
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-3">
//                     {loading ? (
//                       <div className="text-muted-foreground text-sm">
//                         Đang tải...
//                       </div>
//                     ) : currentPlan ? (
//                       <>
//                         <div className="text-lg font-medium">
//                           {currentPlan.name}
//                         </div>
//                         <div className="text-muted-foreground text-sm">
//                           {formatMoney(
//                             currentPlan.priceCents,
//                             currentPlan.currency
//                           )}{" "}
//                           / {currentPlan.durationDays} ngày
//                         </div>
//                         <div className="text-sm">
//                           Mã gói:{" "}
//                           <Badge variant="secondary">{currentPlan.code}</Badge>
//                         </div>
//                         <div className="text-sm">
//                           Kích hoạt bởi:{" "}
//                           <Badge variant="outline">
//                             {active?.user?.name
//                               ? active.user.name
//                               : typeof active?.userId === "number"
//                                 ? `#${active.userId}`
//                                 : "—"}
//                           </Badge>
//                         </div>
//
//                         <div className="text-sm">
//                           Bài đăng tối đa đang mở:{" "}
//                           <Badge variant="outline">
//                             {currentPlan?.features?.maxActiveJobPosts ??
//                               "Không giới hạn"}
//                           </Badge>
//                         </div>
//                         <div className="inline-flex items-center gap-1 text-sm">
//                           <Clock4 className="h-4 w-4" />
//                           Hết hạn:{" "}
//                           {new Date(active!.endsAt).toLocaleDateString("vi-VN")}
//                         </div>
//                         <div className="pt-1">
//                           <div className="mb-2 text-sm font-medium">
//                             Lượt đăng trong chu kỳ
//                           </div>
//                           {quota.limited ? (
//                             <>
//                               <Progress
//                                 value={quota.pct ?? 0}
//                                 className="h-2"
//                               />
//                               <div className="text-muted-foreground mt-1 text-xs">
//                                 Đã dùng {quota.used}/{quotaTotal} ({quota.pct}%)
//                               </div>
//                             </>
//                           ) : (
//                             <div className="text-muted-foreground text-sm">
//                               Không giới hạn
//                             </div>
//                           )}
//                         </div>
//
//                         <div className="flex gap-2 pt-2">
//                           <Button
//                             onClick={() => doRenew()}
//                             disabled={doing === "renew"}
//                           >
//                             {doing === "renew" ? (
//                               <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                             ) : (
//                               <RefreshCw className="mr-2 h-4 w-4" />
//                             )}
//                             Gia hạn theo gói hiện tại
//                           </Button>
//
//                           <Tooltip>
//                             <TooltipTrigger asChild>
//                               <Button
//                                 variant="outline"
//                                 onClick={() => openBuy(currentPlan.code)}
//                               >
//                                 Đổi gói / Mua thêm
//                               </Button>
//                             </TooltipTrigger>
//                             <TooltipContent>
//                               Mở hộp thoại Checkout để chọn gói khác hoặc mua
//                               thêm lượt.
//                             </TooltipContent>
//                           </Tooltip>
//                         </div>
//                       </>
//                     ) : (
//                       <>
//                         <div className="text-muted-foreground text-sm">
//                           Chưa có gói nào. Hãy chọn một gói bên dưới để mua.
//                         </div>
//                         <Button onClick={() => openBuy(undefined)}>
//                           Mở Checkout
//                         </Button>
//                       </>
//                     )}
//                   </CardContent>
//                 </Card>
//
//                 <Card className="rounded-2xl">
//                   <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                       <CalendarClock className="h-5 w-5" /> Thời hạn & Nhắc nhở
//                     </CardTitle>
//                     <CardDescription>
//                       Đếm ngược đến ngày hết hạn
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-3">
//                     {currentPlan ? (
//                       <>
//                         <div className="text-4xl font-semibold tracking-tight">
//                           {typeof dLeft === "number" && dLeft >= 0
//                             ? dLeft
//                             : "—"}{" "}
//                           ngày
//                         </div>
//                         <div className="text-muted-foreground text-sm">
//                           Bắt đầu:{" "}
//                           {new Date(active!.startsAt).toLocaleString("vi-VN")}
//                         </div>
//                         <div className="text-muted-foreground text-sm">
//                           Kết thúc:{" "}
//                           {new Date(active!.endsAt).toLocaleString("vi-VN")}
//                         </div>
//                         <Button
//                           variant="outline"
//                           onClick={() => doRenew()}
//                         >
//                           Gia hạn ngay
//                         </Button>
//                       </>
//                     ) : (
//                       <div className="text-muted-foreground text-sm">
//                         Không có dữ liệu
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>
//
//                 <Card className="rounded-2xl">
//                   <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                       <CircleDollarSign className="h-5 w-5" /> Hành động nhanh
//                     </CardTitle>
//                     <CardDescription>Mua/Đổi gói tức thì</CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-3">
//                     <div className="grid gap-3">
//                       <div>
//                         <Label htmlFor="planCode">Mã gói</Label>
//                         <div className="mt-1 flex gap-2">
//                           <Input
//                             id="planCode"
//                             placeholder="VD: Basic_30"
//                             value={prefillPlanCode ?? ""}
//                             onChange={(e) =>
//                               setPrefillPlanCode(e.target.value || undefined)
//                             }
//                           />
//                           <Button
//                             onClick={() =>
//                               prefillPlanCode
//                                 ? doQuickCheckout(prefillPlanCode)
//                                 : openBuy(undefined)
//                             }
//                             disabled={doing === "checkout"}
//                           >
//                             {doing === "checkout" ? (
//                               <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                             ) : (
//                               <CreditCard className="mr-2 h-4 w-4" />
//                             )}
//                             Checkout
//                           </Button>
//                         </div>
//                         <p className="text-muted-foreground mt-1 text-xs">
//                           Đi thẳng Stripe cho mã gói đã biết, hoặc mở dialog
//                           chọn gói.
//                         </p>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </div>
//             </TabsContent>
//
//             {/* PLANS */}
//             <TabsContent
//               value="plans"
//               className="space-y-4 pt-4"
//             >
//               <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//                 {plans.map((p) => (
//                   <motion.div
//                     key={p.code}
//                     initial={{ opacity: 0, y: 8 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                   >
//                     <Card className="rounded-2xl">
//                       <CardHeader>
//                         <CardTitle className="flex items-center justify-between">
//                           <span>{p.name}</span>
//                           <Badge variant="secondary">{p.code}</Badge>
//                         </CardTitle>
//                         <CardDescription className="flex items-center gap-2">
//                           <span className="font-medium">
//                             {formatMoney(p.priceCents, p.currency)}
//                           </span>
//                           <span className="text-muted-foreground">
//                             / {p.durationDays} ngày
//                           </span>
//                         </CardDescription>
//                       </CardHeader>
//                       <CardContent className="space-y-3">
//                         <div className="text-sm">
//                           Lượt đăng mỗi chu kỳ:{" "}
//                           <Badge variant="outline">
//                             {p.jobPostQuota ?? "Không giới hạn"}
//                           </Badge>
//                         </div>
//                         <div className="text-sm">
//                           Bài đăng tối đa đang mở:{" "}
//                           <Badge variant="outline">
//                             {p?.features?.maxActiveJobPosts ?? "Không giới hạn"}
//                           </Badge>
//                         </div>
//                         <div className="flex gap-2 pt-1">
//                           <Button
//                             onClick={() => doQuickCheckout(p.code)}
//                             disabled={doing === "checkout"}
//                           >
//                             Mua ngay
//                           </Button>
//                           <Button
//                             variant="outline"
//                             onClick={() => openBuy(p.code)}
//                           >
//                             Mở dialog Checkout
//                           </Button>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 ))}
//                 {!plans.length && (
//                   <Card className="rounded-2xl">
//                     <CardHeader>
//                       <CardTitle>Chưa có dữ liệu gói</CardTitle>
//                       <CardDescription>
//                         Hãy tạo plan ở admin trước.
//                       </CardDescription>
//                     </CardHeader>
//                   </Card>
//                 )}
//               </div>
//             </TabsContent>
//
//             {/* PAYMENTS */}
//             <TabsContent
//               value="payments"
//               className="space-y-4 pt-4"
//             >
//               <Card className="rounded-2xl">
//                 <CardHeader>
//                   <CardTitle>Lịch sử thanh toán</CardTitle>
//                   <CardDescription>
//                     Những lần thanh toán gần đây
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   {payments.length ? (
//                     <div className="grid grid-cols-1 gap-3">
//                       {payments.map((p) => (
//                         <div
//                           key={p.id}
//                           className="flex items-center justify-between rounded-lg border p-3"
//                         >
//                           <div className="flex items-center gap-3">
//                             <CreditCard className="h-5 w-5" />
//                             <div>
//                               <div className="text-sm font-medium">
//                                 {formatMoney(p.amount, p.currency)}{" "}
//                                 <Badge
//                                   variant="outline"
//                                   className="ml-1"
//                                 >
//                                   {p.status}
//                                 </Badge>
//                               </div>
//                               <div className="text-muted-foreground text-xs">
//                                 {new Date(p.createdAt).toLocaleString("vi-VN")}
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   ) : (
//                     <div className="text-muted-foreground text-sm">
//                       Chưa có bản ghi thanh toán.
//                     </div>
//                   )}
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </div>
//       </div>
//
//       {/* Dialog Checkout (dùng component đã xây trước đó) */}
//       <CheckoutLauncher
//         open={openCheckout}
//         onOpenChange={setOpenCheckout}
//         prefillPlanCode={prefillPlanCode}
//         successPath="/admin/subscriptions"
//         cancelPath="/admin/subscriptions"
//       />
//     </TooltipProvider>
//   );
// }
"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import {
  CalendarClock,
  CheckCircle2,
  CircleDollarSign,
  Clock4,
  CreditCard,
  Info,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import CheckoutLauncher from "@/components/clients/checkout/CheckoutLauncher";
import { getAccessToken } from "@/api/token";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

// ========= CONFIG =========
const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

// helper
const authHeaders = (): Record<string, string> => {
  const t = getAccessToken();
  const headers: Record<string, string> = {};
  if (t) headers.Authorization = `Bearer ${t}`;
  return headers;
};

// lấy userId từ JWT (không phụ thuộc helper khác)
function getUserIdFromJWT(): number | null {
  const t = getAccessToken();
  if (!t) return null;
  try {
    const base64 = t.split(".")[1] ?? "";
    const json = JSON.parse(
      typeof window !== "undefined"
        ? atob(base64)
        : Buffer.from(base64, "base64").toString("utf8")
    );
    const raw = json?.userId ?? json?.id ?? json?.sub;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

// ========= TYPES =========
type BillingMode = "payment" | "subscription";

type Plan = {
  id: number;
  code: string;
  name: string;
  planType: string;
  priceCents: number;
  currency: string; // "VND"
  durationDays: number;
  jobPostQuota: number | null;
  features?: { maxActiveJobPosts?: number } | null;
  stripePriceId?: string | null;
};

type ActiveSub = {
  id: number;
  companyId: number;
  plan: Plan;
  status: "ACTIVE" | "EXPIRED" | string;
  startsAt: string; // ISO
  endsAt: string; // ISO
  jobPostsRemaining: number | null;
  userId?: number; // nếu backend có serialize
  user?: {
    id: number;
    name?: string | null;
    displayName?: string | null;
    firstName?: string | null;
    lastName?: string | null;
  };
};

type PaymentRow = {
  id: number;
  amount: number; // cents (VND là zero-decimal)
  currency: string;
  status: string;
  createdAt: string;
};

// ========= HELPERS =========
const isZeroDecimal = (ccy: string) => {
  return ["VND", "JPY", "KRW"].includes(ccy?.toUpperCase());
};

function formatMoney(amountCents: number, ccy: string) {
  const n = isZeroDecimal(ccy) ? amountCents : amountCents / 100;
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: ccy || "VND",
    maximumFractionDigits: isZeroDecimal(ccy) ? 0 : 2,
  }).format(n);
}

function daysLeft(isoEnd?: string | null) {
  if (!isoEnd) return null;
  const end = new Date(isoEnd);
  const now = new Date();
  const ms = end.getTime() - now.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

// ========= API CALLS =========
async function fetchActive(companyId: number): Promise<ActiveSub | null> {
  const candidates = [
    `${API_BASE}/subscriptions/company/${companyId}/active`,
    `${API_BASE}/subscriptions/active?companyId=${companyId}`,
  ];
  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: authHeaders(),
      });
      if (!res.ok) continue;
      const j = await res.json();
      const sub = (j?.subscription ?? j) as ActiveSub | null;
      if (sub?.plan && sub?.endsAt) return sub;
    } catch {
      continue;
    }
  }
  return null;
}

async function fetchPlans(): Promise<Plan[]> {
  const res = await fetch(`${API_BASE}/plans`, {
    cache: "no-store",
    headers: authHeaders(),
  });
  if (!res.ok) return [];
  const j = await res.json();
  return Array.isArray(j?.items) ? j.items : Array.isArray(j) ? j : [];
}

async function fetchPayments(companyId: number): Promise<PaymentRow[]> {
  const res = await fetch(
    `${API_BASE}/subscriptions/payments?companyId=${companyId}`,
    {
      cache: "no-store",
      headers: authHeaders(),
    }
  );
  if (!res.ok) return [];
  const j = await res.json();
  return Array.isArray(j?.items) ? j.items : Array.isArray(j) ? j : [];
}

function inferBillingFromPlanType(planType?: string): BillingMode | undefined {
  const t = (planType ?? "").trim().toLowerCase();
  if (t === "recurring") return "subscription";
  if (t === "one_time") return "payment";
  return undefined; // không suy ra được
}

async function createCheckoutSession(
  planCode: string,
  planType?: string,
  companyId?: number,
  billing: BillingMode = "payment"
) {
  const uid = getUserIdFromJWT();
  if (!Number.isFinite(uid))
    throw new Error("Không xác định được userId từ JWT");
  const effectiveBilling: BillingMode =
    inferBillingFromPlanType(planType) ?? billing;

  const body = {
    planCode,
    planType: planType,
    successUrl: `${window.location.origin}/billing/success`,
    cancelUrl: `${window.location.origin}/billing/cancel`,
    companyId: companyId ?? null,
    userId: uid as number,
    billing: effectiveBilling,
  };
  const res = await fetch(`${API_BASE}/subscriptions/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const j = await res.json().catch(() => ({}));
    throw new Error(j?.message || `Checkout failed (${res.status})`);
  }
  return res.json() as Promise<{ checkoutUrl: string }>;
}

async function createRenewCheckoutSession(
  companyId: number,
  planCode?: string,
  planType?: string,
  billing: BillingMode = "payment"
) {
  const uid = getUserIdFromJWT();
  if (!Number.isFinite(uid))
    throw new Error("Không xác định được userId từ JWT");
  const effectiveBilling: BillingMode =
    inferBillingFromPlanType(planType) ?? billing;
  const body = {
    planCode: planCode ?? "",
    planType: planType ?? "",
    companyId,
    userId: uid as number,
    successUrl: `${window.location.origin}/billing/success`,
    cancelUrl: `${window.location.origin}/billing/cancel`,
    billing: effectiveBilling,
  };

  const res = await fetch(`${API_BASE}/subscriptions/renew/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const j = await res.json().catch(() => ({}));
    throw new Error(j?.message || `Renew checkout failed (${res.status})`);
  }
  return res.json() as Promise<{ checkoutUrl: string }>;
}

// ========= PAGE =========
export default function SubscriptionDashboardPage() {
  const sp = useSearchParams();
  const router = useRouter();

  const companyId = Number(sp.get("companyId") || 0);
  const companyName = sp.get("companyName") ?? "";

  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<ActiveSub | null>(null);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [openCheckout, setOpenCheckout] = useState(false);
  const [prefillPlanCode, setPrefillPlanCode] = useState<string | undefined>(
    undefined
  );
  const [prefillPlanType, setPrefillPlanType] = useState<string | undefined>(
    undefined
  );
  const [doing, setDoing] = useState<"renew" | "checkout" | null>(null);
  const [billing, setBilling] = useState<BillingMode>("payment");

  // boot data
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (!companyId) {
          toast.error("Thiếu companyId — vui lòng chọn công ty.");
          router.replace("/admin/subscriptions/select-company");
          return;
        }
        setLoading(true);
        const [sub, list, pays] = await Promise.all([
          fetchActive(companyId),
          fetchPlans(),
          fetchPayments(companyId).catch(() => []),
        ]);
        if (!cancelled) {
          setActive(sub);
          setPlans(list);
          setPayments(pays);
        }
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : String(e);
        toast.error("Không tải được dữ liệu subscription", {
          description: msg,
        });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [companyId, router]);

  const currentPlan = active?.plan ?? null;
  const dLeft = useMemo(
    () => daysLeft(active?.endsAt ?? null),
    [active?.endsAt]
  );

  const quotaTotal = currentPlan?.jobPostQuota ?? null; // null = unlimited
  const quotaRemaining = active?.jobPostsRemaining ?? null;
  const quota = useMemo(() => {
    if (quotaTotal != null && quotaRemaining != null && quotaTotal > 0) {
      const used = Math.max(quotaTotal - quotaRemaining, 0);
      const pct = Math.min(Math.round((used / quotaTotal) * 100), 100);
      return { limited: true as const, used, pct };
    }
    return {
      limited: false as const,
      used: null as number | null,
      pct: null as number | null,
    };
  }, [quotaTotal, quotaRemaining]);

  function openBuy(planCode?: string) {
    setPrefillPlanCode(planCode);
    setOpenCheckout(true);
  }

  async function doRenew(planCode?: string, planType?: string) {
    try {
      setDoing("renew");
      const { checkoutUrl } = await createRenewCheckoutSession(
        companyId,
        planCode,
        planType,
        billing
      );
      window.location.href = checkoutUrl;
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      toast.error("Gia hạn thất bại", { description: msg });
    } finally {
      setDoing(null);
    }
  }

  async function doQuickCheckout(planCode: string, planType?: string) {
    try {
      setDoing("checkout");
      const { checkoutUrl } = await createCheckoutSession(
        planCode,
        planType,
        companyId,
        billing
      );
      window.location.href = checkoutUrl;
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      toast.error("Không tạo được checkout", { description: msg });
    } finally {
      setDoing(null);
    }
  }

  const userDisplay =
    active?.user?.displayName ??
    active?.user?.name ??
    ([active?.user?.firstName, active?.user?.lastName]
      .filter(Boolean)
      .join(" ") ||
      (typeof active?.userId === "number" ? `#${active.userId}` : "—"));

  return (
    <TooltipProvider>
      <div className="relative overflow-hidden">
        {/* Halo màu sắc */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35%_40%_at_10%_10%,theme(colors.pink.400/.25),transparent),radial-gradient(35%_40%_at_90%_10%,theme(colors.violet.400/.25),transparent),radial-gradient(35%_50%_at_50%_100%,theme(colors.cyan.400/.25),transparent)]" />

        <div className="mx-auto max-w-7xl space-y-6 p-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h1 className="text-2xl font-semibold tracking-tight">
                  Subscription Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Công ty:{" "}
                  <span className="font-medium">
                    {companyName || `#${companyId}`}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() =>
                    router.push(
                      `/admin/subscriptions?companyId=${companyId}&companyName=${encodeURIComponent(companyName)}`
                    )
                  }
                >
                  <Link href={"/admin/jobs"}>Về Jobs</Link>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Status Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Alert>
              <ShieldCheck className="h-4 w-4" />
              <AlertTitle>Trạng thái gói</AlertTitle>
              <AlertDescription className="mt-1">
                {active ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="default"
                      className="gap-1"
                    >
                      <CheckCircle2 className="h-4 w-4" /> {active.status}
                    </Badge>
                    <Separator
                      orientation="vertical"
                      className="mx-1 h-4"
                    />
                    <span className="inline-flex items-center gap-1">
                      <CalendarClock className="h-4 w-4" /> Kết thúc:{" "}
                      {new Date(active.endsAt).toLocaleString("vi-VN")}
                    </span>
                    {typeof dLeft === "number" && dLeft >= 0 && (
                      <Badge
                        variant="secondary"
                        className="ml-1"
                      >
                        Còn {dLeft} ngày
                      </Badge>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    Hiện chưa có gói đang hoạt động. Hãy mua gói để bắt đầu.
                  </div>
                )}
              </AlertDescription>
            </Alert>
          </motion.div>

          {/* Billing toggle */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Hình thức thanh toán:</span>
            <Button
              size="sm"
              variant={billing === "payment" ? "default" : "outline"}
              onClick={() => setBilling("payment")}
            >
              One-time
            </Button>
            <Button
              size="sm"
              variant={billing === "subscription" ? "default" : "outline"}
              onClick={() => setBilling("subscription")}
            >
              Recurring
            </Button>
          </div>

          <Tabs
            defaultValue="overview"
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger
                value="overview"
                className="gap-2"
              >
                <TrendingUp className="h-4 w-4" /> Tổng quan
              </TabsTrigger>
              <TabsTrigger
                value="plans"
                className="gap-2"
              >
                <CircleDollarSign className="h-4 w-4" /> Gói & Mua
              </TabsTrigger>
              <TabsTrigger
                value="payments"
                className="gap-2"
              >
                <CreditCard className="h-4 w-4" /> Thanh toán
              </TabsTrigger>
            </TabsList>

            {/* OVERVIEW */}
            <TabsContent
              value="overview"
              className="space-y-4 pt-4"
            >
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5" /> Gói hiện tại
                    </CardTitle>
                    <CardDescription>
                      Thông tin gói đang kích hoạt
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {loading ? (
                      <div className="text-muted-foreground text-sm">
                        Đang tải...
                      </div>
                    ) : currentPlan ? (
                      <>
                        <div className="text-lg font-medium">
                          {currentPlan.name}
                        </div>
                        <div className="text-muted-foreground text-sm">
                          {formatMoney(
                            currentPlan.priceCents,
                            currentPlan.currency
                          )}{" "}
                          / {currentPlan.durationDays} ngày
                        </div>
                        <div className="text-sm">
                          Mã gói:{" "}
                          <Badge variant="secondary">{currentPlan.code}</Badge>
                        </div>
                        <div className="text-sm">
                          Loại gói:{" "}
                          <Badge variant="secondary">
                            {currentPlan.planType}
                          </Badge>
                        </div>
                        <div className="text-sm">
                          Kích hoạt bởi:{" "}
                          <Badge variant="outline">{userDisplay}</Badge>
                        </div>
                        <div className="text-sm">
                          Bài đăng tối đa đang mở:{" "}
                          <Badge variant="outline">
                            {currentPlan?.features?.maxActiveJobPosts ??
                              "Không giới hạn"}
                          </Badge>
                        </div>
                        <div className="inline-flex items-center gap-1 text-sm">
                          <Clock4 className="h-4 w-4" /> Hết hạn:{" "}
                          {new Date(active!.endsAt).toLocaleDateString("vi-VN")}
                        </div>
                        <div className="pt-1">
                          <div className="mb-2 text-sm font-medium">
                            Lượt đăng trong chu kỳ
                          </div>
                          {quota.limited ? (
                            <>
                              <Progress
                                value={quota.pct ?? 0}
                                className="h-2"
                              />
                              <div className="text-muted-foreground mt-1 text-xs">
                                Đã dùng {quota.used}/{quotaTotal} ({quota.pct}%)
                              </div>
                            </>
                          ) : (
                            <div className="text-muted-foreground text-sm">
                              Không giới hạn
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button
                            onClick={() =>
                              doRenew(currentPlan.code, currentPlan.planType)
                            }
                            disabled={doing === "renew"}
                          >
                            {doing === "renew" ? (
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                              <RefreshCw className="mr-2 h-4 w-4" />
                            )}
                            Gia hạn theo gói hiện tại
                          </Button>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                onClick={() => openBuy(currentPlan.code)}
                              >
                                Đổi gói / Mua thêm
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              Mở hộp thoại Checkout để chọn gói khác hoặc mua
                              thêm lượt.
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-muted-foreground text-sm">
                          Chưa có gói nào. Hãy chọn một gói bên dưới để mua.
                        </div>
                        <Button onClick={() => openBuy(undefined)}>
                          Mở Checkout
                        </Button>
                      </>
                    )}
                  </CardContent>
                </Card>

                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarClock className="h-5 w-5" /> Thời hạn & Nhắc nhở
                    </CardTitle>
                    <CardDescription>
                      Đếm ngược đến ngày hết hạn
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {currentPlan ? (
                      <>
                        <div className="text-4xl font-semibold tracking-tight">
                          {typeof dLeft === "number" && dLeft >= 0
                            ? dLeft
                            : "—"}{" "}
                          ngày
                        </div>
                        <div className="text-muted-foreground text-sm">
                          Bắt đầu:{" "}
                          {new Date(active!.startsAt).toLocaleString("vi-VN")}
                        </div>
                        <div className="text-muted-foreground text-sm">
                          Kết thúc:{" "}
                          {new Date(active!.endsAt).toLocaleString("vi-VN")}
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => doRenew()}
                        >
                          Gia hạn ngay
                        </Button>
                      </>
                    ) : (
                      <div className="text-muted-foreground text-sm">
                        Không có dữ liệu
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CircleDollarSign className="h-5 w-5" /> Hành động nhanh
                    </CardTitle>
                    <CardDescription>Mua/Đổi gói tức thì</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid gap-3">
                      <div>
                        <Label htmlFor="planCode">Mã gói</Label>
                        <div className="mt-1 gap-2">
                          <Input
                            id="planCode"
                            placeholder="VD: Basic_30"
                            value={prefillPlanCode ?? ""}
                            onChange={(e) =>
                              setPrefillPlanCode(e.target.value || undefined)
                            }
                          />
                          <Select
                            value={prefillPlanType ?? ""}
                            onValueChange={(val) =>
                              setPrefillPlanType(val || undefined)
                            }
                          >
                            <SelectTrigger className="w-[180px]">
                              <SelectValue placeholder="Select a type checkout" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectLabel>Type Checkout</SelectLabel>
                                <SelectItem value="one_time">
                                  one_time
                                </SelectItem>
                                <SelectItem value="recurring">
                                  recurring
                                </SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                          <Button
                            onClick={() =>
                              prefillPlanCode
                                ? doQuickCheckout(
                                    prefillPlanCode,
                                    prefillPlanType
                                  )
                                : openBuy(undefined)
                            }
                            disabled={doing === "checkout"}
                          >
                            {doing === "checkout" ? (
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                              <CreditCard className="mr-2 h-4 w-4" />
                            )}
                            Checkout
                          </Button>
                        </div>
                        <p className="text-muted-foreground mt-1 text-xs">
                          Đi thẳng Stripe cho mã gói đã biết, hoặc mở dialog
                          chọn gói.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* PLANS */}
            <TabsContent
              value="plans"
              className="space-y-4 pt-4"
            >
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {plans.map((p) => (
                  <motion.div
                    key={p.code}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    <Card className="rounded-2xl">
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <span>{p.name}</span>
                          <Badge variant="secondary">{p.code}</Badge>
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <span className="font-medium">
                            {formatMoney(p.priceCents, p.currency)}
                          </span>
                          <span className="text-muted-foreground">
                            / {p.durationDays} ngày
                          </span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-sm">
                          Lượt đăng mỗi chu kỳ:{" "}
                          <Badge variant="outline">
                            {p.jobPostQuota ?? "Không giới hạn"}
                          </Badge>
                        </div>
                        <div className="text-sm">
                          Bài đăng tối đa đang mở:{" "}
                          <Badge variant="outline">
                            {p?.features?.maxActiveJobPosts ?? "Không giới hạn"}
                          </Badge>
                        </div>
                        <div className="flex gap-2 pt-1">
                          <Button
                            onClick={() => doQuickCheckout(p.code, p.planType)}
                            disabled={doing === "checkout"}
                          >
                            Mua ngay
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => openBuy(p.code)}
                          >
                            Mở dialog Checkout
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
                {!plans.length && (
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle>Chưa có dữ liệu gói</CardTitle>
                      <CardDescription>
                        Hãy tạo plan ở admin trước.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* PAYMENTS */}
            <TabsContent
              value="payments"
              className="space-y-4 pt-4"
            >
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Lịch sử thanh toán</CardTitle>
                  <CardDescription>
                    Những lần thanh toán gần đây
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {payments.length ? (
                    <div className="grid grid-cols-1 gap-3">
                      {payments.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between rounded-lg border p-3"
                        >
                          <div className="flex items-center gap-3">
                            <CreditCard className="h-5 w-5" />
                            <div>
                              <div className="text-sm font-medium">
                                {formatMoney(p.amount, p.currency)}{" "}
                                <Badge
                                  variant="outline"
                                  className="ml-1"
                                >
                                  {p.status}
                                </Badge>
                              </div>
                              <div className="text-muted-foreground text-xs">
                                {new Date(p.createdAt).toLocaleString("vi-VN")}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-muted-foreground text-sm">
                      Chưa có bản ghi thanh toán.
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Dialog Checkout (nếu muốn dùng) */}
      <CheckoutLauncher
        open={openCheckout}
        onOpenChange={setOpenCheckout}
        prefillPlanCode={prefillPlanCode}
        successPath="/admin/subscriptions"
        cancelPath="/admin/subscriptions"
      />
    </TooltipProvider>
  );
}
