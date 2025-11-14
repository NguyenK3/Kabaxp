"use client";

import { CompanyId } from "@/components/clients/company/[id]/CompanyId";
import FooterSearch from "@/components/shared/FooterSearch";
import CompaniesHomePage from "@/components/clients/company/CompaniesHomePage";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";

const CompanyPage = () => {
  return (
    <main>
      <HeaderPageClient />
      <section>
        <CompaniesHomePage />
      </section>
      <FooterSearch />
    </main>
  );
};

export default CompanyPage;
