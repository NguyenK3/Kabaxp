/* =============================== UTILS =============================== */

import { Currency, JobStatus, Stage } from "@/components/admins/jobs/types";
import { useEffect, useState } from "react";

export const currencySymbol = (c: Currency) => (c === "USD" ? "$" : "₫");
export const stagePretty: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREEN: "Screen",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};
export const stageOrder: Stage[] = [
  "APPLIED",
  "SCREEN",
  "INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED",
];
export const jobStatusColor: Record<JobStatus, string> = {
  OPEN: "bg-emerald-100 text-emerald-700",
  PAUSED: "bg-amber-100 text-amber-700",
  CLOSED: "bg-rose-100 text-rose-700",
};

// avoid hydration diff for charts
export function useClientMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
