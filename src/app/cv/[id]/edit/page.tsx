// app/(cv)/cv/[templateId]/edit/page.tsx

import CVTemplateEditorPage from "@/components/cv/CVTemplateEditorPage";

type PageProps = {
  params: { templateId: "std" | "std2" };
};

export default function CVEditPage({ params }: PageProps) {
  return <CVTemplateEditorPage templateId={params.templateId} />;
}
