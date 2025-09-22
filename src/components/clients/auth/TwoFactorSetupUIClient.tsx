"use client";
import * as React from "react";
import { useState } from "react";
import {
  ShieldCheck,
  QrCode,
  Copy,
  RefreshCw,
  KeyRound,
  AlertTriangle,
  Check,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { fetchJSON } from "@/components/clients/auth/lib/api";

function genBackupCodes(n = 8) {
  const codes: string[] = [];
  for (let i = 0; i < n; i++) {
    const part = () => Math.random().toString(36).slice(2, 6).toUpperCase();
    codes.push(`${part()}-${part()}-${part()}`);
  }
  return codes;
}

export default function TwoFactorSetupUIClient() {
  const [secret, setSecret] = useState<string>("");
  const [otpauth, setOtpauth] = useState<string>("");
  const [qr, setQr] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [verifying, setVerifying] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [codes, setCodes] = useState<string[]>(() => genBackupCodes(8));

  React.useEffect(() => {
    (async () => {
      try {
        const data = await fetchJSON("/auth/2fa/setup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });
        setSecret((data && (data.secret || "")) as string);
        setOtpauth((data && (data.otpauth || data.otpauthUrl || "")) as string);
        setQr((data && (data.qr || data.qrcodeDataUrl || "")) as string);
      } catch (err: any) {
        setError(err?.message ?? "Không thể khởi tạo 2FA.");
      }
    })();
  }, []);

  async function verify() {
    setVerifying(true);
    setError(null);
    try {
      await fetchJSON("/auth/2fa/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: otp }),
      });
      window.location.href = "/auth/login"; // quay về login
    } catch (err: any) {
      setError(err?.message ?? "Kích hoạt 2FA thất bại.");
    } finally {
      setVerifying(false);
    }
  }

  function copy(t: string) {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      window.isSecureContext
    ) {
      navigator.clipboard.writeText(t);
    }
  }

  return (
    <div className="grid min-h-[100svh] place-items-center px-4 py-10">
      <Card className="border-muted/50 bg-card/80 w-[min(800px,100%)] overflow-hidden backdrop-blur">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <ShieldCheck className="text-primary h-5 w-5" /> Bật xác thực hai
            yếu tố
          </CardTitle>
          <CardDescription>
            Tăng cường bảo mật cho tài khoản bằng ứng dụng Authenticator.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Lỗi</AlertTitle>
              <AlertDescription className="whitespace-pre-wrap text-sm">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {/* QR + Secret */}
            <div className="rounded-xl border p-4">
              <div className="mb-2 text-sm font-medium">1) Quét mã QR</div>
              <div className="bg-muted/40 grid place-items-center rounded-lg border py-6">
                {qr ? (
                  <img
                    src={qr}
                    alt="QR"
                    className="h-36 w-36"
                  />
                ) : (
                  <QrCode className="h-24 w-24 opacity-70" />
                )}
              </div>
              <div className="text-muted-foreground mt-3 text-xs">
                Nếu không quét được, nhập <b>Secret</b> thủ công.
              </div>

              <div className="mt-3 grid gap-2">
                <Label>Secret</Label>
                <div className="flex gap-2">
                  <Input
                    value={secret}
                    readOnly
                  />
                  <Button
                    variant="outline"
                    onClick={() => copy(secret)}
                    className="gap-2"
                  >
                    <Copy className="h-4 w-4" /> Copy
                  </Button>
                </div>
              </div>
            </div>

            {/* Verify OTP + Backup codes */}
            <div className="rounded-xl border p-4">
              <div className="mb-2 text-sm font-medium">2) Xác minh</div>
              <div className="grid gap-2">
                <Label>Mã OTP 6 số</Label>
                <Input
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                />
                <Button
                  disabled={verifying || otp.length !== 6}
                  onClick={verify}
                  className="gap-2"
                >
                  {verifying ? "Đang kiểm tra..." : "Kích hoạt 2FA"}{" "}
                  <Check className="h-4 w-4" />
                </Button>
              </div>

              <Separator className="my-4" />

              <div className="mb-2 text-sm font-medium">3) Mã dự phòng</div>
              <div className="grid gap-2">
                <div className="bg-muted/30 text-muted-foreground rounded-lg border p-3 text-xs">
                  Lưu các mã sau ở nơi an toàn. Mỗi mã dùng một lần khi bạn mất
                  quyền truy cập ứng dụng Authenticator.
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {codes.map((c) => (
                    <div
                      key={c}
                      className="bg-background rounded-lg border px-2 py-1 font-mono"
                    >
                      {c}
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => copy(codes.join("\n"))}
                    className="gap-2"
                  >
                    <Copy className="h-4 w-4" /> Copy tất cả
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setCodes(genBackupCodes(8))}
                    className="gap-2"
                  >
                    <RefreshCw className="h-4 w-4" /> Tạo lại
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="text-muted-foreground rounded-xl border p-4 text-xs">
            <KeyRound className="mr-1 inline h-4 w-4" /> Bạn có thể bật yêu cầu{" "}
            <b>2FA khi đăng nhập từ thiết bị mới</b>.
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <div className="text-muted-foreground text-xs">
            <AlertTriangle className="mr-1 inline h-3.5 w-3.5" /> Hãy kiểm tra
            mã dự phòng trước khi rời trang.
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
