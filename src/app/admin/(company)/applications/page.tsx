import ApplicationsAdmin from "@/components/admins/applications/ApplicationAdminPage";
import { redirect } from "next/navigation";
import TopNav from "@/components/admins/home/company/TopNav";
import * as React from "react";
import { Suspense } from "react";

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
        <TopNav />
        <ApplicationsAdmin />
      </Suspense>
    </>
  );
};

export default AdminApplicationPage;
