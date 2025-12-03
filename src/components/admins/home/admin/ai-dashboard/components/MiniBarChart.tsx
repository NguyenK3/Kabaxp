"use client";

import React from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type MiniBarChartProps = {
  title: string;
  data: { label: string; value: number }[];
  valueFormatter?: (v: number) => string;
};

export const MiniBarChart: React.FC<MiniBarChartProps> = ({
  title,
  data,
  valueFormatter,
}) => {
  const max = data.length ? Math.max(...data.map((d) => d.value)) : 0;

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
              <BarChart
                data={data}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="barGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#22d3ee"
                      stopOpacity={0.95}
                    />
                    <stop
                      offset="100%"
                      stopColor="#0ea5e9"
                      stopOpacity={0.5}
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
                  cursor={{ fill: "rgba(15,23,42,0.6)" }}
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
                <Bar
                  dataKey="value"
                  fill="url(#barGradient)"
                  radius={[8, 8, 0, 0]}
                  isAnimationActive
                />
              </BarChart>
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
