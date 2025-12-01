import SelectCompanyPage from "@/components/admins/company/SelectCompanyPage";
import { Suspense } from "react";

const SelectCompanyJobPage = () => {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang chuẩn bị cửa sổ các công ty...
        </div>
      }
    >
      <SelectCompanyPage />;
    </Suspense>
  );
};

export default SelectCompanyJobPage;
