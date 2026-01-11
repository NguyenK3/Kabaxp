"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { getAccessToken, clearTokens } from "@/api/token";

type Role = "user" | "company" | "admin";

type Me = {
  id: number;
  email: string;
  roles?: Role[];
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";

function FullscreenLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100">
      <div className="flex flex-col items-center gap-2">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
        <p className="text-xs text-slate-400">Đang kiểm tra quyền truy cập…</p>
      </div>
    </div>
  );
}

function ForbiddenScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-slate-50">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 px-6 py-5 text-center shadow-xl">
        <h1 className="text-lg font-semibold">Không có quyền truy cập</h1>
        <p className="mt-2 text-sm text-slate-400">
          Khu vực này chỉ dành cho tài khoản{" "}
          <span className="font-semibold">company</span>.
        </p>
        <a
          href="/"
          className="mt-4 inline-flex rounded-lg bg-slate-800 px-4 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
        >
          Quay lại trang chủ
        </a>
      </div>
    </div>
  );
}

export default function CompanyOnlyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [status, setStatus] = React.useState<
    "loading" | "allowed" | "forbidden"
  >("loading");

  React.useEffect(() => {
    let cancelled = false;

    async function checkRole() {
      const token = getAccessToken();

      if (!token) {
        if (cancelled) return;
        setStatus("forbidden");
        router.replace("/auth/login");
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });

        if (res.status === 401) {
          clearTokens();
          router.replace("/auth/login");
          return;
        }

        if (!res.ok) {
          if (!cancelled) setStatus("forbidden");
          return;
        }

        const me: Me = await res.json();
        const roles = me.roles ?? [];

        if (!cancelled) {
          // ❗ chỉ cho company, chặn cả admin & user
          if (roles.includes("company") && !roles.includes("admin")) {
            setStatus("allowed");
          } else {
            setStatus("forbidden");
          }
        }
      } catch (err) {
        if (!cancelled) {
          setStatus("forbidden");
          router.replace("/auth/login");
        }
      }
    }

    const onAuthChanged = () => {
      if (cancelled) return;
      setStatus("loading");
      void checkRole();
    };

    window.addEventListener("auth:changed", onAuthChanged);

    void checkRole();

    return () => {
      cancelled = true;
      window.removeEventListener("auth:changed", onAuthChanged);
    };
  }, [router]);

  if (status === "loading") return <FullscreenLoader />;
  if (status === "forbidden") return <ForbiddenScreen />;

  return <>{children}</>;
}
