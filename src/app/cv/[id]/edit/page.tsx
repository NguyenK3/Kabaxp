// app/(cv)/cv/[templateId]/edit/page.tsx

import CVTemplateEditorPage from "@/components/cv/CVTemplateEditorPage";

export default async function CVEditPage(props: any) {
  const params = (await props?.params) as { templateId: "std" | "std2" };
  return <CVTemplateEditorPage templateId={params?.templateId} />;
}
