import SubscriptionDashboardPage from "@/components/admins/subscriptions/SubscriptionDashboardPage";
import { redirect } from "next/navigation";
import TopNav from "@/components/admins/home/company/TopNav";
import * as React from "react";

const SubscriptionsAdminPage = async (props: any) => {
  const searchParams = (await props?.searchParams) as
    | { companyId?: string; companyName?: string }
    | undefined;

  const companyId = searchParams?.companyId;
  const companyName = searchParams?.companyName ?? "";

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
