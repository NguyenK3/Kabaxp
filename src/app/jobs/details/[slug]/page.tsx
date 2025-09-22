import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";
import JobDetailPage from "@/components/clients/job/details/JobDetailPage";

const JobDetailPageClient = () => {
  return (
    <div>
      <HeaderPageClient />
      <JobDetailPage />
      <FooterSearch />
    </div>
  );
};

export default JobDetailPageClient;
