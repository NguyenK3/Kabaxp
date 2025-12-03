import AdminRolesPage from "@/components/admins/home/admin/ai-dashboard/AdminRolesPage";
import { Suspense } from "react";

const AdminPageRoles = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
          Đang tải trang roles...
        </div>
      }
    >
      <AdminRolesPage />
    </Suspense>
  );
};

export default AdminPageRoles;
