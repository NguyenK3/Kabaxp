"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Sparkles, Layers } from "lucide-react";
import { BiUser } from "react-icons/bi";

const NAV_ITEMS = [
  {
    href: "/admin/manager",
    label: "AI Dashboard",
    icon: Sparkles,
  },
  {
    href: "/admin/plan", // chỉnh lại nếu route của bạn khác
    label: "Quản trị gói",
    icon: Layers,
  },
  {
    href: "/admin/roles",
    label: "Quản trị vai trò",
    icon: BiUser,
  },
];

export function AdminTopNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 md:px-6 lg:px-8">
        {/* logo / brand */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-slate-200">
              Admin Console
            </p>
            <p className="text-[11px] text-slate-500">
              Quản trị hệ thống & billing
            </p>
          </div>
        </div>

        {/* nav items */}
        <div className="flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/80 px-1 text-xs">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex items-center gap-1.5 px-3 py-1.5"
              >
                {active && (
                  <motion.span
                    layoutId="admin-topnav-active"
                    className="absolute inset-0 rounded-full bg-sky-500/15"
                    transition={{ type: "spring", stiffness: 280, damping: 25 }}
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-sky-300" />
                  <span
                    className={
                      "whitespace-nowrap " +
                      (active
                        ? "font-semibold text-slate-100"
                        : "text-slate-400")
                    }
                  >
                    {item.label}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
