"use client";

import { CompanyId } from "@/components/clients/pages/company/[id]/CompanyId";
import Header_Search from "@/components/shared/HeaderSearch";
import FooterSearch from "@/components/shared/FooterSearch";

const CompanyPage = () => {
  return (
    <main>
      <Header_Search />
      <section>
        <CompanyId nameCompany={"CÔNG TY TNHH C-STORE VIỆT NAM"} />
      </section>
      <FooterSearch />
    </main>
  );
};

export default CompanyPage;
