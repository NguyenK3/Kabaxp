import AdminPlansPage from "@/components/admins/plan/AdminPlansPage";
import * as React from "react";
import { Suspense } from "react";
import { AdminTopNav } from "@/components/admins/home/admin/ai-dashboard/AdminTopNav";

const PlanPageAdmin = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
          Đang tải tạo plan...
        </div>
      }
    >
      <AdminTopNav />
      <AdminPlansPage />;
    </Suspense>
  );
};

export default PlanPageAdmin;
