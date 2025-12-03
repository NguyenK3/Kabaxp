import * as React from "react";
import { Suspense } from "react";
import AiAdminDashboardPage from "@/components/admins/home/admin/ai-dashboard/AiAdminDashboardPage";
import { AdminTopNav } from "@/components/admins/home/admin/ai-dashboard/AdminTopNav";

const AdminPageAdmin = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
          Đang tải trang chủ admin...
        </div>
      }
    >
      <AdminTopNav />
      <AiAdminDashboardPage />
    </Suspense>
  );
};

export default AdminPageAdmin;
