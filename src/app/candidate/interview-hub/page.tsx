import CandidateInterviewPageWrapper from "@/components/clients/interview/CandidateInterviewPage";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";
import { Suspense } from "react";

function InterviewPage() {
  return (
    <>
      <HeaderPageClient />
      <CandidateInterviewPageWrapper />;
      <FooterSearch />
    </>
  );
}
export default function InterviewPageClient() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang tải tạo CV...
        </div>
      }
    >
      <InterviewPage />
    </Suspense>
  );
}
