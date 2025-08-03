import Header_Search from "@/components/clients/organisms/search/HeaderSearch";
import HeroSectionSearch from "@/components/clients/organisms/search/HeroSection.Search";
import JobListingsSection from "@/components/clients/organisms/search/JobListingsSection";
import FeaturedCompaniesSection from "@/components/clients/organisms/search/FeaturedCompaniesSection";
import InsightsSection from "@/components/clients/organisms/search/InsightsSection";
import CareerToolsSection from "@/components/clients/organisms/search/CareerToolsSection";
import JobRecommendationsSection from "@/components/clients/organisms/search/JobRecommendationsSection";
import LearningHubSection from "@/components/clients/organisms/search/LearningHubSection";
import AppShowcaseSection from "@/components/clients/organisms/search/AppShowcaseSection";
import ImpactNumbersSection from "@/components/clients/organisms/search/ImpactNumbersSection";
import EcosystemShowcaseSection from "@/components/clients/organisms/search/EcosystemShowcaseSection";
import MediaMentionsSection from "@/components/clients/organisms/search/MediaMentionsSection";
import FooterSearch from "@/components/clients/organisms/search/FooterSearch";

const SearchPage = () => {
  return (
    <div className={"text-text-light min-h-screen bg-white"}>
      <Header_Search />
      <main>
        <section>
          <HeroSectionSearch />
        </section>
        <section>
          <JobListingsSection />
        </section>
        <section>
          <FeaturedCompaniesSection />
        </section>
        <section>
          <InsightsSection />
        </section>
        <section>
          <CareerToolsSection />
        </section>
        <section>
          <JobRecommendationsSection />
        </section>
        <section>
          <LearningHubSection />
        </section>
        <section>
          <AppShowcaseSection />
        </section>
        <section>
          <ImpactNumbersSection />
        </section>
        <section>
          <EcosystemShowcaseSection />
        </section>
        <section>
          <MediaMentionsSection />
        </section>
        <FooterSearch />
      </main>
    </div>
  );
};

export default SearchPage;
