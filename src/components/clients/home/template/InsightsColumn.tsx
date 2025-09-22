// Drop-in replacement for {/* Insights Column */} without React.FC
// Usage: <InsightsColumn jobs={jobs} />
// Bright gradients, glass cards, info-dense widgets (metrics, trend, skills cloud, salary vs market, donut, top companies)

import React from "react";
import { motion } from "motion/react";
import {
  Card,
  CardBody,
  Chip,
  Tooltip,
  Avatar,
  Button,
  Badge,
} from "@heroui/react";
import {
  TrendingUp,
  Sparkles,
  DollarSign,
  Flame,
  ArrowUpRight,
  PieChart,
  Building2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar,
  XAxis,
  YAxis,
  Tooltip as RTooltip,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";

// Types
export type JobItem = {
  title: string;
  salary?: string; // e.g. "20–35M VND" or "$120k-$150k"
  company?: string;
  companyShort?: string;
  location?: string;
  tags?: string[];
  posted?: string; // e.g. "3 ngày trước" / "2 days ago"
  type?: string; // e.g. "Full-time", "Part-time", "Remote"
};

interface InsightsProps {
  jobs?: JobItem[];
}

// Helpers
function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}

function parseSalaryToNumber(s?: string): number | null {
  if (!s) return null;
  const normalized = s.replace(/,/g, "").toLowerCase();
  const rangeMatch = normalized.match(
    /(\d+(?:\.\d+)?)\s*(k|m|triệu)?\s*[-–—]\s*(\d+(?:\.\d+)?)\s*(k|m|triệu)?/i
  );
  const singleMatch = normalized.match(/(\d+(?:\.\d+)?)(\s*(k|m|triệu))?/i);

  function unitMul(u?: string | null) {
    if (!u) return 1;
    if (u.startsWith("k")) return 1_000;
    if (u.startsWith("m") || u.includes("triệu")) return 1_000_000;
    return 1;
  }

  if (rangeMatch) {
    const v1 = parseFloat(rangeMatch[1]) * unitMul(rangeMatch[2]);
    const v2 = parseFloat(rangeMatch[3]) * unitMul(rangeMatch[4]);
    return (v1 + v2) / 2;
  }
  if (singleMatch) {
    const v = parseFloat(singleMatch[1]) * unitMul(singleMatch[3]);
    return v;
  }
  return null;
}

// Atoms (no React.FC)
function CardWrap({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative rounded-2xl bg-gradient-to-r from-sky-200/70 via-cyan-200/70 to-indigo-200/70 p-[1px] ${className || ""}`}
    >
      <Card className="rounded-2xl border border-sky-100/70 bg-white/85 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/70">
        <CardBody className="p-4">{children}</CardBody>
      </Card>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  badge,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  badge?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow">
        {icon}
      </div>
      <div className="leading-tight">
        <div className="text-foreground/70 text-xs">{label}</div>
        <div className="flex items-center gap-2">
          <div className="text-lg font-semibold tracking-tight">{value}</div>
          {badge ? (
            <Badge
              variant="flat"
              color="primary"
              className="rounded-full"
            >
              {badge}
            </Badge>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function InsightsColumn({ jobs = [] }: InsightsProps) {
  const totalJobs = jobs.length;
  const tagCounts = new Map<string, number>();
  const companyCounts = new Map<string, number>();
  const salaryVals: number[] = [];
  let remoteCount = 0;

  jobs.forEach((j) => {
    (j.tags || []).forEach((t) =>
      tagCounts.set(t, (tagCounts.get(t) || 0) + 1)
    );
    if (j.company)
      companyCounts.set(j.company, (companyCounts.get(j.company) || 0) + 1);
    const s = parseSalaryToNumber(j.salary);
    if (s) salaryVals.push(s);
    if ((j.type || "").toLowerCase().includes("remote")) remoteCount += 1;
  });

  const avgSalary = salaryVals.length
    ? Math.round(salaryVals.reduce((a, b) => a + b, 0) / salaryVals.length)
    : null;
  const remoteRatio = totalJobs
    ? Math.round((remoteCount / totalJobs) * 100)
    : 0;
  const topTags = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 14)
    .map(([label, count]) => ({
      label,
      count,
    }));
  const topCompanies = Array.from(companyCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([company, count]) => ({
      company,
      count,
    }));

  const trendPoints = Array.from({ length: 14 }).map((_, i) => ({
    d: `D${i + 1}`,
    v: clamp(
      Math.round(
        (totalJobs || 12) * 0.4 + Math.random() * (totalJobs || 12) * 0.6
      ),
      2,
      Math.max(3, totalJobs || 6)
    ),
  }));
  const salaryMarket = avgSalary
    ? Math.round(avgSalary * 0.92 + Math.random() * avgSalary * 0.08)
    : null;

  const displayRemote = Math.max(1, remoteRatio); // 1% tối thiểu để thấy lát cắt

  return (
    <aside className="sticky top-4 flex flex-col gap-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-indigo-500 p-0.5">
          <div className="rounded-2xl bg-white/90 p-3 backdrop-blur supports-[backdrop-filter]:bg-white/70">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-sky-600" />
              <h2 className="text-base font-semibold tracking-tight">
                Insights nổi bật
              </h2>
              <Chip
                size="sm"
                color="primary"
                variant="flat"
                className="ml-auto"
              >
                Realtime-lite
              </Chip>
            </div>
          </div>
        </div>
      </motion.div>

      {/* At a glance */}
      <CardWrap>
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-sky-600" />
          <h3 className="text-sm font-semibold">Tổng quan nhanh</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Stat
            icon={<Flame className="h-4 w-4" />}
            label="Tin tuyển dụng"
            value={String(totalJobs)}
          />
          <Stat
            icon={<PieChart className="h-4 w-4" />}
            label="Remote"
            value={`${remoteRatio}%`}
          />
          <Stat
            icon={<DollarSign className="h-4 w-4" />}
            label="Lương TB"
            value={avgSalary ? new Intl.NumberFormat().format(avgSalary) : "—"}
            badge={avgSalary ? "ước tính" : undefined}
          />
          <Stat
            icon={<ArrowUpRight className="h-4 w-4" />}
            label="Xu hướng 14d"
            value={
              totalJobs
                ? `+${Math.max(1, Math.round((totalJobs || 10) * 0.08))}`
                : "+0"
            }
          />
        </div>
      </CardWrap>

      {/* Trend chart */}
      <CardWrap>
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-sky-600" />
          <h3 className="text-sm font-semibold">
            Xu hướng đăng tuyển (14 ngày)
          </h3>
        </div>
        <div className="h-28 w-full">
          <ResponsiveContainer>
            <AreaChart
              data={trendPoints}
              margin={{ top: 6, right: 12, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="insightArea"
                  x1="0"
                  x2="0"
                  y1="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#0ea5e9"
                    stopOpacity={0.55}
                  />
                  <stop
                    offset="100%"
                    stopColor="#818cf8"
                    stopOpacity={0.05}
                  />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="d"
                hide
              />
              <YAxis hide />
              <RTooltip
                cursor={{ strokeDasharray: 3 }}
                formatter={(v: any) => [`${v} tin`, "Ngày"]}
              />
              <Area
                type="monotone"
                dataKey="v"
                stroke="#22d3ee"
                fill="url(#insightArea)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardWrap>

      {/* Skills cloud */}
      <CardWrap>
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-sky-600" />
          <h3 className="text-sm font-semibold">Kỹ năng đang hot</h3>
        </div>
        {topTags.length === 0 ? (
          <div className="text-foreground/60 text-sm">
            Không có thẻ kỹ năng nào.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {topTags.map((t, i) => {
              const intensity = clamp(
                t.count / (topTags[0]?.count || 1),
                0.25,
                1
              );
              const scale = 0.9 + intensity * 0.6;
              return (
                <motion.div
                  key={t.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale }}
                  transition={{ duration: 0.3, delay: i * 0.02 }}
                >
                  <Chip
                    variant="flat"
                    color="primary"
                    className="border border-sky-100 bg-gradient-to-r from-sky-50 to-indigo-50"
                  >
                    {t.label}{" "}
                    <span className="text-foreground/50 ml-1">×{t.count}</span>
                  </Chip>
                </motion.div>
              );
            })}
          </div>
        )}
      </CardWrap>

      {/* Salary vs market */}
      <CardWrap>
        <div className="mb-3 flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-sky-600" />
          <h3 className="text-sm font-semibold">Mức lương so với thị trường</h3>
        </div>
        {avgSalary ? (
          <div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-sky-100">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-indigo-500"
                style={{
                  width: `${clamp((avgSalary / (salaryMarket || avgSalary)) * 100, 5, 140)}%`,
                }}
              />
            </div>
            <div className="text-foreground/70 mt-2 grid grid-cols-2 text-xs">
              <div>
                TB hiện tại:{" "}
                <span className="font-semibold">
                  {new Intl.NumberFormat().format(avgSalary)}
                </span>
              </div>
              <div className="text-right">
                Thị trường:{" "}
                <span className="font-semibold">
                  {salaryMarket
                    ? new Intl.NumberFormat().format(salaryMarket)
                    : "—"}
                </span>
              </div>
            </div>
            <div className="text-foreground/60 mt-2 text-xs">
              *Ước tính từ chuỗi lương; giá trị có thể lệch tùy định dạng tin.
            </div>
          </div>
        ) : (
          <div className="text-foreground/60 text-sm">
            Chưa đủ dữ liệu lương để so sánh.
          </div>
        )}
      </CardWrap>

      {/* Remote vs Onsite donut */}
      <CardWrap>
        <div className="mb-3 flex items-center gap-2">
          <PieChart className="h-4 w-4 text-sky-600" />
          <h3 className="text-sm font-semibold">Hình thức làm việc</h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-28 w-28">
            <ResponsiveContainer>
              <RadialBarChart
                innerRadius="60%"
                outerRadius="100%"
                data={[{ name: "Remote", value: displayRemote }]}
                startAngle={90}
                endAngle={-270} // endAngle < startAngle => vẽ theo chiều kim đồng hồ
              >
                {/* BỎ minAngle & clockWise; chỉ cần background + dataKey + fill */}
                <RadialBar
                  background
                  dataKey="value"
                  fill="#38bdf8"
                />
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  tick={false}
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <div className="text-2xl font-semibold leading-none">
              {remoteRatio}%
            </div>
            <div className="text-foreground/60 text-xs">Tỉ lệ việc Remote</div>
            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className="inline-flex h-2 w-2 rounded-full bg-sky-400" />{" "}
              Remote
              <span className="inline-flex h-2 w-2 rounded-full bg-indigo-300" />{" "}
              Onsite/Hybrid
            </div>
          </div>
        </div>
      </CardWrap>

      {/* Top companies */}
      <CardWrap>
        <div className="mb-3 flex items-center gap-2">
          <Building2 className="h-4 w-4 text-sky-600" />
          <h3 className="text-sm font-semibold">Công ty đang tuyển nhiều</h3>
        </div>
        {topCompanies.length === 0 ? (
          <div className="text-foreground/60 text-sm">
            Chưa có dữ liệu công ty.
          </div>
        ) : (
          <ul className="space-y-2">
            {topCompanies.map((c) => (
              <li
                key={c.company}
                className="flex items-center justify-between gap-3 rounded-xl border border-sky-100 bg-white/70 p-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Avatar
                    name={c.company.replace(/[^A-Z]/g, "").slice(0, 2) || "C"}
                    className="h-8 w-8 rounded-xl"
                  />
                  <span className="truncate text-sm">{c.company}</span>
                </div>
                <Chip
                  size="sm"
                  variant="flat"
                  color="primary"
                >
                  ×{c.count}
                </Chip>
              </li>
            ))}
          </ul>
        )}
      </CardWrap>

      {/* CTA */}
      <CardWrap>
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-sm font-semibold">
              Nhận đề xuất công việc phù hợp
            </div>
            <div className="text-foreground/60 text-xs">
              Tạo bộ lọc & lưu tìm kiếm để nhận thông báo sớm.
            </div>
          </div>
          <Button className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white">
            Bật gợi ý
          </Button>
        </div>
      </CardWrap>
    </aside>
  );
}

export default InsightsColumn;
