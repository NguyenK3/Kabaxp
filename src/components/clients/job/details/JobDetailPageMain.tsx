// // ===================== JobDetailPageMain.tsx (Elite redesign v2.1 – brighter + iconified) =====================
// "use client";
//
// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   MapPin,
//   BriefcaseBusiness,
//   Bookmark,
//   BookmarkCheck,
//   Share2,
//   DollarSign,
//   CheckCircle2,
//   Building2,
//   Users,
//   Briefcase,
//   Phone,
//   Mail,
//   Globe,
//   Star,
//   FileText,
//   Send,
//   Sparkles,
//   ShieldCheck,
//   ChevronRight,
//   Target,
//   Tag,
//   AlertTriangle,
//   Coffee,
//   Stethoscope,
//   Wallet,
//   Lightbulb,
//   MessageCircleQuestion,
//   Clock3,
//   BookOpenText,
//   UserRoundCheck,
//   Image as ImageIcon,
// } from "lucide-react";
//
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Separator } from "@/components/ui/separator";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";
// import { Textarea } from "@/components/ui/textarea";
// import { Checkbox } from "@/components/ui/checkbox";
//
// import {
//   Bullets,
//   BulletCheck,
//   Pill,
//   Fact,
//   KRow,
//   letters,
//   RelatedJobItem,
//   Section,
//   SectionHeader,
//   Timeline,
//   Metric,
//   FeatureCard,
//   GradientTag,
// } from "./UIJobDetailMain";
//
// // ---- Types ----
// export type JobMain = {
//   title: string;
//   salary: string;
//   location: string;
//   experience: string;
//   type: string;
//   deadline: string;
//   tags?: string[];
//   posted?: string;
//   responsibilities?: string[];
//   requirements?: string[];
//   benefits?: string[];
//   perks?: string[];
//   level?: string;
//   education?: string;
//   headcount?: string;
//   gender?: string;
//   relatedCategories?: string[];
//   skillsMust?: string[];
//   skillsNice?: string[];
//   areas?: string[];
//   languages?: string[];
//   company?: {
//     name: string;
//     size?: string;
//     industry?: string;
//     address?: string;
//     phone?: string;
//     email?: string;
//     website?: string;
//     verified?: boolean;
//     about?: string;
//     ratings?: {
//       culture: number;
//       benefits: number;
//       worklife: number;
//       overall: number;
//     };
//   };
// };
//
// export type GalleryItem = { id: number; src: string; alt?: string };
//
// export default function JobDetailPageMain({
//   job,
//   gallery = [],
//   saved = false,
//   showSidebar = true,
//   onToggleSave,
//   onApply,
// }: {
//   job: JobMain;
//   gallery?: GalleryItem[];
//   saved?: boolean;
//   showSidebar?: boolean;
//   onToggleSave?: () => void;
//   onApply?: () => void;
// }) {
//   const [activeImg, setActiveImg] = useState<number | null>(null);
//   const sections = [
//     { id: "tong-quan", label: "Tổng quan" },
//     { id: "mo-ta", label: "Mô tả" },
//     { id: "yeu-cau", label: "Yêu cầu" },
//     { id: "phuc-loi", label: "Phúc lợi" },
//     { id: "quy-trinh", label: "Quy trình" },
//     { id: "cong-ty", label: "Công ty" },
//     { id: "faq", label: "FAQ" },
//     { id: "goi-y", label: "Gợi ý" },
//   ] as const;
//
//   // Simple scrollspy
//   const [current, setCurrent] = useState<string>(sections[0].id);
//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       (entries) => {
//         const vis = entries
//           .filter((e) => e.isIntersecting)
//           .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
//         if (vis?.target?.id) setCurrent((vis.target as HTMLElement).id);
//       },
//       { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.2, 0.4, 0.6] }
//     );
//     sections.forEach((s) => {
//       const el = document.getElementById(s.id);
//       if (el) obs.observe(el);
//     });
//     return () => obs.disconnect();
//   }, []);
//
//   const related = job.relatedCategories ?? [
//     "Nhà hàng/Khách sạn/Du lịch",
//     "Nhà hàng/Dịch vụ ăn uống",
//     "Quản lý nhà hàng",
//   ];
//   const skillsMust = job.skillsMust ?? [
//     "Quản Lý Nhà Hàng",
//     "Hiểu Biết Về Ngành F&B",
//     "Kinh Nghiệm Làm Việc Trong Nhà Hàng Khách Sạn",
//     "Kỹ năng lãnh đạo đội nhóm",
//   ];
//   const skillsNice = job.skillsNice ?? [
//     "Excel/BI cơ bản",
//     "KPI/OKR",
//     "Coaching",
//   ];
//   const areas = job.areas ?? [
//     "Hồ Chí Minh",
//     "Gò Vấp",
//     "Tân Phú",
//     "Bình Tân",
//     "Quận 10",
//   ];
//   const languages = job.languages ?? ["Tiếng Việt", "Tiếng Anh (ưu tiên)"];
//
//   return (
//     <section className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12">
//       {/* LEFT CONTENT */}
//       <motion.div
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.35 }}
//         className="space-y-6 lg:col-span-8"
//       >
//         {/* Company details */}
//         {job.company && (
//           <Section
//             id="cong-ty"
//             header={
//               <SectionHeader
//                 icon={Building2}
//                 title="Thông tin công ty"
//                 description="Tổng quan nhà tuyển dụng & kênh liên hệ"
//                 hue="emerald"
//               />
//             }
//           >
//             <div className="grid gap-6 lg:grid-cols-3">
//               <div className="space-y-3 lg:col-span-2">
//                 <div className="rounded-xl border bg-white p-4 ring-1 ring-neutral-200">
//                   <div className="flex flex-wrap items-center gap-2">
//                     <Badge
//                       variant="secondary"
//                       className="bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
//                     >
//                       <ShieldCheck className="mr-1 size-4" />{" "}
//                       {job.company.verified ? "Tin xác thực" : "Đang cập nhật"}
//                     </Badge>
//                     <Badge
//                       variant="secondary"
//                       className="bg-sky-50 text-sky-800 ring-1 ring-sky-200"
//                     >
//                       <Briefcase className="mr-1 size-4" />
//                       {job.company.industry ?? "Ngành nghề"}
//                     </Badge>
//                     {job.company.size && (
//                       <Badge
//                         variant="secondary"
//                         className="bg-violet-50 text-violet-800 ring-1 ring-violet-200"
//                       >
//                         <Users className="mr-1 size-4" />
//                         Quy mô: {job.company.size}
//                       </Badge>
//                     )}
//                   </div>
//                   {job.company.about && (
//                     <p className="mt-3 text-sm text-neutral-700">
//                       {job.company.about}
//                     </p>
//                   )}
//                 </div>
//
//                 <div className="grid gap-3 sm:grid-cols-2">
//                   <KRow
//                     icon={MapPin}
//                     k="Địa điểm"
//                     v={job.company.address || "—"}
//                     hue="sky"
//                   />
//                   {job.company.phone && (
//                     <KRow
//                       icon={Phone}
//                       k="Liên hệ"
//                       v={job.company.phone}
//                       hue="emerald"
//                     />
//                   )}
//                   {job.company.email && (
//                     <KRow
//                       icon={Mail}
//                       k="Email"
//                       v={job.company.email}
//                       hue="violet"
//                     />
//                   )}
//                   {job.company.website && (
//                     <KRow
//                       icon={Globe}
//                       k="Website"
//                       v={
//                         <Link
//                           href={job.company.website}
//                           className="text-sky-700 underline-offset-2 hover:underline"
//                         >
//                           Xem trang công ty
//                         </Link>
//                       }
//                       hue="amber"
//                     />
//                   )}
//                 </div>
//               </div>
//
//               <div className="space-y-3">
//                 <div className="rounded-xl border bg-white p-4 ring-1 ring-neutral-200">
//                   <div className="mb-2 text-sm font-semibold text-neutral-900">
//                     Đánh giá tổng quan
//                   </div>
//                   <div className="grid grid-cols-2 gap-2 text-sm">
//                     <KRow
//                       icon={Star}
//                       k="Overall"
//                       v={(job.company.ratings?.overall ?? 4.5) + "/5"}
//                       hue="rose"
//                     />
//                     <KRow
//                       icon={Wallet}
//                       k="Benefits"
//                       v={(job.company.ratings?.benefits ?? 4.4) + "/5"}
//                       hue="emerald"
//                     />
//                     <KRow
//                       icon={Coffee}
//                       k="Work-life"
//                       v={(job.company.ratings?.worklife ?? 4.3) + "/5"}
//                       hue="amber"
//                     />
//                     <KRow
//                       icon={MessageCircleQuestion}
//                       k="Culture"
//                       v={(job.company.ratings?.culture ?? 4.6) + "/5"}
//                       hue="violet"
//                     />
//                   </div>
//                 </div>
//                 <div className="rounded-xl border bg-white p-4 text-sm text-neutral-700 ring-1 ring-neutral-200">
//                   Bản đồ:{" "}
//                   <span className="text-neutral-500">(nhúng map ở đây)</span>
//                 </div>
//               </div>
//             </div>
//           </Section>
//         )}
//
//         {/* Gallery */}
//         {gallery.length > 0 && (
//           <Section
//             id="thu-vien"
//             header={
//               <SectionHeader
//                 icon={ImageIcon}
//                 title="Không gian làm việc"
//                 description="Hình ảnh văn hoá & cửa hàng"
//                 hue="violet"
//               />
//             }
//           >
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//               {gallery.slice(0, 3).map((img, i) => (
//                 <motion.button
//                   key={img.id}
//                   onClick={() => setActiveImg(img.id)}
//                   initial={{ opacity: 0, y: 10 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, amount: 0.4 }}
//                   transition={{ duration: 0.25 }}
//                   className="group relative h-44 overflow-hidden rounded-2xl border bg-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 md:h-56"
//                   aria-label={img.alt || "Ảnh"}
//                 >
//                   <Image
//                     fill
//                     unoptimized
//                     alt={img.alt || "Ảnh"}
//                     src={img.src}
//                     className="object-cover transition-transform duration-300 group-hover:scale-105"
//                   />
//                   {i === 2 && gallery.length > 3 && (
//                     <div className="absolute inset-0 flex items-end justify-end p-2">
//                       <div className="rounded-xl bg-black/60 px-3 py-1 text-xs font-medium text-white">
//                         +{gallery.length - 3} ảnh
//                       </div>
//                     </div>
//                   )}
//                 </motion.button>
//               ))}
//             </div>
//           </Section>
//         )}
//
//         {/* Hero / Overview */}
//         <Section
//           id="tong-quan"
//           header={
//             <SectionHeader
//               icon={Sparkles}
//               title={job.title || "Vị trí tuyển dụng"}
//               description="Vai trò, phạm vi, KPI chính và điều kiện làm việc."
//               hue="sky"
//             />
//           }
//         >
//           <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//             <Fact
//               icon={DollarSign}
//               label="Mức lương"
//               value={job.salary}
//               hint="Gross/Net theo thoả thuận"
//               hue="emerald"
//             />
//             <Fact
//               icon={MapPin}
//               label="Địa điểm"
//               value={job.location}
//               hint={areas.join(", ")}
//               hue="sky"
//             />
//             <Fact
//               icon={BriefcaseBusiness}
//               label="Kinh nghiệm"
//               value={job.experience}
//               hue="violet"
//             />
//             <Fact
//               icon={Briefcase}
//               label="Hình thức"
//               value={job.type}
//               hue="amber"
//             />
//           </div>
//
//           {/* Tags & meta */}
//           <div className="mt-4 flex flex-wrap gap-2">
//             {related.map((t, i) => (
//               <Pill
//                 key={i}
//                 hue={(i % 2 ? "emerald" : "violet") as any}
//               >
//                 <Tag className="size-3" /> {t}
//               </Pill>
//             ))}
//             <Pill hue="amber">
//               <Tag className="size-3" />
//               <span className="ml-1">Hạn nộp: {job.deadline}</span>
//             </Pill>
//             {job.posted && (
//               <Pill hue="rose">
//                 <Tag className="size-3" />
//                 <span className="ml-1">Đăng: {job.posted}</span>
//               </Pill>
//             )}
//           </div>
//
//           {job.tags && job.tags.length > 0 && (
//             <div className="mt-4 flex flex-wrap gap-2">
//               {job.tags.map((tg, i) => (
//                 <GradientTag
//                   key={i}
//                   index={i}
//                 >
//                   {tg}
//                 </GradientTag>
//               ))}
//             </div>
//           )}
//         </Section>
//
//         {/* Description */}
//         <Section
//           id="mo-ta"
//           header={
//             <SectionHeader
//               icon={BookOpenText}
//               title="Mô tả công việc"
//               description="Nhiệm vụ chính & tác động mong đợi"
//               hue="violet"
//             />
//           }
//         >
//           <Bullets
//             items={
//               job.responsibilities ?? [
//                 "Quản lý vận hành ca, điều phối nhân sự, đảm bảo chuẩn dịch vụ.",
//                 "Huấn luyện & đánh giá hiệu suất đội nhóm định kỳ.",
//                 "Phối hợp Marketing tại điểm bán, tối ưu doanh thu.",
//                 "Theo dõi KPI/chi phí, tối ưu P&L cửa hàng.",
//               ]
//             }
//           />
//         </Section>
//
//         {/* Requirements – ultra detailed */}
//         <Section
//           id="yeu-cau"
//           header={
//             <SectionHeader
//               icon={UserRoundCheck}
//               title="Yêu cầu ứng viên"
//               description="Điều kiện tối thiểu & ưu tiên"
//               hue="emerald"
//             />
//           }
//         >
//           <div className="grid gap-6 md:grid-cols-2">
//             <FeatureCard
//               icon={Target}
//               title="Bắt buộc"
//             >
//               <ul
//                 className="grid gap-2"
//                 role="list"
//               >
//                 {[
//                   "Kinh nghiệm ≥ 1 năm lĩnh vực F&B/Hotel/Service.",
//                   "Thành thạo xử lý sự cố, khiếu nại khách hàng.",
//                   "Kỹ năng lãnh đạo & xếp lịch ca, kiểm soát tồn kho.",
//                   `Học vấn: ${job.education ?? "Trung cấp/Cao đẳng trở lên"}.`,
//                   `Ngôn ngữ: ${languages.join(", ")}.`,
//                 ].map((t, i) => (
//                   <BulletCheck key={i}>{t}</BulletCheck>
//                 ))}
//               </ul>
//             </FeatureCard>
//             <FeatureCard
//               icon={Star}
//               title="Ưu tiên"
//             >
//               <Bullets items={skillsNice} />
//               <div className="mt-3 text-xs text-neutral-500">
//                 Chứng chỉ: An toàn thực phẩm, First Aid (nếu có).
//               </div>
//             </FeatureCard>
//           </div>
//           <div className="mt-5 grid gap-3 sm:grid-cols-3">
//             <Metric
//               label="Ca làm"
//               value="8h/ca"
//               sub="linh hoạt cuối tuần"
//               icon={<Clock3 className="size-4" />}
//             />
//             <Metric
//               label="Team size"
//               value="10–20"
//               sub="tuỳ chi nhánh"
//               icon={<Users className="size-4" />}
//             />
//             <Metric
//               label="Báo cáo"
//               value="ASM/Area Manager"
//               sub="tuỳ khu vực"
//               icon={<Briefcase className="size-4" />}
//             />
//           </div>
//         </Section>
//
//         {/* Benefits – matrix */}
//         <Section
//           id="phuc-loi"
//           header={
//             <SectionHeader
//               icon={Wallet}
//               title="Quyền lợi / Phúc lợi"
//               description="Tài chính, bảo hiểm, học tập, lối sống"
//               hue="amber"
//             />
//           }
//         >
//           <div className="grid gap-4 md:grid-cols-2">
//             <FeatureCard
//               icon={Wallet}
//               title="Tài chính"
//               desc="Cấu trúc thu nhập minh bạch"
//             >
//               <ul
//                 className="grid gap-2"
//                 role="list"
//               >
//                 <BulletCheck>Lương cơ bản: {job.salary}</BulletCheck>
//                 <BulletCheck>Thưởng hiệu suất/KPI theo quý & năm</BulletCheck>
//                 <BulletCheck>Phụ cấp: ăn ca, gửi xe, điện thoại</BulletCheck>
//               </ul>
//             </FeatureCard>
//             <FeatureCard
//               icon={Stethoscope}
//               title="Sức khoẻ & bảo hiểm"
//             >
//               <Bullets
//                 items={[
//                   "BHXH/BHYT/BHTN đầy đủ",
//                   "Khám sức khoẻ định kỳ",
//                   "Gói bảo hiểm mở rộng (theo cấp bậc)",
//                 ]}
//               />
//             </FeatureCard>
//             <FeatureCard
//               icon={BookOpenText}
//               title="Học tập & phát triển"
//             >
//               <Bullets
//                 items={[
//                   "Lộ trình thăng tiến rõ ràng",
//                   "Ngân sách đào tạo hàng quý",
//                   "Mentor nội bộ & chương trình shadowing",
//                 ]}
//               />
//             </FeatureCard>
//             <FeatureCard
//               icon={Coffee}
//               title="Văn hoá & lifestyle"
//             >
//               <Bullets
//                 items={[
//                   "Teambuilding, Year-end party",
//                   "Ưu đãi sản phẩm nội bộ",
//                   "Ngày nghỉ phép tăng theo thâm niên",
//                 ]}
//               />
//             </FeatureCard>
//           </div>
//         </Section>
//
//         {/* Process */}
//         <Section
//           id="quy-trinh"
//           header={
//             <SectionHeader
//               icon={ChevronRight}
//               title="Quy trình tuyển dụng"
//               description="Từ nộp hồ sơ đến nhận việc"
//               hue="sky"
//             />
//           }
//         >
//           <Timeline
//             steps={[
//               {
//                 title: "Nộp CV",
//                 desc: "Qua ứng dụng/website hoặc tại chi nhánh.",
//                 hint: "Chuẩn PDF/DOCX",
//               },
//               {
//                 title: "Phỏng vấn HR",
//                 desc: "Trao đổi văn hoá, kinh nghiệm 20–30 phút.",
//               },
//               {
//                 title: "Phỏng vấn Quản lý",
//                 desc: "Bài tập tình huống, đánh giá ca thực tế.",
//               },
//               {
//                 title: "Thử việc",
//                 desc: "2 tuần – 1 tháng, đánh giá KPI & phù hợp.",
//               },
//               { title: "Nhận việc", desc: "Ký HĐLĐ & Onboarding 3–5 ngày." },
//             ]}
//           />
//           <div className="mt-4 rounded-xl border bg-sky-50 p-4 text-sm text-sky-900 ring-1 ring-sky-200">
//             Mẹo: Mang theo CMND/CCCD bản gốc khi phỏng vấn để đối chiếu.
//           </div>
//         </Section>
//
//         {/* FAQ */}
//         <Section
//           id="faq"
//           header={
//             <SectionHeader
//               icon={MessageCircleQuestion}
//               title="Câu hỏi thường gặp"
//               description="Thông tin nhanh cho ứng viên"
//               hue="violet"
//             />
//           }
//         >
//           <Accordion
//             type="single"
//             collapsible
//             className="w-full"
//           >
//             {[
//               {
//                 q: "Có yêu cầu đồng phục không?",
//                 a: "Có, công ty cấp phát miễn phí theo size của bạn.",
//               },
//               {
//                 q: "Lịch làm có xoay ca?",
//                 a: "Có, xếp lịch theo tuần, ưu tiên cân bằng cuối tuần/ban đêm.",
//               },
//               {
//                 q: "Thử việc hưởng 100% lương?",
//                 a: "Từ 85–100% tuỳ cấp bậc, có thưởng KPI nếu hoàn thành sớm.",
//               },
//               {
//                 q: "Có hỗ trợ gửi xe?",
//                 a: "Có, hỗ trợ toàn phần tại điểm làm việc.",
//               },
//             ].map((i, n) => (
//               <AccordionItem
//                 key={n}
//                 value={`faq-${n}`}
//               >
//                 <AccordionTrigger className="text-left">{i.q}</AccordionTrigger>
//                 <AccordionContent className="text-sm text-neutral-700">
//                   {i.a}
//                 </AccordionContent>
//               </AccordionItem>
//             ))}
//           </Accordion>
//         </Section>
//
//         {/* Related jobs */}
//         <Section
//           id="goi-y"
//           header={
//             <SectionHeader
//               icon={Lightbulb}
//               title="Gợi ý việc làm tương tự"
//               description="Tham khảo thêm theo khu vực & mức lương"
//               hue="rose"
//             />
//           }
//         >
//           <Card>
//             <CardContent className="space-y-3 pt-4">
//               <RelatedJobItem
//                 title="Quản Lý Nhà Hàng (Restaurant Manager)"
//                 company="N.A.L Company"
//                 location="Hồ Chí Minh"
//                 salary="Thoả thuận"
//               />
//               <Separator />
//               <RelatedJobItem
//                 title="Giám sát F&B"
//                 company="Hệ thống BBQ Panda"
//                 location="Gò Vấp"
//                 salary="18–22 triệu"
//               />
//               <Separator />
//               <RelatedJobItem
//                 title="Assistant Restaurant Manager"
//                 company="Brand X"
//                 location="Tân Phú"
//                 salary="Thoả thuận"
//               />
//               <div className="pt-2">
//                 <Button
//                   variant="secondary"
//                   className="w-full"
//                 >
//                   Xem thêm
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </Section>
//
//         {/* Safety banner */}
//         <div className="rounded-2xl border bg-emerald-50 p-4 text-sm text-emerald-900 ring-1 ring-emerald-200">
//           <div className="flex items-start gap-2">
//             <AlertTriangle
//               className="mt-[2px] size-4"
//               aria-hidden
//             />
//             <p>
//               <b>Báo cáo tin tuyển dụng:</b> Nếu bạn thấy tin không đúng hoặc có
//               dấu hiệu lừa đảo, hãy phản ánh.
//               <Link
//                 className="ml-1 underline"
//                 href="#"
//               >
//                 Báo cáo ngay
//               </Link>
//               .
//             </p>
//           </div>
//         </div>
//       </motion.div>
//
//       {/* RIGHT SIDEBAR */}
//       {showSidebar && (
//         <motion.aside
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.45, delay: 0.05 }}
//           className="space-y-6 lg:sticky lg:top-20 lg:col-span-4"
//           aria-label="Hành động ứng tuyển & điều hướng"
//         >
//           {/* Sticky TOC */}
//           <Card className="border bg-white ring-1 ring-black/5">
//             <CardHeader className="pb-2">
//               <CardTitle className="text-base">Mục lục nhanh</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               {sections.map((s) => (
//                 <a
//                   key={s.id}
//                   href={`#${s.id}`}
//                   className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ring-1 ${
//                     current === s.id
//                       ? "bg-sky-50 text-sky-900 ring-sky-200"
//                       : "bg-white text-neutral-700 ring-neutral-200 hover:bg-neutral-50"
//                   }`}
//                   aria-current={current === s.id ? "true" : undefined}
//                 >
//                   <span className="inline-flex items-center gap-2">
//                     <ChevronRight className="size-4" />
//                     {s.label}
//                   </span>
//                   <ChevronRight className="size-4" />
//                 </a>
//               ))}
//             </CardContent>
//           </Card>
//
//           {/* Apply card */}
//           <Card className="overflow-hidden border bg-white shadow-xl ring-1 ring-black/5">
//             <div className="h-2 w-full bg-gradient-to-r from-emerald-600 via-sky-600 to-rose-600" />
//             <CardHeader className="pb-2">
//               <CardTitle className="text-lg">Ứng tuyển ngay</CardTitle>
//               <div className="text-sm text-neutral-700">
//                 Hạn nộp hồ sơ: {job.deadline}
//               </div>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <div className="grid grid-cols-2 gap-2">
//                 <Button
//                   className="gap-2"
//                   onClick={onApply}
//                   aria-label="Ứng tuyển ngay"
//                 >
//                   <CheckCircle2 className="size-4" /> Ứng tuyển
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="gap-2"
//                   onClick={onToggleSave}
//                   aria-pressed={saved}
//                   aria-label={saved ? "Bỏ lưu tin" : "Lưu tin"}
//                 >
//                   {saved ? (
//                     <BookmarkCheck className="size-4" />
//                   ) : (
//                     <Bookmark className="size-4" />
//                   )}
//                   {saved ? "Đã lưu" : "Lưu tin"}
//                 </Button>
//               </div>
//               <div className="flex items-center justify-between rounded-lg bg-sky-50 px-3 py-2 text-sm">
//                 <span className="text-sky-900">
//                   Trạng thái: <b>Đang mở</b>
//                 </span>
//                 <span className="text-sky-700">Còn thời hạn</span>
//               </div>
//               <div className="flex items-center gap-2 text-sm text-neutral-700">
//                 <Share2 className="size-4" /> Chia sẻ bài đăng
//               </div>
//             </CardContent>
//           </Card>
//
//           {/* Quick apply */}
//           <Card className="border bg-white ring-1 ring-black/5">
//             <CardHeader>
//               <CardTitle className="text-base">Ứng tuyển nhanh</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <div className="grid gap-2">
//                 <label
//                   htmlFor="fullName"
//                   className="text-sm font-medium text-neutral-700"
//                 >
//                   Họ và tên
//                 </label>
//                 <input
//                   id="fullName"
//                   className="h-10 rounded-lg border px-3 text-sm ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
//                   placeholder="Nguyễn Văn A"
//                 />
//               </div>
//               <div className="grid gap-2">
//                 <label
//                   htmlFor="phone"
//                   className="text-sm font-medium text-neutral-700"
//                 >
//                   Số điện thoại
//                 </label>
//                 <input
//                   id="phone"
//                   className="h-10 rounded-lg border px-3 text-sm ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
//                   placeholder="09xxxxxxxx"
//                 />
//               </div>
//               <div className="grid gap-2">
//                 <label
//                   htmlFor="email"
//                   className="text-sm font-medium text-neutral-700"
//                 >
//                   Email
//                 </label>
//                 <input
//                   id="email"
//                   type="email"
//                   className="h-10 rounded-lg border px-3 text-sm ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
//                   placeholder="you@example.com"
//                 />
//               </div>
//               <div className="grid gap-2">
//                 <label
//                   htmlFor="cover"
//                   className="text-sm font-medium text-neutral-700"
//                 >
//                   Thư giới thiệu
//                 </label>
//                 <Textarea
//                   id="cover"
//                   placeholder="Giới thiệu ngắn về bản thân…"
//                   className="min-h-[96px]"
//                 />
//               </div>
//               <div className="rounded-2xl border border-dashed border-sky-300 bg-sky-50/70 p-3 text-sm text-neutral-700">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-2">
//                     <FileText className="size-4 text-sky-700" />
//                     <span>Tải CV (PDF/DOCX)</span>
//                   </div>
//                   <Button
//                     variant="secondary"
//                     className="h-8 rounded-lg"
//                   >
//                     Chọn tệp
//                   </Button>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Checkbox
//                   id="agree"
//                   defaultChecked
//                 />
//                 <label
//                   htmlFor="agree"
//                   className="text-sm text-neutral-700"
//                 >
//                   Tôi đồng ý chia sẻ thông tin với nhà tuyển dụng
//                 </label>
//               </div>
//               <Button className="w-full gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 py-5 text-white shadow hover:from-emerald-700 hover:to-sky-700 focus-visible:ring-2 focus-visible:ring-emerald-500">
//                 <Send className="size-4" /> Gửi hồ sơ
//               </Button>
//             </CardContent>
//           </Card>
//
//           {/* Company compact */}
//           {job.company && (
//             <Card className="border bg-white ring-1 ring-black/5">
//               <div className="h-1 w-full bg-gradient-to-r from-emerald-600 via-sky-600 to-rose-600" />
//               <CardHeader className="flex items-start gap-3">
//                 <div className="grid size-12 place-items-center rounded-lg bg-gradient-to-br from-sky-600 to-emerald-600 text-white shadow">
//                   <span className="text-sm font-semibold">
//                     {letters(job.company.name)}
//                   </span>
//                 </div>
//                 <div className="min-w-0">
//                   <CardTitle className="line-clamp-2 text-base font-semibold text-neutral-900">
//                     {job.company.name}
//                   </CardTitle>
//                   <div className="mt-1 flex items-center gap-2 text-xs text-neutral-600">
//                     <Building2 className="size-4 text-emerald-600" /> Nhà tuyển
//                     dụng uy tín
//                   </div>
//                 </div>
//               </CardHeader>
//               <CardContent className="space-y-3 text-sm text-neutral-800">
//                 {job.company.size && (
//                   <KRow
//                     icon={Users}
//                     k="Quy mô"
//                     v={job.company.size}
//                     hue="emerald"
//                   />
//                 )}
//                 {job.company.industry && (
//                   <KRow
//                     icon={Briefcase}
//                     k="Lĩnh vực"
//                     v={job.company.industry}
//                     hue="violet"
//                   />
//                 )}
//                 {job.company.address && (
//                   <KRow
//                     icon={MapPin}
//                     k="Địa điểm"
//                     v={job.company.address}
//                     hue="sky"
//                   />
//                 )}
//                 {job.company.phone && (
//                   <KRow
//                     icon={Phone}
//                     k="Liên hệ"
//                     v={job.company.phone}
//                     hue="emerald"
//                   />
//                 )}
//                 {job.company.email && (
//                   <KRow
//                     icon={Mail}
//                     k="Email"
//                     v={job.company.email}
//                     hue="violet"
//                   />
//                 )}
//                 {job.company.website && (
//                   <div className="pt-1">
//                     <Link
//                       href={job.company.website}
//                       className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-800"
//                     >
//                       <Globe className="size-4" /> Xem trang công ty
//                     </Link>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           )}
//         </motion.aside>
//       )}
//
//       {/* Lightbox */}
//       <AnimatePresence>
//         {activeImg && (
//           <motion.div
//             className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setActiveImg(null)}
//             aria-modal
//             role="dialog"
//             aria-label="Xem ảnh"
//           >
//             <motion.div
//               initial={{ opacity: 0, scale: 0.96 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.96 }}
//               transition={{ type: "spring", stiffness: 220, damping: 24 }}
//               className="absolute left-1/2 top-1/2 w-[92vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border bg-white shadow-2xl"
//             >
//               <div className="relative h-[62vh] w-full">
//                 <Image
//                   fill
//                   unoptimized
//                   alt={gallery.find((g) => g.id === activeImg)?.alt || "Ảnh"}
//                   src={
//                     gallery.find((g) => g.id === activeImg)?.src ||
//                     gallery[0].src
//                   }
//                   className="object-cover"
//                 />
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//
//       {/* Mobile action bar */}
//       <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-white/90 p-3 backdrop-blur md:hidden">
//         <Button
//           onClick={onApply}
//           className="h-11 gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow focus-visible:ring-2 focus-visible:ring-emerald-500"
//         >
//           <CheckCircle2 className="size-4" /> Ứng tuyển
//         </Button>
//         <Button
//           onClick={onToggleSave}
//           variant="outline"
//           className="h-11 gap-2 rounded-xl"
//           aria-pressed={saved}
//         >
//           {saved ? (
//             <BookmarkCheck className="size-4" />
//           ) : (
//             <Bookmark className="size-4" />
//           )}
//           {saved ? "Đã lưu" : "Lưu tin"}
//         </Button>
//       </div>
//     </section>
//   );
// }

// // ===================== JobDetailPageMain.tsx (Elite redesign v2.1 – brighter + iconified) =====================
// "use client";
//
// import React, { useEffect, useMemo, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   MapPin,
//   BriefcaseBusiness,
//   Bookmark,
//   BookmarkCheck,
//   Share2,
//   DollarSign,
//   Heart,
//   CheckCircle2,
//   Building2,
//   Users,
//   Briefcase,
//   Phone,
//   Mail,
//   Globe,
//   Star,
//   FileText,
//   Send,
//   Sparkles,
//   ShieldCheck,
//   ChevronRight,
//   Target,
//   Tag,
//   AlertTriangle,
//   Coffee,
//   Stethoscope,
//   Wallet,
//   Lightbulb,
//   MessageCircleQuestion,
//   Clock3,
//   BookOpenText,
//   UserRoundCheck,
//   Image as ImageIcon,
// } from "lucide-react";
//
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Separator } from "@/components/ui/separator";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";
// import { Textarea } from "@/components/ui/textarea";
// import { Checkbox } from "@/components/ui/checkbox";
//
// import {
//   Bullets,
//   BulletCheck,
//   Pill,
//   Fact,
//   KRow,
//   letters,
//   RelatedJobItem,
//   Section,
//   SectionHeader,
//   Timeline,
//   Metric,
//   FeatureCard,
//   GradientTag,
// } from "./UIJobDetailMain";
//
// // ---- Types ----
// export type JobMain = {
//   title: string;
//   salary: string;
//   location: string;
//   experience: string;
//   type: string;
//   deadline: string;
//   tags?: string[];
//   posted?: string;
//   responsibilities?: string[];
//   requirements?: string[];
//   benefits?: string[];
//   benefitsGroups?: { title: string; icon?: string; desc?: string }[];
//   perks?: string[];
//   level?: string;
//   education?: string;
//   headcount?: string;
//   gender?: string;
//   relatedCategories?: string[];
//   skillsMust?: string[];
//   skillsNice?: string[];
//   areas?: string[];
//   languages?: string[];
//   shiftHours?: string;
//   workDays?: string[];
//   weeklyHours?: number;
//   company?: {
//     name: string;
//     size?: string;
//     industry?: string;
//     address?: string;
//     phone?: string;
//     email?: string;
//     website?: string;
//     verified?: boolean;
//     about?: string;
//     ratings?: {
//       culture: number;
//       benefits: number;
//       worklife: number;
//       overall: number;
//     };
//   };
// };
//
// export type GalleryItem = { id: number; src: string; alt?: string };
//
// export default function JobDetailPageMain({
//   job,
//   gallery = [],
//   saved = false,
//   showSidebar = true,
//   onToggleSave,
//   onApply,
// }: {
//   job: JobMain;
//   gallery?: GalleryItem[];
//   saved?: boolean;
//   showSidebar?: boolean;
//   onToggleSave?: () => void;
//   onApply?: () => void;
// }) {
//   const [activeImg, setActiveImg] = useState<number | null>(null);
//   const sections = useMemo(
//     () =>
//       [
//         { id: "tong-quan", label: "Tổng quan" },
//         { id: "mo-ta", label: "Mô tả" },
//         { id: "yeu-cau", label: "Yêu cầu" },
//         { id: "phuc-loi", label: "Phúc lợi" },
//         { id: "quy-trinh", label: "Quy trình" },
//         { id: "cong-ty", label: "Công ty" },
//         { id: "faq", label: "FAQ" },
//         { id: "goi-y", label: "Gợi ý" },
//       ] as const,
//     []
//   );
//
//   // Simple scrollspy
//   const [current, setCurrent] = useState<string>(sections[0].id);
//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       (entries) => {
//         const vis = entries
//           .filter((e) => e.isIntersecting)
//           .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
//         if (vis?.target?.id) setCurrent((vis.target as HTMLElement).id);
//       },
//       { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.2, 0.4, 0.6] }
//     );
//     sections.forEach((s) => {
//       const el = document.getElementById(s.id);
//       if (el) obs.observe(el);
//     });
//     return () => obs.disconnect();
//   }, [sections]);
//
//   const related = job.relatedCategories ?? [
//     "Nhà hàng/Khách sạn/Du lịch",
//     "Nhà hàng/Dịch vụ ăn uống",
//     "Quản lý nhà hàng",
//   ];
//   const skillsMust = job.skillsMust ?? [
//     "Quản Lý Nhà Hàng",
//     "Hiểu Biết Về Ngành F&B",
//     "Kinh Nghiệm Làm Việc Trong Nhà Hàng Khách Sạn",
//     "Kỹ năng lãnh đạo đội nhóm",
//   ];
//   const skillsNice = job.skillsNice ?? [
//     "Excel/BI cơ bản",
//     "KPI/OKR",
//     "Coaching",
//   ];
//   const areas = job.areas ?? [
//     "Hồ Chí Minh",
//     "Gò Vấp",
//     "Tân Phú",
//     "Bình Tân",
//     "Quận 10",
//   ];
//   const languages = job.languages ?? ["Tiếng Việt", "Tiếng Anh (ưu tiên)"];
//
//   return (
//     <section className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12">
//       {/* LEFT CONTENT */}
//       <motion.div
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.35 }}
//         className="space-y-6 lg:col-span-8"
//       >
//         {/* Company details */}
//         {job.company && (
//           <Section
//             id="cong-ty"
//             header={
//               <SectionHeader
//                 icon={Building2}
//                 title="Thông tin công ty"
//                 description="Tổng quan nhà tuyển dụng & kênh liên hệ"
//                 hue="emerald"
//               />
//             }
//           >
//             <div className="grid gap-6 lg:grid-cols-3">
//               <div className="space-y-3 lg:col-span-2">
//                 <div className="rounded-xl border bg-white p-4 ring-1 ring-neutral-200">
//                   <div className="flex flex-wrap items-center gap-2">
//                     <Badge
//                       variant="secondary"
//                       className="bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
//                     >
//                       <ShieldCheck className="mr-1 size-4" />{" "}
//                       {job.company.verified ? "Tin xác thực" : "Đang cập nhật"}
//                     </Badge>
//                     <Badge
//                       variant="secondary"
//                       className="bg-sky-50 text-sky-800 ring-1 ring-sky-200"
//                     >
//                       <Briefcase className="mr-1 size-4" />
//                       {job.company.industry ?? "Ngành nghề"}
//                     </Badge>
//                     {job.company.size && (
//                       <Badge
//                         variant="secondary"
//                         className="bg-violet-50 text-violet-800 ring-1 ring-violet-200"
//                       >
//                         <Users className="mr-1 size-4" />
//                         Quy mô: {job.company.size}
//                       </Badge>
//                     )}
//                   </div>
//                   {job.company.about && (
//                     <p className="mt-3 text-sm text-neutral-700">
//                       {job.company.about}
//                     </p>
//                   )}
//                 </div>
//
//                 <div className="grid gap-3 sm:grid-cols-2">
//                   <KRow
//                     icon={MapPin}
//                     k="Địa điểm"
//                     v={job.company.address || "—"}
//                     hue="sky"
//                   />
//                   {job.company.phone && (
//                     <KRow
//                       icon={Phone}
//                       k="Liên hệ"
//                       v={job.company.phone}
//                       hue="emerald"
//                     />
//                   )}
//                   {job.company.email && (
//                     <KRow
//                       icon={Mail}
//                       k="Email"
//                       v={job.company.email}
//                       hue="violet"
//                     />
//                   )}
//                   {job.company.website && (
//                     <KRow
//                       icon={Globe}
//                       k="Website"
//                       v={
//                         <Link
//                           href={job.company.website}
//                           className="text-sky-700 underline-offset-2 hover:underline"
//                         >
//                           Xem trang công ty
//                         </Link>
//                       }
//                       hue="amber"
//                     />
//                   )}
//                 </div>
//               </div>
//
//               <div className="space-y-3">
//                 <div className="rounded-xl border bg-white p-4 ring-1 ring-neutral-200">
//                   <div className="mb-2 text-sm font-semibold text-neutral-900">
//                     Đánh giá tổng quan
//                   </div>
//                   <div className="grid grid-cols-2 gap-2 text-sm">
//                     <KRow
//                       icon={Star}
//                       k="Overall"
//                       v={(job.company.ratings?.overall ?? 4.5) + "/5"}
//                       hue="rose"
//                     />
//                     <KRow
//                       icon={Wallet}
//                       k="Benefits"
//                       v={(job.company.ratings?.benefits ?? 4.4) + "/5"}
//                       hue="emerald"
//                     />
//                     <KRow
//                       icon={Coffee}
//                       k="Work-life"
//                       v={(job.company.ratings?.worklife ?? 4.3) + "/5"}
//                       hue="amber"
//                     />
//                     <KRow
//                       icon={MessageCircleQuestion}
//                       k="Culture"
//                       v={(job.company.ratings?.culture ?? 4.6) + "/5"}
//                       hue="violet"
//                     />
//                   </div>
//                 </div>
//                 <div className="rounded-xl border bg-white p-4 text-sm text-neutral-700 ring-1 ring-neutral-200">
//                   Bản đồ:{" "}
//                   <span className="text-neutral-500">(nhúng map ở đây)</span>
//                 </div>
//               </div>
//             </div>
//           </Section>
//         )}
//
//         {/* Gallery */}
//         {gallery.length > 0 && (
//           <Section
//             id="thu-vien"
//             header={
//               <SectionHeader
//                 icon={ImageIcon}
//                 title="Không gian làm việc"
//                 description="Hình ảnh văn hoá & cửa hàng"
//                 hue="violet"
//               />
//             }
//           >
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//               {gallery.slice(0, 3).map((img, i) => (
//                 <motion.button
//                   key={img.id}
//                   onClick={() => setActiveImg(img.id)}
//                   initial={{ opacity: 0, y: 10 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, amount: 0.4 }}
//                   transition={{ duration: 0.25 }}
//                   className="group relative h-44 overflow-hidden rounded-2xl border bg-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 md:h-56"
//                   aria-label={img.alt || "Ảnh"}
//                 >
//                   <Image
//                     fill
//                     unoptimized
//                     alt={img.alt || "Ảnh"}
//                     src={img.src}
//                     className="object-cover transition-transform duration-300 group-hover:scale-105"
//                   />
//                   {i === 2 && gallery.length > 3 && (
//                     <div className="absolute inset-0 flex items-end justify-end p-2">
//                       <div className="rounded-xl bg-black/60 px-3 py-1 text-xs font-medium text-white">
//                         +{gallery.length - 3} ảnh
//                       </div>
//                     </div>
//                   )}
//                 </motion.button>
//               ))}
//             </div>
//           </Section>
//         )}
//
//         {/* Hero / Overview */}
//         <Section
//           id="tong-quan"
//           header={
//             <SectionHeader
//               icon={Sparkles}
//               title={job.title || "Vị trí tuyển dụng"}
//               description="Vai trò, phạm vi, KPI chính và điều kiện làm việc."
//               hue="sky"
//             />
//           }
//         >
//           <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//             <Fact
//               icon={DollarSign}
//               label="Mức lương"
//               value={job.salary}
//               hint="Gross/Net theo thoả thuận"
//               hue="emerald"
//             />
//             <Fact
//               icon={MapPin}
//               label="Địa điểm"
//               value={job.location}
//               hint={areas.join(", ")}
//               hue="sky"
//             />
//             <Fact
//               icon={BriefcaseBusiness}
//               label="Kinh nghiệm"
//               value={job.experience}
//               hue="violet"
//             />
//             <Fact
//               icon={Briefcase}
//               label="Hình thức"
//               value={job.type}
//               hue="amber"
//             />
//           </div>
//
//           {/* Tags & meta */}
//           <div className="mt-4 flex flex-wrap gap-2">
//             {related.map((t, i) => (
//               <Pill
//                 key={i}
//                 hue={(i % 2 ? "emerald" : "violet") as any}
//               >
//                 <Tag className="size-3" /> {t}
//               </Pill>
//             ))}
//             <Pill hue="amber">
//               <Tag className="size-3" />
//               <span className="ml-1">Hạn nộp: {job.deadline}</span>
//             </Pill>
//             {job.posted && (
//               <Pill hue="rose">
//                 <Tag className="size-3" />
//                 <span className="ml-1">Đăng: {job.posted}</span>
//               </Pill>
//             )}
//           </div>
//
//           {job.tags && job.tags.length > 0 && (
//             <div className="mt-4 flex flex-wrap gap-2">
//               {job.tags.map((tg, i) => (
//                 <GradientTag
//                   key={i}
//                   index={i}
//                 >
//                   {tg}
//                 </GradientTag>
//               ))}
//             </div>
//           )}
//         </Section>
//
//         {/* Description */}
//         <Section
//           id="mo-ta"
//           header={
//             <SectionHeader
//               icon={BookOpenText}
//               title="Mô tả công việc"
//               description="Nhiệm vụ chính & tác động mong đợi"
//               hue="violet"
//             />
//           }
//         >
//           <Bullets
//             items={
//               job.responsibilities ?? [
//                 "Quản lý vận hành ca, điều phối nhân sự, đảm bảo chuẩn dịch vụ.",
//                 "Huấn luyện & đánh giá hiệu suất đội nhóm định kỳ.",
//                 "Phối hợp Marketing tại điểm bán, tối ưu doanh thu.",
//                 "Theo dõi KPI/chi phí, tối ưu P&L cửa hàng.",
//               ]
//             }
//           />
//         </Section>
//
//         {/* Requirements – ultra detailed */}
//         <Section
//           id="yeu-cau"
//           header={
//             <SectionHeader
//               icon={UserRoundCheck}
//               title="Yêu cầu ứng viên"
//               description="Điều kiện tối thiểu & ưu tiên"
//               hue="emerald"
//             />
//           }
//         >
//           <div className="grid gap-6 md:grid-cols-2">
//             <FeatureCard
//               icon={Target}
//               title="Bắt buộc"
//             >
//               <ul
//                 className="grid gap-2"
//                 role="list"
//               >
//                 {(job.requirements ?? []).map((t, i) => (
//                   <BulletCheck key={i}>{t}</BulletCheck>
//                 ))}
//                 {job.education && (
//                   <BulletCheck>Học vấn: {job.education}</BulletCheck>
//                 )}
//               </ul>
//             </FeatureCard>
//             <FeatureCard
//               icon={Star}
//               title="Ưu tiên"
//             >
//               <Bullets items={job.skillsNice ?? []} />
//             </FeatureCard>
//           </div>
//           <div className="mt-5 grid gap-3 sm:grid-cols-3">
//             <Metric
//               label="Ca làm"
//               value={job.shiftHours ?? "—"}
//               sub={job.workDays?.join(" / ") ?? undefined}
//               icon={<Clock3 className="size-4" />}
//             />
//             {job.weeklyHours && (
//               <Metric
//                 label="Giờ/tuần"
//                 value={`${job.weeklyHours}h`}
//                 icon={<Clock3 className="size-4" />}
//               />
//             )}
//             {job.headcount && (
//               <Metric
//                 label="Tuyển"
//                 value={job.headcount}
//                 sub="ứng viên"
//                 icon={<Users className="size-4" />}
//               />
//             )}
//             {job.company?.size && (
//               <Metric
//                 label="Team size"
//                 value={job.company.size}
//                 icon={<Users className="size-4" />}
//               />
//             )}
//             {job.level && (
//               <Metric
//                 label="Báo cáo"
//                 value={job.level}
//                 icon={<Briefcase className="size-4" />}
//               />
//             )}
//           </div>
//         </Section>
//
//         {/* Benefits – matrix */}
//         {/* Benefits – matrix */}
//         <Section
//           id="phuc-loi"
//           header={
//             <SectionHeader
//               icon={Wallet}
//               title="Quyền lợi / Phúc lợi"
//               description="Tài chính, bảo hiểm, học tập, lối sống"
//               hue="amber"
//             />
//           }
//         >
//           <div className="grid gap-4 md:grid-cols-2">
//             {(job.benefitsGroups ?? []).map((g, idx) => {
//               const IconEl =
//                 g.icon === "Wallet"
//                   ? Wallet
//                   : g.icon === "Heart"
//                     ? Heart
//                     : g.icon === "Stethoscope"
//                       ? Stethoscope
//                       : g.icon === "BookOpenText"
//                         ? BookOpenText
//                         : g.icon === "Coffee"
//                           ? Coffee
//                           : Wallet;
//               return (
//                 <FeatureCard
//                   key={idx}
//                   icon={IconEl}
//                   title={g.title}
//                   desc={g.desc}
//                 >
//                   <ul
//                     className="grid gap-2"
//                     role="list"
//                   >
//                     {g.desc && <BulletCheck>{g.desc}</BulletCheck>}
//                   </ul>
//                 </FeatureCard>
//               );
//             })}
//             {!job.benefitsGroups && (
//               <FeatureCard
//                 icon={Wallet}
//                 title="Tài chính"
//                 desc={job.salary}
//               >
//                 <ul
//                   className="grid gap-2"
//                   role="list"
//                 >
//                   <BulletCheck>Lương cơ bản: {job.salary}</BulletCheck>
//                 </ul>
//               </FeatureCard>
//             )}
//           </div>
//         </Section>
//
//         {/* Process */}
//         <Section
//           id="quy-trinh"
//           header={
//             <SectionHeader
//               icon={ChevronRight}
//               title="Quy trình tuyển dụng"
//               description="Từ nộp hồ sơ đến nhận việc"
//               hue="sky"
//             />
//           }
//         >
//           <Timeline
//             steps={[
//               {
//                 title: "Nộp CV",
//                 desc: "Qua ứng dụng/website hoặc tại chi nhánh.",
//                 hint: "Chuẩn PDF/DOCX",
//               },
//               {
//                 title: "Phỏng vấn HR",
//                 desc: "Trao đổi văn hoá, kinh nghiệm 20–30 phút.",
//               },
//               {
//                 title: "Phỏng vấn Quản lý",
//                 desc: "Bài tập tình huống, đánh giá ca thực tế.",
//               },
//               {
//                 title: "Thử việc",
//                 desc: "2 tuần – 1 tháng, đánh giá KPI & phù hợp.",
//               },
//               { title: "Nhận việc", desc: "Ký HĐLĐ & Onboarding 3–5 ngày." },
//             ]}
//           />
//           <div className="mt-4 rounded-xl border bg-sky-50 p-4 text-sm text-sky-900 ring-1 ring-sky-200">
//             Mẹo: Mang theo CMND/CCCD bản gốc khi phỏng vấn để đối chiếu.
//           </div>
//         </Section>
//
//         {/* FAQ */}
//         <Section
//           id="faq"
//           header={
//             <SectionHeader
//               icon={MessageCircleQuestion}
//               title="Câu hỏi thường gặp"
//               description="Thông tin nhanh cho ứng viên"
//               hue="violet"
//             />
//           }
//         >
//           <Accordion
//             type="single"
//             collapsible
//             className="w-full"
//           >
//             {[
//               {
//                 q: "Có yêu cầu đồng phục không?",
//                 a: "Có, công ty cấp phát miễn phí theo size của bạn.",
//               },
//               {
//                 q: "Lịch làm có xoay ca?",
//                 a: "Có, xếp lịch theo tuần, ưu tiên cân bằng cuối tuần/ban đêm.",
//               },
//               {
//                 q: "Thử việc hưởng 100% lương?",
//                 a: "Từ 85–100% tuỳ cấp bậc, có thưởng KPI nếu hoàn thành sớm.",
//               },
//               {
//                 q: "Có hỗ trợ gửi xe?",
//                 a: "Có, hỗ trợ toàn phần tại điểm làm việc.",
//               },
//             ].map((i, n) => (
//               <AccordionItem
//                 key={n}
//                 value={`faq-${n}`}
//               >
//                 <AccordionTrigger className="text-left">{i.q}</AccordionTrigger>
//                 <AccordionContent className="text-sm text-neutral-700">
//                   {i.a}
//                 </AccordionContent>
//               </AccordionItem>
//             ))}
//           </Accordion>
//         </Section>
//
//         {/* Related jobs */}
//         <Section
//           id="goi-y"
//           header={
//             <SectionHeader
//               icon={Lightbulb}
//               title="Gợi ý việc làm tương tự"
//               description="Tham khảo thêm theo khu vực & mức lương"
//               hue="rose"
//             />
//           }
//         >
//           <Card>
//             <CardContent className="space-y-3 pt-4">
//               <RelatedJobItem
//                 title="Quản Lý Nhà Hàng (Restaurant Manager)"
//                 company="N.A.L Company"
//                 location="Hồ Chí Minh"
//                 salary="Thoả thuận"
//               />
//               <Separator />
//               <RelatedJobItem
//                 title="Giám sát F&B"
//                 company="Hệ thống BBQ Panda"
//                 location="Gò Vấp"
//                 salary="18–22 triệu"
//               />
//               <Separator />
//               <RelatedJobItem
//                 title="Assistant Restaurant Manager"
//                 company="Brand X"
//                 location="Tân Phú"
//                 salary="Thoả thuận"
//               />
//               <div className="pt-2">
//                 <Button
//                   variant="secondary"
//                   className="w-full"
//                 >
//                   Xem thêm
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </Section>
//
//         {/* Safety banner */}
//         <div className="rounded-2xl border bg-emerald-50 p-4 text-sm text-emerald-900 ring-1 ring-emerald-200">
//           <div className="flex items-start gap-2">
//             <AlertTriangle
//               className="mt-[2px] size-4"
//               aria-hidden
//             />
//             <p>
//               <b>Báo cáo tin tuyển dụng:</b> Nếu bạn thấy tin không đúng hoặc có
//               dấu hiệu lừa đảo, hãy phản ánh.
//               <Link
//                 className="ml-1 underline"
//                 href="#"
//               >
//                 Báo cáo ngay
//               </Link>
//               .
//             </p>
//           </div>
//         </div>
//       </motion.div>
//
//       {/* RIGHT SIDEBAR */}
//       {showSidebar && (
//         <motion.aside
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.45, delay: 0.05 }}
//           className="space-y-6 lg:sticky lg:top-20 lg:col-span-4"
//           aria-label="Hành động ứng tuyển & điều hướng"
//         >
//           {/* Sticky TOC */}
//           <Card className="border bg-white ring-1 ring-black/5">
//             <CardHeader className="pb-2">
//               <CardTitle className="text-base">Mục lục nhanh</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               {sections.map((s) => (
//                 <a
//                   key={s.id}
//                   href={`#${s.id}`}
//                   className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ring-1 ${
//                     current === s.id
//                       ? "bg-sky-50 text-sky-900 ring-sky-200"
//                       : "bg-white text-neutral-700 ring-neutral-200 hover:bg-neutral-50"
//                   }`}
//                   aria-current={current === s.id ? "true" : undefined}
//                 >
//                   <span className="inline-flex items-center gap-2">
//                     <ChevronRight className="size-4" />
//                     {s.label}
//                   </span>
//                   <ChevronRight className="size-4" />
//                 </a>
//               ))}
//             </CardContent>
//           </Card>
//
//           {/* Apply card */}
//           <Card className="overflow-hidden border bg-white shadow-xl ring-1 ring-black/5">
//             <div className="h-2 w-full bg-gradient-to-r from-emerald-600 via-sky-600 to-rose-600" />
//             <CardHeader className="pb-2">
//               <CardTitle className="text-lg">Ứng tuyển ngay</CardTitle>
//               <div className="text-sm text-neutral-700">
//                 Hạn nộp hồ sơ: {job.deadline}
//               </div>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <div className="grid grid-cols-2 gap-2">
//                 <Button
//                   className="gap-2"
//                   onClick={onApply}
//                   aria-label="Ứng tuyển ngay"
//                 >
//                   <CheckCircle2 className="size-4" /> Ứng tuyển
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="gap-2"
//                   onClick={onToggleSave}
//                   aria-pressed={saved}
//                   aria-label={saved ? "Bỏ lưu tin" : "Lưu tin"}
//                 >
//                   {saved ? (
//                     <BookmarkCheck className="size-4" />
//                   ) : (
//                     <Bookmark className="size-4" />
//                   )}
//                   {saved ? "Đã lưu" : "Lưu tin"}
//                 </Button>
//               </div>
//               <div className="flex items-center justify-between rounded-lg bg-sky-50 px-3 py-2 text-sm">
//                 <span className="text-sky-900">
//                   Trạng thái: <b>Đang mở</b>
//                 </span>
//                 <span className="text-sky-700">Còn thời hạn</span>
//               </div>
//               <div className="flex items-center gap-2 text-sm text-neutral-700">
//                 <Share2 className="size-4" /> Chia sẻ bài đăng
//               </div>
//             </CardContent>
//           </Card>
//
//           {/* Quick apply */}
//           <Card className="border bg-white ring-1 ring-black/5">
//             <CardHeader>
//               <CardTitle className="text-base">Ứng tuyển nhanh</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <div className="grid gap-2">
//                 <label
//                   htmlFor="fullName"
//                   className="text-sm font-medium text-neutral-700"
//                 >
//                   Họ và tên
//                 </label>
//                 <input
//                   id="fullName"
//                   className="h-10 rounded-lg border px-3 text-sm ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
//                   placeholder="Nguyễn Văn A"
//                 />
//               </div>
//               <div className="grid gap-2">
//                 <label
//                   htmlFor="phone"
//                   className="text-sm font-medium text-neutral-700"
//                 >
//                   Số điện thoại
//                 </label>
//                 <input
//                   id="phone"
//                   className="h-10 rounded-lg border px-3 text-sm ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
//                   placeholder="09xxxxxxxx"
//                 />
//               </div>
//               <div className="grid gap-2">
//                 <label
//                   htmlFor="email"
//                   className="text-sm font-medium text-neutral-700"
//                 >
//                   Email
//                 </label>
//                 <input
//                   id="email"
//                   type="email"
//                   className="h-10 rounded-lg border px-3 text-sm ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
//                   placeholder="you@example.com"
//                 />
//               </div>
//               <div className="grid gap-2">
//                 <label
//                   htmlFor="cover"
//                   className="text-sm font-medium text-neutral-700"
//                 >
//                   Thư giới thiệu
//                 </label>
//                 <Textarea
//                   id="cover"
//                   placeholder="Giới thiệu ngắn về bản thân…"
//                   className="min-h-[96px]"
//                 />
//               </div>
//               <div className="rounded-2xl border border-dashed border-sky-300 bg-sky-50/70 p-3 text-sm text-neutral-700">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-2">
//                     <FileText className="size-4 text-sky-700" />
//                     <span>Tải CV (PDF/DOCX)</span>
//                   </div>
//                   <Button
//                     variant="secondary"
//                     className="h-8 rounded-lg"
//                   >
//                     Chọn tệp
//                   </Button>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Checkbox
//                   id="agree"
//                   defaultChecked
//                 />
//                 <label
//                   htmlFor="agree"
//                   className="text-sm text-neutral-700"
//                 >
//                   Tôi đồng ý chia sẻ thông tin với nhà tuyển dụng
//                 </label>
//               </div>
//               <Button className="w-full gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 py-5 text-white shadow hover:from-emerald-700 hover:to-sky-700 focus-visible:ring-2 focus-visible:ring-emerald-500">
//                 <Send className="size-4" /> Gửi hồ sơ
//               </Button>
//             </CardContent>
//           </Card>
//
//           {/* Company compact */}
//           {job.company && (
//             <Card className="border bg-white ring-1 ring-black/5">
//               <div className="h-1 w-full bg-gradient-to-r from-emerald-600 via-sky-600 to-rose-600" />
//               <CardHeader className="flex items-start gap-3">
//                 <div className="grid size-12 place-items-center rounded-lg bg-gradient-to-br from-sky-600 to-emerald-600 text-white shadow">
//                   <span className="text-sm font-semibold">
//                     {letters(job.company.name)}
//                   </span>
//                 </div>
//                 <div className="min-w-0">
//                   <CardTitle className="line-clamp-2 text-base font-semibold text-neutral-900">
//                     {job.company.name}
//                   </CardTitle>
//                   <div className="mt-1 flex items-center gap-2 text-xs text-neutral-600">
//                     <Building2 className="size-4 text-emerald-600" /> Nhà tuyển
//                     dụng uy tín
//                   </div>
//                 </div>
//               </CardHeader>
//               <CardContent className="space-y-3 text-sm text-neutral-800">
//                 {job.company.size && (
//                   <KRow
//                     icon={Users}
//                     k="Quy mô"
//                     v={job.company.size}
//                     hue="emerald"
//                   />
//                 )}
//                 {job.company.industry && (
//                   <KRow
//                     icon={Briefcase}
//                     k="Lĩnh vực"
//                     v={job.company.industry}
//                     hue="violet"
//                   />
//                 )}
//                 {job.company.address && (
//                   <KRow
//                     icon={MapPin}
//                     k="Địa điểm"
//                     v={job.company.address}
//                     hue="sky"
//                   />
//                 )}
//                 {job.company.phone && (
//                   <KRow
//                     icon={Phone}
//                     k="Liên hệ"
//                     v={job.company.phone}
//                     hue="emerald"
//                   />
//                 )}
//                 {job.company.email && (
//                   <KRow
//                     icon={Mail}
//                     k="Email"
//                     v={job.company.email}
//                     hue="violet"
//                   />
//                 )}
//                 {job.company.website && (
//                   <div className="pt-1">
//                     <Link
//                       href={job.company.website}
//                       className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-800"
//                     >
//                       <Globe className="size-4" /> Xem trang công ty
//                     </Link>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           )}
//         </motion.aside>
//       )}
//
//       {/* Lightbox */}
//       <AnimatePresence>
//         {activeImg && (
//           <motion.div
//             className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setActiveImg(null)}
//             aria-modal
//             role="dialog"
//             aria-label="Xem ảnh"
//           >
//             <motion.div
//               initial={{ opacity: 0, scale: 0.96 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.96 }}
//               transition={{ type: "spring", stiffness: 220, damping: 24 }}
//               className="absolute left-1/2 top-1/2 w-[92vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border bg-white shadow-2xl"
//             >
//               <div className="relative h-[62vh] w-full">
//                 <Image
//                   fill
//                   unoptimized
//                   alt={gallery.find((g) => g.id === activeImg)?.alt || "Ảnh"}
//                   src={
//                     gallery.find((g) => g.id === activeImg)?.src ||
//                     gallery[0].src
//                   }
//                   className="object-cover"
//                 />
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//
//       {/* Mobile action bar */}
//       <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-white/90 p-3 backdrop-blur md:hidden">
//         <Button
//           onClick={onApply}
//           className="h-11 gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow focus-visible:ring-2 focus-visible:ring-emerald-500"
//         >
//           <CheckCircle2 className="size-4" /> Ứng tuyển
//         </Button>
//         <Button
//           onClick={onToggleSave}
//           variant="outline"
//           className="h-11 gap-2 rounded-xl"
//           aria-pressed={saved}
//         >
//           {saved ? (
//             <BookmarkCheck className="size-4" />
//           ) : (
//             <Bookmark className="size-4" />
//           )}
//           {saved ? "Đã lưu" : "Lưu tin"}
//         </Button>
//       </div>
//     </section>
//   );
// }
//
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  BriefcaseBusiness,
  Bookmark,
  BookmarkCheck,
  Share2,
  DollarSign,
  Heart,
  CheckCircle2,
  Building2,
  Users,
  Briefcase,
  Phone,
  Mail,
  Globe,
  Star,
  Coffee,
  Stethoscope,
  Wallet,
  Lightbulb,
  MessageCircleQuestion,
  Clock3,
  BookOpenText,
  UserRoundCheck,
  Image as ImageIcon,
  ChevronRight,
  Target,
  Tag,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import {
  Bullets,
  BulletCheck,
  Pill,
  Fact,
  KRow,
  letters,
  RelatedJobItem,
  Section,
  SectionHeader,
  Timeline,
  Metric,
  FeatureCard,
  GradientTag,
} from "./UIJobDetailMain";

// ---- Types ----
export type JobMain = {
  title: string;
  salary: string;
  location: string;
  experience: string;
  type: string;
  deadline: string;
  tags?: string[];
  posted?: string;
  responsibilities?: string[];
  requirements?: string[];
  benefits?: string[];
  benefitsGroups?: { title: string; icon?: string; desc?: string }[];
  perks?: string[];
  level?: string;
  education?: string;
  headcount?: string;
  gender?: string;
  relatedCategories?: string[];
  skillsMust?: string[];
  skillsNice?: string[];
  areas?: string[];
  languages?: string[];
  shiftHours?: string;
  workDays?: string[];
  weeklyHours?: number;
  company?: {
    name: string;
    size?: string;
    industry?: string;
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
    verified?: boolean;
    about?: string;
    ratings?: {
      culture: number;
      benefits: number;
      worklife: number;
      overall: number;
    };
  };
};

export type GalleryItem = { id: number; src: string; alt?: string };

export default function JobDetailPageMain({
  job,
  gallery = [],
  saved = false,
  showSidebar = true,
  onToggleSave,
}: {
  job: JobMain;
  gallery?: GalleryItem[];
  saved?: boolean;
  showSidebar?: boolean;
  onToggleSave?: () => void;
}) {
  const [activeImg, setActiveImg] = useState<number | null>(null);
  const sections = useMemo(
    () =>
      [
        { id: "tong-quan", label: "Tổng quan" },
        { id: "mo-ta", label: "Mô tả" },
        { id: "yeu-cau", label: "Yêu cầu" },
        { id: "phuc-loi", label: "Phúc lợi" },
        { id: "quy-trinh", label: "Quy trình" },
        { id: "cong-ty", label: "Công ty" },
        { id: "faq", label: "FAQ" },
        { id: "goi-y", label: "Gợi ý" },
      ] as const,
    []
  );

  // Simple scrollspy
  const [current, setCurrent] = useState<string>(sections[0].id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis?.target?.id) setCurrent((vis.target as HTMLElement).id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.2, 0.4, 0.6] }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  const related = job.relatedCategories ?? [
    "Nhà hàng/Khách sạn/Du lịch",
    "Nhà hàng/Dịch vụ ăn uống",
    "Quản lý nhà hàng",
  ];
  const skillsMust = job.skillsMust ?? [
    "Quản Lý Nhà Hàng",
    "Hiểu Biết Về Ngành F&B",
    "Kinh Nghiệm Làm Việc Trong Nhà Hàng Khách Sạn",
    "Kỹ năng lãnh đạo đội nhóm",
  ];
  const skillsNice = job.skillsNice ?? [
    "Excel/BI cơ bản",
    "KPI/OKR",
    "Coaching",
  ];
  const areas = job.areas ?? [
    "Hồ Chí Minh",
    "Gò Vấp",
    "Tân Phú",
    "Bình Tân",
    "Quận 10",
  ];
  const languages = job.languages ?? ["Tiếng Việt", "Tiếng Anh (ưu tiên)"];

  return (
    <section className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-6 lg:col-span-8"
      >
        {/* Company details */}
        {job.company && (
          <Section
            id="cong-ty"
            header={
              <SectionHeader
                icon={Building2}
                title="Thông tin công ty"
                description="Tổng quan nhà tuyển dụng & kênh liên hệ"
                hue="emerald"
              />
            }
          >
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="space-y-3 lg:col-span-2">
                <div className="rounded-xl border bg-white p-4 ring-1 ring-neutral-200">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                    >
                      {job.company.verified ? "Tin xác thực" : "Đang cập nhật"}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-sky-50 text-sky-800 ring-1 ring-sky-200"
                    >
                      {job.company.industry ?? "Ngành nghề"}
                    </Badge>
                    {job.company.size && (
                      <Badge
                        variant="secondary"
                        className="bg-violet-50 text-violet-800 ring-1 ring-violet-200"
                      >
                        Quy mô: {job.company.size}
                      </Badge>
                    )}
                  </div>
                  {job.company.about && (
                    <p className="mt-3 text-sm text-neutral-700">
                      {job.company.about}
                    </p>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <KRow
                    icon={MapPin}
                    k="Địa điểm"
                    v={job.company.address || "—"}
                    hue="sky"
                  />
                  {job.company.phone && (
                    <KRow
                      icon={Phone}
                      k="Liên hệ"
                      v={job.company.phone}
                      hue="emerald"
                    />
                  )}
                  {job.company.email && (
                    <KRow
                      icon={Mail}
                      k="Email"
                      v={job.company.email}
                      hue="violet"
                    />
                  )}
                  {job.company.website && (
                    <KRow
                      icon={Globe}
                      k="Website"
                      v={
                        <Link
                          href={job.company.website}
                          className="text-sky-700 underline-offset-2 hover:underline"
                        >
                          Xem trang công ty
                        </Link>
                      }
                      hue="amber"
                    />
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border bg-white p-4 ring-1 ring-neutral-200">
                  <div className="mb-2 text-sm font-semibold text-neutral-900">
                    Đánh giá tổng quan
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <KRow
                      icon={Star}
                      k="Overall"
                      v={(job.company.ratings?.overall ?? 4.5) + "/5"}
                    />
                    <KRow
                      icon={Wallet}
                      k="Benefits"
                      v={(job.company.ratings?.benefits ?? 4.4) + "/5"}
                    />
                    <KRow
                      icon={Coffee}
                      k="Work-life"
                      v={(job.company.ratings?.worklife ?? 4.3) + "/5"}
                    />
                    <KRow
                      icon={MessageCircleQuestion}
                      k="Culture"
                      v={(job.company.ratings?.culture ?? 4.6) + "/5"}
                    />
                  </div>
                </div>
                <div className="rounded-xl border bg-white p-4 text-sm text-neutral-700 ring-1 ring-neutral-200">
                  Bản đồ:{" "}
                  <span className="text-neutral-500">(nhúng map ở đây)</span>
                </div>
              </div>
            </div>
          </Section>
        )}

        {/* Gallery */}
        {gallery.length > 0 && (
          <Section
            id="thu-vien"
            header={
              <SectionHeader
                icon={ImageIcon}
                title="Không gian làm việc"
                description="Hình ảnh văn hoá & cửa hàng"
                hue="violet"
              />
            }
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {gallery.slice(0, 3).map((img, i) => (
                <motion.button
                  key={img.id}
                  onClick={() => setActiveImg(img.id)}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.25 }}
                  className="group relative h-44 overflow-hidden rounded-2xl border bg-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 md:h-56"
                  aria-label={img.alt || "Ảnh"}
                >
                  <Image
                    fill
                    unoptimized
                    alt={img.alt || "Ảnh"}
                    src={img.src}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {i === 2 && gallery.length > 3 && (
                    <div className="absolute inset-0 flex items-end justify-end p-2">
                      <div className="rounded-xl bg-black/60 px-3 py-1 text-xs font-medium text-white">
                        +{gallery.length - 3} ảnh
                      </div>
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </Section>
        )}

        {/* Overview */}
        <Section
          id="tong-quan"
          header={
            <SectionHeader
              icon={Lightbulb}
              title={job.title || "Vị trí tuyển dụng"}
              description="Vai trò, phạm vi, KPI chính và điều kiện làm việc."
              hue="sky"
            />
          }
        >
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Fact
              icon={DollarSign}
              label="Mức lương"
              value={job.salary}
              hint="Gross/Net theo thoả thuận"
            />
            <Fact
              icon={MapPin}
              label="Địa điểm"
              value={job.location}
              hint={areas.join(", ")}
            />
            <Fact
              icon={BriefcaseBusiness}
              label="Kinh nghiệm"
              value={job.experience}
            />
            <Fact
              icon={Briefcase}
              label="Hình thức"
              value={job.type}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {(job.relatedCategories ?? related).map((t, i) => (
              <Pill
                key={i}
                hue={(i % 2 ? "emerald" : "violet") as any}
              >
                <Tag className="size-3" /> {t}
              </Pill>
            ))}
            <Pill hue="amber">
              <Tag className="size-3" />
              <span className="ml-1">Hạn nộp: {job.deadline}</span>
            </Pill>
            {job.posted && (
              <Pill hue="rose">
                <Tag className="size-3" />
                <span className="ml-1">Đăng: {job.posted}</span>
              </Pill>
            )}
          </div>

          {job.tags && job.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {job.tags.map((tg, i) => (
                <GradientTag
                  key={i}
                  index={i}
                >
                  {tg}
                </GradientTag>
              ))}
            </div>
          )}
        </Section>

        {/* Description */}
        <Section
          id="mo-ta"
          header={
            <SectionHeader
              icon={BookOpenText}
              title="Mô tả công việc"
              description="Nhiệm vụ chính & tác động mong đợi"
              hue="violet"
            />
          }
        >
          <Bullets
            items={
              job.responsibilities ?? [
                "Quản lý vận hành ca, điều phối nhân sự, đảm bảo chuẩn dịch vụ.",
                "Huấn luyện & đánh giá hiệu suất đội nhóm định kỳ.",
                "Phối hợp Marketing tại điểm bán, tối ưu doanh thu.",
                "Theo dõi KPI/chi phí, tối ưu P&L cửa hàng.",
              ]
            }
          />
        </Section>

        {/* Requirements */}
        <Section
          id="yeu-cau"
          header={
            <SectionHeader
              icon={UserRoundCheck}
              title="Yêu cầu ứng viên"
              description="Điều kiện tối thiểu & ưu tiên"
              hue="emerald"
            />
          }
        >
          <div className="grid gap-6 md:grid-cols-2">
            <FeatureCard
              icon={Target}
              title="Bắt buộc"
            >
              <ul
                className="grid gap-2"
                role="list"
              >
                {(job.requirements ?? []).map((t, i) => (
                  <BulletCheck key={i}>{t}</BulletCheck>
                ))}
                {job.education && (
                  <BulletCheck>Học vấn: {job.education}</BulletCheck>
                )}
              </ul>
            </FeatureCard>
            <FeatureCard
              icon={Star}
              title="Ưu tiên"
            >
              <Bullets items={skillsNice} />
            </FeatureCard>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric
              label="Ca làm"
              value={job.shiftHours ?? "—"}
              sub={job.workDays?.join(" / ") ?? undefined}
              icon={<Clock3 className="size-4" />}
            />
            {job.weeklyHours && (
              <Metric
                label="Giờ/tuần"
                value={`${job.weeklyHours}h`}
                icon={<Clock3 className="size-4" />}
              />
            )}
            {job.headcount && (
              <Metric
                label="Tuyển"
                value={job.headcount}
                sub="ứng viên"
                icon={<Users className="size-4" />}
              />
            )}
            {job.company?.size && (
              <Metric
                label="Team size"
                value={job.company.size}
                icon={<Users className="size-4" />}
              />
            )}
            {job.level && (
              <Metric
                label="Báo cáo"
                value={job.level}
                icon={<Briefcase className="size-4" />}
              />
            )}
          </div>
        </Section>

        {/* Benefits */}
        <Section
          id="phuc-loi"
          header={
            <SectionHeader
              icon={Wallet}
              title="Quyền lợi / Phúc lợi"
              description="Tài chính, bảo hiểm, học tập, lối sống"
              hue="amber"
            />
          }
        >
          <div className="grid gap-4 md:grid-cols-2">
            {(job.benefitsGroups ?? []).map((g, idx) => {
              const IconEl =
                g.icon === "Wallet"
                  ? Wallet
                  : g.icon === "Heart"
                    ? Heart
                    : g.icon === "Stethoscope"
                      ? Stethoscope
                      : g.icon === "BookOpenText"
                        ? BookOpenText
                        : g.icon === "Coffee"
                          ? Coffee
                          : Wallet;
              return (
                <FeatureCard
                  key={idx}
                  icon={IconEl}
                  title={g.title}
                  desc={g.desc}
                >
                  <ul
                    className="grid gap-2"
                    role="list"
                  >
                    {g.desc && <BulletCheck>{g.desc}</BulletCheck>}
                  </ul>
                </FeatureCard>
              );
            })}
            {!job.benefitsGroups && (
              <FeatureCard
                icon={Wallet}
                title="Tài chính"
                desc={job.salary}
              >
                <ul
                  className="grid gap-2"
                  role="list"
                >
                  <BulletCheck>Lương cơ bản: {job.salary}</BulletCheck>
                </ul>
              </FeatureCard>
            )}
          </div>
        </Section>

        {/* Process */}
        <Section
          id="quy-trinh"
          header={
            <SectionHeader
              icon={ChevronRight}
              title="Quy trình tuyển dụng"
              description="Từ nộp hồ sơ đến nhận việc"
              hue="sky"
            />
          }
        >
          <Timeline
            steps={[
              {
                title: "Nộp CV",
                desc: "Qua ứng dụng/website hoặc tại chi nhánh.",
                hint: "Chuẩn PDF/DOCX",
              },
              {
                title: "Phỏng vấn HR",
                desc: "Trao đổi văn hoá, kinh nghiệm 20–30 phút.",
              },
              {
                title: "Phỏng vấn Quản lý",
                desc: "Bài tập tình huống, đánh giá ca thực tế.",
              },
              {
                title: "Thử việc",
                desc: "2 tuần – 1 tháng, đánh giá KPI & phù hợp.",
              },
              { title: "Nhận việc", desc: "Ký HĐLĐ & Onboarding 3–5 ngày." },
            ]}
          />
          <div className="mt-4 rounded-xl border bg-sky-50 p-4 text-sm text-sky-900 ring-1 ring-sky-200">
            Mẹo: Mang theo CMND/CCCD bản gốc khi phỏng vấn để đối chiếu.
          </div>
        </Section>

        {/* FAQ */}
        <Section
          id="faq"
          header={
            <SectionHeader
              icon={MessageCircleQuestion}
              title="Câu hỏi thường gặp"
              description="Thông tin nhanh cho ứng viên"
              hue="violet"
            />
          }
        >
          <Accordion
            type="single"
            collapsible
            className="w-full"
          >
            {[
              {
                q: "Có yêu cầu đồng phục không?",
                a: "Có, công ty cấp phát miễn phí theo size của bạn.",
              },
              {
                q: "Lịch làm có xoay ca?",
                a: "Có, xếp lịch theo tuần, ưu tiên cân bằng cuối tuần/ban đêm.",
              },
              {
                q: "Thử việc hưởng 100% lương?",
                a: "Từ 85–100% tuỳ cấp bậc, có thưởng KPI nếu hoàn thành sớm.",
              },
              {
                q: "Có hỗ trợ gửi xe?",
                a: "Có, hỗ trợ toàn phần tại điểm làm việc.",
              },
            ].map((i, n) => (
              <AccordionItem
                key={n}
                value={`faq-${n}`}
              >
                <AccordionTrigger className="text-left">{i.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-neutral-700">
                  {i.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>

        {/* Related jobs */}
        <Section
          id="goi-y"
          header={
            <SectionHeader
              icon={Lightbulb}
              title="Gợi ý việc làm tương tự"
              description="Tham khảo thêm theo khu vực & mức lương"
              hue="rose"
            />
          }
        >
          <Card>
            <CardContent className="space-y-3 pt-4">
              <RelatedJobItem
                title="Quản Lý Nhà Hàng (Restaurant Manager)"
                company="N.A.L Company"
                location="Hồ Chí Minh"
                salary="Thoả thuận"
              />
              <Separator />
              <RelatedJobItem
                title="Giám sát F&B"
                company="Hệ thống BBQ Panda"
                location="Gò Vấp"
                salary="18–22 triệu"
              />
              <Separator />
              <RelatedJobItem
                title="Assistant Restaurant Manager"
                company="Brand X"
                location="Tân Phú"
                salary="Thoả thuận"
              />
              <div className="pt-2">
                <Button
                  variant="secondary"
                  className="w-full"
                >
                  Xem thêm
                </Button>
              </div>
            </CardContent>
          </Card>
        </Section>
      </motion.div>

      {/* RIGHT SIDEBAR */}
      {showSidebar && (
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="space-y-6 lg:sticky lg:top-20 lg:col-span-4"
          aria-label="Điều hướng & khuyến mãi"
        >
          {/* Sticky TOC */}
          <Card className="border bg-white ring-1 ring-black/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Mục lục nhanh</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ring-1 ${
                    current === s.id
                      ? "bg-sky-50 text-sky-900 ring-sky-200"
                      : "bg-white text-neutral-700 ring-neutral-200 hover:bg-neutral-50"
                  }`}
                  aria-current={current === s.id ? "true" : undefined}
                >
                  <span className="inline-flex items-center gap-2">
                    <ChevronRight className="size-4" />
                    {s.label}
                  </span>
                  <ChevronRight className="size-4" />
                </a>
              ))}
            </CardContent>
          </Card>

          {/* SAVE / SHARE */}
          <Card className="overflow-hidden border bg-white ring-1 ring-black/5">
            <div className="h-1 w-full bg-gradient-to-r from-emerald-600 via-sky-600 to-rose-600" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Tin tuyển dụng</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={onToggleSave}
                  aria-pressed={saved}
                  aria-label={saved ? "Bỏ lưu tin" : "Lưu tin"}
                >
                  {saved ? (
                    <BookmarkCheck className="size-4" />
                  ) : (
                    <Bookmark className="size-4" />
                  )}
                  {saved ? "Đã lưu" : "Lưu tin"}
                </Button>
                <Button
                  variant="secondary"
                  className="gap-2"
                  aria-label="Chia sẻ"
                >
                  <Share2 className="size-4" /> Chia sẻ
                </Button>
              </div>
              <div className="rounded-lg bg-neutral-50 p-3 text-sm text-neutral-700">
                Hạn nộp hồ sơ: <b>{job.deadline}</b>
              </div>
            </CardContent>
          </Card>

          {/* PROMO CARD — thay cho Apply */}
          <Card className="overflow-hidden border bg-white shadow-xl ring-1 ring-black/5">
            <div className="h-2 w-full bg-gradient-to-r from-fuchsia-600 via-rose-600 to-amber-500" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Ưu đãi cho ứng viên</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative h-28 w-full overflow-hidden rounded-xl bg-gradient-to-br from-amber-100 to-rose-100">
                <Image
                  src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1600&auto=format&fit=crop"
                  alt="Ưu đãi học tập"
                  fill
                  unoptimized
                  className="object-cover opacity-90"
                />
              </div>
              <ul className="grid gap-2 text-sm text-neutral-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-[2px] size-4 text-emerald-600" />
                  <span>
                    Voucher khóa học kỹ năng nghề trị giá <b>1.000.000đ</b>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-[2px] size-4 text-emerald-600" />
                  <span>Miễn phí tạo CV chuyên nghiệp với 50+ mẫu</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-[2px] size-4 text-emerald-600" />
                  <span>
                    Tham gia cộng đồng luyện phỏng vấn cùng chuyên gia
                  </span>
                </li>
              </ul>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="https://example.com/promo/courses"
                  target="_blank"
                  className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                  Nhận ưu đãi
                </Link>
                <Link
                  href="https://example.com/cv-builder"
                  target="_blank"
                  className="inline-flex items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium hover:bg-neutral-50"
                >
                  Tạo CV nhanh
                </Link>
              </div>
              <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900 ring-1 ring-amber-200">
                *Áp dụng cho người dùng mới, chi tiết theo điều khoản chương
                trình.
              </div>
            </CardContent>
          </Card>

          {/* Company compact */}
          {job.company && (
            <Card className="border bg-white ring-1 ring-black/5">
              <div className="h-1 w-full bg-gradient-to-r from-emerald-600 via-sky-600 to-rose-600" />
              <CardHeader className="flex items-start gap-3">
                <div className="grid size-12 place-items-center rounded-lg bg-gradient-to-br from-sky-600 to-emerald-600 text-white shadow">
                  <span className="text-sm font-semibold">
                    {letters(job.company.name)}
                  </span>
                </div>
                <div className="min-w-0">
                  <CardTitle className="line-clamp-2 text-base font-semibold text-neutral-900">
                    {job.company.name}
                  </CardTitle>
                  <div className="mt-1 flex items-center gap-2 text-xs text-neutral-600">
                    <Building2 className="size-4 text-emerald-600" /> Nhà tuyển
                    dụng uy tín
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-neutral-800">
                {job.company.size && (
                  <KRow
                    icon={Users}
                    k="Quy mô"
                    v={job.company.size}
                  />
                )}
                {job.company.industry && (
                  <KRow
                    icon={Briefcase}
                    k="Lĩnh vực"
                    v={job.company.industry}
                  />
                )}
                {job.company.address && (
                  <KRow
                    icon={MapPin}
                    k="Địa điểm"
                    v={job.company.address}
                  />
                )}
                {job.company.phone && (
                  <KRow
                    icon={Phone}
                    k="Liên hệ"
                    v={job.company.phone}
                  />
                )}
                {job.company.email && (
                  <KRow
                    icon={Mail}
                    k="Email"
                    v={job.company.email}
                  />
                )}
                {job.company.website && (
                  <div className="pt-1">
                    <Link
                      href={job.company.website}
                      className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-800"
                    >
                      <Globe className="size-4" /> Xem trang công ty
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </motion.aside>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {activeImg && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImg(null)}
            aria-modal
            role="dialog"
            aria-label="Xem ảnh"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="absolute left-1/2 top-1/2 w-[92vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border bg-white shadow-2xl"
            >
              <div className="relative h-[62vh] w-full">
                <Image
                  fill
                  unoptimized
                  alt={gallery.find((g) => g.id === activeImg)?.alt || "Ảnh"}
                  src={
                    gallery.find((g) => g.id === activeImg)?.src ||
                    gallery[0].src
                  }
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile bottom bar — không còn nút Apply, chỉ lưu/chia sẻ */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-white/90 p-3 backdrop-blur md:hidden">
        <Button
          onClick={onToggleSave}
          variant="outline"
          className="h-11 gap-2 rounded-xl"
          aria-pressed={saved}
        >
          {saved ? (
            <BookmarkCheck className="size-4" />
          ) : (
            <Bookmark className="size-4" />
          )}
          {saved ? "Đã lưu" : "Lưu tin"}
        </Button>
        <Button
          variant="secondary"
          className="h-11 gap-2 rounded-xl"
        >
          <Share2 className="size-4" /> Chia sẻ
        </Button>
      </div>
    </section>
  );
}
