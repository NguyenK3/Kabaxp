import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import BestJobsPage from "@/components/clients/home/template/BestJobsPage";
import DashboardPage from "@/components/clients/home/template/DashboardPage";
import FooterSearch from "@/components/shared/FooterSearch";
import AnalyticsCategories from "@/components/clients/home/template/AnalyticsCategories";
import AnalyticsLanding from "@/components/clients/home/template/AnalyticsLanding";
import CompanyShowcase from "@/components/clients/home/template/CompanyShowcase";
import HeroPageClient from "@/components/clients/home/template/HeroPageClient";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>
      <Suspense
        fallback={
          <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
            Đang tải màn hình chính...
          </div>
        }
      >
        <main className={"inset-0 box-border min-h-0 min-w-0"}>
          {/*<Header_Client></Header_Client>*/}
          <HeaderPageClient />
          <HeroPageClient />
          <BestJobsPage />
          <CompanyShowcase />
          <DashboardPage />
          {/*<AnalyticsCategories />*/}
          {/*<AnalyticsLanding />*/}
          {/*<section>*/}
          {/*  <Hero></Hero>*/}
          {/*</section>*/}
          {/*<section>*/}
          {/*  <TimeLine></TimeLine>*/}
          {/*</section>*/}
          {/*<section>*/}
          {/*  <CtaDashboardSection />*/}
          {/*</section>*/}
          {/*<section>*/}
          {/*  <TestimonialsSection />*/}
          {/*</section>*/}
          {/*<section>*/}
          {/*  <CommunitySection />*/}
          {/*</section>*/}
          {/*<section>*/}
          {/*  <FaqSection />*/}
          {/*</section>*/}
          {/*<section>*/}
          {/*  <Footer />*/}
          {/*</section>*/}
          <FooterSearch />
        </main>
      </Suspense>
    </div>
  );
}
