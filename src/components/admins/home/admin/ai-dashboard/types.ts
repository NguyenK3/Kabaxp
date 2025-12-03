// app/admin/ai-dashboard/types.ts

export type YearCount = {
  year: number;
  count: number;
};

export type YearAmount = {
  year: number;
  amount: number;
};

export type PlanDistribution = {
  planCode: string;
  activeCount: number;
  totalCount: number;
};

export type AdminDashboardStats = {
  range: {
    year: number;
    from: string; // ISO
    to: string; // ISO
  };
  companies: {
    total: number;
    thisYear: number;
    byYear: YearCount[];
    everSubscribed: number;
    withActiveSubscription: number;
  };
  users: {
    total: number;
    thisYear: number;
    byYear: YearCount[];
    activeLast30d?: number;
  };
  subscriptions: {
    active: number;
    expired: number;
    byYear: YearCount[];
    byPlan: PlanDistribution[];
  };
  revenue: {
    currency: string;
    thisYear: number;
    byYear: YearAmount[];
    arpuThisYear?: number;
  };
};

export type AiAdminDashboardOutputTag =
  | "growth"
  | "churn_risk"
  | "high_churn"
  | "stable"
  | "early_stage"
  | "mature"
  | "revenue_up"
  | "revenue_down";

export type AiAdminDashboardOutput = {
  highlights: string[];
  growthInsights?: string[];
  risks?: string[];
  recommendations?: string[];
  tags?: AiAdminDashboardOutputTag[];
};

export type AdminDashboardResponse = {
  stats: AdminDashboardStats;
  aiSummary: AiAdminDashboardOutput | null;
};

// Helpers
export const formatCurrency = (
  value: number,
  currency: string = "VND",
  locale: string = "vi-VN"
) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (iso: string, locale: string = "vi-VN") =>
  new Date(iso).toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
