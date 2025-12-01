import FooterSearch from "@/components/shared/FooterSearch";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import { JobSearchPage } from "@/components/clients/search/JobSearchPage";
import { Suspense } from "react";

const SearchPage = () => {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang chuẩn bị cửa sổ search...
        </div>
      }
    >
      <div className={"text-text-light min-h-screen bg-white"}>
        <HeaderPageClient />
        <main>
          <JobSearchPage />

          <JobSearchPage />
        </main>
        <FooterSearch />
      </div>
    </Suspense>
  );
};

export default SearchPage;
