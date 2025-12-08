import { redirect } from "next/navigation";
import AdminDashboardDefaultAi from "@/components/admins/home/company/AdminDashboardDefaultAi";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";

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
    <>
      <HeaderPageClient />
      <AdminDashboardDefaultAi
        companyId={companyId}
        companyName={companyName}
      />
      <FooterSearch />
    </>
  );
};

export default AdminDashBoardPage;
