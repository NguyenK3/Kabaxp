import { redirect } from "next/navigation";
import AdminDashboardDefaultAi from "@/components/admins/home/company/AdminDashboardDefaultAi";

const AdminDashBoardPage = async (props: any) => {
  const searchParams = (await props?.searchParams) as
    | { companyId?: string; companyName?: string }
    | undefined;

  const companyIdStr = searchParams?.companyId;
  const companyName = searchParams?.companyName ?? "";

  // Không có companyId => bắt buộc qua chọn công ty (server-side)
  if (!companyIdStr) {
    redirect("/admin/select-company");
  }

  const companyId = Number(companyIdStr);
  if (!Number.isFinite(companyId) || companyId <= 0) {
    redirect("/admin/select-company");
  }

  return (
    <AdminDashboardDefaultAi
      companyId={companyId}
      companyName={companyName}
    />
  );
};

export default AdminDashBoardPage;
