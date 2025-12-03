"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
  Mail,
  ArrowRight,
} from "lucide-react";

import LogoDisplay from "@/components/clients/atoms/search/LogoDisplay";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import SocialMediaButton from "@/components/clients/molecules/search/SocialMediaButton";
import FooterLinkColumn from "@/components/clients/molecules/search/FooterLinkColumn";

// shadcn-ui
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const FooterSearch = () => {
  const aboutLinks = [
    { label: "Introduction", href: "#" },
    { label: "Press Corner", href: "#" },
    { label: "Careers at Kabaxp", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Operating Regulations", href: "#" },
  ];

  const profileCvLinks = [
    { label: "Manage Your CV", href: "#" },
    { label: "CV Writing Guide", href: "#" },
    { label: "Industry CV Library", href: "#" },
    { label: "CV Review", href: "#" },
  ];

  const partnerLinks = [
    { label: "TestCenter", href: "#" },
    { label: "TopHR", href: "#" },
    { label: "ViecNgay", href: "#" },
    { label: "Happy Time", href: "#" },
  ];

  const careerBuildingLinks = [
    { label: "Best Jobs", href: "#" },
    { label: "High-Paying Jobs", href: "#" },
    { label: "Management Jobs", href: "#" },
    { label: "IT Jobs", href: "#" },
    { label: "Senior Jobs", href: "#" },
    { label: "Part-time Jobs", href: "#" },
  ];

  const exploreLinks = [
    { label: "Kabaxp Mobile App", href: "#" },
    { label: "Gross-Net Salary Calculator", href: "#" },
    { label: "Compound Interest Calculator", href: "#" },
    { label: "Savings Planner", href: "#" },
    { label: "Unemployment Insurance Calculator", href: "#" },
    { label: "MBTI Test", href: "#" },
    { label: "MI Test", href: "#" },
  ];

  const footerVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <footer className="mt-10 border-t border-slate-200 bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-100">
      <motion.div
        className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 md:gap-12 md:px-6 md:py-14 lg:py-16"
        variants={footerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Top CTA strip */}
        <motion.div className="relative overflow-hidden rounded-2xl border border-slate-700/60 bg-gradient-to-r from-indigo-600/80 via-indigo-500/80 to-sky-500/80 p-[1px] shadow-lg shadow-indigo-900/50">
          <div className="relative flex flex-col gap-4 rounded-2xl bg-slate-950/90 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6 md:py-5">
            <div className="space-y-1">
              <TextDisplay
                as="p"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-200"
              >
                Unlock your potential
              </TextDisplay>
              <TextDisplay
                as="h2"
                className="text-lg font-semibold md:text-xl"
              >
                Nhận bản tin việc làm chất và gợi ý từ Kabaxp AI
              </TextDisplay>
              <TextDisplay
                as="p"
                className="text-xs text-slate-300 md:text-sm"
              >
                Cập nhật sớm các cơ hội lương cao, việc làm phù hợp hồ sơ và
                tips phát triển sự nghiệp mỗi tuần.
              </TextDisplay>
            </div>

            <div className="w-full max-w-sm space-y-1">
              <form
                className="flex items-center gap-2 rounded-full bg-slate-900/80 px-2 py-1.5 ring-1 ring-slate-700"
                onSubmit={(e) => e.preventDefault()}
              >
                <Mail className="ml-2 size-4 text-slate-400" />
                <Input
                  type="email"
                  placeholder="Nhập email của bạn"
                  className="h-8 flex-1 border-0 bg-transparent text-xs text-slate-100 placeholder:text-slate-500 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <Button
                  type="submit"
                  size="sm"
                  className="mr-1 inline-flex h-7 items-center gap-1 rounded-full bg-amber-400 px-3 text-[11px] font-semibold text-slate-900 shadow-sm hover:bg-amber-300"
                >
                  Đăng ký
                  <ArrowRight className="size-3.5" />
                </Button>
              </form>
              <p className="text-[10px] text-slate-400">
                Bằng việc đăng ký, bạn đồng ý với{" "}
                <button className="underline underline-offset-2">
                  điều khoản bảo mật
                </button>{" "}
                của Kabaxp.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main columns */}
        <motion.div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.1fr),minmax(0,2fr)] lg:grid-cols-[minmax(0,1.2fr),minmax(0,2.2fr)]">
          {/* Left: logo + description + social + app badges */}
          <motion.div className="space-y-5 md:space-y-6">
            <Link
              href="/"
              className="flex items-center gap-2"
              prefetch={false}
            >
              <LogoDisplay
                src="/images/footer/kabaxp-logo-light.png"
                width={140}
                height={40}
              />
            </Link>

            <TextDisplay
              as="p"
              className="text-sm font-semibold text-amber-100"
            >
              Unlock Your Potential - Achieve Success
            </TextDisplay>
            <TextDisplay
              as="p"
              className="text-xs text-slate-300 md:text-sm"
            >
              Kabaxp là nền tảng công nghệ tuyển dụng và phát triển sự nghiệp,
              giúp kết nối ứng viên chất lượng với những cơ hội tốt nhất từ nhà
              tuyển dụng hàng đầu.
            </TextDisplay>

            <div className="flex flex-wrap items-center gap-3">
              <SocialMediaButton
                icon={Facebook}
                label="Facebook"
                href="#"
              />
              <SocialMediaButton
                icon={Linkedin}
                label="LinkedIn"
                href="#"
              />
              <SocialMediaButton
                icon={Youtube}
                label="YouTube"
                href="#"
              />
              <SocialMediaButton
                icon={Twitter}
                label="Twitter"
                href="#"
              />
            </div>

            <div className="space-y-2">
              <TextDisplay
                as="p"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400"
              >
                Mobile apps
              </TextDisplay>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  className="inline-flex items-center gap-2 rounded-xl border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 hover:border-amber-400 hover:bg-slate-900"
                >
                  <div className="relative h-7 w-7 overflow-hidden rounded-md bg-black">
                    <Image
                      src="/images/footer/App_Store.svg"
                      alt="App Store"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="flex flex-col text-left leading-tight">
                    <span className="text-[9px] text-slate-400">Tải trên</span>
                    <span className="text-[11px] font-semibold">App Store</span>
                  </span>
                </Button>

                <Button
                  variant="outline"
                  className="inline-flex items-center gap-2 rounded-xl border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 hover:border-amber-400 hover:bg-slate-900"
                >
                  <div className="relative h-7 w-7 overflow-hidden rounded-md bg-black">
                    <Image
                      src="/images/footer/playstore.png"
                      alt="Google Play"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="flex flex-col text-left leading-tight">
                    <span className="text-[9px] text-slate-400">Tải trên</span>
                    <span className="text-[11px] font-semibold">
                      Google Play
                    </span>
                  </span>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right: link columns */}
          <motion.div className="space-y-6">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              <FooterLinkColumn
                title="About Kabaxp"
                links={aboutLinks}
              />
              <FooterLinkColumn
                title="Profile & CV"
                links={profileCvLinks}
              />

              <div className="space-y-4">
                <FooterLinkColumn
                  title="Partners"
                  links={partnerLinks}
                />
              </div>

              <div className="space-y-4">
                <FooterLinkColumn
                  title="Career Building"
                  links={careerBuildingLinks}
                />
                <FooterLinkColumn
                  title="Explore"
                  links={exploreLinks}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Company info + QR + bottom bar */}
        <motion.div className="space-y-4 border-t border-slate-800 pt-6 md:pt-8">
          <div className="grid grid-cols-1 gap-4 text-xs text-slate-300 md:grid-cols-[minmax(0,2.2fr),minmax(0,1fr)] md:text-sm">
            <div className="space-y-2">
              <TextDisplay
                as="h3"
                className="text-sm font-semibold text-slate-100 md:text-base"
              >
                Kabaxp Vietnam JSC
              </TextDisplay>
              <div className="grid grid-cols-1 gap-1 text-xs md:grid-cols-2 md:text-sm">
                <TextDisplay as="p">
                  <span className="font-semibold">
                    Business Registration No:
                  </span>{" "}
                  0123456789
                </TextDisplay>
                <TextDisplay as="p">
                  <span className="font-semibold">
                    Employment Service License No:
                  </span>{" "}
                  18/SLĐTBXH-GP
                </TextDisplay>
                <TextDisplay as="p">
                  <span className="font-semibold">Hanoi Office:</span> F5 - HCMC
                  Branch, 1 Vo Van Ngan, Linh Trung Ward, Thu Duc City, Vietnam
                </TextDisplay>
                <TextDisplay as="p">
                  <span className="font-semibold">HCMC Branch:</span> Dali
                  Building, 24C Phan Dang Luu, Gia Dinh Ward, HCMC, Vietnam
                </TextDisplay>
              </div>
            </div>

            <div className="flex items-center justify-start md:justify-end">
              <div className="inline-flex flex-col items-center gap-1 rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3">
                <div className="relative h-20 w-20 overflow-hidden rounded-lg border border-slate-700 bg-white p-1">
                  <Image
                    src="/images/footer/app-qr.png"
                    alt="QR Code"
                    fill
                    className="object-contain"
                  />
                </div>
                <TextDisplay
                  as="p"
                  className="text-[11px] text-slate-400"
                >
                  Quét QR để mở Kabaxp
                </TextDisplay>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-800 pt-4 text-[11px] text-slate-500 md:flex-row">
            <TextDisplay as="p">
              © 2014-{new Date().getFullYear()} Kabaxp Vietnam JSC. All rights
              reserved.
            </TextDisplay>
            <TextDisplay
              as="p"
              className="font-medium text-slate-300"
            >
              kabaxp.com
            </TextDisplay>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default FooterSearch;
