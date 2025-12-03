// app/(cv)/cv/[templateId]/edit/page.tsx

import CVTemplateEditorPage from "@/components/cv/CVTemplateEditorPage";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";

export default async function CVEditPage(props: any) {
  const params = (await props?.params) as { templateId: "std" | "std2" };
  return (
    <>
      <HeaderPageClient />
      <CVTemplateEditorPage templateId={params?.templateId} />
      <FooterSearch />
    </>
  );
}
