"use client";

import { usePathname } from "next/navigation";
import {
  Briefcase,
  Building2,
  Home,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import React from "react";

/* =========================================================================
   4. TOP NAV — kết nối các trang admin khác
   ========================================================================= */

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  exact?: boolean;
};

export default function TopNav() {
  const pathname = usePathname();

  const items: NavItem[] = [
    {
      label: "Dashboard",
      href: "/admin",
      icon: <Home className="h-3.5 w-3.5" />,
    },
    {
      label: "Jobs",
      href: "/admin/jobs",
      icon: <Briefcase className="h-3.5 w-3.5" />,
    },
    {
      label: "Applications",
      href: "/admin/applications",
      icon: <Users className="h-3.5 w-3.5" />,
    },
    {
      label: "Subscriptions",
      href: "/admin/subscriptions",
      icon: <Users className="h-3.5 w-3.5" />,
    },
    {
      label: "Companies",
      href: "/admin/company",
      icon: <Building2 className="h-3.5 w-3.5" />,
    },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="border-b border-slate-800/70 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-500/10 text-emerald-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
              AI Company Dashboard
            </div>
            <div className="text-[11px] text-slate-400">
              Insight cho tuyển dụng & thương hiệu tuyển dụng
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-800 bg-slate-950/70 px-1.5 py-0.5 text-xs text-slate-300 md:flex">
          {items.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors ${
                  active
                    ? "bg-slate-100 text-slate-900"
                    : "hover:bg-slate-800/70"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-full border border-slate-700/60 bg-slate-900/60 text-slate-200 hover:bg-slate-800"
          >
            <Link href="/admin/company">
              <Settings className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
