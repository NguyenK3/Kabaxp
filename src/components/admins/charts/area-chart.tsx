"use client";
import { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart as RAreaChart,
  Area,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { getSeries } from "@/components/admins/features/analytics/queries";

export function AreaChart({
  dataKey,
}: {
  dataKey: Parameters<typeof getSeries>[0];
}) {
  const data = useMemo(() => getSeries(dataKey), [dataKey]);
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <RAreaChart
          data={data}
          margin={{ top: 10, right: 20, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient
              id="primary"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="currentColor"
                stopOpacity={0.4}
              />
              <stop
                offset="95%"
                stopColor="currentColor"
                stopOpacity={0.05}
              />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={36}
          />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="value"
            stroke="currentColor"
            fillOpacity={1}
            fill="url(#primary)"
          />
        </RAreaChart>
      </ResponsiveContainer>
    </div>
  );
}
