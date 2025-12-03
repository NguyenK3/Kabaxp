"use client";

import React from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type DataPoint = { label: string; value: number };

type MiniLineChartProps = {
  title: string;
  data: DataPoint[];
  valueFormatter?: (v: number) => string;
  variant?: "line" | "area"; // line: chỉ line, area: có fill
};

export const MiniLineChart: React.FC<MiniLineChartProps> = ({
  title,
  data,
  valueFormatter,
  variant = "line",
}) => {
  const max = data.length ? Math.max(...data.map((d) => d.value)) : 0;

  const ChartComponent = variant === "area" ? AreaChart : LineChart;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      </div>

      {data.length === 0 && (
        <p className="text-xs text-slate-500">Chưa có dữ liệu.</p>
      )}

      {data.length > 0 && (
        <>
          <div className="h-52 w-full">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <ChartComponent
                data={data}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="areaGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#22d3ee"
                      stopOpacity={0.45}
                    />
                    <stop
                      offset="100%"
                      stopColor="#0f172a"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#1f2937"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  stroke="#9ca3af"
                  tickLine={false}
                  axisLine={{ stroke: "#4b5563" }}
                  style={{ fontSize: 10 }}
                />
                <YAxis
                  stroke="#9ca3af"
                  tickLine={false}
                  axisLine={{ stroke: "#4b5563" }}
                  style={{ fontSize: 10 }}
                  width={36}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ stroke: "#0ea5e9", strokeWidth: 1 }}
                  contentStyle={{
                    backgroundColor: "#020617",
                    border: "1px solid #1e293b",
                    borderRadius: "0.5rem",
                    fontSize: "11px",
                    color: "#e5e7eb",
                  }}
                  labelStyle={{ color: "#9ca3af" }}
                  formatter={(value) =>
                    valueFormatter
                      ? valueFormatter(value as number)
                      : (value as number)
                  }
                />

                {variant === "area" && (
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#38bdf8"
                    strokeWidth={1.6}
                    fill="url(#areaGradient)"
                    isAnimationActive
                  />
                )}

                {variant === "line" && (
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#38bdf8"
                    strokeWidth={1.8}
                    dot={{ r: 3, strokeWidth: 1, stroke: "#0f172a" }}
                    activeDot={{ r: 4 }}
                    isAnimationActive
                  />
                )}
              </ChartComponent>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 flex justify-between text-[10px] text-slate-500">
            <span>0</span>
            <span className="font-medium">Max: {max}</span>
          </div>
        </>
      )}
    </div>
  );
};
