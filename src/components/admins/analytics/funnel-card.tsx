"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const stages = [
  { label: "Applied", value: 100 },
  { label: "Screen", value: 62 },
  { label: "Tech", value: 38 },
  { label: "Onsite", value: 24 },
  { label: "Offer", value: 11 },
  { label: "Accept", value: 8 },
];

export function FunnelCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Funnel</CardTitle>
        <CardDescription>Conversion by recruiting stages</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {stages.map((s) => (
          <div key={s.label}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span>{s.label}</span>
              <span className="text-muted-foreground">{s.value}%</span>
            </div>
            <Progress value={s.value} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
