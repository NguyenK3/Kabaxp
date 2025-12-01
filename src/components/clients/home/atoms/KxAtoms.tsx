// ==========================
// Atoms
// ==========================

import React from "react";
import { brand } from "@/components/clients/home/tokens/brand";
import Link from "next/link";

function KxLogo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        aria-hidden
      >
        <defs>
          <linearGradient
            id="kxp"
            x1="0"
            x2="1"
            y1="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor="#00E5FF"
            />
            <stop
              offset="100%"
              stopColor="#00B14F"
            />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          rx="8"
          fill="url(#kxp)"
        />
        <path
          d="M9 22c0-5 3.2-9 7.2-9 2.4 0 4.2 1.2 6 3.6"
          stroke="#fff"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-xl font-semibold lowercase text-slate-800">
        <Link href={"/"}>kabaxp</Link>
      </span>
    </div>
  );
}

function KxVDivider() {
  return <span className="h-6 w-px bg-slate-200" />;
}

function KxBadge({ children }: React.PropsWithChildren) {
  return (
    <span className="ml-2 rounded-full bg-amber-200/90 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
      {children}
    </span>
  );
}

function KxIconButton({
  label,
  children,
  counter,
  onClick,
  className = "",
}: React.PropsWithChildren<{
  label: string;
  counter?: number;
  onClick?: () => void;
  className?: string;
}>) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F3F5F7] ring-1 ring-slate-200 ${className}`}
    >
      {children}
      {typeof counter === "number" && counter > 0 && (
        <span className="absolute -right-1 -top-1 inline-flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full bg-emerald-500 px-1 text-[11px] font-bold text-white">
          {counter}
        </span>
      )}
    </button>
  );
}

function KxCard({
  className = "",
  children,
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl ${brand.ring} ${className}`}
    >
      {children}
    </div>
  );
}

function KxDropdownShell({
  title,
  widthClass = "w-80",
  children,
}: React.PropsWithChildren<{
  title: string;
  widthClass?: string;
}>) {
  return (
    <KxCard className={`absolute right-0 z-50 mt-2 ${widthClass}`}>
      <div className="border-b border-slate-100 px-4 py-3 text-[15px] font-semibold text-slate-700">
        {title}
      </div>
      {children}
    </KxCard>
  );
}

function KxMenuItem({
  icon: Icon,
  children,
}: { icon?: any } & React.PropsWithChildren) {
  return (
    <li className="flex items-center gap-3 rounded-lg px-3 py-2 text-[15px] text-slate-800 hover:bg-slate-50">
      {Icon && <Icon className="h-5 w-5 text-green-600" />}
      {children}
    </li>
  );
}

function KxSectionTitle({
  children,
  accent = false,
}: {
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "fonts-semibold text-[13px] uppercase tracking-wide text-green-600"
          : "fonts-semibold text-[11px] uppercase tracking-wide text-slate-400"
      }
    >
      {children}
    </div>
  );
}

export {
  KxLogo,
  KxVDivider,
  KxBadge,
  KxIconButton,
  KxCard,
  KxDropdownShell,
  KxMenuItem,
  KxSectionTitle,
};
