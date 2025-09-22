"use client";
import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart as RBarChart,
  Bar,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { getSeries } from "@/components/admins/features/analytics/queries";

export function BarChart({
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
        <RBarChart
          data={data}
          margin={{ top: 10, right: 20, bottom: 0, left: 0 }}
        >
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
          <Bar dataKey="value" />
        </RBarChart>
      </ResponsiveContainer>
    </div>
  );
}
