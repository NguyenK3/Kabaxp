import ApplicationsAdmin from "@/components/admins/applications/ApplicationAdminPage";
import { redirect } from "next/navigation";
import TopNav from "@/components/admins/home/company/TopNav";
import * as React from "react";
import { Suspense } from "react";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";

const AdminApplicationPage = () => {
  return (
    <>
      <Suspense
        fallback={
          <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
            Đang tải danh sách ứng tuyển...
          </div>
        }
      >
        <HeaderPageClient />
        <TopNav />
        <ApplicationsAdmin />
        <FooterSearch />
      </Suspense>
    </>
  );
};

export default AdminApplicationPage;
