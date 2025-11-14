import { CompanyId } from "@/components/clients/company/[id]/CompanyId";
import Header_Search from "@/components/shared/HeaderSearch";
import FooterSearch from "@/components/shared/FooterSearch";

const CompanyIdPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  return (
    <main>
      <Header_Search />
      <section>
        <CompanyId id={Number(id)} />
      </section>
      <FooterSearch />
    </main>
  );
};

export default CompanyIdPage;
