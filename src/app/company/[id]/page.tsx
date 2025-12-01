import { Suspense } from "react";
import FooterSearch from "@/components/shared/FooterSearch";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import { CompanyId } from "@/components/clients/company/[id]/CompanyId";

const CompanyIdPage = async (props: any) => {
  const param = (await props?.params) as { id: string };
  console.log(param);
  return (
    <main>
      <Suspense
        fallback={
          <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
            Đang tải chi tiết công ty công ty...
          </div>
        }
      >
        <HeaderPageClient />
        <section>
          <CompanyId id={Number(param.id)} />
        </section>
        <FooterSearch />
      </Suspense>
    </main>
  );
};

export default CompanyIdPage;
