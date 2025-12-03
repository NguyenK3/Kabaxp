import { redirect } from "next/navigation";
import JobsPage from "@/components/admins/jobs/JobsPage";
import TopNav from "@/components/admins/home/company/TopNav";
import React from "react";

// ✅ Không gõ cứng kiểu PageProps nữa, để `any` cho Next tự thoả PageProps
export default async function AdminJobsPage(props: any) {
  // Next 15 có thể truyền searchParams là Promise => await luôn cho an toàn
  const searchParams = (await props?.searchParams) as
    | { companyId?: string; companyName?: string }
    | undefined;

  const companyId = searchParams?.companyId;
  const companyName = searchParams?.companyName ?? "";

  // Không có companyId => bắt buộc qua chọn công ty (server-side)
  if (!companyId) {
    redirect("/admin/jobs/select-company");
  }

  // render client UI
  return (
    <>
      <TopNav />
      <JobsPage
        companyId={Number(companyId)}
        companyName={companyName}
      />
    </>
  );
}
