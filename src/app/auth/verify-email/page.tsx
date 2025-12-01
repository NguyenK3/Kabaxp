import VerifyEmailPage from "@/components/clients/auth/VerifyEmailUIClient";
import { Suspense } from "react";

const VerifyEmailPageClient = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
          Đang tải màn hình verify email...
        </div>
      }
    >
      <VerifyEmailPage />
    </Suspense>
  );
};
export default VerifyEmailPageClient;
