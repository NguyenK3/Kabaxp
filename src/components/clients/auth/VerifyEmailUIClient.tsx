"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { fetchJSON } from "@/components/clients/auth/lib/api";

function getNext(sp: ReturnType<typeof useSearchParams>) {
  const n = sp.get("next");
  // Mặc định sau khi verify xong sẽ đưa về trang login
  return n && n.startsWith("/") ? n : "/auth/login";
}

export default function VerifyEmailUIClient() {
  const router = useRouter();
  const sp = useSearchParams();

  const next = getNext(sp);
  const token = sp.get("token") || "";
  const mode = sp.get("mode") || "verify"; // "verify" (đăng ký) hoặc "magic" (login)
  const email = (sp.get("email") || "").trim(); // email dùng cho OTP login

  const [verifying, setVerifying] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [verified, setVerified] = React.useState(false);

  async function runVerify() {
    if (!token) return;
    setVerifying(true);
    setError(null);
    try {
      await fetchJSON("/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      setVerified(true);
    } catch (e: any) {
      setError(e?.message ?? "Xác minh email thất bại.");
    } finally {
      setVerifying(false);
    }
  }

  React.useEffect(() => {
    if (token) {
      void runVerify();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  function goNext() {
    // Luồng MAGIC LINK: sau khi verify xong → chuyển sang OTP, kèm theo email & next
    if (mode === "magic" && email) {
      const qs = new URLSearchParams();
      qs.set("email", email);
      if (next) qs.set("next", next);
      router.replace(`/auth/otp-verify?${qs.toString()}`);
      return;
    }

    // Luồng verify bình thường (đăng ký / forgot-password)
    router.replace(next);
  }

  const isMagic = mode === "magic";

  return (
    <div className="mx-auto max-w-sm p-4">
      <Card>
        <CardHeader>
          <CardTitle>
            {isMagic ? "Xác minh liên kết đăng nhập" : "Xác minh email"}
          </CardTitle>
          <CardDescription>
            {!token
              ? "Không tìm thấy token trên URL. Vui lòng mở lại liên kết trong email."
              : verifying
                ? isMagic
                  ? "Đang xác minh liên kết đăng nhập..."
                  : "Đang xác minh liên kết..."
                : verified
                  ? isMagic
                    ? "Liên kết đăng nhập hợp lệ. Bạn sắp được chuyển sang bước OTP."
                    : "Email đã được xác minh thành công."
                  : "Đang xử lý liên kết xác minh."}
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-4">
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Lỗi</AlertTitle>
              <AlertDescription className="whitespace-pre-wrap">
                {error}
              </AlertDescription>
            </Alert>
          )}

          {!token && (
            <div className="text-muted-foreground text-sm">
              Liên kết xác minh không hợp lệ hoặc đã bị sửa đổi. Vui lòng kiểm
              tra lại email và nhấp đúng liên kết được gửi.
            </div>
          )}

          {verified && (
            <div className="text-muted-foreground text-sm">
              {isMagic ? (
                <>
                  Liên kết đăng nhập đã được xác minh. Chúng tôi sẽ chuyển bạn
                  sang bước nhập mã OTP. Mã OTP sẽ được gửi tới email{" "}
                  <b>{email || "của bạn"}</b>.
                </>
              ) : (
                <>
                  Email của bạn đã được xác minh. Bạn có thể tiếp tục đến trang
                  đăng nhập để đăng nhập vào hệ thống.
                </>
              )}
            </div>
          )}
        </CardContent>

        <CardFooter className="flex items-center justify-end gap-2">
          <Button
            onClick={goNext}
            disabled={verifying || !token}
          >
            {isMagic ? "Tiếp tục tới bước OTP" : "Đến trang đăng nhập"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
