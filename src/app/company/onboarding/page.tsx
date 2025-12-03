import CompanyOnboardingPage from "@/components/admins/company/onboarding/CompanyOnboardingPage";
import FooterSearch from "@/components/shared/FooterSearch";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import { Suspense } from "react";

const OnboardingCompanyPage = () => {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang tải trang tạo công ty...
        </div>
      }
    >
      <HeaderPageClient />
      <CompanyOnboardingPage />
      <FooterSearch />
    </Suspense>
  );
};

export default OnboardingCompanyPage;
