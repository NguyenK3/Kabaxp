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
    id: number;
    name: string;
    logo?: string;
    size?: string;
    industry?: string;
    locations?: string[];
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
    verified?: boolean;
    about?: string;
    images?: string[];
    rating?: number;
  };
};

export type GalleryItem = { id: number; src: string; alt?: string };

// JobDetailPageMain.tsx

type AiRecItem = {
  jobPostId: number;
  score: number;
  reasons: string[];
  matchedSignals: string[];
  jobPost: {
    id: number;
    postedDate: string;
    company?: { id: number; name: string; logoCompany?: string | null } | null;
    jobDescription?: {
      job?: {
        nameJob?: string | null;
        summaryJob?: string | null;
        salaryFrom?: number | null;
        salaryTo?: number | null;
        currency?: string | null;
      } | null;
    } | null;
  } | null;
};

function formatSalary(
  from?: number | null,
  to?: number | null,
  currency?: string | null
) {
  if (!from && !to) return "Thoả thuận";
  const fmt = (v: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: (currency || "VND") as any,
      maximumFractionDigits: 0,
    }).format(v);
  if (from && to) return `${fmt(from)} – ${fmt(to)}`;
  if (from) return `Từ ${fmt(from)}`;
  return `Đến ${fmt(to as number)}`;
}

export default function JobDetailPageMain({
  job,
  gallery = [],
  saved = false,
  showSidebar = true,
  onToggleSave,
  aiRecs,
  aiLoading,
}: {
  job: JobMain;
  gallery?: GalleryItem[];
  saved?: boolean;
  showSidebar?: boolean;
  onToggleSave?: () => void;
  aiRecs?: AiRecItem[] | null;
  aiLoading?: boolean;
}) {
  const [activeImg, setActiveImg] = useState<number | null>(null);
  const [visibleRecCount, setVisibleRecCount] = useState(4);

  // Mỗi lần nhận danh sách gợi ý mới thì reset lại số lượng hiển thị
  useEffect(() => {
    if (aiRecs && aiRecs.length > 0) {
      setVisibleRecCount(Math.min(4, aiRecs.length));
    }
  }, [aiRecs]);

  const sections = useMemo(
    () =>
      [
        { id: "tong-quan", label: "Tổng quan" },
        { id: "mo-ta", label: "Mô tả" },
        { id: "yeu-cau", label: "Yêu cầu" },
        { id: "phuc-loi", label: "Phúc lợi" },
        { id: "quy-trinh", label: "Quy trình" },
        { id: "cong-ty", label: "Công ty" },
        // { id: "faq", label: "FAQ" },
        // { id: "goi-y", label: "Gợi ý" },
      ] as const,
    []
  );

  const totalAiRecs = aiRecs?.length ?? 0;
  const visibleAiRecs = (aiRecs ?? []).slice(0, visibleRecCount);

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
  // Map address (ưu tiên address; fallback to locations[0])
  const mapAddress = job.company?.address ?? job.company?.locations?.[0];
  const mapSrc = useMemo(
    () =>
      mapAddress
        ? `https://www.google.com/maps?q=${encodeURIComponent(mapAddress)}&output=embed`
        : undefined,
    [mapAddress]
  );
  // Ưu tiên thư viện ảnh từ company.images; nếu không có thì dùng prop "gallery"
  const resolvedGallery: GalleryItem[] = useMemo(() => {
    if (job.company?.images?.length) {
      return job.company.images.map((src, i) => ({ id: i + 1, src }));
    }
    return gallery;
  }, [job.company?.images, gallery]);

  const industryPill = job.company?.industry?.trim();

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
                  <div className="mt-2">
                    <Link
                      href={`/company/${job.company.id}`}
                      className="inline-flex items-center gap-1 text-sky-700 underline-offset-2 hover:underline"
                    >
                      <Building2 className="size-4" />
                      Xem hồ sơ công ty
                    </Link>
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
                    {/*<KRow*/}
                    {/*  icon={Star}*/}
                    {/*  k="Overall"*/}
                    {/*  v={(job.company.rating ?? 4.5) + "/5"}*/}
                    {/*/>*/}
                    <KRow
                      icon={Star}
                      k="Overall"
                      v={
                        typeof job.company?.rating === "number"
                          ? `${job.company.rating}/5`
                          : "—/5"
                      }
                    />
                  </div>
                </div>
                {/*<div className="rounded-xl border bg-white p-4 text-sm text-neutral-700 ring-1 ring-neutral-200">*/}
                {/*  Bản đồ:{" "}*/}
                {/*  <span className="text-neutral-500">(nhúng map ở đây)</span>*/}
                {/*</div>*/}
                <div className="overflow-hidden rounded-xl border bg-white ring-1 ring-neutral-200">
                  <div className="flex items-center justify-between px-4 pt-4 text-sm font-semibold text-neutral-900">
                    <span>Bản đồ</span>
                    {mapAddress && (
                      <Link
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`}
                        target="_blank"
                        className="text-sky-700 underline-offset-2 hover:underline"
                      >
                        Mở Google Maps
                      </Link>
                    )}
                  </div>
                  <div className="p-4 pt-2">
                    {mapSrc ? (
                      <iframe
                        title="Company location"
                        src={mapSrc}
                        className="h-56 w-full rounded-lg border"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    ) : (
                      <div className="text-sm text-neutral-600">
                        Chưa có địa chỉ hiển thị bản đồ.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Section>
        )}

        {/* Gallery */}
        {resolvedGallery.length > 0 && (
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
              {resolvedGallery.slice(0, 3).map((img, i) => (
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
                  {i === 2 && resolvedGallery.length > 3 && (
                    <div className="absolute inset-0 flex items-end justify-end p-2">
                      <div className="rounded-xl bg-black/60 px-3 py-1 text-xs font-medium text-white">
                        +{resolvedGallery.length - 3} ảnh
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
            {/*{(job.relatedCategories ?? related).map((t, i) => (*/}
            {industryPill && (
              <Pill hue="emerald">
                <Tag className="size-3" /> {industryPill}
              </Pill>
            )}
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

        {/*/!* Process *!/*/}
        {/*<Section*/}
        {/*  id="quy-trinh"*/}
        {/*  header={*/}
        {/*    <SectionHeader*/}
        {/*      icon={ChevronRight}*/}
        {/*      title="Quy trình tuyển dụng"*/}
        {/*      description="Từ nộp hồ sơ đến nhận việc"*/}
        {/*      hue="sky"*/}
        {/*    />*/}
        {/*  }*/}
        {/*>*/}
        {/*  <Timeline*/}
        {/*    steps={[*/}
        {/*      {*/}
        {/*        title: "Nộp CV",*/}
        {/*        desc: "Qua ứng dụng/website hoặc tại chi nhánh.",*/}
        {/*        hint: "Chuẩn PDF/DOCX",*/}
        {/*      },*/}
        {/*      {*/}
        {/*        title: "Phỏng vấn HR",*/}
        {/*        desc: "Trao đổi văn hoá, kinh nghiệm 20–30 phút.",*/}
        {/*      },*/}
        {/*      {*/}
        {/*        title: "Phỏng vấn Quản lý",*/}
        {/*        desc: "Bài tập tình huống, đánh giá ca thực tế.",*/}
        {/*      },*/}
        {/*      {*/}
        {/*        title: "Thử việc",*/}
        {/*        desc: "2 tuần – 1 tháng, đánh giá KPI & phù hợp.",*/}
        {/*      },*/}
        {/*      { title: "Nhận việc", desc: "Ký HĐLĐ & Onboarding 3–5 ngày." },*/}
        {/*    ]}*/}
        {/*  />*/}
        {/*  <div className="mt-4 rounded-xl border bg-sky-50 p-4 text-sm text-sky-900 ring-1 ring-sky-200">*/}
        {/*    Mẹo: Mang theo CMND/CCCD bản gốc khi phỏng vấn để đối chiếu.*/}
        {/*  </div>*/}
        {/*</Section>*/}

        {/*/!* FAQ *!/*/}
        {/*<Section*/}
        {/*  id="faq"*/}
        {/*  header={*/}
        {/*    <SectionHeader*/}
        {/*      icon={MessageCircleQuestion}*/}
        {/*      title="Câu hỏi thường gặp"*/}
        {/*      description="Thông tin nhanh cho ứng viên"*/}
        {/*      hue="violet"*/}
        {/*    />*/}
        {/*  }*/}
        {/*>*/}
        {/*  <Accordion*/}
        {/*    type="single"*/}
        {/*    collapsible*/}
        {/*    className="w-full"*/}
        {/*  >*/}
        {/*    {[*/}
        {/*      {*/}
        {/*        q: "Có yêu cầu đồng phục không?",*/}
        {/*        a: "Có, công ty cấp phát miễn phí theo size của bạn.",*/}
        {/*      },*/}
        {/*      {*/}
        {/*        q: "Lịch làm có xoay ca?",*/}
        {/*        a: "Có, xếp lịch theo tuần, ưu tiên cân bằng cuối tuần/ban đêm.",*/}
        {/*      },*/}
        {/*      {*/}
        {/*        q: "Thử việc hưởng 100% lương?",*/}
        {/*        a: "Từ 85–100% tuỳ cấp bậc, có thưởng KPI nếu hoàn thành sớm.",*/}
        {/*      },*/}
        {/*      {*/}
        {/*        q: "Có hỗ trợ gửi xe?",*/}
        {/*        a: "Có, hỗ trợ toàn phần tại điểm làm việc.",*/}
        {/*      },*/}
        {/*    ].map((i, n) => (*/}
        {/*      <AccordionItem*/}
        {/*        key={n}*/}
        {/*        value={`faq-${n}`}*/}
        {/*      >*/}
        {/*        <AccordionTrigger className="text-left">{i.q}</AccordionTrigger>*/}
        {/*        <AccordionContent className="text-sm text-neutral-700">*/}
        {/*          {i.a}*/}
        {/*        </AccordionContent>*/}
        {/*      </AccordionItem>*/}
        {/*    ))}*/}
        {/*  </Accordion>*/}
        {/*</Section>*/}

        {/* Related jobs */}
        {/* Related jobs / Gợi ý việc làm cho user */}
        <Section
          id="goi-y"
          header={
            <SectionHeader
              icon={Lightbulb}
              title="Gợi ý việc làm tương tự"
              description="Gợi ý cá nhân hoá dựa trên hồ sơ và lịch sử tương tác của bạn"
              hue="rose"
            />
          }
        >
          <Card>
            <CardContent className="space-y-4 pt-4">
              {/* Loading */}
              {aiLoading && (
                <div className="space-y-3">
                  <p className="text-sm text-neutral-600">
                    Đang tạo gợi ý bằng AI...
                  </p>
                  <div className="grid gap-3 md:grid-cols-2">
                    {[1, 2].map((s) => (
                      <div
                        key={s}
                        className="space-y-2 rounded-xl border bg-neutral-50 p-3"
                      >
                        <div className="h-4 w-3/4 animate-pulse rounded bg-neutral-200" />
                        <div className="h-3 w-1/2 animate-pulse rounded bg-neutral-100" />
                        <div className="h-3 w-full animate-pulse rounded bg-neutral-100" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Không có gợi ý */}
              {!aiLoading && totalAiRecs === 0 && (
                <div className="text-sm text-neutral-600">
                  Chưa có gợi ý phù hợp lúc này.
                </div>
              )}

              {/* Có gợi ý */}
              {!aiLoading && totalAiRecs > 0 && (
                <>
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>
                      Hiển thị{" "}
                      <span className="font-semibold text-neutral-900">
                        {visibleAiRecs.length}
                      </span>{" "}
                      / {totalAiRecs} việc làm gợi ý cho bạn
                    </span>
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 ring-1 ring-rose-100">
                      Gợi ý bởi AI
                    </span>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {visibleAiRecs.map((r) => {
                      const p = r.jobPost;
                      const j = p?.jobDescription?.job;
                      const c = p?.company;

                      if (!p || !j) return null;

                      const salary = formatSalary(
                        j.salaryFrom,
                        j.salaryTo,
                        j.currency
                      );
                      const matchPercent = Math.round((r.score ?? 0) * 100);
                      const topReason = r.reasons?.[0];

                      const location =
                        (Array.isArray((c as any)?.location) &&
                          (c as any).location[0]) ||
                        ((c as any)?.location as string | undefined) ||
                        job.location;

                      return (
                        <motion.div
                          key={r.jobPostId}
                          initial={{ opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          whileHover={{ y: -2, scale: 1.01 }}
                          transition={{ duration: 0.2 }}
                          className="group flex flex-col rounded-xl border bg-white/80 p-3 shadow-sm ring-1 ring-neutral-100 hover:border-rose-200 hover:ring-rose-100"
                        >
                          {/* Header: logo + tên job + % match */}
                          <div className="flex items-start gap-2">
                            <div className="relative mt-0.5 size-9 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-rose-500 to-amber-400 text-xs font-semibold text-white">
                              {c?.logoCompany ? (
                                <Image
                                  src={c.logoCompany}
                                  alt={c.name ?? "Logo"}
                                  fill
                                  unoptimized
                                  className="object-cover"
                                />
                              ) : (
                                <div className="grid h-full w-full place-items-center">
                                  <span>{letters(c?.name ?? "C")}</span>
                                </div>
                              )}
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <Link
                                href={`/jobs/details/${p.id}`}
                                className="line-clamp-2 text-sm font-semibold text-neutral-900 hover:text-rose-700"
                              >
                                {j.nameJob ?? "Vị trí tuyển dụng"}
                              </Link>

                              <div className="flex flex-wrap items-center gap-1 text-xs text-neutral-600">
                                <span className="inline-flex items-center gap-1">
                                  <Building2 className="size-3" />
                                  {c?.name ?? "—"}
                                </span>
                                <span className="h-1 w-1 rounded-full bg-neutral-300" />
                                <span className="inline-flex items-center gap-1">
                                  <MapPin className="size-3" />
                                  <span className="line-clamp-1">
                                    {location}
                                  </span>
                                </span>
                              </div>
                            </div>

                            <div className="ml-2 flex flex-col items-end gap-1">
                              <span className="text-xs font-semibold text-rose-700">
                                {matchPercent}%
                              </span>
                              <div className="h-1.5 w-12 overflow-hidden rounded-full bg-neutral-100">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-400"
                                  style={{
                                    width: `${Math.min(matchPercent, 100)}%`,
                                  }}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Lương + ngày đăng */}
                          <div className="mt-2 flex items-center justify-between gap-2 text-xs text-neutral-600">
                            <span>{salary}</span>
                            {p.postedDate && (
                              <span className="text-[11px] text-neutral-500">
                                Đăng{" "}
                                {new Date(p.postedDate).toLocaleDateString(
                                  "vi-VN"
                                )}
                              </span>
                            )}
                          </div>

                          <Separator className="my-2" />

                          {/* Lý do gợi ý */}
                          {topReason && (
                            <p className="line-clamp-2 text-xs text-neutral-700">
                              {topReason}
                            </p>
                          )}

                          {/* Matched signals */}
                          {r.matchedSignals && r.matchedSignals.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {r.matchedSignals.slice(0, 3).map((sig) => (
                                <span
                                  key={sig}
                                  className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 ring-1 ring-rose-100"
                                >
                                  {sig}
                                </span>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Nút Xem thêm hoạt động đúng nghĩa */}
                  {totalAiRecs > visibleAiRecs.length && (
                    <div className="pt-1">
                      <Button
                        variant="secondary"
                        className="w-full text-sm"
                        onClick={() =>
                          setVisibleRecCount((prev) =>
                            Math.min(prev + 4, totalAiRecs)
                          )
                        }
                      >
                        Xem thêm gợi ý
                      </Button>
                    </div>
                  )}
                </>
              )}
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
                {/*<Link*/}
                {/*  href="https://example.com/promo/courses"*/}
                {/*  target="_blank"*/}
                {/*  className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"*/}
                {/*>*/}
                {/*  Nhận ưu đãi*/}
                {/*</Link>*/}
                <Link
                  href="/cv"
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
                <div className="relative size-12 overflow-hidden rounded-lg bg-gradient-to-br from-sky-600 to-emerald-600 text-white shadow">
                  {job.company.logo ? (
                    <Image
                      fill
                      unoptimized
                      alt={job.company.name}
                      src={job.company.logo}
                      className="object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center">
                      <span className="text-sm font-semibold">
                        {letters(job.company.name)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <CardTitle className="line-clamp-2 text-base font-semibold text-neutral-900">
                    <Link
                      href={`/company/${job.company.id}`}
                      className="hover:underline"
                    >
                      {job.company.name}
                    </Link>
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
                  alt={
                    resolvedGallery.find((g) => g.id === activeImg)?.alt ||
                    "Ảnh"
                  }
                  src={
                    resolvedGallery.find((g) => g.id === activeImg)?.src ||
                    resolvedGallery[0].src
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
