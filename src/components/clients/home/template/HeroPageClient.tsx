"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";

// ===== Light Background =====
const Bg = () => (
  <div className="absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_10%,#f0fdf4_0%,#e6fffa_35%,#ffffff_100%)]" />
    <div className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-emerald-200/40 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-teal-200/40 blur-3xl" />
  </div>
);

const Tag = ({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className="rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-700 hover:bg-emerald-100"
  >
    {children}
  </button>
);

// ===== Feature card (emoji + text) =====
const FeatureCard = ({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) => (
  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
    <div className="rounded-xl bg-emerald-100 px-2 py-1 text-lg leading-none">
      {icon}
    </div>
    <div>
      <div className="text-sm font-medium text-slate-800">{title}</div>
      <div className="text-xs text-slate-600">{desc}</div>
    </div>
  </div>
);

// ===== Suggestions (types + debounce) =====
type SuggestItem = {
  section: "jobs" | "companies";
  id: number;
  label: string;
};

type SuggestResponse = {
  jobs: { id: number; title: string }[];
  companies: { id: number; name: string }[];
};

type HomeCategoriesRes = { categories: string[] };
type HomeStatsRes = { jobsTotal: number; jobsToday: number };
type HomeTagsRes = { tags: string[] }; // ✅ NEW

function useDebounced<T>(value: T, delay = 250) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

// ===== Count-up without external libs =====
function useCountUp(
  to: number,
  { from = 0, duration = 1200 }: { from?: number; duration?: number } = {}
) {
  const [value, setValue] = useState(from);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, from, duration]);
  return value;
}

// ===== YouTube helpers =====
function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(
      url,
      typeof window !== "undefined"
        ? window.location.origin
        : "https://example.com"
    );
    const host = u.hostname.replace(/^www\./, "");
    if (host.includes("youtu.be")) return u.pathname.slice(1) || null;
    if (u.pathname.startsWith("/shorts/"))
      return u.pathname.split("/")[2] || null;
    if (u.pathname.startsWith("/embed/"))
      return u.pathname.split("/")[2] || null;
    return u.searchParams.get("v");
  } catch {
    return null;
  }
}

function toYouTubeEmbed(url: string): string {
  const id = getYouTubeId(url);
  if (!id) return url;
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    playsinline: "1",
    loop: "1",
    playlist: id,
    controls: "0",
    rel: "0",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

const FALLBACK_CATEGORIES = [
  "Kinh doanh/Bán hàng",
  "Marketing/PR/Quảng cáo",
  "Chăm sóc khách hàng",
  "Nhân sự/Hành chính/Pháp chế",
  "Công nghệ Thông tin",
  "Lao động phổ thông",
];

const FALLBACK_TAGS = [
  "Chuyên viên tuyển dụng",
  "Marketing team leader",
  "Nhân viên cơ khí",
  "Kỹ sư cơ khí",
  "Tuyển dụng",
  "Thủ quỹ",
  "Thủ kho",
];

export default function HeroPageClient() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("Toàn quốc");
  const [loadingSearch, setLoadingSearch] = useState(false);

  const apiBase = process.env.NEXT_PUBLIC_API_BASE ?? "";

  const axiosPublic = useMemo(
    () =>
      axios.create({
        baseURL: apiBase || undefined,
        withCredentials: true,
        headers: { Accept: "application/json" },
      }),
    [apiBase]
  );

  // ====== HARD CODED (không cần API) ======
  const popularCities = [
    "Toàn quốc",
    "Hà Nội",
    "Hồ Chí Minh",
    "Đà Nẵng",
    "Cần Thơ",
    "Bình Dương",
  ];

  // ====== DYNAMIC FROM BACKEND ======
  const [categories, setCategories] = useState<string[]>(FALLBACK_CATEGORIES);
  const [stats, setStats] = useState<HomeStatsRes>({
    jobsTotal: 51191,
    jobsToday: 923,
  });
  const [tags, setTags] = useState<string[]>(FALLBACK_TAGS); // ✅ NEW

  // Load categories
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { data } =
          await axiosPublic.get<HomeCategoriesRes>("/home/categories");
        if (!alive) return;
        if (Array.isArray(data.categories) && data.categories.length) {
          setCategories(data.categories);
        } else {
          setCategories(FALLBACK_CATEGORIES);
        }
      } catch {
        if (!alive) return;
        setCategories(FALLBACK_CATEGORIES);
      }
    })();
    return () => {
      alive = false;
    };
  }, [axiosPublic]);

  // Load stats
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { data } = await axiosPublic.get<HomeStatsRes>("/home/stats");
        if (!alive) return;
        setStats({
          jobsTotal: data.jobsTotal ?? 0,
          jobsToday: data.jobsToday ?? 0,
        });
      } catch {
        if (!alive) return;
        // fallback giữ nguyên
      }
    })();
    return () => {
      alive = false;
    };
  }, [axiosPublic]);

  // ✅ Load tags gợi ý
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { data } = await axiosPublic.get<HomeTagsRes>("/home/tags");
        if (!alive) return;
        if (Array.isArray(data.tags) && data.tags.length) {
          setTags(data.tags);
        } else {
          setTags(FALLBACK_TAGS);
        }
      } catch {
        if (!alive) return;
        setTags(FALLBACK_TAGS);
      }
    })();
    return () => {
      alive = false;
    };
  }, [axiosPublic]);

  // ===== Suggest dropdown state =====
  const [openSuggest, setOpenSuggest] = useState(false);
  const [loadingSuggest, setLoadingSuggest] = useState(false);
  const [suggestItems, setSuggestItems] = useState<SuggestItem[]>([]);
  const [hi, setHi] = useState(-1);

  const debouncedKeyword = useDebounced(keyword, 250);

  // ===== Suggestions fetch + handlers (CÓ loc) =====
  useEffect(() => {
    let alive = true;
    const q = debouncedKeyword.trim();
    if (!q) {
      setSuggestItems([]);
      setOpenSuggest(false);
      return;
    }
    setLoadingSuggest(true);
    const controller = new AbortController();
    (async () => {
      try {
        const loc = location.trim();
        const { data } = await axiosPublic.get<SuggestResponse>(
          "/suggest/hint",
          {
            params: {
              q,
              limit: 5,
              loc: loc && loc !== "Toàn quốc" ? loc : undefined,
            },
            signal: controller.signal,
          }
        );
        if (!alive) return;

        const next: SuggestItem[] = [
          ...data.jobs.map((j) => ({
            section: "jobs" as const,
            id: j.id,
            label: j.title,
          })),
          ...data.companies.map((c) => ({
            section: "companies" as const,
            id: c.id,
            label: c.name,
          })),
        ];

        setSuggestItems(next);
        setOpenSuggest(next.length > 0);
        setHi(-1);
      } catch {
        if (!alive) return;
        setSuggestItems([]);
        setOpenSuggest(false);
      } finally {
        if (alive) setLoadingSuggest(false);
      }
    })();

    return () => {
      alive = false;
      controller.abort();
    };
  }, [debouncedKeyword, axiosPublic, location]);

  const pick = (item?: SuggestItem) => {
    const params = new URLSearchParams();
    const loc = location.trim();

    if (item) {
      if (item.section === "companies")
        params.set("companyId", String(item.id));
      else params.set("q", item.label);
    } else {
      const next = keyword.trim();
      if (next) params.set("q", next);
    }
    if (loc && loc !== "Toàn quốc") params.set("loc", loc);

    const url = params.toString() ? `/search?${params.toString()}` : "/search";
    try {
      router.push(url);
    } catch {
      window.location.href = url;
    }
  };

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!openSuggest || suggestItems.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHi((h) => Math.min(suggestItems.length - 1, h + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHi((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(suggestItems[hi]);
    } else if (e.key === "Escape") {
      setOpenSuggest(false);
    }
  }

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = keyword.trim();
    const loc = location.trim();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (loc && loc !== "Toàn quốc") params.set("loc", loc);
    setLoadingSearch(true);
    const url = params.toString() ? `/search?${params.toString()}` : "/search";
    try {
      router.push(url);
    } catch {
      window.location.href = url;
    }
  };

  const today = useMemo(
    () =>
      new Date().toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    []
  );

  // ===== Video settings (hardcode) =====
  const videoUrl = "https://www.youtube.com/watch?v=5y9EYHhAwPs";
  const isYouTube = !!getYouTubeId(videoUrl);
  const isFileVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoUrl);
  const embedUrl = isYouTube ? toYouTubeEmbed(videoUrl) : videoUrl;
  const mime = isFileVideo
    ? videoUrl.endsWith(".webm")
      ? "video/webm"
      : videoUrl.endsWith(".ogg")
        ? "video/ogg"
        : "video/mp4"
    : undefined;

  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [videoError, setVideoError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (isYouTube) return;
    const el = videoRef.current;
    if (!el) return;
    if (playing) el.play().catch(() => {});
    else el.pause();
    el.muted = muted;
  }, [playing, muted, isYouTube]);

  // stats count up from backend
  const jobsTotal = useCountUp(stats.jobsTotal);
  const jobsToday = useCountUp(stats.jobsToday);

  return (
    <div className="relative isolate w-full text-slate-900">
      <Bg />

      {/* ===== Top heading (hardcode) ===== */}
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-emerald-700">
            TopCV <span className="opacity-70">–</span> Tạo CV, Tìm việc làm,
            Tuyển dụng hiệu quả
          </div>
          <span className="rounded-full bg-gradient-to-br from-green-300 via-fuchsia-200 to-amber-200 px-3 py-1 text-sm font-semibold text-red-700">
            Thương hiệu uy tín
          </span>
        </div>
      </div>

      {/* ===== Search rail ===== */}
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <form
          onSubmit={handleSearch}
          className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
        >
          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            {/* Ô từ khóa */}
            <div className="relative flex min-h-[48px] flex-1 items-center rounded-xl border border-slate-300 bg-white px-3">
              <span
                className="mr-2 select-none"
                aria-hidden
              >
                🔍
              </span>
              <input
                aria-label="Vị trí tuyển dụng"
                className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-500"
                placeholder="Vị trí tuyển dụng, tên công ty"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onFocus={() => suggestItems.length && setOpenSuggest(true)}
                onKeyDown={onKeyDown}
              />

              {openSuggest && (
                <div className="absolute left-0 top-full z-20 mt-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                  <div
                    className="max-h-80 overflow-auto py-2"
                    role="listbox"
                  >
                    {suggestItems.map((it, idx) => (
                      <button
                        key={`${it.section}-${it.id}`}
                        role="option"
                        aria-selected={hi === idx}
                        onMouseEnter={() => setHi(idx)}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => pick(it)}
                        className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm ${
                          hi === idx ? "bg-emerald-50" : ""
                        }`}
                      >
                        <span className="truncate">{it.label}</span>
                        <span className="ml-3 shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                          {it.section === "jobs" ? "Việc làm" : "Công ty"}
                        </span>
                      </button>
                    ))}
                    {loadingSuggest && (
                      <div className="px-3 py-2 text-xs text-slate-500">
                        Đang tải…
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="hidden h-8 w-px bg-slate-200 md:block" />

            {/* Ô địa điểm */}
            <div className="flex items-center gap-2">
              <span
                className="select-none"
                aria-hidden
              >
                📍
              </span>
              <select
                aria-label="Địa điểm"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="min-h-[48px] rounded-xl border border-slate-300 bg-white px-3 pr-8 text-slate-900"
              >
                {popularCities.map((c) => (
                  <option
                    key={c}
                    value={c}
                  >
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="ml-auto min-h-[48px] rounded-2xl bg-emerald-600 px-4 text-white hover:bg-emerald-700 disabled:opacity-60"
              disabled={loadingSearch}
            >
              Tìm kiếm
            </button>
          </div>
        </form>

        {/* ✅ Gợi ý chips (backend) */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-600">Gợi ý:</span>
          {tags.map((t) => (
            <Tag
              key={t}
              onClick={() => setKeyword(t)}
            >
              {t}
            </Tag>
          ))}
        </div>
      </div>

      {/* ===== Main content grid ===== */}
      <div className="mx-auto mt-6 grid max-w-7xl grid-cols-1 gap-6 px-4 md:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left categories (backend) */}
        <div className="col-span-12 rounded-2xl border border-slate-200 bg-white lg:col-span-4">
          <div className="p-4 pb-2">
            <h3 className="text-slate-800">Ngành nghề phổ biến</h3>
          </div>
          <div className="space-y-1 p-4 pt-0">
            {categories.map((c) => (
              <div key={c}>
                <button className="group flex w-full items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-slate-100">
                  <span className="text-sm text-slate-800">{c}</span>
                  <span
                    aria-hidden
                    className="opacity-60 transition-transform group-hover:translate-x-0.5"
                  >
                    ›
                  </span>
                </button>
                <div className="mx-3 h-px bg-slate-200" />
              </div>
            ))}
            <div className="mt-2 flex items-center justify-between">
              <button className="rounded-xl bg-slate-100 px-3 py-2 text-slate-700">
                ◀️
              </button>
              <span className="text-xs text-slate-600">1/5</span>
              <button className="rounded-xl bg-slate-100 px-3 py-2 text-slate-700">
                ▶️
              </button>
            </div>
          </div>
        </div>

        {/* Right hero block (hardcode) */}
        <div className="relative col-span-12 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-50 to-teal-50 text-slate-900 lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Copy */}
            <div className="p-6">
              <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                Tiếp lợi thế, <br /> nối thành công
              </h2>
              <p className="mt-3 max-w-md text-slate-700">
                Kabaxp – Hệ sinh thái nhân sự tiên phong ứng dụng công nghệ tại
                Việt Nam.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <button className="rounded-xl bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700">
                  <Link href={"/auth/login"}>Bắt đầu ngay</Link>
                </button>
                <button className="rounded-xl bg-emerald-50 px-4 py-2 text-emerald-700 hover:bg-emerald-100">
                  <Link href={"/auth/login"}>Tìm hiểu thêm</Link>
                </button>
              </div>

              {/*<div className="mt-6 flex items-center gap-3">*/}
              {/*  <div className="h-10 w-10 rounded-full border-2 border-slate-200 bg-gradient-to-br from-slate-100 to-white" />*/}
              {/*  <div>*/}
              {/*    <p className="text-sm text-slate-800">Welcome onboard!</p>*/}
              {/*    <p className="text-xs text-slate-600">*/}
              {/*      1,2M+ ứng viên đã tham gia*/}
              {/*    </p>*/}
              {/*  </div>*/}
              {/*</div>*/}
            </div>

            {/* Visual: VIDEO / YOUTUBE */}
            <div className="relative isolate min-h-[300px]">
              {isYouTube ? (
                <iframe
                  className="aspect-video h-full w-full"
                  src={embedUrl}
                  title="Hero video"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video
                  ref={videoRef}
                  className="aspect-video h-full w-full object-cover"
                  poster="/images/hero-poster.jpg"
                  muted
                  playsInline
                  loop
                  autoPlay
                  onError={() =>
                    setVideoError(
                      "Không tải được video. Kiểm tra CORS hoặc đường dẫn."
                    )
                  }
                >
                  {mime && (
                    <source
                      src={videoUrl}
                      type={mime}
                    />
                  )}
                </video>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/50 via-transparent to-transparent" />

              {!isYouTube && (
                <div className="absolute inset-0 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setPlaying((p) => !p)}
                    className="rounded-full bg-white/90 p-4 text-emerald-900 shadow-lg transition hover:scale-105"
                    aria-label={playing ? "Tạm dừng" : "Phát"}
                  >
                    {playing ? "⏸️" : "▶️"}
                  </button>
                  <button
                    onClick={() => setMuted((m) => !m)}
                    className="rounded-full bg-white/80 p-3 text-emerald-900 shadow transition hover:scale-105"
                    aria-label={muted ? "Bật âm thanh" : "Tắt âm thanh"}
                  >
                    {muted ? "🔇" : "🔊"}
                  </button>
                </div>
              )}

              {videoError && (
                <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 shadow">
                  {videoError}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ===== Stats strip (backend) ===== */}
      <div className="mx-auto mt-6 max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-100 px-3 py-2 text-emerald-700">
            <span aria-hidden>📈</span>
            <span className="text-sm">Thị trường việc làm hôm nay</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2">
            <span aria-hidden>📅</span>
            <span className="text-sm text-slate-700">{today}</span>
          </div>

          <div className="h-6 w-px bg-slate-300" />

          <div className="flex items-center gap-2">
            <span aria-hidden>💼</span>
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-slate-600">
                Việc làm đang tuyển
              </span>
              <span className="text-xl font-semibold">
                {jobsTotal.toLocaleString("vi-VN")}
              </span>
            </div>
          </div>

          <div className="h-6 w-px bg-slate-300" />

          <div className="flex items-center gap-2">
            <span aria-hidden>✨</span>
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-slate-600">
                Việc làm mới hôm nay
              </span>
              <span className="text-xl font-semibold">
                {jobsToday.toLocaleString("vi-VN")}
              </span>
            </div>
          </div>

          <div className="ml-auto hidden items-center gap-3 md:flex">
            <div
              className="rounded-full bg-emerald-100 p-2"
              title="Bot"
            >
              🤖
            </div>
            <div
              className="rounded-full bg-emerald-100 p-2"
              title="Briefcase"
            >
              💼
            </div>
          </div>
        </div>
      </div>

      {/* ===== Feature grid (marketing hardcode) ===== */}
      <div className="mx-auto mt-6 max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FeatureCard
            icon="👥"
            title="Nguồn ứng viên lớn"
            desc="Hàng triệu hồ sơ cập nhật mỗi ngày"
          />
          <FeatureCard
            icon="💼"
            title="Tin tuyển dụng đa ngành"
            desc="Phủ rộng mọi lĩnh vực và cấp bậc"
          />
          <FeatureCard
            icon="🛡️"
            title="Xác thực nhà tuyển dụng"
            desc="Hệ thống kiểm duyệt và cảnh báo"
          />
          <FeatureCard
            icon="✨"
            title="AI gợi ý phù hợp"
            desc="Đề xuất công việc / ứng viên thông minh"
          />
          <FeatureCard
            icon="🤖"
            title="Trợ lý tuyển dụng"
            desc="Tự động hóa tác vụ lặp lại"
          />
          <FeatureCard
            icon="📋"
            title="Quản lý quy trình"
            desc="Theo dõi pipeline phỏng vấn"
          />
        </div>
      </div>

      <div className="h-10" />
    </div>
  );
}
