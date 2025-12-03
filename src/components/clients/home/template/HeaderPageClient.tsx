"use client";

import { domAnimation, LazyMotion, m } from "motion/react";
import { KxBadge, KxLogo } from "@/components/clients/home/atoms/KxAtoms";
import { MegaMenu } from "@/components/clients/home/organisms/MegaMenu";
import LoggedInControls from "@/components/clients/home/organisms/LoggedInControls";
import { Menu } from "lucide-react";
import Link from "next/link";
import { brand } from "@/components/clients/home/tokens/brand";
import { usePathname, useSearchParams } from "next/navigation";
import * as React from "react";
import { getAccessToken, isAccessTokenExpired, clearTokens } from "@/api/token";

function buildNext(pathname: string, sp: URLSearchParams) {
  const qs = sp.toString();
  const here = qs ? `${pathname}?${qs}` : pathname;
  return encodeURIComponent(here);
}

export default function HeaderPageClient() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  React.useEffect(() => {
    const check = () => {
      const token = getAccessToken();

      if (!token) {
        setIsLoggedIn(false);
        return;
      }

      // ✅ token hết hạn => logout local và cập nhật UI
      if (isAccessTokenExpired(token)) {
        clearTokens();
        setIsLoggedIn(false);
        window.dispatchEvent(new Event("auth:changed"));
        return;
      }

      setIsLoggedIn(true);
    };

    check();

    // ✅ tự check định kỳ để hết hạn là UI đổi ngay
    const interval = setInterval(check, 15_000);

    window.addEventListener("auth:changed", check);
    return () => {
      clearInterval(interval);
      window.removeEventListener("auth:changed", check);
    };
  }, []);

  const pathname = usePathname();
  const spRaw = useSearchParams();
  const sp = new URLSearchParams(spRaw ? spRaw.toString() : "");
  const next = buildNext(pathname || "/", sp);

  return (
    <LazyMotion features={domAnimation}>
      <m.header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-3 sm:px-6 lg:px-8">
          <KxLogo />

          <nav className="hidden items-center gap-7 md:flex">
            <Link href={"/cv"}>Tạo CV</Link>
            <Link href={"/company"}>Giới thiệu công ty</Link>
            <Link
              href="/pricing"
              className="flex items-center text-[15px] font-medium text-slate-700 hover:text-slate-900"
            >
              Kabaxp <KxBadge>Enterp</KxBadge>
            </Link>
          </nav>

          <div className="ml-auto hidden items-center gap-3 md:flex">
            {isLoggedIn ? (
              <LoggedInControls />
            ) : (
              <>
                <Link
                  href={`/auth/register?next=${next}`}
                  className="rounded-full border px-4 py-2 text-[15px] font-semibold"
                  style={{ borderColor: brand.green, color: brand.green }}
                >
                  Đăng ký
                </Link>
                <Link
                  href={`/auth/login?next=${next}`}
                  className="rounded-full px-4 py-2 text-[15px] font-semibold text-white"
                  style={{ background: brand.green }}
                >
                  Đăng nhập
                </Link>
              </>
            )}
          </div>

          <div className="ml-auto md:hidden">
            <button
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </m.header>
    </LazyMotion>
  );
}
