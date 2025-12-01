import SelectCompanyPage from "@/components/admins/company/SelectCompanyPage";
import { Suspense } from "react";

const SelectCompanyJobPage = () => {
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

export default SelectCompanyJobPage;
