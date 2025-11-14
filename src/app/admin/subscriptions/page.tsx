import SubscriptionDashboardPage from "@/components/admins/subscriptions/SubscriptionDashboardPage";
import { redirect } from "next/navigation";

const SubscriptionsPage = ({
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
  return <SubscriptionDashboardPage />;
};

export default SubscriptionsPage;
