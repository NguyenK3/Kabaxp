import SubscriptionDashboardPage from "@/components/admins/subscriptions/SubscriptionDashboardPage";
import { redirect } from "next/navigation";
import TopNav from "@/components/admins/home/TopNav";
import * as React from "react";

const SubscriptionsAdminPage = ({
  searchParams,
}: {
  searchParams: { companyId?: string; companyName?: string };
}) => {
  const companyId = searchParams.companyId;
  const companyName = searchParams.companyName ?? "";

  // Không có companyId => bắt buộc qua chọn công ty (server-side)
  if (!companyId) {
    redirect("/admin/subscriptions/select-company");
  }
  return (
    <>
      <TopNav />
      <SubscriptionDashboardPage />
    </>
  );
};

export default SubscriptionsAdminPage;
