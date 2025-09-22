export type OverviewMetric = {
  key: string;
  label: string;
  value: number;
  delta: number;
  unit?: string;
  intent?: "good" | "bad" | "neutral";
};
export type ActivityItem = {
  id: string;
  actor: string;
  avatar?: string;
  action: string;
  entity: string;
  href: string;
  time: string;
  severity: "low" | "medium" | "high";
};

export function getOverviewMetrics(
  period: "7d" | "30d" | "90d"
): OverviewMetric[] {
  const base: OverviewMetric[] = [
    {
      key: "openReqs",
      label: "Open Reqs",
      value: 42,
      delta: 6,
      intent: "good",
    },
    {
      key: "newApplicants",
      label: "New Applicants",
      value: period === "7d" ? 312 : period === "30d" ? 1320 : 3811,
      delta: -3,
      intent: "neutral",
    },
    {
      key: "interviews",
      label: "Interviews",
      value: period === "7d" ? 58 : 242,
      delta: 9,
      intent: "good",
    },
    {
      key: "offers",
      label: "Offers Sent",
      value: period === "7d" ? 7 : 29,
      delta: 2,
      intent: "good",
    },
    {
      key: "acceptRate",
      label: "Offer Acceptance",
      value: 74,
      unit: "%",
      delta: 4,
      intent: "good",
    },
    {
      key: "timeToHire",
      label: "Median TTH",
      value: 34,
      unit: "d",
      delta: -5,
      intent: "good",
    },
    {
      key: "pipelineHealth",
      label: "Pipeline Health",
      value: 62,
      unit: "%",
      delta: 1,
      intent: "neutral",
    },
    {
      key: "quality",
      label: "Quality of Hire",
      value: 7.9,
      unit: "/10",
      delta: 1,
      intent: "good",
    },
  ];
  return base;
}

export function getRecentActivities(): ActivityItem[] {
  return [
    {
      id: "1",
      actor: "Alice Nguyen",
      action: "approved offer for",
      entity: "Backend Engineer",
      href: "/offers/123",
      time: "2h ago",
      severity: "high",
    },
    {
      id: "2",
      actor: "Chris Lee",
      action: "scheduled onsite for",
      entity: "Mobile Lead",
      href: "/interviews/789",
      time: "4h ago",
      severity: "medium",
    },
    {
      id: "3",
      actor: "Dana Tran",
      action: "moved to Tech Screen:",
      entity: "Data Scientist #5442",
      href: "/applications/5442",
      time: "7h ago",
      severity: "low",
    },
    {
      id: "4",
      actor: "Bao Pham",
      action: "left feedback on",
      entity: "Fullstack Engineer",
      href: "/candidates/33",
      time: "1d ago",
      severity: "low",
    },
  ];
}

export function getSeries(
  key: "tth" | "conversion" | "cohort" | "forecast" | "anomaly" | "source"
) {
  const labels = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];
  switch (key) {
    case "tth":
      return labels.map((l, i) => ({
        label: l,
        value: 40 - Math.round(Math.sin(i) * 6 + i / 3),
      }));
    case "conversion":
      return labels.map((l, i) => ({
        label: l,
        value: Math.max(10, 70 - i * 4 + (i % 2 === 0 ? 6 : -3)),
      }));
    case "cohort":
      return labels.map((l, i) => ({
        label: l,
        value: Math.max(20, 100 - i * 9),
      }));
    case "forecast":
      return labels.map((l, i) => ({
        label: l,
        value: 5 + i * 1.8 + (i % 3 === 0 ? 2 : 0),
      }));
    case "anomaly":
      return labels.map((l, i) => ({
        label: l,
        value: i === 3 || i === 6 ? 92 : 35 + (i % 5) * 7,
      }));
    case "source":
      return [
        { label: "Referral", value: 128 },
        { label: "Inbound", value: 240 },
        { label: "Agency", value: 56 },
        { label: "Campus", value: 88 },
        { label: "Outbound", value: 164 },
      ];
  }
}

export function getAnalyticsSeries(segment: string) {
  const s = segment.toLowerCase();
  const multiplier = s === "engineering" ? 1.2 : s === "gtm" ? 0.9 : 1;
  return {
    offerAcceptance: Math.round(70 * multiplier),
    medianTTH: Math.round(32 / multiplier),
  };
}
