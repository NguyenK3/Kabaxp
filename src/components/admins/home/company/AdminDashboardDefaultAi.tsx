"use client";

import * as React from "react";
// Đường dẫn này bạn chỉnh cho đúng với cấu trúc project của bạn.
// Ở đây giả sử AdminDashboardDefaultAi.tsx và CompanyAiDashboardPage.tsx cùng thư mục.
import { CompanyAiDashboardShell } from "./CompanyAiDashboardPage";
import TopNav from "@/components/admins/home/company/TopNav";

type AdminDashboardDefaultAiProps = {
  companyId: number;
  companyName?: string; // vẫn giữ nếu bạn cần dùng sau, hiện tại không bắt buộc
};

export default function AdminDashboardDefaultAi({
  companyId,
}: AdminDashboardDefaultAiProps) {
  /**
   * AdminDashboardDefaultAi đóng vai trò:
   * - Trang "Dashboard" của /admin (trang kết nối, entry point)
   * - Nhưng UI hiển thị chính là CompanyAiDashboardShell (CompanyAiDashboardPage là default).
   *
   * Như vậy:
   *   /admin           -> AdminDashboardDefaultAi -> CompanyAiDashboardShell(companyId)
   *   /companies/[id]/ai-dashboard -> CompanyAiDashboardPage -> CompanyAiDashboardShell(id)
   *
   * Hai nơi cùng một giao diện AI Dashboard, chỉ khác nguồn companyId.
   */
  return (
    <>
      <TopNav />
      <CompanyAiDashboardShell companyId={companyId} />
    </>
  );
}
