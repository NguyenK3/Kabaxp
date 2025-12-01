import OtpVerifyUIClient from "@/components/clients/auth/OtpVerifyUIClient";
import { Suspense } from "react";

const OtpPageClient = () => {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[60] flex items-center justify-center text-sm text-slate-500">
          Đang chuẩn bị cửa sổ otp...
        </div>
      }
    >
      <OtpVerifyUIClient />
    </Suspense>
  );
};

export default OtpPageClient;
