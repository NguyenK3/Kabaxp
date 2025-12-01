"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  CheckCircle2,
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock,
  CreditCard,
  PartyPopper,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Home,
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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type Plan = {
  id?: number | string;
  code: string;
  name: string;
  priceCents: number; // minor units
  currency: string;
  durationDays: number;
  jobPostQuota: number | null;
  features?: Record<string, unknown> | null;
};

const ZERO_DECIMAL = new Set([
  "BIF",
  "CLP",
  "DJF",
  "GNF",
  "JPY",
  "KMF",
  "KRW",
  "MGA",
  "PYG",
  "RWF",
  "UGX",
  "VND",
  "VUV",
  "XAF",
  "XOF",
  "XPF",
]);

function money(amountMinor: number, currency: string) {
  const cur = (currency || "").toUpperCase();
  const isZero = ZERO_DECIMAL.has(cur);
  const value = isZero ? amountMinor : amountMinor / 100;
  return value.toLocaleString(cur === "VND" ? "vi-VN" : undefined, {
    style: "currency",
    currency: cur,
    maximumFractionDigits: isZero ? 0 : 2,
  });
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const base = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";
  const res = await fetch(base + path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  if (res.status === 204) return undefined as unknown as T;
  return (await res.json()) as T;
}

/**
 * Component INNER – dùng useSearchParams ở đây
 */
function CheckoutSuccessInner() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const sessionId = searchParams.get("session_id") ?? undefined;

  // Lấy lại tên gói/planCode đã chọn (nếu bạn có lưu ở localStorage từ bước Checkout)
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(false);

  const selectedPlanCode =
    (typeof window !== "undefined" &&
      localStorage.getItem("selectedPlanCode")) ||
    undefined;
  const selectedCompanyName =
    (typeof window !== "undefined" &&
      localStorage.getItem("selectedCompanyName")) ||
    undefined;

  const currentPlan = useMemo(
    () =>
      selectedPlanCode
        ? (plans.find((p) => p.code === selectedPlanCode) ?? null)
        : null,
    [plans, selectedPlanCode]
  );

  useEffect(() => {
    toast.success("Thanh toán thành công!", {
      description: sessionId ? `Session: ${sessionId}` : undefined,
      duration: 2500,
    });
  }, [sessionId]);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const list = await api<Plan[]>("/plans"); // xác nhận backend reachable
        setPlans(list || []);
      } catch (e: any) {
        toast.error("Không tải được danh sách gói từ backend", {
          description: e?.message,
        });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const onManage = () => router.push("/admin/subscriptions");
  const onHome = () => router.push("/");
  const onCompany = () => router.push("/admin/company"); // hoặc điều hướng đến công ty cụ thể nếu có id

  return (
    <div className="relative">
      {/* Halo gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-24 left-1/2 h-[1000px] w-[1000px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "conic-gradient(from 120deg at 50% 50%, #22d3ee, #a78bfa, #f472b6, #f59e0b, #22d3ee)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 0.8 }}
        />
      </div>

      <div className="mx-auto flex min-h-[70svh] max-w-4xl flex-col items-center justify-center p-6">
        {/* Header block */}
        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 ring-1 ring-green-500/30">
            <CheckCircle2 className="h-9 w-9 text-green-600" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Thanh toán thành công 🎉
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Gói đã được kích hoạt thông qua webhook Stripe (Payment ➜ PAID,
            CompanySubscription ➜ ACTIVE).
          </p>
        </motion.div>

        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
          {/* Card: Thông tin đơn hàng */}
          <Card className="relative overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5" /> Xác nhận đơn hàng
              </CardTitle>
              <CardDescription>
                Dưới đây là tóm tắt thông tin gói và tuỳ chọn công ty.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Session</span>
                <Badge variant="outline">{sessionId ? sessionId : "—"}</Badge>
              </div>
              <Separator />
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                <span className="font-medium">Gói đã mua</span>
              </div>
              {loading ? (
                <div className="text-muted-foreground">Đang tải gói…</div>
              ) : currentPlan ? (
                <div className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{currentPlan.name}</div>
                    <Badge variant="secondary">{currentPlan.code}</Badge>
                  </div>
                  <div className="mt-1 text-lg font-semibold">
                    {money(currentPlan.priceCents, currentPlan.currency)}
                    <span className="text-muted-foreground ml-1 text-xs">
                      /{currentPlan.durationDays} ngày
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-muted-foreground">
                  Không tìm thấy gói tương ứng (chưa lưu{" "}
                  <code>selectedPlanCode</code>).
                </div>
              )}

              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                <span className="font-medium">Công ty</span>
              </div>
              <div className="rounded-lg border p-3">
                {selectedCompanyName ? (
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>{selectedCompanyName}</span>
                  </div>
                ) : (
                  <div className="text-muted-foreground">
                    Không chọn công ty.
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap items-center justify-end gap-2">
              <Button
                variant="outline"
                onClick={onHome}
              >
                <Home className="mr-2 h-4 w-4" /> Trang chủ
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/pricing")}
              >
                <Sparkles className="mr-2 h-4 w-4" /> Xem gói khác
              </Button>
              <Button onClick={onManage}>
                Quản lý gói <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>

            {/* viền gradient */}
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl ring-1 ring-transparent [background:linear-gradient(120deg,theme(colors.cyan.400/.35),theme(colors.fuchsia.400/.35),theme(colors.amber.400/.35))_border-box] [mask-composite:exclude]" />
          </Card>

          {/* Card: Trạng thái & tác vụ */}
          <Card className="relative overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PartyPopper className="h-5 w-5" /> Trạng thái & tác vụ
              </CardTitle>
              <CardDescription>
                Webhook đã xử lý tự động. Bạn có thể làm mới để kiểm tra kết nối
                backend.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Alert>
                <Clock className="h-4 w-4" />
                <AlertTitle>Đã kích hoạt quyền sử dụng</AlertTitle>
                <AlertDescription>
                  Khi Stripe báo <code>checkout.session.completed</code>, hệ
                  thống cập nhật Payment ➜ <b>PAID</b> và tạo/activate
                  CompanySubscription theo <code>planCode</code>.{" "}
                  {/* SubscriptionsController + Service */}
                </AlertDescription>
              </Alert>

              <div className="rounded-lg border p-3 text-sm">
                <div className="mb-2 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span className="font-medium">Bước tiếp theo gợi ý</span>
                </div>
                <ul className="text-muted-foreground ml-5 list-disc space-y-1">
                  <li>Tạo/tìm công ty và đăng tin tuyển dụng.</li>
                  <li>Quản lý gia hạn gói trong trang Billing.</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap items-center justify-between gap-2">
              <Button
                variant="secondary"
                onClick={() => router.refresh()}
              >
                <RefreshCw className="mr-2 h-4 w-4" /> Làm mới trang
              </Button>
              <Button
                variant="outline"
                onClick={onCompany}
              >
                <Building2 className="mr-2 h-4 w-4" /> Đi tới công ty
              </Button>
            </CardFooter>

            {/* confetti-ish shapes */}
            <motion.div
              initial={{ opacity: 0, y: -12, rotate: -8 }}
              animate={{ opacity: 0.8, y: 0, rotate: 0 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-pink-500/30 to-yellow-400/30 blur-xl"
            />
          </Card>
        </div>

        <div className="text-muted-foreground mt-6 text-xs">
          Mẹo: Hãy đảm bảo bạn đã thêm <code>{`<Toaster />`}</code> vào layout
          để Sonner hoạt động.
        </div>
      </div>
    </div>
  );
}

/**
 * Component PAGE export – bọc inner trong Suspense
 */
export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
          Đang tải thông tin thanh toán...
        </div>
      }
    >
      <CheckoutSuccessInner />
    </Suspense>
  );
}
