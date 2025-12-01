import ResetPasswordPage from "@/components/clients/auth/ResetPasswordUIClient";
import { Suspense } from "react";
import VerifyEmailPage from "@/components/clients/auth/VerifyEmailUIClient";

const ResetPasswordPageClient = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
          Đang tải màn hình reset password...
        </div>
      }
    >
      <ResetPasswordPage />
    </Suspense>
  );
};

export default ResetPasswordPageClient;
