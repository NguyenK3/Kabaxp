"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  XCircle,
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  HelpCircle,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CheckoutCancelPage() {
  const router = useRouter();

  return (
    <div className="relative">
      {/* Halo */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-24 left-1/2 h-[900px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "conic-gradient(from 120deg at 50% 50%, #fb7185, #a78bfa, #60a5fa, #f59e0b, #fb7185)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 0.8 }}
        />
      </div>

      <div className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center p-6">
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15 ring-1 ring-rose-500/30">
            <XCircle className="h-9 w-9 text-rose-600" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Thanh toán bị huỷ
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Không sao, bạn có thể chọn lại gói hoặc liên hệ hỗ trợ nếu cần.
          </p>
        </motion.div>

        <Card className="relative w-full overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" /> Bạn muốn làm gì tiếp?
            </CardTitle>
            <CardDescription>
              Chúng tôi luôn sẵn sàng giúp bạn quay lại quy trình.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="rounded-lg border p-3 text-sm">
              <div className="mb-1 font-medium">Gợi ý</div>
              <ul className="text-muted-foreground ml-5 list-disc space-y-1">
                <li>Kiểm tra phương thức thanh toán của bạn.</li>
                <li>Chọn gói thấp hơn để thử nghiệm nhanh.</li>
                <li>Liên hệ hỗ trợ nếu gặp sự cố lặp lại.</li>
              </ul>
            </div>
            <Separator />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <Button
                variant="outline"
                onClick={() => router.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Quay lại
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/pricing")}
              >
                <BadgeDollarSign className="mr-2 h-4 w-4" /> Xem Pricing
              </Button>
              <Button
                onClick={() => {
                  router.refresh();
                  toast.info("Đã làm mới trang.");
                }}
              >
                <RefreshCw className="mr-2 h-4 w-4" /> Làm mới
              </Button>
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button onClick={() => router.push("/pricing")}>
              Mua lại gói <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>

          <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl ring-1 ring-transparent [background:linear-gradient(120deg,theme(colors.sky.400/.35),theme(colors.fuchsia.400/.35),theme(colors.rose.400/.35))_border-box] [mask-composite:exclude]" />
        </Card>
      </div>
    </div>
  );
}
