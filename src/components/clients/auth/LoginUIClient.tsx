"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeySquare,
  LockKeyhole,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { fetchJSON } from "@/components/clients/auth/lib/api";
import { setAccessToken, setRefreshToken } from "@/api/token";
import { toast } from "sonner"; // ✅ thêm sonner

/* ---------------- Utils ---------------- */
function getNextParam(sp: URLSearchParams | null | any) {
  const n = sp?.get?.("next");
  return n && n.startsWith("/") ? n : "/";
}

function withNext(href: string, next: string) {
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}next=${encodeURIComponent(next)}`;
}

function appBase() {
  if (typeof window !== "undefined") return window.location.origin;
  return process.env.NEXT_PUBLIC_APP_BASE || "http://localhost:8080";
}

type StepKey = "auth" | "mfa";

export default function LoginUIClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = getNextParam(sp);

  // --- UI state
  const [step, setStep] = React.useState<StepKey>("auth");
  const [tab, setTab] = React.useState<"password" | "magic">("password");

  // --- Auth state
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [remember, setRemember] = React.useState(true);
  const [showPw, setShowPw] = React.useState(false);

  // --- Magic link
  const [magicSent, setMagicSent] = React.useState(false);
  const [sentTo, setSentTo] = React.useState<string>("");
  const [resendIn, setResendIn] = React.useState<number>(0);

  // --- MFA OTP
  const otpRefs = React.useRef<(HTMLInputElement | null)[]>([]);
  const [mfaCode, setMfaCode] = React.useState<string[]>(Array(6).fill(""));
  const setOtpRef = React.useCallback(
    (index: number) =>
      (el: HTMLInputElement | null): void => {
        otpRefs.current[index] = el;
      },
    []
  );

  // --- Errors & loading
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  // --- Hero gallery
  const images = React.useMemo(
    () => [
      "/auth/login-1.png",
      "/auth/login-3.png",
      "/auth/login-4.png",
      "/auth/login-2.png",
    ],
    []
  );
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % images.length), 6500);
    return () => clearInterval(id);
  }, [images.length]);

  React.useEffect(() => {
    if (resendIn <= 0) return;
    const t = setInterval(() => setResendIn((v) => v - 1), 1000);
    return () => clearInterval(t);
  }, [resendIn]);

  /* ------------- Handlers ------------- */
  async function submitAuth() {
    setSubmitting(true);
    setError(null);
    try {
      if (tab === "magic") {
        // Magic link → VerifyEmail → OTP
        if (!email.trim()) {
          throw new Error("Vui lòng nhập email.");
        }

        const redirectUrl = `${appBase()}/auth/verify-email?mode=magic&next=${encodeURIComponent(
          next || "/"
        )}&email=${encodeURIComponent(email)}`;

        await fetchJSON("/auth/send-verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, redirectUrl, next }),
        });

        setMagicSent(true);
        setSentTo(email);
        setResendIn(60);

        // ✅ toast magic link gửi thành công
        toast.success(
          `Đã gửi liên kết đăng nhập tới ${email}. Vui lòng kiểm tra hộp thư.`
        );
        return;
      }

      // Password login
      if (!email.trim() || !password) {
        throw new Error("Vui lòng nhập email và mật khẩu.");
      }

      const json = await fetchJSON("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, remember }),
      });

      // Backend trả { accessToken, refreshToken, mfaRequired? }
      if (json?.accessToken) setAccessToken(json.accessToken);
      if (json?.refreshToken) setRefreshToken(json.refreshToken);

      if (json?.mfaRequired) {
        setStep("mfa");
        toast.success("Vui lòng nhập mã OTP để hoàn tất đăng nhập.");
      } else {
        window.dispatchEvent(new Event("auth:changed"));
        toast.success("Đăng nhập thành công.");
        router.push(next || "/");
      }
    } catch (err: any) {
      const msg = err?.message ?? "Đăng nhập thất bại.";
      setError(msg);
      toast.error(msg); // ✅ toast lỗi
    } finally {
      setSubmitting(false);
    }
  }

  async function resendMagic() {
    if (!email) return;
    setError(null);
    try {
      const redirectUrl = `${appBase()}/auth/verify-email?mode=magic&next=${encodeURIComponent(
        next || "/"
      )}&email=${encodeURIComponent(email)}`;
      await fetchJSON("/auth/send-verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, redirectUrl, next }),
      });
      setResendIn(60);
      toast.success("Đã gửi lại liên kết đăng nhập."); // ✅ toast resend
    } catch (e: any) {
      const msg = e?.message ?? "Gửi lại liên kết thất bại.";
      setError(msg);
      toast.error(msg); // ✅ toast lỗi
    }
  }

  function setMfaDigit(index: number, v: string) {
    const val = v.replace(/\D/g, "").slice(0, 1);
    setMfaCode((prev) => {
      const copy = [...prev];
      copy[index] = val;
      return copy;
    });
    if (val && index < 5) otpRefs.current[index + 1]?.focus();
    if (!val && index > 0) otpRefs.current[index - 1]?.focus();
  }

  async function submitMfa() {
    setSubmitting(true);
    setError(null);
    try {
      const code = mfaCode.join("");
      if (code.length !== 6) throw new Error("Vui lòng nhập đủ 6 số.");

      const json = await fetchJSON("/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (json?.accessToken) setAccessToken(json.accessToken);
      if (json?.refreshToken) setRefreshToken(json.refreshToken);

      window.dispatchEvent(new Event("auth:changed"));
      toast.success("Đăng nhập thành công."); // ✅ toast MFA success
      router.push(next || "/");
    } catch (err: any) {
      const msg = err?.message ?? "Mã OTP không hợp lệ.";
      setError(msg);
      toast.error(msg); // ✅ toast lỗi MFA
    } finally {
      setSubmitting(false);
    }
  }

  /* ------------- UI ------------- */
  return (
    <div className="relative min-h-[100svh] bg-[radial-gradient(1200px_600px_at_-10%_-20%,theme(colors.sky.600/.12),transparent_60%),radial-gradient(1000px_500px_at_120%_10%,theme(colors.violet.600/.12),transparent_60%)]">
      <div className="container mx-auto px-4 py-8">
        <a
          href={withNext("/", next)}
          className="text-foreground/70 hover:text-foreground mb-6 inline-flex items-center gap-1 text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Trang chủ
        </a>

        <div className="bg-background mx-auto grid w-[min(1100px,100%)] grid-cols-1 overflow-hidden rounded-[28px] shadow-2xl md:grid-cols-2">
          {/* Left - Hero gallery */}
          <div className="relative hidden md:block">
            <img
              key={images[idx]}
              src={images[idx]}
              alt="Welcome back"
              className="h-full w-full object-cover transition-all duration-500"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-black/5" />
            {/* Prev/Next */}
            <button
              aria-label="Previous"
              onClick={() =>
                setIdx((i) => (i - 1 + images.length) % images.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur hover:bg-black/45"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              aria-label="Next"
              onClick={() => setIdx((i) => (i + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur hover:bg-black/45"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Thumbnails */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/20 p-2 backdrop-blur">
              {images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setIdx(i)}
                  className={`h-10 w-16 overflow-hidden rounded-md ring-1 ring-white/20 ${
                    i === idx ? "ring-2 ring-white" : ""
                  }`}
                  aria-label={`Image ${i + 1}`}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="p-7 sm:p-10">
            <div className="mb-8">
              <h1 className="text-3xl font-semibold tracking-tight">
                Welcome back
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Chưa có tài khoản?{" "}
                <a
                  href={withNext("/auth/register", next)}
                  className="underline underline-offset-4"
                >
                  Đăng ký
                </a>
              </p>
            </div>

            {error && (
              <Alert
                variant="destructive"
                className="mb-6"
              >
                <AlertTitle>Lỗi</AlertTitle>
                <AlertDescription className="whitespace-pre-wrap text-sm">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {/* Step: Auth */}
            {step === "auth" && (
              <div className="grid gap-6">
                <Tabs
                  value={tab}
                  onValueChange={(v) => setTab(v as any)}
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger
                      value="password"
                      className="gap-2"
                    >
                      <KeySquare className="h-4 w-4" /> Mật khẩu
                    </TabsTrigger>
                    <TabsTrigger
                      value="magic"
                      className="gap-2"
                    >
                      <Mail className="h-4 w-4" /> Email link
                    </TabsTrigger>
                  </TabsList>

                  {/* Password */}
                  <TabsContent
                    value="password"
                    className="mt-4"
                  >
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <Label>Email</Label>
                        <div className="relative">
                          <Mail className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                          <Input
                            type="email"
                            className="rounded-full pl-9"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Mật khẩu</Label>
                        <div className="relative">
                          <LockKeyhole className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                          <Input
                            type={showPw ? "text" : "password"}
                            className="rounded-full pl-9 pr-10"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                          />
                          <button
                            type="button"
                            className="text-muted-foreground hover:text-foreground absolute right-2 top-1/2 -translate-y-1/2 rounded p-1"
                            onClick={() => setShowPw((v) => !v)}
                            aria-label={showPw ? "Ẩn" : "Hiện"}
                          >
                            {showPw ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id="remember"
                            checked={remember}
                            onCheckedChange={(v) => setRemember(Boolean(v))}
                          />
                          <Label htmlFor="remember">Ghi nhớ đăng nhập</Label>
                        </div>
                        <a
                          href={withNext("/auth/forgot-password", next)}
                          className="text-sm underline underline-offset-4"
                        >
                          Quên mật khẩu?
                        </a>
                      </div>

                      <div className="flex items-center justify-end">
                        <Button
                          className="group rounded-full"
                          onClick={submitAuth}
                          disabled={submitting || !email || !password}
                        >
                          {submitting ? "Đang xử lý..." : "Đăng nhập"}
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Button>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Magic link */}
                  <TabsContent
                    value="magic"
                    className="mt-4"
                  >
                    {!magicSent ? (
                      <div className="grid gap-4">
                        <div className="space-y-2">
                          <Label>Email</Label>
                          <div className="relative">
                            <Mail className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                            <Input
                              type="email"
                              className="rounded-full pl-9"
                              placeholder="name@example.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                          </div>
                          <p className="text-muted-foreground text-xs">
                            Chúng tôi sẽ gửi liên kết đăng nhập một lần tới
                            email bạn. Sau khi xác minh, bạn sẽ được chuyển sang
                            bước OTP.
                          </p>
                        </div>

                        <div className="flex items-center justify-end">
                          <Button
                            className="group rounded-full"
                            onClick={submitAuth}
                            disabled={submitting || !email}
                          >
                            {submitting ? "Đang gửi..." : "Gửi liên kết"}
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-muted/30 rounded-lg border p-4 text-sm">
                        <div className="mb-1 font-medium">
                          Đã gửi liên kết đăng nhập
                        </div>
                        <div className="text-muted-foreground">
                          Kiểm tra hộp thư{" "}
                          <span className="font-semibold">{sentTo}</span>. Mở
                          email và nhấp vào liên kết để tiếp tục đăng nhập.
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            disabled={resendIn > 0}
                            onClick={resendMagic}
                          >
                            Gửi lại {resendIn > 0 ? `(${resendIn}s)` : ""}
                          </Button>
                        </div>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
              </div>
            )}

            {/* Step: MFA */}
            {step === "mfa" && (
              <div className="grid gap-6">
                <div className="text-muted-foreground text-sm">
                  Nhập mã OTP 6 số từ ứng dụng Authenticator
                </div>
                <div className="flex items-center gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Input
                      key={i}
                      ref={setOtpRef(i)}
                      inputMode="numeric"
                      pattern="\d*"
                      maxLength={1}
                      className="h-11 w-11 text-center text-lg"
                      value={mfaCode[i]}
                      onChange={(e) => setMfaDigit(i, e.target.value)}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    onClick={() => setStep("auth")}
                    className="gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" /> Quay lại
                  </Button>
                  <Button
                    onClick={submitMfa}
                    disabled={submitting}
                    className="group rounded-full"
                  >
                    {submitting ? "Đang xác minh..." : "Xác minh"}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="text-muted-foreground mx-auto mt-6 max-w-[1100px] text-center text-xs">
          Đặt ảnh vào <code>/public/auth/hero-*.jpg</code> để panel trái hiển
          thị gallery như mẫu.
        </p>
      </div>
    </div>
  );
}
