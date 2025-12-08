"use client";
import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { fetchJSON } from "@/components/clients/auth/lib/api";
import { setAccessToken, setRefreshToken } from "@/api/token";

function getNext(sp: ReturnType<typeof useSearchParams>) {
  const n = sp.get("next");
  return n && n.startsWith("/") ? n : "/";
}

export default function OtpVerifyUIClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = getNext(sp);

  // Email có thể truyền qua query (?email=...) hoặc user tự nhập
  const initialEmail = sp.get("email") || "";
  const [email, setEmail] = React.useState<string>(initialEmail.trim());

  const [code, setCode] = React.useState<string[]>(Array(6).fill(""));
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const [sending, setSending] = React.useState(false);
  const [sentTo, setSentTo] = React.useState<string | null>(null);
  const [expiresIn, setExpiresIn] = React.useState<number | null>(null);
  const [resendAt, setResendAt] = React.useState<number>(0);

  const inputs = React.useMemo(
    () =>
      Array.from({ length: 6 }).map(() => React.createRef<HTMLInputElement>()),
    []
  );

  // tránh auto request 2 lần (React StrictMode dev)
  const autoRequestedRef = React.useRef(false);

  function setDigit(idx: number, v: string) {
    if (!/^[0-9]?$/.test(v)) return;
    setCode((prev) => {
      const next = [...prev];
      next[idx] = v;
      return next;
    });
    if (v && idx < inputs.length - 1) inputs[idx + 1].current?.focus();
    if (!v && idx > 0) inputs[idx - 1].current?.focus();
  }

  function onPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const raw = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!raw) return;
    e.preventDefault();
    const arr = raw.split("");
    setCode((prev) => {
      const next = [...prev];
      for (let i = 0; i < 6; i++) next[i] = arr[i] || "";
      return next;
    });
    inputs[Math.min(arr.length, 5)].current?.focus();
  }

  const isEmailValid = React.useMemo(() => {
    if (!email) return false;
    return email.includes("@") && email.includes(".");
  }, [email]);

  async function requestOtp() {
    setSending(true);
    setError(null);
    try {
      if (!isEmailValid) throw new Error("Vui lòng nhập email hợp lệ.");

      await fetchJSON("/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        credentials: "include",
      });

      // BE trả { success: true }, FE tự set UI cho phù hợp
      setSentTo(email);
      // TTL OTP: 10 phút như comment trong auth.service.ts
      setExpiresIn(600);
      setResendAt(Date.now() + 30_000); // cooldown 30s
      // reset code mỗi lần gửi lại
      setCode(Array(6).fill(""));
    } catch (e: any) {
      setError(e?.message ?? "Không thể gửi OTP. Vui lòng thử lại sau.");
    } finally {
      setSending(false);
    }
  }

  async function submitOtp() {
    setSubmitting(true);
    setError(null);
    try {
      const value = code.join("");
      if (value.length !== 6) throw new Error("Vui lòng nhập đủ 6 số.");
      if (!isEmailValid) throw new Error("Vui lòng nhập email hợp lệ.");

      // Lấy JSON trả về từ BE
      const json = await fetchJSON("/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: value, email }),
        credentials: "include",
      });

      // Lưu token giống flow login bằng mật khẩu
      if (json?.accessToken) setAccessToken(json.accessToken);
      if (json?.refreshToken) setRefreshToken(json.refreshToken);

      // Thông báo cho toàn bộ app & điều hướng
      window.dispatchEvent(new Event("auth:changed"));
      router.replace(next || "/");
    } catch (e: any) {
      setError(e?.message ?? "Xác minh OTP thất bại.");
    } finally {
      setSubmitting(false);
    }
  }

  // Auto request OTP nếu URL đã có sẵn email (truyền từ màn login / magic link)
  React.useEffect(() => {
    if (!initialEmail) return;
    if (!isEmailValid) return;
    if (autoRequestedRef.current) return;

    autoRequestedRef.current = true;
    void requestOtp();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialEmail, isEmailValid]);

  // Tick để update countdown UI
  const [, tick] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => tick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const now = Date.now();
  const canResend = now >= resendAt;
  const resendLeft = Math.max(0, Math.ceil((resendAt - now) / 1000));

  return (
    <div className="mx-auto flex min-h-screen max-w-lg items-center justify-center p-4">
      <Card className={"w-full"}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" />
            Xác minh OTP
          </CardTitle>
          <CardDescription>Nhập 6 số OTP để tiếp tục đăng nhập</CardDescription>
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

          {/* Email (ẩn nếu đã có sẵn từ URL) */}
          {!initialEmail && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value.trim())}
              />
            </div>
          )}

          {/* OTP inputs */}
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Input
                key={i}
                ref={inputs[i]}
                inputMode="numeric"
                pattern="\d*"
                maxLength={1}
                className="h-12 w-12 text-center text-lg"
                value={code[i]}
                onChange={(e) => setDigit(i, e.target.value)}
                onPaste={i === 0 ? onPaste : undefined}
              />
            ))}
          </div>

          <div className="text-muted-foreground space-y-1 text-xs">
            {sentTo ? (
              <div>
                Đã gửi mã đến <b>{sentTo}</b>
                {typeof expiresIn === "number" ? (
                  <> · mã hết hạn sau ~{expiresIn}s</>
                ) : null}
              </div>
            ) : (
              <div>Nếu bạn chưa có mã, hãy bấm “Gửi mã”.</div>
            )}
            <div>
              Nếu không thấy, hãy kiểm tra hộp thư rác hoặc thử gửi lại.
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" /> Quay lại
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={requestOtp}
              disabled={sending || !canResend || !isEmailValid}
              className="gap-2"
              title={!isEmailValid ? "Nhập email hợp lệ để gửi mã" : undefined}
            >
              {sending
                ? "Đang gửi..."
                : canResend
                  ? "Gửi mã"
                  : `Gửi lại (${resendLeft}s)`}
            </Button>
            <Button
              onClick={submitOtp}
              disabled={submitting || !isEmailValid}
              className="gap-2"
              title={
                !isEmailValid ? "Nhập email hợp lệ để xác minh" : undefined
              }
            >
              {submitting ? "Đang xác minh..." : "Xác minh"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
