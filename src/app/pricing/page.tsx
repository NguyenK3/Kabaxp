// "use client";
//
// import React, { useEffect, useMemo, useState } from "react";
// import { useRouter } from "next/navigation";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   Check,
//   X,
//   Crown,
//   Sparkles,
//   Zap,
//   Star,
//   Shield,
//   ArrowRight,
//   ArrowUpRight,
// } from "lucide-react";
// import { toast, Toaster } from "sonner";
//
// // shadcn/ui components — dùng nguyên bản, không custom theme
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import { Separator } from "@/components/ui/separator";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";
// import CheckoutLauncher from "@/components/clients/checkout/CheckoutLauncher";
//
// // ============================
// // Types & helpers
// // ============================
// export type Plan = {
//   id: string | number;
//   name?: string;
//   title?: string;
//   description?: string | null;
//   price?: number | null; // đơn vị tiền theo currency
//   currency?: string | null; // "VND" | "USD" | ...
//   durationDays?: number | null; // số ngày hiệu lực
//   jobPostQuota?: number | null; // số bài đăng
//   features?: string[] | null; // nếu BE trả ra sẵn
//   highlight?: boolean | null; // đánh dấu recommended
//   stripePriceId?: string | null;
//   // mọi field khác không dùng UI sẽ giữ nguyên
//   [key: string]: any;
// };
//
// function formatCurrency(
//   amount: number | null | undefined,
//   currency: string | null | undefined
// ) {
//   if (amount == null) return "Liên hệ";
//   try {
//     return new Intl.NumberFormat("vi-VN", {
//       style: "currency",
//       currency: currency || "VND",
//       maximumFractionDigits: 0,
//     }).format(amount);
//   } catch {
//     return `${amount.toLocaleString("vi-VN")} ${currency || "VND"}`;
//   }
// }
//
// function humanizeDuration(days?: number | null) {
//   if (!days) return "theo gói";
//   if (days % 30 === 0) {
//     const m = Math.round(days / 30);
//     return `${m} tháng`;
//   }
//   if (days % 365 === 0) {
//     const y = Math.round(days / 365);
//     return `${y} năm`;
//   }
//   return `${days} ngày`;
// }
//
// const rainbow = [
//   "from-pink-500 via-fuchsia-500 to-indigo-500",
//   "from-amber-400 via-orange-500 to-rose-500",
//   "from-emerald-400 via-teal-500 to-cyan-500",
//   "from-sky-400 via-indigo-500 to-violet-500",
//   "from-lime-400 via-emerald-500 to-teal-500",
//   "from-rose-400 via-pink-500 to-violet-500",
// ];
//
// const sparkleColors = [
//   "#A78BFA",
//   "#22D3EE",
//   "#F472B6",
//   "#F59E0B",
//   "#34D399",
//   "#60A5FA",
// ];
//
// // Một vài feature mặc định nếu BE không trả về mảng features
// const defaultFeatures = (plan: Plan): string[] => [
//   plan.jobPostQuota != null
//     ? `${plan.jobPostQuota} bài đăng tuyển`
//     : "Đăng tuyển không giới hạn (tuỳ gói)",
//   `Hiệu lực ${humanizeDuration(plan.durationDays)}`,
//   "Trang công ty nổi bật",
//   "Thống kê & báo cáo lượt xem",
//   "Gắn nhãn nổi bật trong danh sách việc làm",
// ];
//
// // ============================
// // API fetch
// // ============================
// async function fetchPlans(signal?: AbortSignal): Promise<Plan[]> {
//   const base = process.env.NEXT_PUBLIC_API_BASE?.replace(/\/$/, "") || "";
//   const url = `${base}/plans`;
//   const res = await fetch(url, { cache: "no-store", signal });
//   if (!res.ok) throw new Error(`Không thể tải gói (HTTP ${res.status})`);
//   const data = await res.json();
//   if (!Array.isArray(data)) return [];
//   return data;
// }
//
// // ============================
// // Fancy background decorations (Aurora + Orbs)
// // ============================
// function Aurora() {
//   return (
//     <div className="pointer-events-none absolute inset-0 overflow-hidden">
//       {/* big radial glow */}
//       <motion.div
//         aria-hidden
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 0.6 }}
//         transition={{ duration: 1.6 }}
//         className="absolute -top-24 left-1/2 h-[680px] w-[680px] -translate-x-1/2 rounded-full blur-3xl"
//         style={{
//           background:
//             "conic-gradient(from 90deg at 50% 50%, #fde047, #f97316, #ef4444, #ec4899, #8b5cf6, #22d3ee, #84cc16, #fde047)",
//           filter: "blur(64px)",
//         }}
//       />
//
//       {/* floating color blobs */}
//       {[0, 1, 2, 3].map((i) => (
//         <motion.div
//           key={i}
//           className="absolute h-40 w-40 rounded-full opacity-40 blur-2xl"
//           style={{ background: sparkleColors[i % sparkleColors.length] }}
//           initial={{ y: 0, x: 0 }}
//           animate={{
//             y: [0, -20, 0, 15, 0],
//             x: [0, 10, -10, 5, 0],
//           }}
//           transition={{
//             duration: 10 + i * 1.5,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//       ))}
//     </div>
//   );
// }
//
// // ============================
// // Tile/Card for plan
// // ============================
// function PlanCard({
//   plan,
//   idx,
//   onBuy,
// }: {
//   plan: Plan;
//   idx: number;
//   onBuy: (plan: Plan) => void;
// }) {
//   const features = useMemo(
//     () =>
//       plan.features && plan.features.length
//         ? plan.features
//         : defaultFeatures(plan),
//     [plan]
//   );
//   const badge = plan.highlight ? (
//     <Badge className="rounded-full px-3 py-1 text-xs">Đề xuất</Badge>
//   ) : null;
//
//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-100px" }}
//       transition={{ duration: 0.5, delay: idx * 0.05 }}
//       className="relative"
//     >
//       <div
//         className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-br ${rainbow[idx % rainbow.length]} opacity-80 blur`}
//       ></div>
//       <Card className="bg-background/80 relative rounded-2xl border shadow-xl backdrop-blur">
//         <CardHeader className="space-y-2">
//           <div className="flex items-center gap-2">
//             <Crown className="h-4 w-4" />
//             <CardTitle className="text-xl font-semibold tracking-tight">
//               {plan.name || plan.title || "Gói tuyển dụng"}
//             </CardTitle>
//             {badge}
//           </div>
//           <CardDescription className="line-clamp-2">
//             {plan.description ||
//               "Tối ưu ngân sách và mở rộng khả năng tiếp cận ứng viên."}
//           </CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-5">
//           <div className="flex items-baseline gap-2">
//             <div className="text-3xl font-bold">
//               {formatCurrency(plan.price as any, plan.currency as any)}
//             </div>
//             <div className="text-muted-foreground">
//               /{humanizeDuration(plan.durationDays)}
//             </div>
//           </div>
//           <Separator />
//           <ul className="grid gap-2">
//             {features.map((f, i) => (
//               <li
//                 key={i}
//                 className="flex items-start gap-2 text-sm"
//               >
//                 <Check className="mt-0.5 h-4 w-4 flex-shrink-0" />
//                 <span>{f}</span>
//               </li>
//             ))}
//           </ul>
//         </CardContent>
//         <CardFooter className="flex flex-col gap-3">
//           <Button
//             size="lg"
//             className="group w-full"
//             onClick={() => onBuy(plan)}
//           >
//             Mua ngay
//             <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
//           </Button>
//           <div className="text-muted-foreground flex items-center justify-center gap-3 text-xs">
//             <Shield className="h-3.5 w-3.5" />
//             <span>Thanh toán an toàn qua Stripe. Không lưu thông tin thẻ.</span>
//           </div>
//         </CardFooter>
//       </Card>
//     </motion.div>
//   );
// }
//
// // ============================
// // Feature comparison table (colorful)
// // ============================
// function FeatureMatrix({ plans }: { plans: Plan[] }) {
//   // bắt buộc 3-4 dòng nổi bật; phần còn lại sẽ ẩn trong Accordion
//   const rows = [
//     {
//       key: "quota",
//       label: "Số bài đăng",
//       get: (p: Plan) =>
//         p.jobPostQuota != null ? `${p.jobPostQuota}` : "Không giới hạn",
//     },
//     {
//       key: "duration",
//       label: "Thời hạn",
//       get: (p: Plan) => humanizeDuration(p.durationDays),
//     },
//     {
//       key: "support",
//       label: "Hỗ trợ ưu tiên",
//       get: (_: Plan, idx: number) =>
//         idx > 0 ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />,
//     },
//     {
//       key: "pin",
//       label: "Gắn nhãn nổi bật",
//       get: (_: Plan, idx: number) =>
//         idx > 1 ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />,
//     },
//   ];
//
//   return (
//     <div className="mt-16">
//       <div className="bg-background/70 relative rounded-2xl border p-2 shadow-lg">
//         <div className="absolute -inset-x-2 -bottom-2 -top-2 -z-10 rounded-3xl bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 opacity-30 blur-2xl" />
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[720px] table-fixed">
//             <thead>
//               <tr className="text-left text-sm">
//                 <th className="p-4">Tính năng</th>
//                 {plans.map((p, i) => (
//                   <th
//                     key={p.id}
//                     className="p-4"
//                   >
//                     <div className="flex items-center gap-2">
//                       <Sparkles className="h-4 w-4" />
//                       <span className="font-semibold">
//                         {p.name || p.title || `Gói ${i + 1}`}
//                       </span>
//                     </div>
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {rows.map((r, ridx) => (
//                 <tr
//                   key={r.key}
//                   className="border-t"
//                 >
//                   <td className="p-4 font-medium">{r.label}</td>
//                   {plans.map((p, i) => (
//                     <td
//                       key={`${r.key}-${p.id}`}
//                       className="p-4"
//                     >
//                       <div className="flex items-center gap-2 text-sm">
//                         {typeof r.get(p, i) === "string" ? (
//                           <span>{r.get(p, i) as any}</span>
//                         ) : (
//                           (r.get(p, i) as any)
//                         )}
//                       </div>
//                     </td>
//                   ))}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//         <Accordion
//           type="single"
//           collapsible
//           className="px-2"
//         >
//           <AccordionItem value="more">
//             <AccordionTrigger className="justify-center text-sm">
//               Xem thêm chi tiết
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="text-muted-foreground grid gap-2 p-2 text-sm">
//                 <div className="flex items-center gap-2">
//                   <Check className="h-4 w-4" /> Hiển thị công ty trên trang chủ
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Check className="h-4 w-4" /> API webhooks cho thông báo ứng
//                   viên
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Check className="h-4 w-4" /> Bộ lọc ứng viên nâng cao
//                 </div>
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//         </Accordion>
//       </div>
//     </div>
//   );
// }
//
// // ============================
// // Main Page
// // ============================
// export default function PricingPage() {
//   const router = useRouter();
//   const [plans, setPlans] = useState<Plan[] | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [tab, setTab] = useState<"popular" | "all">("popular");
//   const [checkoutOpen, setCheckoutOpen] = useState(false);
//   const [prefillPlanCode, setPrefillPlanCode] = useState<string | undefined>(
//     undefined
//   );
//
//   useEffect(() => {
//     const ctrl = new AbortController();
//     fetchPlans(ctrl.signal)
//       .then((data) => {
//         // sắp xếp nổi bật trước, rồi theo giá
//         const sorted = [...data].sort(
//           (a, b) =>
//             Number(!!b.highlight) - Number(!!a.highlight) ||
//             Number(a.price || 0) - Number(b.price || 0)
//         );
//         setPlans(sorted);
//       })
//       .catch((err) => {
//         console.error(err);
//         toast.error("Không thể tải danh sách gói.");
//         setPlans([]); // không dùng dữ liệu giả
//       })
//       .finally(() => setLoading(false));
//     return () => ctrl.abort();
//   }, []);
//
//   const onBuy = (plan: Plan) => {
//     toast("Đang mở thanh toán…", {
//       description: `${plan.name || plan.title || "Gói"} | ${formatCurrency(plan.price as any, plan.currency as any)} / ${humanizeDuration(plan.durationDays)}`,
//     });
//
//     // Lưu lựa chọn để CheckoutLauncher map id → code (nếu BE không trả code)
//     try {
//       localStorage.setItem("selectedPlanId", String(plan.id));
//       if ((plan as any).code) {
//         localStorage.setItem("selectedPlanCode", String((plan as any).code));
//         setPrefillPlanCode(String((plan as any).code));
//       } else {
//         setPrefillPlanCode(undefined); // sẽ dò bằng planId trong localStorage
//       }
//     } catch {}
//
//     // 👉 mở dialog ngay lập tức (không điều hướng)
//     setCheckoutOpen(true);
//   };
//   return (
//     <TooltipProvider delayDuration={200}>
//       <div className="from-background via-background to-background relative isolate min-h-[100svh] overflow-hidden bg-gradient-to-b">
//         <Aurora />
//
//         {/* Hero */}
//         <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 pt-20 sm:px-6 lg:px-8">
//           <div className="mx-auto max-w-3xl text-center">
//             <motion.h1
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="bg-gradient-to-br from-amber-400 via-rose-400 to-violet-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl"
//             >
//               Bảng giá tuyển dụng lộng lẫy ✨
//             </motion.h1>
//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.1 }}
//               className="text-muted-foreground mt-4 text-base sm:text-lg"
//             >
//               Chọn gói phù hợp — tăng tốc thu hút ứng viên với thương hiệu công
//               ty nổi bật.
//             </motion.p>
//
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.6, delay: 0.15 }}
//               className="bg-background/60 mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs backdrop-blur"
//             >
//               <Zap className="h-3.5 w-3.5" />
//               <span>
//                 Thanh toán Stripe • Không ràng buộc • Hỗ trợ xuất hoá đơn
//               </span>
//             </motion.div>
//           </div>
//
//           {/* Tabs */}
//           <div className="mt-10">
//             <Tabs
//               value={tab}
//               onValueChange={(v) => setTab(v as any)}
//               className="mx-auto w-full max-w-5xl"
//             >
//               <TabsList className="grid w-full grid-cols-2">
//                 <TabsTrigger value="popular">Phổ biến</TabsTrigger>
//                 <TabsTrigger value="all">Tất cả gói</TabsTrigger>
//               </TabsList>
//               <TabsContent
//                 value="popular"
//                 className="mt-6"
//               >
//                 <AnimatePresence mode="popLayout">
//                   <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//                     {(plans ?? []).slice(0, 3).map((p, i) => (
//                       <PlanCard
//                         key={p.id}
//                         plan={p}
//                         idx={i}
//                         onBuy={onBuy}
//                       />
//                     ))}
//                   </div>
//                 </AnimatePresence>
//               </TabsContent>
//               <TabsContent
//                 value="all"
//                 className="mt-6"
//               >
//                 <AnimatePresence mode="popLayout">
//                   <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//                     {(plans ?? []).map((p, i) => (
//                       <PlanCard
//                         key={p.id}
//                         plan={p}
//                         idx={i}
//                         onBuy={onBuy}
//                       />
//                     ))}
//                   </div>
//                 </AnimatePresence>
//               </TabsContent>
//             </Tabs>
//           </div>
//
//           {/* Comparison matrix */}
//           {plans && plans.length > 0 && (
//             <FeatureMatrix plans={plans.slice(0, Math.min(plans.length, 4))} />
//           )}
//
//           {/* FAQ */}
//           <div className="mx-auto mt-16 max-w-3xl">
//             <Accordion
//               type="single"
//               collapsible
//             >
//               <AccordionItem value="faq1">
//                 <AccordionTrigger>
//                   Thanh toán và xuất hoá đơn thế nào?
//                 </AccordionTrigger>
//                 <AccordionContent>
//                   Thanh toán qua Stripe. Sau khi hoàn tất, hệ thống sẽ tự động
//                   kích hoạt quyền theo gói và có thể cung cấp hoá đơn theo yêu
//                   cầu.
//                 </AccordionContent>
//               </AccordionItem>
//               <AccordionItem value="faq2">
//                 <AccordionTrigger>Hết lượt đăng thì sao?</AccordionTrigger>
//                 <AccordionContent>
//                   Bạn có thể mua thêm gói hoặc gia hạn. Lượt đăng sẽ được cộng
//                   thêm theo gói.
//                 </AccordionContent>
//               </AccordionItem>
//               <AccordionItem value="faq3">
//                 <AccordionTrigger>
//                   Có thể nâng cấp gói giữa chừng không?
//                 </AccordionTrigger>
//                 <AccordionContent>
//                   Có. Chúng tôi hỗ trợ nâng cấp ngay lập tức và phần chênh lệch
//                   sẽ được tính linh hoạt theo thời gian còn lại.
//                 </AccordionContent>
//               </AccordionItem>
//             </Accordion>
//           </div>
//         </section>
//
//         {/* Footer ribbon */}
//         <footer className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
//           <div className="bg-background/70 relative overflow-hidden rounded-2xl border p-6 shadow-xl">
//             <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_400px_at_10%_-20%,rgba(244,114,182,0.2),transparent),radial-gradient(800px_320px_at_90%_-10%,rgba(59,130,246,0.18),transparent)]" />
//             <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
//               <div>
//                 <p className="text-xl font-semibold">
//                   Sẵn sàng bùng nổ tuyển dụng?
//                 </p>
//                 <p className="text-muted-foreground">
//                   Hơn 10,000 ứng viên đang hoạt động mỗi tháng.
//                 </p>
//               </div>
//               <Button
//                 size="lg"
//                 onClick={() => {
//                   if (!plans || plans.length === 0) {
//                     toast("Chưa có gói sẵn sàng");
//                     return;
//                   }
//                   onBuy(plans.find((p) => p.highlight) || plans[0]);
//                 }}
//               >
//                 Dùng gói đề xuất <ArrowUpRight className="ml-2 h-4 w-4" />
//               </Button>
//             </div>
//           </div>
//         </footer>
//       </div>
//       <CheckoutLauncher
//         open={checkoutOpen}
//         onOpenChange={setCheckoutOpen}
//         prefillPlanCode={prefillPlanCode}
//         // companyId={...} // nếu bạn đã có sẵn
//         triggerText="Mua gói" // vẫn hiện nút riêng ở chỗ khác nếu cần
//       />
//       <Toaster
//         richColors
//         position="top-right"
//       />
//     </TooltipProvider>
//   );
// }

"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Check,
  X,
  Crown,
  Sparkles,
  Zap,
  Shield,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { toast, Toaster } from "sonner";

// shadcn/ui components
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CheckoutLauncher from "@/components/clients/checkout/CheckoutLauncher";

// ============================
// Types & helpers
// ============================
export type Plan = {
  id: string | number;
  code?: string;
  name?: string;
  title?: string;
  description?: string | null;
  price?: number | null; // major units
  currency?: string | null; // "VND" | "USD" | ...
  durationDays?: number | null;
  jobPostQuota?: number | null;
  features?: string[] | null;
  highlight?: boolean | null;
  stripePriceId?: string | null;
  planType?: "one_time" | "recurring" | string;
  [key: string]: any;
};

function formatCurrency(
  amount: number | null | undefined,
  currency: string | null | undefined
) {
  if (amount == null) return "Liên hệ";
  try {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: currency || "VND",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount.toLocaleString("vi-VN")} ${currency || "VND"}`;
  }
}

function humanizeDuration(days?: number | null) {
  if (!days) return "theo gói";
  if (days % 365 === 0) return `${Math.round(days / 365)} năm`;
  if (days % 30 === 0) return `${Math.round(days / 30)} tháng`;
  return `${days} ngày`;
}

const rainbow = [
  "from-pink-500 via-fuchsia-500 to-indigo-500",
  "from-amber-400 via-orange-500 to-rose-500",
  "from-emerald-400 via-teal-500 to-cyan-500",
  "from-sky-400 via-indigo-500 to-violet-500",
  "from-lime-400 via-emerald-500 to-teal-500",
  "from-rose-400 via-pink-500 to-violet-500",
];

const sparkleColors = ["#A78BFA", "#22D3EE", "#F472B6", "#F59E0B"]; // cố định để tránh mismatch SSR/CSR

// ============================
// API fetch
// ============================
async function fetchPlans(signal?: AbortSignal): Promise<Plan[]> {
  const base = process.env.NEXT_PUBLIC_API_BASE?.replace(/\/$/, "") || "";
  const url = `${base}/plans`;
  const res = await fetch(url, { cache: "no-store", signal });
  if (!res.ok) throw new Error(`Không thể tải gói (HTTP ${res.status})`);
  const data = await res.json();
  return Array.isArray(data) ? (data as Plan[]) : [];
}

// ============================
// Fancy background decorations (SSR-safe)
// ============================
function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1.2 }}
        className="absolute -top-24 left-1/2 h-[680px] w-[680px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "conic-gradient(from 90deg at 50% 50%, #fde047, #f97316, #ef4444, #ec4899, #8b5cf6, #22d3ee, #84cc16, #fde047)",
          filter: "blur(64px)",
        }}
      />
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute h-40 w-40 rounded-full opacity-40 blur-2xl"
          style={{ background: sparkleColors[i % sparkleColors.length] }}
          initial={{ y: 0, x: 0 }}
          animate={{ y: [0, -18, 0, 14, 0], x: [0, 10, -10, 5, 0] }}
          transition={{
            duration: 11 + i * 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ============================
// Loading & Empty states (tránh hydration mismatch)
// ============================
function PlansSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-background/70 animate-pulse rounded-2xl border p-4 shadow-xl"
        >
          <div className="bg-muted/60 mb-3 h-5 w-36 rounded" />
          <div className="bg-muted/50 mb-6 h-4 w-64 rounded" />
          <div className="bg-muted/60 mb-4 h-8 w-40 rounded" />
          <div className="space-y-2">
            <div className="bg-muted/40 h-4 w-full rounded" />
            <div className="bg-muted/40 h-4 w-5/6 rounded" />
            <div className="bg-muted/40 h-4 w-4/6 rounded" />
          </div>
          <div className="bg-muted/60 mt-6 h-10 w-full rounded" />
        </div>
      ))}
    </div>
  );
}

function EmptyPlans() {
  return (
    <div className="text-muted-foreground rounded-2xl border p-8 text-center text-sm">
      Hiện chưa có gói nào để hiển thị.
    </div>
  );
}

// ============================
// Tile/Card for plan
// ============================
function PlanCard({
  plan,
  idx,
  onBuy,
}: {
  plan: Plan;
  idx: number;
  onBuy: (plan: Plan) => void;
}) {
  const features = useMemo(
    () =>
      plan.features && plan.features.length
        ? plan.features
        : [
            plan.jobPostQuota != null
              ? `${plan.jobPostQuota} bài đăng tuyển`
              : "Đăng tuyển không giới hạn (tuỳ gói)",
            `Hiệu lực ${humanizeDuration(plan.durationDays)}`,
            "Trang công ty nổi bật",
            "Thống kê & báo cáo lượt xem",
            "Gắn nhãn nổi bật trong danh sách việc làm",
          ],
    [plan]
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: idx * 0.05 }}
      className="relative"
    >
      <div
        className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-br ${rainbow[idx % rainbow.length]} opacity-80 blur`}
      />
      <Card className="bg-background/80 relative rounded-2xl border shadow-xl backdrop-blur">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <Crown className="h-4 w-4" />
            <CardTitle className="text-xl font-semibold tracking-tight">
              {plan.name || plan.title || "Gói tuyển dụng"}
            </CardTitle>
            {plan.highlight ? (
              <Badge className="rounded-full px-3 py-1 text-xs">Đề xuất</Badge>
            ) : null}
          </div>
          <CardDescription className="line-clamp-2">
            {plan.description ||
              "Tối ưu ngân sách và mở rộng khả năng tiếp cận ứng viên."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-bold">
              {formatCurrency(plan.price as any, plan.currency as any)}
            </div>
            <div className="text-muted-foreground">
              /{humanizeDuration(plan.durationDays)}
            </div>
          </div>
          <Separator />
          <ul className="grid gap-2">
            {features.map((f, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm"
              >
                <Check className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <Button
            size="lg"
            className="group w-full"
            onClick={() => onBuy(plan)}
          >
            Mua ngay
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <div className="text-muted-foreground flex items-center justify-center gap-3 text-xs">
            <Shield className="h-3.5 w-3.5" />
            <span>Thanh toán an toàn qua Stripe. Không lưu thông tin thẻ.</span>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

// ============================
// Feature comparison table
// ============================
function FeatureMatrix({ plans }: { plans: Plan[] }) {
  const rows = [
    {
      key: "quota",
      label: "Số bài đăng",
      get: (p: Plan) =>
        p.jobPostQuota != null ? `${p.jobPostQuota}` : "Không giới hạn",
    },
    {
      key: "duration",
      label: "Thời hạn",
      get: (p: Plan) => humanizeDuration(p.durationDays),
    },
    {
      key: "support",
      label: "Hỗ trợ ưu tiên",
      get: (_: Plan, idx: number) =>
        idx > 0 ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />,
    },
    {
      key: "pin",
      label: "Gắn nhãn nổi bật",
      get: (_: Plan, idx: number) =>
        idx > 1 ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />,
    },
  ];

  return (
    <div className="mt-16">
      <div className="bg-background/70 relative rounded-2xl border p-2 shadow-lg">
        <div className="absolute -inset-x-2 -bottom-2 -top-2 -z-10 rounded-3xl bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 opacity-30 blur-2xl" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] table-fixed">
            <thead>
              <tr className="text-left text-sm">
                <th className="p-4">Tính năng</th>
                {plans.map((p, i) => (
                  <th
                    key={p.id}
                    className="p-4"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-semibold">
                        {p.name || p.title || `Gói ${i + 1}`}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r.key}
                  className="border-t"
                >
                  <td className="p-4 font-medium">{r.label}</td>
                  {plans.map((p, i) => (
                    <td
                      key={`${r.key}-${p.id}`}
                      className="p-4"
                    >
                      <div className="flex items-center gap-2 text-sm">
                        {typeof r.get(p, i) === "string" ? (
                          <span>{r.get(p, i) as any}</span>
                        ) : (
                          (r.get(p, i) as any)
                        )}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================
// Main Page
// ============================
export default function PricingPage() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"popular" | "all">("popular");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [prefillPlanCode, setPrefillPlanCode] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const ctrl = new AbortController();
    let mounted = true;
    (async () => {
      try {
        const data = await fetchPlans(ctrl.signal);
        if (!mounted) return;
        const sorted = [...data].sort(
          (a, b) =>
            Number(!!b.highlight) - Number(!!a.highlight) ||
            Number(a.price || 0) - Number(b.price || 0)
        );
        setPlans(sorted);
      } catch (err: any) {
        if (err?.name === "AbortError") return; // bỏ qua abort để tránh lỗi console
        console.error(err);
        toast.error("Không thể tải danh sách gói.");
        if (mounted) setPlans([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
      ctrl.abort();
    };
  }, []);

  const onBuy = (plan: Plan) => {
    toast("Đang mở thanh toán…", {
      description: `${plan.name || plan.title || "Gói"} | ${formatCurrency(plan.price as any, plan.currency as any)} / ${humanizeDuration(plan.durationDays)}`,
    });

    // Lưu lựa chọn để CheckoutLauncher map id → code
    try {
      localStorage.setItem("selectedPlanId", String(plan.id));
      if ((plan as any).code) {
        localStorage.setItem("selectedPlanCode", String((plan as any).code));
        setPrefillPlanCode(String((plan as any).code));
      } else {
        setPrefillPlanCode(undefined);
      }
    } catch {}

    setCheckoutOpen(true);
  };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="from-background via-background to-background relative isolate min-h-[100svh] overflow-hidden bg-gradient-to-b">
        <Aurora />

        {/* Hero */}
        <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 pt-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-amber-400 via-rose-400 to-violet-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl"
            >
              Bảng giá tuyển dụng ✨
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-muted-foreground mt-4 text-base sm:text-lg"
            >
              Chọn gói phù hợp — tăng tốc thu hút ứng viên với thương hiệu công
              ty nổi bật.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-background/60 mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs backdrop-blur"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>
                Thanh toán Stripe • Không ràng buộc • Hỗ trợ xuất hoá đơn
              </span>
            </motion.div>
          </div>

          {/* Tabs */}
          <div className="mt-10">
            <Tabs
              value={tab}
              onValueChange={(v) => setTab(v as any)}
              className="mx-auto w-full max-w-5xl"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="popular">Phổ biến</TabsTrigger>
                <TabsTrigger value="all">Tất cả gói</TabsTrigger>
              </TabsList>

              <TabsContent
                value="popular"
                className="mt-6"
              >
                {loading ? (
                  <PlansSkeleton count={3} />
                ) : !plans || plans.length === 0 ? (
                  <EmptyPlans />
                ) : (
                  <AnimatePresence mode="popLayout">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {plans.slice(0, 3).map((p, i) => (
                        <PlanCard
                          key={p.id}
                          plan={p}
                          idx={i}
                          onBuy={onBuy}
                        />
                      ))}
                    </div>
                  </AnimatePresence>
                )}
              </TabsContent>

              <TabsContent
                value="all"
                className="mt-6"
              >
                {loading ? (
                  <PlansSkeleton count={8} />
                ) : !plans || plans.length === 0 ? (
                  <EmptyPlans />
                ) : (
                  <AnimatePresence mode="popLayout">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {plans.map((p, i) => (
                        <PlanCard
                          key={p.id}
                          plan={p}
                          idx={i}
                          onBuy={onBuy}
                        />
                      ))}
                    </div>
                  </AnimatePresence>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Comparison matrix */}
          {!loading && plans && plans.length > 0 && (
            <FeatureMatrix plans={plans.slice(0, Math.min(plans.length, 4))} />
          )}

          {/* FAQ */}
          <div className="mx-auto mt-16 max-w-3xl">
            <Accordion
              type="single"
              collapsible
            >
              <AccordionItem value="faq1">
                <AccordionTrigger>
                  Thanh toán và xuất hoá đơn thế nào?
                </AccordionTrigger>
                <AccordionContent>
                  Thanh toán qua Stripe. Sau khi hoàn tất, hệ thống sẽ tự động
                  kích hoạt quyền theo gói và có thể cung cấp hoá đơn theo yêu
                  cầu.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="faq2">
                <AccordionTrigger>Hết lượt đăng thì sao?</AccordionTrigger>
                <AccordionContent>
                  Bạn có thể mua thêm gói hoặc gia hạn. Lượt đăng sẽ được cộng
                  thêm theo gói.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="faq3">
                <AccordionTrigger>
                  Có thể nâng cấp gói giữa chừng không?
                </AccordionTrigger>
                <AccordionContent>
                  Có. Chúng tôi hỗ trợ nâng cấp ngay lập tức và phần chênh lệch
                  sẽ được tính linh hoạt theo thời gian còn lại.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Footer ribbon */}
        <footer className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="bg-background/70 relative overflow-hidden rounded-2xl border p-6 shadow-xl">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_400px_at_10%_-20%,rgba(244,114,182,0.2),transparent),radial-gradient(800px_320px_at_90%_-10%,rgba(59,130,246,0.18),transparent)]" />
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div>
                <p className="text-xl font-semibold">
                  Sẵn sàng bùng nổ tuyển dụng?
                </p>
                <p className="text-muted-foreground">
                  Hơn 10,000 ứng viên đang hoạt động mỗi tháng.
                </p>
              </div>
              <Button
                size="lg"
                onClick={() => {
                  if (!plans || plans.length === 0) {
                    toast("Chưa có gói sẵn sàng");
                    return;
                  }
                  onBuy(plans.find((p) => p.highlight) || plans[0]);
                }}
              >
                Dùng gói đề xuất <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </footer>
      </div>

      {/* Checkout dialog (client-only) */}
      <CheckoutLauncher
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        prefillPlanCode={prefillPlanCode}
      />

      <Toaster
        richColors
        position="top-right"
      />
    </TooltipProvider>
  );
}
