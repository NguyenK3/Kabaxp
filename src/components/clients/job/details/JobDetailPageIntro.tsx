// "use client";
//
// import React from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "motion/react";
// import {
//   MapPin,
//   BriefcaseBusiness,
//   Clock,
//   Bookmark,
//   BookmarkCheck,
//   Share2,
//   Building2,
//   Users,
//   Star,
//   ShieldCheck,
//   Flame,
//   Eye,
//   UserRound,
//   CalendarCheck2,
//   Target,
//   CheckCircle2,
//   Tag,
//   Sparkles,
//   ChevronRight,
//   Home,
// } from "lucide-react";
//
// // shadcn/ui
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   EmBadge,
//   formatNumber,
//   GhostIconBtn,
//   GradientTag,
//   Highlight,
//   HotBadge,
//   letters,
//   MetaPill,
//   QuickNav,
//   Stat,
// } from "@/components/clients/job/details/ỤUIJobDetailIntro";
//
// /*
//   JobDetailPageIntro.tsx — redesign v3
//   🎯 Yêu cầu người dùng: "phức tạp và chi tiết", palette tươi sáng
//   nhưng vẫn tối giản ở bề mặt sử dụng.
//
//   CÁC NÂNG CẤP CHÍNH
//   - AuroraBackdrop: lớp nền sáng đa tầng (gradient, conic, blob) + motion subtle
//   - Hairline gradient 2 lớp + nhấn góc card (bevel) rất mảnh
//   - Hệ thống token màu (toneMap) giữ consistency, vẫn trung tính cho nội dung
//   - Micro‑interaction: hover ring/tilt nhẹ, focus ring rõ ràng, shadow thấp
//   - Dock CTA dính cạnh dưới (mobile) và thanh Quickbar nổi (desktop)
//   - QuickNav pills hai sắc độ (sky/emerald), tags gradient nhiều tông
//   - Giữ prop API cũ để drop‑in replacement
// */
//
// export type JobIntro = {
//   title: string;
//   location: string;
//   experience: string;
//   deadline: string;
//   breadcrumb?: { label: string; href?: string }[];
//   company?: {
//     name: string;
//     logo?: string;
//     size?: string;
//     rating?: number; // 0..5
//     verified?: boolean;
//   };
//   stats?: {
//     views?: number;
//     applicants?: number;
//     shortlisted?: number;
//   };
//   tags?: string[];
// };
//
// export default function JobDetailPageIntro({
//   job,
//   saved = false,
//   onToggleSave,
//   onApply,
// }: {
//   job: JobIntro;
//   saved?: boolean;
//   onToggleSave?: () => void;
//   onApply?: () => void;
// }) {
//   const breadcrumb = job.breadcrumb ?? [
//     { label: "Trang chủ", href: "/" },
//     { label: "Việc làm", href: "/jobs" },
//     { label: job.title },
//   ];
//
//   return (
//     <div className="relative">
//       <Card className="group overflow-hidden border border-transparent bg-white/95 shadow-xl ring-1 ring-black/5 backdrop-blur">
//         {/* Hairline gradient (double) */}
//         <div className="relative h-1 w-full">
//           <div className="absolute inset-0 bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-400" />
//           <div className="absolute inset-0 bg-[conic-gradient(at_10%_50%,rgba(14,165,233,.6),transparent_30%,rgba(16,185,129,.6),transparent)] opacity-60 mix-blend-overlay" />
//         </div>
//
//         {/* Header */}
//         <CardHeader className="flex flex-col gap-5 md:flex-row md:items-start md:gap-6">
//           {/* Logo */}
//           <motion.div
//             whileHover={{ rotate: 1.5, scale: 1.02 }}
//             transition={{ type: "spring", stiffness: 250, damping: 18 }}
//             className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-400 text-white shadow-lg ring-1 ring-sky-300/50"
//           >
//             {job.company?.logo ? (
//               <Image
//                 src={job.company.logo}
//                 alt={job.company.name}
//                 width={64}
//                 height={64}
//                 className="h-full w-full object-cover"
//               />
//             ) : (
//               <span className="text-lg font-bold drop-shadow-sm">
//                 {letters(job.company?.name ?? "JOB")}
//               </span>
//             )}
//           </motion.div>
//
//           {/* Title + meta */}
//           <div className="min-w-0 flex-1">
//             <CardTitle className="text-balance text-2xl font-semibold leading-snug text-neutral-900 md:text-3xl">
//               <span className="bg-gradient-to-r from-sky-700 to-emerald-700 bg-clip-text text-transparent">
//                 {job.title}
//               </span>
//             </CardTitle>
//
//             <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
//               <MetaPill
//                 icon={MapPin}
//                 label={job.location}
//                 tone="sky"
//               />
//               <MetaPill
//                 icon={BriefcaseBusiness}
//                 label={job.experience}
//                 tone="emerald"
//               />
//               <MetaPill
//                 icon={Clock}
//                 label={`Hạn ${job.deadline}`}
//                 tone="amber"
//               />
//               {job.company?.verified && (
//                 <EmBadge>
//                   <ShieldCheck className="mr-1 h-4 w-4" /> Đã xác thực
//                 </EmBadge>
//               )}
//               <HotBadge>
//                 <Flame className="mr-1 h-4 w-4" /> Tuyển gấp
//               </HotBadge>
//             </div>
//           </div>
//
//           {/* Actions */}
//           <div className="flex shrink-0 items-center gap-2">
//             <Button
//               onClick={onApply}
//               className="h-11 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 px-5 text-white shadow hover:from-sky-700 hover:to-emerald-700 focus-visible:ring-2 focus-visible:ring-sky-400"
//             >
//               Ứng tuyển ngay
//             </Button>
//             <Button
//               variant="outline"
//               className="h-11 rounded-xl border-sky-500/50 px-4 text-sky-700 hover:bg-sky-50"
//               onClick={onToggleSave}
//               aria-pressed={saved}
//               aria-label={saved ? "Bỏ lưu tin" : "Lưu tin"}
//             >
//               {saved ? (
//                 <span className="inline-flex items-center gap-2">
//                   <BookmarkCheck className="h-5 w-5" /> Đã lưu
//                 </span>
//               ) : (
//                 <span className="inline-flex items-center gap-2">
//                   <Bookmark className="h-5 w-5" /> Lưu tin
//                 </span>
//               )}
//             </Button>
//             <GhostIconBtn label="Chia sẻ">
//               <Share2 className="h-5 w-5" />
//             </GhostIconBtn>
//           </div>
//         </CardHeader>
//
//         <CardContent className="space-y-6">
//           {/* Company strip */}
//           {job.company && (
//             <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-white/90 p-3 ring-1 ring-sky-200">
//               <div className="flex items-center gap-2 text-sm text-neutral-700">
//                 <Building2 className="h-4 w-4 text-emerald-600" />
//                 <span className="font-medium text-neutral-900">
//                   {job.company.name}
//                 </span>
//               </div>
//               {job.company.size && (
//                 <div className="flex items-center gap-1 text-sm text-neutral-600">
//                   <Users className="h-4 w-4" /> {job.company.size}
//                 </div>
//               )}
//               {typeof job.company.rating === "number" && (
//                 <div className="ml-auto flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs text-amber-800 ring-1 ring-amber-200">
//                   <Star className="h-4 w-4" />{" "}
//                   <b>{job.company.rating.toFixed(1)}</b> / 5
//                 </div>
//               )}
//             </div>
//           )}
//
//           {/* Stats */}
//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
//             <Stat
//               icon={Eye}
//               label="Lượt xem"
//               value={formatNumber(job.stats?.views ?? 0)}
//               tone="sky"
//             />
//             <Stat
//               icon={UserRound}
//               label="Ứng viên"
//               value={formatNumber(job.stats?.applicants ?? 0)}
//               tone="emerald"
//             />
//             <Stat
//               icon={CheckCircle2}
//               label="Shortlist"
//               value={formatNumber(job.stats?.shortlisted ?? 0)}
//               tone="violet"
//             />
//             <Stat
//               icon={CalendarCheck2}
//               label="Hạn nộp"
//               value={job.deadline}
//               tone="amber"
//             />
//           </div>
//           {/* Quick Nav */}
//           <QuickNav
//             items={[
//               { href: "#overview", label: "Tổng quan" },
//               { href: "#benefits", label: "Thu nhập" },
//               { href: "#schedule", label: "Lịch làm" },
//               { href: "#requirements", label: "Yêu cầu" },
//               { href: "#process", label: "Quy trình" },
//               { href: "#faq", label: "FAQ" },
//             ]}
//           />
//
//           {/* Tags */}
//           {job.tags && job.tags.length > 0 && (
//             <div className="flex flex-wrap gap-2 pt-1">
//               {job.tags.map((t, i) => (
//                 <GradientTag
//                   key={t}
//                   index={i}
//                 >
//                   {t}
//                 </GradientTag>
//               ))}
//             </div>
//           )}
//         </CardContent>
//       </Card>
//
//       {/* Mobile Dock CTA */}
//       <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-white/80 p-3 backdrop-blur md:hidden">
//         <div className="mx-auto flex max-w-3xl items-center gap-3">
//           <Button
//             onClick={onToggleSave}
//             variant="outline"
//             className="h-11 flex-1 rounded-xl border-sky-500/50 text-sky-700"
//           >
//             {saved ? (
//               <span className="inline-flex items-center gap-2">
//                 <BookmarkCheck className="h-5 w-5" /> Đã lưu
//               </span>
//             ) : (
//               <span className="inline-flex items-center gap-2">
//                 <Bookmark className="h-5 w-5" /> Lưu tin
//               </span>
//             )}
//           </Button>
//           <Button
//             onClick={onApply}
//             className="h-11 flex-1 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white"
//           >
//             Ứng tuyển ngay
//           </Button>
//         </div>
//       </div>
//
//       {/* Breadcrumb */}
//       <nav
//         aria-label="Breadcrumb"
//         className="mt-3"
//       >
//         <div className="relative rounded-2xl bg-white/80 px-3 py-2 shadow-sm ring-1 ring-inset ring-sky-200/70 backdrop-blur">
//           <ol className="relative z-[1] flex items-center gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//             {breadcrumb.map((b, i) => {
//               const isLast = i === breadcrumb.length - 1;
//               const Content = (
//                 <span
//                   className={`inline-flex max-w-[18ch] items-center gap-2 truncate rounded-lg px-2 py-1 text-sm ${
//                     isLast
//                       ? "bg-gradient-to-r from-sky-100/70 to-emerald-100/70 text-neutral-900 ring-1 ring-inset ring-sky-200"
//                       : "text-neutral-700 hover:bg-sky-50 hover:text-neutral-900"
//                   }`}
//                 >
//                   {i === 0 && (
//                     <Home className="h-4 w-4 shrink-0 text-sky-600" />
//                   )}
//                   <span className="truncate">{b.label}</span>
//                 </span>
//               );
//
//               return (
//                 <li
//                   key={`${b.label}-${i}`}
//                   className="flex items-center"
//                 >
//                   {!isLast && b.href ? (
//                     <Link
//                       href={b.href}
//                       className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
//                     >
//                       {Content}
//                     </Link>
//                   ) : (
//                     Content
//                   )}
//                   {!isLast && (
//                     <ChevronRight className="mx-1 h-4 w-4 shrink-0 text-sky-400/80" />
//                   )}
//                 </li>
//               );
//             })}
//           </ol>
//         </div>
//       </nav>
//     </div>
//   );
// }

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  Bookmark,
  BookmarkCheck,
  Share2,
  Building2,
  Users,
  Star,
  ShieldCheck,
  Flame,
  Eye,
  UserRound,
  CalendarCheck2,
  CheckCircle2,
  ChevronRight,
  Home,
} from "lucide-react";

// shadcn/ui
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  EmBadge,
  formatNumber,
  GhostIconBtn,
  GradientTag,
  Highlight,
  HotBadge,
  letters,
  MetaPill,
  QuickNav,
  Stat,
} from "@/components/clients/job/details/UIJobDetailIntro";

/*
  JobDetailPageIntro.tsx — redesign v3
  🎯 Yêu cầu người dùng: "phức tạp và chi tiết", palette tươi sáng
  nhưng vẫn tối giản ở bề mặt sử dụng.

  CÁC NÂNG CẤP CHÍNH
  - AuroraBackdrop: lớp nền sáng đa tầng (gradient, conic, blob) + motion subtle
  - Hairline gradient 2 lớp + nhấn góc card (bevel) rất mảnh
  - Hệ thống token màu (toneMap) giữ consistency, vẫn trung tính cho nội dung
  - Micro‑interaction: hover ring/tilt nhẹ, focus ring rõ ràng, shadow thấp
  - Dock CTA dính cạnh dưới (mobile) và thanh Quickbar nổi (desktop)
  - QuickNav pills hai sắc độ (sky/emerald), tags gradient nhiều tông
  - Giữ prop API cũ để drop‑in replacement
*/

export type JobIntro = {
  title: string;
  location: string;
  experience: string;
  deadline: string;
  urgent?: boolean;
  breadcrumb?: { label: string; href?: string }[];
  company?: {
    name: string;
    logo?: string;
    size?: string;
    rating?: number; // 0..5
    verified?: boolean;
  };
  stats?: {
    views?: number;
    applicants?: number;
    shortlisted?: number;
  };
  tags?: string[];
};

export default function JobDetailPageIntro({
  job,
  saved = false,
  onToggleSave,
  onApply,
}: {
  job: JobIntro;
  saved?: boolean;
  onToggleSave?: () => void;
  onApply?: () => void;
}) {
  const breadcrumb = job.breadcrumb ?? [
    { label: "Trang chủ", href: "/" },
    { label: "Việc làm", href: "/jobs" },
    { label: job.title },
  ];

  return (
    <div className="relative">
      <Card className="group overflow-hidden border border-transparent bg-white/95 shadow-xl ring-1 ring-black/5 backdrop-blur">
        {/* Hairline gradient (double) */}
        <div className="relative h-1 w-full">
          <div className="absolute inset-0 bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-400" />
          <div className="absolute inset-0 bg-[conic-gradient(at_10%_50%,rgba(14,165,233,.6),transparent_30%,rgba(16,185,129,.6),transparent)] opacity-60 mix-blend-overlay" />
        </div>

        {/* Header */}
        <CardHeader className="flex flex-col gap-5 md:flex-row md:items-start md:gap-6">
          {/* Logo */}
          <motion.div
            whileHover={{ rotate: 1.5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 250, damping: 18 }}
            className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-400 text-white shadow-lg ring-1 ring-sky-300/50"
          >
            {job.company?.logo ? (
              <Image
                src={job.company.logo}
                alt={job.company.name}
                width={64}
                height={64}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-lg font-bold drop-shadow-sm">
                {letters(job.company?.name ?? "JOB")}
              </span>
            )}
          </motion.div>

          {/* Title + meta */}
          <div className="min-w-0 flex-1">
            <CardTitle className="text-balance text-2xl font-semibold leading-snug text-neutral-900 md:text-3xl">
              <span className="bg-gradient-to-r from-sky-700 to-emerald-700 bg-clip-text text-transparent">
                {job.title}
              </span>
            </CardTitle>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <MetaPill
                icon={MapPin}
                label={job.location}
                tone="sky"
              />
              <MetaPill
                icon={BriefcaseBusiness}
                label={job.experience}
                tone="emerald"
              />
              <MetaPill
                icon={Clock}
                label={`Hạn ${job.deadline}`}
                tone="amber"
              />
              {job.company?.verified && (
                <EmBadge>
                  <ShieldCheck className="mr-1 h-4 w-4" /> Đã xác thực
                </EmBadge>
              )}
              {job.urgent && (
                <HotBadge>
                  <Flame className="mr-1 h-4 w-4" /> Tuyển gấp
                </HotBadge>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <Button
              onClick={onApply}
              className="h-11 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 px-5 text-white shadow hover:from-sky-700 hover:to-emerald-700 focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Ứng tuyển ngay
            </Button>
            <Button
              variant="outline"
              className="h-11 rounded-xl border-sky-500/50 px-4 text-sky-700 hover:bg-sky-50"
              onClick={onToggleSave}
              aria-pressed={saved}
              aria-label={saved ? "Bỏ lưu tin" : "Lưu tin"}
            >
              {saved ? (
                <span className="inline-flex items-center gap-2">
                  <BookmarkCheck className="h-5 w-5" /> Đã lưu
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Bookmark className="h-5 w-5" /> Lưu tin
                </span>
              )}
            </Button>
            <GhostIconBtn label="Chia sẻ">
              <Share2 className="h-5 w-5" />
            </GhostIconBtn>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Company strip */}
          {job.company && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-white/90 p-3 ring-1 ring-sky-200">
              <div className="flex items-center gap-2 text-sm text-neutral-700">
                <Building2 className="h-4 w-4 text-emerald-600" />
                <span className="font-medium text-neutral-900">
                  {job.company.name}
                </span>
              </div>
              {job.company.size && (
                <div className="flex items-center gap-1 text-sm text-neutral-600">
                  <Users className="h-4 w-4" /> {job.company.size}
                </div>
              )}
              {typeof job.company.rating === "number" && (
                <div className="ml-auto flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs text-amber-800 ring-1 ring-amber-200">
                  <Star className="h-4 w-4" />{" "}
                  <b>{job.company.rating.toFixed(1)}</b> / 5
                </div>
              )}
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat
              icon={Eye}
              label="Lượt xem"
              value={formatNumber(job.stats?.views ?? 0)}
              tone="sky"
            />
            <Stat
              icon={UserRound}
              label="Ứng viên"
              value={formatNumber(job.stats?.applicants ?? 0)}
              tone="emerald"
            />
            <Stat
              icon={CheckCircle2}
              label="Shortlist"
              value={formatNumber(job.stats?.shortlisted ?? 0)}
              tone="violet"
            />
            <Stat
              icon={CalendarCheck2}
              label="Hạn nộp"
              value={job.deadline}
              tone="amber"
            />
          </div>
          {/* Quick Nav */}
          <QuickNav
            items={[
              { href: "#overview", label: "Tổng quan" },
              { href: "#benefits", label: "Thu nhập" },
              { href: "#schedule", label: "Lịch làm" },
              { href: "#requirements", label: "Yêu cầu" },
              { href: "#process", label: "Quy trình" },
              { href: "#faq", label: "FAQ" },
            ]}
          />

          {/* Tags */}
          {job.tags && job.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {job.tags.map((t, i) => (
                <GradientTag
                  key={t}
                  index={i}
                >
                  {t}
                </GradientTag>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Mobile Dock CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-white/80 p-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Button
            onClick={onToggleSave}
            variant="outline"
            className="h-11 flex-1 rounded-xl border-sky-500/50 text-sky-700"
          >
            {saved ? (
              <span className="inline-flex items-center gap-2">
                <BookmarkCheck className="h-5 w-5" /> Đã lưu
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Bookmark className="h-5 w-5" /> Lưu tin
              </span>
            )}
          </Button>
          <Button
            onClick={onApply}
            className="h-11 flex-1 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white"
          >
            Ứng tuyển ngay
          </Button>
        </div>
      </div>

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mt-3"
      >
        <div className="relative rounded-2xl bg-white/80 px-3 py-2 shadow-sm ring-1 ring-inset ring-sky-200/70 backdrop-blur">
          <ol className="relative z-[1] flex items-center gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {breadcrumb.map((b, i) => {
              const isLast = i === breadcrumb.length - 1;
              const Content = (
                <span
                  className={`inline-flex max-w-[18ch] items-center gap-2 truncate rounded-lg px-2 py-1 text-sm ${
                    isLast
                      ? "bg-gradient-to-r from-sky-100/70 to-emerald-100/70 text-neutral-900 ring-1 ring-inset ring-sky-200"
                      : "text-neutral-700 hover:bg-sky-50 hover:text-neutral-900"
                  }`}
                >
                  {i === 0 && (
                    <Home className="h-4 w-4 shrink-0 text-sky-600" />
                  )}
                  <span className="truncate">{b.label}</span>
                </span>
              );

              return (
                <li
                  key={`${b.label}-${i}`}
                  className="flex items-center"
                >
                  {!isLast && b.href ? (
                    <Link
                      href={b.href}
                      className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      {Content}
                    </Link>
                  ) : (
                    Content
                  )}
                  {!isLast && (
                    <ChevronRight className="mx-1 h-4 w-4 shrink-0 text-sky-400/80" />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </div>
  );
}
