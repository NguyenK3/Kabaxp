import FooterSearch from "@/components/shared/FooterSearch";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import { JobSearchPage } from "@/components/clients/search/JobSearchPage";

const SearchPage = () => {
  return (
    <div className={"text-text-light min-h-screen bg-white"}>
      <HeaderPageClient />
      <main>
        <JobSearchPage />
      </main>
      <FooterSearch />
    </div>
  );
};

export default SearchPage;
