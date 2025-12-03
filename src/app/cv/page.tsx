import CVTemplatePage from "@/components/cv/CVTemplatePage";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";
import { Suspense } from "react";

const CVPage = () => {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang tải tạo CV...
        </div>
      }
    >
      <HeaderPageClient />
      <CVTemplatePage />
      <FooterSearch />
    </Suspense>
  );
};

export default CVPage;
