import OAuthCallbackPage from "@/components/clients/auth/OAuthCallbackUIClient";
import { Suspense } from "react";

const OathPageClient = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
          Đang tải màn hình đăng nhập...
        </div>
      }
    >
      <OAuthCallbackPage />
    </Suspense>
  );
};

export default OathPageClient;
