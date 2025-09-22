"use client";
import * as React from "react";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { fetchJSON } from "@/components/clients/auth/lib/api";

/** Thử tuần tự nhiều biến thể endpoint & payload, dừng khi thành công */
async function tryResetPassword(token: string, pw: string, cf?: string) {
  if (!token) throw new Error("Thiếu token đặt lại mật khẩu.");
  if (!pw) throw new Error("Thiếu mật khẩu mới.");

  const bodies = [
    () => ({ token, password: pw }),
    () => ({ token, newPassword: pw }),
    () => ({ token, password: pw, confirmPassword: cf ?? pw }),
  ];

  const calls = [
    (body: any) =>
      fetchJSON("/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    (_: any) =>
      fetchJSON(`/auth/reset-password?token=${encodeURIComponent(token)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: pw,
          newPassword: pw,
          confirmPassword: cf ?? pw,
        }),
      }),
    (body: any) =>
      fetchJSON(`/auth/password/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    (_: any) =>
      fetchJSON(`/auth/reset-password/${encodeURIComponent(token)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: pw,
          newPassword: pw,
          confirmPassword: cf ?? pw,
        }),
      }),
  ];

  let lastErr: any = null;
  for (const makeBody of bodies) {
    const body = makeBody();
    for (const call of calls) {
      try {
        return await call(body);
      } catch (e) {
        lastErr = e;
      }
    }
  }
  throw lastErr || new Error("Reset mật khẩu thất bại (không khớp endpoint).");
}

export default function ResetPasswordUIClient() {
  const sp = useSearchParams();
  const urlToken = sp.get("token") || sp.get("code") || sp.get("t") || "";

  const [token, setToken] = useState(urlToken);
  const [pw, setPw] = useState("");
  const [cf, setCf] = useState("");
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = useMemo(() => {
    if (!token || !pw) return false;
    if (cf && pw !== cf) return false;
    return true;
  }, [token, pw, cf]);

  async function submit() {
    setSubmitting(true);
    setErr(null);
    try {
      await tryResetPassword(token, pw, cf);
      setOk(true);
    } catch (e: any) {
      setErr(e?.message ?? "Đặt lại mật khẩu thất bại.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-[100svh] place-items-center p-6">
      <Card className="w-[min(520px,100%)]">
        <CardHeader>
          <CardTitle>Đặt lại mật khẩu</CardTitle>
          <CardDescription>
            Nhập mật khẩu mới cho tài khoản của bạn.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {err && (
            <Alert variant="destructive">
              <AlertTitle>Lỗi</AlertTitle>
              <AlertDescription>{err}</AlertDescription>
            </Alert>
          )}
          {!ok ? (
            <>
              {!urlToken && (
                <div className="space-y-2">
                  <Label>Token (nếu URL không có)</Label>
                  <Input
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Dán token tại đây"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label>Mật khẩu mới</Label>
                <div className="relative">
                  <LockKeyhole className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    type={show1 ? "text" : "password"}
                    className="pl-9 pr-10"
                    value={pw}
                    onChange={(e) => setPw(e.target.value)}
                  />
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground absolute right-2 top-1/2 -translate-y-1/2 rounded p-1"
                    onClick={() => setShow1((v) => !v)}
                  >
                    {show1 ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Xác nhận mật khẩu (tuỳ chọn)</Label>
                <div className="relative">
                  <LockKeyhole className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    type={show2 ? "text" : "password"}
                    className="pl-9 pr-10"
                    value={cf}
                    onChange={(e) => setCf(e.target.value)}
                  />
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground absolute right-2 top-1/2 -translate-y-1/2 rounded p-1"
                    onClick={() => setShow2((v) => !v)}
                  >
                    {show2 ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {cf && pw !== cf && (
                  <div className="text-xs text-red-500">
                    Mật khẩu xác nhận không khớp.
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-muted-foreground space-y-3 text-sm">
              <div>Đặt lại mật khẩu thành công. Bạn có thể đăng nhập lại.</div>
              <a
                href="/auth/login"
                className="text-sm underline underline-offset-4"
              >
                Về trang đăng nhập
              </a>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-end">
          {!ok && (
            <Button
              onClick={submit}
              disabled={submitting || !canSubmit}
              className="gap-2"
            >
              {submitting ? "Đang xử lý..." : "Xác nhận"}{" "}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
