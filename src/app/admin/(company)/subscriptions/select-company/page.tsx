import SelectCompanyPage from "@/components/admins/company/SelectCompanyPage";
import { Suspense } from "react";

const SelectCompanySubscriptionsPage = () => {
  return (
    <Suspense
      fallback={
        <div className="p-4 text-sm text-slate-500">
          Đang tải danh sách công ty...
        </div>
      }
    >
      <SelectCompanyPage />
    </Suspense>
  );
};

export default SelectCompanySubscriptionsPage;
