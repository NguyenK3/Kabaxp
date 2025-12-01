import FooterSearch from "@/components/shared/FooterSearch";
import CompaniesHomePage from "@/components/clients/company/CompaniesHomePage";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import { Suspense } from "react";

export default function CompanyPage() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang tải trang công ty...
        </div>
      }
    >
      <main>
        <HeaderPageClient />
        <section>
          <CompaniesHomePage />
        </section>
        <FooterSearch />
      </main>
    </Suspense>
  );
}
