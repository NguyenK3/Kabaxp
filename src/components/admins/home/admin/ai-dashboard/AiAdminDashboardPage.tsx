"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Toaster, toast } from "sonner";
import { useRouter } from "next/navigation";

import { MiniBarChart } from "./components/MiniBarChart";
import { AiSummaryPanel } from "./components/AiSummaryPanel";
import {
  AdminDashboardResponse,
  AdminDashboardStats,
  formatCurrency,
  formatDate,
} from "./types";
import { apiFetch } from "@/api/token";
import { MiniLineChart } from "@/components/admins/home/admin/ai-dashboard/components/MiniLineChart"; // <── dùng helper token.ts

const CURRENT_YEAR = new Date().getFullYear();

export default function AiAdminDashboardPage() {
  const router = useRouter();

  const [year, setYear] = useState<number>(CURRENT_YEAR);
  const [data, setData] = useState<AdminDashboardResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const availableYears = useMemo(() => {
    if (!data?.stats) return [];
    const set = new Set<number>();
    data.stats.companies.byYear.forEach((y) => set.add(y.year));
    data.stats.users.byYear.forEach((y) => set.add(y.year));
    data.stats.subscriptions.byYear.forEach((y) => set.add(y.year));
    data.stats.revenue.byYear.forEach((y) => set.add(y.year));
    return Array.from(set).sort((a, b) => a - b);
  }, [data]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        params.set("year", String(year));
        params.set("withAi", "true");

        // Dùng apiFetch: tự gắn Bearer token + refresh token nếu cần
        const res = await apiFetch(
          `/users/ai-admin-dashboard?${params.toString()}`
        );

        const json: AdminDashboardResponse = await res.json();
        setData(json);
      } catch (err: any) {
        console.error(err);

        if (err instanceof Error && err.message === "UNAUTHORIZED") {
          // token hết hạn / refresh fail → điều hướng về trang login
          toast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
          router.push("/auth/login"); // đổi path theo project của bạn
          return;
        }

        toast.error("Không tải được dữ liệu dashboard admin.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year, router]);

  const stats: AdminDashboardStats | null = data?.stats ?? null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Toaster
        richColors
        position="top-right"
      />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl font-semibold tracking-tight md:text-2xl"
            >
              AI Admin Dashboard
            </motion.h1>
            {stats && (
              <p className="mt-1 text-xs text-slate-400">
                Năm thống kê:{" "}
                <span className="font-medium text-slate-100">
                  {stats.range.year}
                </span>{" "}
                · Từ{" "}
                <span className="font-mono">
                  {formatDate(stats.range.from)}
                </span>{" "}
                đến{" "}
                <span className="font-mono">{formatDate(stats.range.to)}</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400">Năm:</label>
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            >
              {availableYears.length === 0 && (
                <option value={year}>{year}</option>
              )}
              {availableYears.map((y) => (
                <option
                  key={y}
                  value={y}
                >
                  {y}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Loading overlay */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-xs text-slate-300"
          >
            Đang tải dữ liệu dashboard...
          </motion.div>
        )}

        {!stats && !loading && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-300">
            Chưa có dữ liệu để hiển thị.
          </div>
        )}

        {stats && (
          <>
            {/* Top KPI cards */}
            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <KpiCard
                title="Tổng công ty"
                value={stats.companies.total}
                subtitle={`Công ty mới năm ${stats.range.year}: ${stats.companies.thisYear}`}
              />
              <KpiCard
                title="Tổng người dùng"
                value={stats.users.total}
                subtitle={`Đăng ký mới năm ${stats.range.year}: ${stats.users.thisYear}`}
              />
              <KpiCard
                title="Subscriptions active"
                value={stats.subscriptions.active}
                subtitle={`Expired: ${stats.subscriptions.expired}`}
              />
              <KpiCard
                title="Doanh thu năm nay"
                value={formatCurrency(
                  stats.revenue.thisYear,
                  stats.revenue.currency
                )}
                subtitle={
                  stats.revenue.arpuThisYear != null
                    ? `ARPU: ${formatCurrency(
                        stats.revenue.arpuThisYear,
                        stats.revenue.currency
                      )}/company`
                    : "ARPU: chưa xác định"
                }
              />
            </section>

            {/* Companies + Users */}
            <section className="grid gap-4 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <h2 className="text-sm font-semibold text-slate-100">
                  Companies overview
                </h2>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <StatRow
                    label="Tổng số công ty"
                    value={stats.companies.total}
                  />
                  <StatRow
                    label={`Công ty mới năm ${stats.range.year}`}
                    value={stats.companies.thisYear}
                  />
                  <StatRow
                    label="Từng mua gói (everSubscribed)"
                    value={stats.companies.everSubscribed}
                  />
                  <StatRow
                    label="Đang có gói active"
                    value={stats.companies.withActiveSubscription}
                  />
                </div>
                <MiniBarChart
                  title="Công ty theo năm"
                  data={stats.companies.byYear.map((y) => ({
                    label: String(y.year),
                    value: y.count,
                  }))}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <h2 className="text-sm font-semibold text-slate-100">
                  Users overview
                </h2>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <StatRow
                    label="Tổng người dùng"
                    value={stats.users.total}
                  />
                  <StatRow
                    label={`User mới năm ${stats.range.year}`}
                    value={stats.users.thisYear}
                  />
                  <StatRow
                    label="Active 30 ngày gần nhất"
                    value={stats.users.activeLast30d ?? 0}
                  />
                </div>
                <MiniLineChart
                  title="Người dùng theo năm"
                  data={stats.users.byYear.map((y) => ({
                    label: String(y.year),
                    value: y.count,
                  }))}
                />
              </motion.div>
            </section>

            {/* Subscriptions + Revenue */}
            <section className="grid gap-4 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-100">
                    Subscriptions
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <StatRow
                    label="Active subscriptions"
                    value={stats.subscriptions.active}
                  />
                  <StatRow
                    label="Expired subscriptions"
                    value={stats.subscriptions.expired}
                  />
                </div>
                <MiniLineChart
                  title="Subscriptions theo năm"
                  data={stats.subscriptions.byYear.map((y) => ({
                    label: String(y.year),
                    value: y.count,
                  }))}
                />
                <div>
                  <h3 className="mb-1 text-xs font-semibold text-slate-300">
                    Phân bổ theo plan
                  </h3>
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80">
                    <table className="min-w-full border-separate border-spacing-0 text-xs">
                      <thead>
                        <tr className="bg-slate-900/80 text-slate-300">
                          <th className="px-3 py-2 text-left font-medium">
                            Plan
                          </th>
                          <th className="px-3 py-2 text-right font-medium">
                            Active
                          </th>
                          <th className="px-3 py-2 text-right font-medium">
                            Total
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.subscriptions.byPlan.map((p) => (
                          <tr
                            key={p.planCode}
                            className="border-t border-slate-800/80"
                          >
                            <td className="px-3 py-1.5 font-medium text-slate-100">
                              {p.planCode}
                            </td>
                            <td className="px-3 py-1.5 text-right text-slate-200">
                              {p.activeCount}
                            </td>
                            <td className="px-3 py-1.5 text-right text-slate-400">
                              {p.totalCount}
                            </td>
                          </tr>
                        ))}
                        {stats.subscriptions.byPlan.length === 0 && (
                          <tr>
                            <td
                              colSpan={3}
                              className="px-3 py-2 text-center text-slate-500"
                            >
                              Chưa có dữ liệu plan.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-100">
                    Revenue
                  </h2>
                  <span className="text-[10px] text-slate-400">
                    Currency: {stats.revenue.currency || "VND"}
                  </span>
                </div>

                <MiniBarChart
                  title="Doanh thu theo năm"
                  data={stats.revenue.byYear.map((y) => ({
                    label: String(y.year),
                    value: y.amount,
                  }))}
                  valueFormatter={(v) =>
                    formatCurrency(v, stats.revenue.currency)
                  }
                />

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <StatRow
                    label={`Doanh thu năm ${stats.range.year}`}
                    value={formatCurrency(
                      stats.revenue.thisYear,
                      stats.revenue.currency
                    )}
                  />
                  <StatRow
                    label="ARPU (nếu có)"
                    value={
                      stats.revenue.arpuThisYear != null
                        ? formatCurrency(
                            stats.revenue.arpuThisYear,
                            stats.revenue.currency
                          )
                        : "N/A"
                    }
                  />
                </div>
              </motion.div>
            </section>

            {/* AI Summary */}
            <section>
              <AiSummaryPanel summary={data?.aiSummary ?? null} />
            </section>
          </>
        )}
      </main>
    </div>
  );
}

type StatRowProps = {
  label: string;
  value: number | string;
};

const StatRow: React.FC<StatRowProps> = ({ label, value }) => (
  <div className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2">
    <p className="text-[11px] text-slate-400">{label}</p>
    <p className="mt-0.5 text-sm font-semibold text-slate-100">{value}</p>
  </div>
);

type KpiCardProps = {
  title: string;
  value: number | string;
  subtitle?: string;
};

const KpiCard: React.FC<KpiCardProps> = ({ title, value, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-950/80 to-slate-900/80 p-4 shadow-md"
  >
    <p className="text-xs text-slate-400">{title}</p>
    <p className="mt-1 text-xl font-semibold text-slate-50">{value}</p>
    {subtitle && <p className="mt-1 text-[11px] text-slate-400">{subtitle}</p>}
  </motion.div>
);
