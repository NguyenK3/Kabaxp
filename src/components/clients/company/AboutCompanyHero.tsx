import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, Users, Calendar, Star } from "lucide-react";
import React from "react";

interface AboutHeroProps {
  companyInfo: {
    name: string;
    logo?: string;
    overview: string;
    industry: string;
    size: string;
    yearsInBusiness: number;
  };
  companyReviews: {
    averageRating: number;
    totalReviews: number;
  };
}

function extractSocials(text: string) {
  const socials: Array<{
    platform: "Facebook" | "LinkedIn" | "TikTok";
    handle: string;
    href: string;
  }> = [];
  text.split("\n").forEach((raw) => {
    const line = raw.trim();
    const add = (platform: any, handle: string) => {
      const q = encodeURIComponent(handle);
      const href =
        platform === "Facebook"
          ? `https://www.facebook.com/search/top/?q=${q}`
          : platform === "LinkedIn"
            ? `https://www.linkedin.com/search/results/all/?keywords=${q}`
            : `https://www.tiktok.com/search?q=${q}`;
      socials.push({ platform, handle, href });
    };
    if (/^facebook\s*:/i.test(line)) add("Facebook", line.split(":")[1].trim());
    if (/^linkedin\s*:/i.test(line)) add("LinkedIn", line.split(":")[1].trim());
    if (/^tiktok\s*:/i.test(line)) add("TikTok", line.split(":")[1].trim());
  });
  return socials;
}

function toParagraphs(text: string) {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

export const AboutCompanyHero = ({
  companyInfo,
  companyReviews,
}: AboutHeroProps) => {
  const [expanded, setExpanded] = React.useState(false);
  // Chia overview thành tagline (dòng đầu) + phần thân
  const paragraphs = toParagraphs(companyInfo.overview || "");
  const tagline = paragraphs[0] || "";
  const body = paragraphs.slice(1);
  const socials = extractSocials(companyInfo.overview || "");
  const initials =
    companyInfo.name
      ?.split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "CO";

  return (
    <div className="relative py-16 md:py-24">
      {/* Nền gradient nhẹ để hero nổi bật */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pink-100/60 via-white to-white" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-pink-100/70 bg-white/80 p-8 shadow-xl ring-1 ring-black/5 backdrop-blur-md md:p-10">
          {/* Header */}
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:text-left">
            {/* Logo */}
            <div className="mx-auto h-20 w-20 overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-gray-200 md:mx-0">
              {companyInfo.logo ? (
                <img
                  src={companyInfo.logo}
                  alt={companyInfo.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-base font-semibold text-gray-700">
                  {initials}
                </div>
              )}
            </div>

            {/* Title + Meta */}
            <div className="min-w-0 flex-1">
              <h1 className="text-center text-4xl font-extrabold tracking-tight md:text-left md:text-5xl">
                <span className="bg-gradient-to-r from-pink-600 to-fuchsia-600 bg-clip-text text-transparent">
                  {companyInfo.name}
                </span>
              </h1>

              {tagline && (
                <p className="mx-auto mt-3 max-w-3xl text-center text-lg font-medium text-gray-700 md:mx-0 md:text-left">
                  {tagline}
                </p>
              )}

              {/* Meta row */}
              <div className="mx-auto mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-700 md:mx-0 md:justify-start">
                <span className="inline-flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-pink-600" />
                  {companyInfo.industry}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Users className="h-4 w-4 text-pink-600" />
                  {companyInfo.size} nhân viên
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-pink-600" />
                  {companyInfo.yearsInBusiness} năm hoạt động
                </span>
                <span className="inline-flex items-center gap-2">
                  <Star className="h-4 w-4 fill-current text-yellow-400" />
                  {Number(companyReviews.averageRating).toFixed(1)} (
                  {companyReviews.totalReviews} đánh giá)
                </span>
              </div>
            </div>
          </div>

          {/* Overview — căn đều 2 bên */}
          <div
            className="mx-auto mt-8 max-w-4xl text-gray-700"
            style={{ textAlign: "justify", textJustify: "inter-word" }}
          >
            <div className={`${expanded ? "" : "line-clamp-10"}`}>
              {body.map((p, i) => (
                <p
                  key={i}
                  className="my-3 leading-8"
                >
                  {p}
                </p>
              ))}
            </div>

            {socials.length > 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
                {socials.map((s, i) => (
                  <a
                    key={`${s.platform}-${i}`}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <span className="font-medium">{s.platform}:</span>{" "}
                    {s.handle}
                  </a>
                ))}
              </div>
            )}

            {body.length > 10 && (
              <button
                onClick={() => setExpanded((v) => !v)}
                className="mt-4 text-sm font-medium text-pink-600 hover:text-pink-700"
              >
                {expanded ? "Thu gọn" : "Xem thêm"}
              </button>
            )}
          </div>

          {/* CTA */}
          {/*<div className="mt-8 flex justify-center">*/}
          {/*  <Button*/}
          {/*    className="h-11 rounded-full bg-gradient-to-r from-pink-600 to-fuchsia-600 px-8 text-white shadow-lg transition hover:from-pink-700 hover:to-fuchsia-700"*/}
          {/*    asChild*/}
          {/*  >*/}
          {/*    <Link href="/jobs">Xem việc làm</Link>*/}
          {/*  </Button>*/}
          {/*</div>*/}
        </div>
      </div>
    </div>
  );
};
