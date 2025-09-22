"use client";
import * as React from "react";
import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";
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

export default function ForgotPasswordUIClient() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    setSubmitting(true);
    setErr(null);
    try {
      await fetchJSON("/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setOk(true);
    } catch (e: any) {
      setErr(e?.message ?? "Không gửi được email khôi phục.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-[100svh] place-items-center p-6">
      <Card className="w-[min(520px,100%)]">
        <CardHeader>
          <CardTitle>Quên mật khẩu</CardTitle>
          <CardDescription>
            Nhập email để nhận liên kết đặt lại mật khẩu.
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
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    type="email"
                    className="pl-9"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="text-muted-foreground space-y-3 text-sm">
              <div>Đã gửi email. Vui lòng kiểm tra hộp thư.</div>
              <a
                href="/auth/reset-password"
                className="text-sm underline underline-offset-4"
              >
                Hoặc nhập token thủ công tại đây
              </a>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-end">
          {!ok && (
            <Button
              onClick={submit}
              disabled={!email || submitting}
              className="gap-2"
            >
              {submitting ? "Đang gửi..." : "Gửi"}{" "}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
