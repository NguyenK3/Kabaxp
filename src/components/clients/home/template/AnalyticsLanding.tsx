"use client";

// Next.js 15 + React 19 client component
// Stack: @heroui/react, Tailwind CSS v4.1, shadcn/ui, lucide-react, motion/react (NOT framer-motion)

import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Chip,
  Avatar,
} from "@heroui/react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Brain,
  Layers,
  FileText,
  Search,
  LineChart,
  ShieldCheck,
  Activity,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

/**
 * NOTE ABOUT IMAGES
 * You can replace the remote sample images below with local /public assets.
 * For quick demo, we use Unsplash placeholders via plain <img> to avoid next/image config.
 */

// Helpers
const MotionCard = motion.create(Card as any);
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { duration: 0.45, delay },
});

const Section: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  className = "",
  children,
}) => (
  <section className={"relative mx-auto max-w-6xl px-4 " + className}>
    {children}
  </section>
);

const GradientBackdrop: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <div
    className={
      "pointer-events-none absolute inset-0 -z-10 overflow-hidden " + className
    }
  >
    <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-200/50 blur-3xl" />
    <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-emerald-100/70 blur-3xl" />
  </div>
);

// FEATURE CARD --------------------------------------------------------
interface FeatureCardProps {
  title: string;
  desc: string;
  cta: string;
  icon: React.ReactNode;
  image?: string;
  size?: "sm" | "lg";
}

function FeatureCard({
  title,
  desc,
  cta,
  icon,
  image,
  size = "sm",
}: FeatureCardProps) {
  return (
    <MotionCard
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 230, damping: 18 }}
      className={
        "relative flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm ring-1 ring-emerald-50 " +
        (size === "lg" ? "p-8" : "p-6")
      }
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 top-0 h-64 w-64 rounded-full bg-emerald-100/70 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      </div>

      <CardHeader className="flex items-start gap-3 p-0">
        <div className="grid size-12 place-items-center rounded-2xl bg-emerald-50 ring-1 ring-emerald-100">
          {icon}
        </div>
        <div className="space-y-1">
          <h3 className="text-xl font-semibold tracking-tight text-emerald-900">
            {title}
          </h3>
          <p className="text-sm/6 text-emerald-700/80">{desc}</p>
        </div>
      </CardHeader>

      <CardBody className="p-0">
        {image ? (
          <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-emerald-100/70">
            <img
              alt={title}
              src={image}
              className="h-40 w-full object-cover"
            />
          </div>
        ) : (
          <div className="mt-5 h-36 w-full rounded-2xl bg-gradient-to-br from-emerald-50 to-white ring-1 ring-inset ring-emerald-100/70" />
        )}
      </CardBody>

      <CardFooter className="mt-6 flex items-center justify-between gap-3 p-0">
        <Button
          size="sm"
          className="group rounded-xl"
        >
          <Link href={"/auth/login"}>{cta}</Link>
          <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5" />
        </Button>
        <div className="flex items-center gap-2 text-xs text-emerald-700/70">
          <span className="inline-flex size-2 rounded-full bg-emerald-500" />
          Sẵn sàng sử dụng
        </div>
      </CardFooter>
    </MotionCard>
  );
}

// ASSESSMENTS SECTION (gần giống bố cục hình mẫu) --------------------
function Assessments() {
  return (
    <Section className="py-10 lg:py-14">
      <motion.h2
        {...fadeUp(0)}
        className="text-balance text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl"
      >
        Thấu hiểu bản thân • Nâng tầm giá trị
      </motion.h2>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <motion.div
          {...fadeUp(0.05)}
          className="col-span-12 md:col-span-6"
        >
          <FeatureCard
            title="Trắc nghiệm tính cách MBTI"
            desc="Khám phá phong cách ra quyết định & cách bạn nhìn thế giới – gợi ý nghề nghiệp và lộ trình phát triển."
            cta="Khám phá ngay"
            icon={<Brain className="size-6 text-emerald-600" />}
            image="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=1400&auto=format&fit=crop"
          />
        </motion.div>

        <motion.div
          {...fadeUp(0.08)}
          className="col-span-12 md:col-span-6"
        >
          <FeatureCard
            title="Trắc nghiệm đa trí thông minh (MI)"
            desc="Tìm hiểu thế mạnh nổi trội để lựa chọn ngành nghề và công việc phù hợp nhất."
            cta="Khám phá ngay"
            icon={<Activity className="size-6 text-emerald-600" />}
            image="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1400&auto=format&fit=crop"
          />
        </motion.div>
      </div>
    </Section>
  );
}

// FEATURES SECTION (theo bố cục 2 khối trên cùng) --------------------
function PrimaryFeatures() {
  return (
    <Section className="py-8 lg:py-10">
      <motion.h2
        {...fadeUp(0)}
        className="sr-only"
      >
        Tính năng chính
      </motion.h2>

      <div className="grid grid-cols-12 gap-6">
        <motion.div
          {...fadeUp(0.05)}
          className="col-span-12 md:col-span-5"
        >
          <FeatureCard
            title="TopData Profile"
            desc="Hồ sơ năng lực giúp xây dựng thương hiệu dữ liệu cá nhân/đội nhóm: học vấn, kinh nghiệm, dự án, kỹ năng…"
            cta="Tạo Profile"
            icon={<FileText className="size-6 text-emerald-600" />}
            image="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1400&auto=format&fit=crop"
          />
        </motion.div>

        <motion.div
          {...fadeUp(0.08)}
          className="col-span-12 md:col-span-7"
        >
          <FeatureCard
            title="CV / Dashboard Builder 2.0"
            desc="Công cụ tạo CV & dashboard chuyên nghiệp, gây ấn tượng với nhà tuyển dụng và stakeholders, tối ưu khả năng vượt vòng lọc."
            cta="Tạo ngay"
            icon={<Layers className="size-6 text-emerald-600" />}
            image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop"
            size="lg"
          />
        </motion.div>
      </div>
    </Section>
  );
}

// TRUST / SAFETY ------------------------------------------------------
function Trust() {
  return (
    <Section className="py-8 lg:py-12">
      <motion.div
        {...fadeUp(0)}
        className="rounded-3xl border border-emerald-100 bg-white p-6 ring-1 ring-emerald-50"
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="size-6 text-emerald-600" />
            <div>
              <div className="text-sm font-semibold text-emerald-900">
                Bảo mật & Quyền riêng tư
              </div>
              <p className="text-xs text-emerald-700/80">
                Dữ liệu được mã hoá và phân quyền theo chuẩn doanh nghiệp.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Chip
              size="sm"
              color="success"
              variant="flat"
            >
              SSO
            </Chip>
            <Chip
              size="sm"
              color="success"
              variant="flat"
            >
              RBAC
            </Chip>
            <Chip
              size="sm"
              color="success"
              variant="flat"
            >
              Audit Log
            </Chip>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// TESTIMONIALS --------------------------------------------------------
// function Testimonials() {
//   const items = [
//     {
//       name: "Lan Anh",
//       role: "PM, EduTech",
//       avatar:
//         "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
//       quote:
//         "Bộ công cụ builder mới giúp team dựng dashboard đẹp và nhanh hơn rất nhiều.",
//       rating: 5,
//     },
//     {
//       name: "Ngọc Minh",
//       role: "Data Analyst, Fintech",
//       avatar:
//         "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop",
//       quote:
//         "Tạo CV/Portfolio chỉ vài phút, có sẵn template và gợi ý AI rất hữu ích.",
//       rating: 5,
//     },
//     {
//       name: "Trung Kiên",
//       role: "Head of Data",
//       avatar:
//         "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop",
//       quote:
//         "Khả năng phân quyền & audit chuẩn doanh nghiệp khiến mình yên tâm triển khai.",
//       rating: 5,
//     },
//   ];
//
//   return (
//     <Section className="py-10 lg:py-14">
//       <motion.h2
//         {...fadeUp(0)}
//         className="text-balance text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl"
//       >
//         Khách hàng nói gì
//       </motion.h2>
//
//       <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
//         {items.map((t, i) => (
//           <motion.div
//             key={t.name}
//             {...fadeUp(0.05 + i * 0.05)}
//           >
//             <Card className="h-full rounded-3xl border border-emerald-100 bg-white p-6 ring-1 ring-emerald-50">
//               <div className="flex items-center gap-3">
//                 <Avatar
//                   isBordered
//                   src={t.avatar}
//                   className="size-10"
//                 />
//                 <div>
//                   <div className="text-sm font-semibold text-emerald-900">
//                     {t.name}
//                   </div>
//                   <div className="text-xs text-emerald-700/70">{t.role}</div>
//                 </div>
//               </div>
//               <p className="mt-4 text-sm text-emerald-800/80">“{t.quote}”</p>
//               <div className="mt-3 flex items-center gap-1">
//                 {Array.from({ length: t.rating }).map((_, idx) => (
//                   <Star
//                     key={idx}
//                     className="size-4 fill-emerald-500 text-emerald-500"
//                   />
//                 ))}
//               </div>
//             </Card>
//           </motion.div>
//         ))}
//       </div>
//     </Section>
//   );
// }

// CALL TO ACTION ------------------------------------------------------
function CallToAction() {
  return (
    <Section className="py-10 lg:py-14">
      <motion.div
        {...fadeUp(0)}
        className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-8 ring-1 ring-emerald-50"
      >
        <div className="absolute -right-10 -top-10 size-64 rounded-full bg-emerald-100/70 blur-3xl" />
        <div className="absolute -bottom-10 -left-16 size-72 rounded-full bg-emerald-200/60 blur-3xl" />
        <div className="relative z-10 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-emerald-900">
              Sẵn sàng nâng tầm Analytics?
            </h3>
            <p className="mt-1 max-w-xl text-sm text-emerald-800/80">
              Bắt đầu miễn phí, kết nối dữ liệu và dùng thử bộ template
              dashboard + CV/Portfolio trong vài phút.
            </p>
          </div>
          <div className="flex gap-3">
            <Button className="rounded-xl">
              <Link href={"/auth/register"}>Đăng ký</Link>
            </Button>
            <Button
              variant="outline"
              className="rounded-xl"
            >
              Liên hệ tư vấn
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// FOOTER --------------------------------------------------------------
function Footer() {
  return (
    <footer className="mt-10 border-t border-emerald-100 bg-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-emerald-700/70 sm:flex-row">
        <div>© {new Date().getFullYear()} Analytica. All rights reserved.</div>
        <div className="flex gap-4">
          <a
            className="hover:text-emerald-800"
            href="#"
          >
            Terms
          </a>
          <a
            className="hover:text-emerald-800"
            href="#"
          >
            Privacy
          </a>
          <a
            className="hover:text-emerald-800"
            href="#"
          >
            Security
          </a>
        </div>
      </div>
    </footer>
  );
}

// PAGE ----------------------------------------------------------------
export default function AnalyticsLanding() {
  return (
    <div className="min-h-[100dvh] bg-[radial-gradient(60%_60%_at_50%_-10%,#ecfdf5,transparent_60%)] text-emerald-950">
      <PrimaryFeatures />
      <Assessments />
      <Trust />
      {/*<Testimonials />*/}
      <CallToAction />
      <Footer />
    </div>
  );
}
