// app/admin/jobs/SubscriptionDashboardPage.tsx
import { redirect } from "next/navigation";
import JobsPage from "@/components/admins/jobs/JobsPage";

export default function AdminJobsPage({
  searchParams,
}: {
  searchParams: { companyId?: string; companyName?: string };
}) {
  const companyId = searchParams.companyId;
  const companyName = searchParams.companyName ?? "";

  // Không có companyId => bắt buộc qua chọn công ty (server-side)
  if (!companyId) {
    redirect("/admin/jobs/select-company");
  }

  // render client UI
  return (
    <JobsPage
      companyId={Number(companyId)}
      companyName={companyName}
    />
  );
}
