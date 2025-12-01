import CheckoutLauncher from "@/components/clients/checkout/CheckoutLauncher";
import { Suspense } from "react";

const CheckoutPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
          Đang tải màn hình checkout...
        </div>
      }
    >
      <CheckoutLauncher />;
    </Suspense>
  );
};

export default CheckoutPage;
