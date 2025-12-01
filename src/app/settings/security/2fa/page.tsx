"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { getAccessToken } from "@/api/token";

type SetupPayload = {
  secret: string;
  uri: string;
  qr: string; // dataURL image
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";

export default function TwoFASettingsPage() {
  const token = getAccessToken();

  const [step, setStep] = useState<"idle" | "setup" | "enabled">("idle");
  const [setup, setSetup] = useState<SetupPayload | null>(null);
  const [code, setCode] = useState("");
  const [loadingSetup, setLoadingSetup] = useState(false);
  const [verifying, setVerifying] = useState(false);

  async function startSetup() {
    if (!token) {
      toast.error("Bạn chưa đăng nhập");
      return;
    }
    setLoadingSetup(true);
    try {
      const res = await fetch(`${API_BASE}/auth/2fa/setup`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Không thể tạo 2FA");
      }
      const data: SetupPayload = await res.json();
      setSetup(data);
      setStep("setup");
      toast.success("Đã tạo mã 2FA. Hãy quét QR bằng Authenticator.");
    } catch (e: any) {
      toast.error(e?.message ?? "Có lỗi khi setup 2FA");
    } finally {
      setLoadingSetup(false);
    }
  }

  async function verifyAndEnable() {
    if (!token) {
      toast.error("Bạn chưa đăng nhập");
      return;
    }
    if (!code || code.length !== 6) {
      toast.error("Mã 2FA phải đủ 6 số");
      return;
    }

    setVerifying(true);
    try {
      const res = await fetch(`${API_BASE}/auth/2fa/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code }),
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Mã 2FA không đúng");
      }

      setStep("enabled");
      setCode("");
      toast.success("Bật 2FA thành công!");
    } catch (e: any) {
      toast.error(e?.message ?? "Xác minh thất bại");
    } finally {
      setVerifying(false);
    }
  }

  function copySecret() {
    if (!setup?.secret) return;
    navigator.clipboard.writeText(setup.secret);
    toast("Đã copy secret");
  }

  return (
    <div className="mx-auto max-w-2xl p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Bảo mật 2 lớp (2FA)</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Intro */}
            <div className="text-muted-foreground space-y-2 text-sm">
              <p>
                Bật 2FA giúp tài khoản an toàn hơn. Sau khi bật, mỗi lần đăng
                nhập bạn cần thêm mã 6 số từ ứng dụng Authenticator (Google
                Authenticator, Authy, 1Password, v.v.).
              </p>
            </div>

            <Separator />

            {/* Step: idle */}
            {step === "idle" && (
              <div className="space-y-4">
                <div className="rounded-lg border p-4 text-sm">
                  Trạng thái: <b>Chưa bật 2FA</b>
                </div>

                <motion.div
                  whileTap={{ scale: 0.98 }}
                  className="w-fit"
                >
                  <Button
                    onClick={startSetup}
                    disabled={loadingSetup}
                  >
                    {loadingSetup ? "Đang tạo..." : "Bật 2FA"}
                  </Button>
                </motion.div>
              </div>
            )}

            {/* Step: setup */}
            {step === "setup" && setup && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="text-sm font-medium">Bước 1: Quét QR</div>
                  <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
                    <img
                      src={setup.qr}
                      alt="2FA QR"
                      className="h-40 w-40 rounded-lg border bg-white p-2"
                    />

                    <div className="space-y-2 text-sm">
                      <p className="text-muted-foreground">
                        Mở app Authenticator → Add account → Scan QR.
                      </p>

                      <div className="space-y-1">
                        <Label className="text-muted-foreground text-xs">
                          Secret (nếu không quét được QR)
                        </Label>
                        <div className="flex items-center gap-2">
                          <Input
                            readOnly
                            value={setup.secret}
                          />
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={copySecret}
                          >
                            Copy
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="text-sm font-medium">
                    Bước 2: Nhập mã 6 số để xác minh
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">Mã 2FA</Label>
                    <Input
                      id="code"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="123456"
                      value={code}
                      onChange={(e) =>
                        setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      className="w-40 text-center tracking-widest"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <motion.div whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={verifyAndEnable}
                        disabled={verifying}
                      >
                        {verifying ? "Đang xác minh..." : "Xác minh & Bật"}
                      </Button>
                    </motion.div>

                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setStep("idle");
                        setSetup(null);
                        setCode("");
                      }}
                    >
                      Huỷ
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step: enabled */}
            {step === "enabled" && (
              <div className="space-y-4">
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                  ✅ 2FA đang bật cho tài khoản của bạn.
                </div>

                <div className="text-muted-foreground text-sm">
                  Nếu bạn đổi điện thoại, hãy chuyển Authenticator trước khi
                  đăng xuất. (Hiện backend chưa có tắt 2FA, nên trang này chỉ hỗ
                  trợ bật.)
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={startSetup}
                >
                  Tạo lại QR/Secret
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
