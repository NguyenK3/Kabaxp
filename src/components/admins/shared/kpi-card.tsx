"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export type Kpi = {
  key: string;
  label: string;
  value: number;
  unit?: string;
  delta: number;
  intent?: "good" | "bad" | "neutral";
};

export function KpiCard({ metric }: { metric: Kpi }) {
  const sign = metric.delta > 0 ? "+" : "";
  const variant =
    metric.intent === "bad"
      ? "destructive"
      : metric.intent === "good"
        ? "default"
        : "secondary";
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
        <Badge
          variant={variant}
          className="text-xs"
        >
          {sign}
          {metric.delta}%
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {metric.value}
          {metric.unit ?? ""}
        </div>
      </CardContent>
    </Card>
  );
}
