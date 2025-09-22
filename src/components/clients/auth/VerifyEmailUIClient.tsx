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
  return n && n.startsWith("/") ? n : "/";
}

export default function VerifyEmailUIClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = getNext(sp);

  const token = sp.get("token") || "";
  const mode = sp.get("mode") || "verify";
  const email = sp.get("email") || "";

  const [verifying, setVerifying] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [verified, setVerified] = React.useState(false);
  const [challenge, setChallenge] = React.useState<string | null>(
    sp.get("challenge")
  );

  async function runVerify() {
    if (!token) return;
    setVerifying(true);
    setError(null);
    try {
      const res = (await fetchJSON("/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      })) as any;
      setVerified(true);
      if (res?.challenge) setChallenge(res.challenge);
      // Nếu đang ở chế độ magic: chuyển thẳng sang OTP và mang theo email + challenge
      if (mode === "magic") {
        const url =
          `/auth/otp-verify?next=${encodeURIComponent(next)}` +
          (email ? `&email=${encodeURIComponent(email)}` : "") +
          (res?.challenge
            ? `&challenge=${encodeURIComponent(res.challenge)}`
            : challenge
              ? `&challenge=${encodeURIComponent(challenge)}`
              : "");
        router.replace(url);
      }
    } catch (e: any) {
      setError(e?.message ?? "Xác minh email thất bại.");
    } finally {
      setVerifying(false);
    }
  }

  React.useEffect(() => {
    if (token) runVerify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  function goOtp() {
    const url =
      `/auth/otp-verify?next=${encodeURIComponent(next)}` +
      (email ? `&email=${encodeURIComponent(email)}` : "") +
      (challenge ? `&challenge=${encodeURIComponent(challenge)}` : "");
    router.replace(url);
  }

  return (
    <div className="mx-auto max-w-sm p-4">
      <Card>
        <CardHeader>
          <CardTitle>Xác minh email</CardTitle>
          <CardDescription>
            {token
              ? "Đang xác minh liên kết..."
              : "Nhấn nút bên dưới để tiếp tục."}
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
              Không tìm thấy token trên URL. Vui lòng mở lại liên kết trong
              email.
            </div>
          )}
          {verified && mode !== "magic" && (
            <div className="text-muted-foreground text-sm">
              Email đã được xác minh. Bạn có thể tiếp tục sang bước OTP.
            </div>
          )}
        </CardContent>
        <CardFooter className="flex items-center justify-end gap-2">
          {mode !== "magic" && (
            <Button
              onClick={goOtp}
              disabled={verifying}
            >
              Tiếp tục sang OTP
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
