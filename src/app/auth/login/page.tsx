import { Suspense } from "react";
import LoginPage from "@/components/clients/auth/LoginUIClient";

export default function LoginPageClient() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
          Đang tải màn hình đăng nhập...
        </div>
      }
    >
      <LoginPage />
    </Suspense>
  );
}
