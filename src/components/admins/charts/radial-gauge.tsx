"use client";
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from "recharts";

export function RadialGauge({
  value,
  min = 0,
  max = 100,
  suffix = "%",
}: {
  value: number;
  min?: number;
  max?: number;
  suffix?: string;
}) {
  const pct = Math.max(min, Math.min(value, max));
  const data = [{ name: "value", value: pct, fill: "currentColor" }];
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer>
        <RadialBarChart
          data={data}
          innerRadius="70%"
          outerRadius="100%"
          startAngle={180}
          endAngle={0}
        >
          <PolarAngleAxis
            type="number"
            domain={[min, max]}
            tick={false}
          />
          <RadialBar
            dataKey="value"
            cornerRadius={8}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="-mt-40 flex items-center justify-center">
        <div className="text-3xl font-semibold">
          {pct}
          {suffix}
        </div>
      </div>
    </div>
  );
}
