"use client";
import * as React from "react";
import { useMemo, useState, useEffect } from "react";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Mail,
  LockKeyhole,
  User,
  User2,
  UserCircle2,
  Phone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { fetchJSON } from "@/components/clients/auth/lib/api";
import { toast } from "sonner";

type Errors = Partial<{
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  password: string;
  confirm: string;
  terms: string;
}>;

function validate(values: {
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  password: string;
  confirm: string;
  terms: boolean;
}): Errors {
  const e: Errors = {};

  if (!values.firstName.trim()) e.firstName = "Vui lòng nhập Tên.";
  if (!values.lastName.trim()) e.lastName = "Vui lòng nhập Họ & tên đệm.";
  if (!values.displayName.trim()) e.displayName = "Vui lòng nhập Tên hiển thị.";

  const emailTrim = values.email.trim();
  if (!emailTrim) {
    e.email = "Vui lòng nhập Email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    e.email = "Email không hợp lệ.";
  }

  if (values.password.length < 6) e.password = "Mật khẩu tối thiểu 6 ký tự.";
  if (values.confirm !== values.password)
    e.confirm = "Xác nhận mật khẩu không khớp.";
  if (!values.terms) e.terms = "Bạn cần đồng ý với Điều khoản & Bảo mật.";
  return e;
}

export default function RegisterUIClient() {
  // Fields khớp auth.service.ts
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [displayName, setDisplayName] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>(""); // optional
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirm, setConfirm] = useState<string>("");
  const [terms, setTerms] = useState<boolean>(false);

  const [showPw, setShowPw] = useState<boolean>(false);
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);

  // Hero gallery
  const images = React.useMemo(
    () => [
      "/auth/hero-1.jpg",
      "/auth/hero-5.jpg",
      "/auth/hero-3.jpg",
      "/auth/hero-6.jpg",
      "/auth/hero-2.jpg",
      "/auth/hero-4.jpg",
    ],
    []
  );
  const [idx, setIdx] = useState<number>(0);

  // autoplay
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % images.length), 6500);
    return () => clearInterval(id);
  }, [images.length]);

  const strength = useMemo<number>(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return Math.min(score, 5);
  }, [password]);

  const errs = validate({
    firstName,
    lastName,
    displayName,
    email,
    password,
    confirm,
    terms,
  });
  const canSubmit = Object.keys(errs).length === 0;

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const e = validate({
        firstName,
        lastName,
        displayName,
        email,
        password,
        confirm,
        terms,
      });

      if (Object.keys(e).length) {
        const firstError =
          Object.values(e)[0] || "Vui lòng kiểm tra lại thông tin.";
        toast.error(firstError);
        throw new Error(firstError);
      }

      const payload = {
        email: email.trim(),
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        displayName: displayName.trim(),
        phoneNumber: phoneNumber.trim() || undefined,
      };

      await fetchJSON("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      toast.success(
        "Tạo tài khoản thành công. Vui lòng kiểm tra email để xác minh tài khoản."
      );
      setDone(true);
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "message" in err
          ? (err as any).message
          : "Đăng ký thất bại.";

      const finalMessage =
        typeof message === "string" ? message : "Đăng ký thất bại.";

      setError(finalMessage);
      toast.error(finalMessage);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-3xl p-4">
        <div className="bg-card/90 rounded-3xl border p-10 text-center shadow-2xl backdrop-blur">
          <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600/10">
            <svg
              className="h-6 w-6 text-emerald-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M9 12.75 11.25 15 15 9.75m6 2.25a9 9 0 11-18 0 9 9 0 0118 0Z"
              />
            </svg>
          </div>
          <h2 className="mb-1 text-2xl font-semibold">
            Tạo tài khoản thành công
          </h2>
          <p className="text-muted-foreground">
            Vui lòng kiểm tra email để xác minh tài khoản.
          </p>
          <a
            className="mt-6 inline-block text-sm underline underline-offset-4"
            href="/auth/login"
          >
            Quay lại đăng nhập
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[100svh] bg-[radial-gradient(1200px_600px_at_-10%_-20%,theme(colors.sky.600/.12),transparent_60%),radial-gradient(1000px_500px_at_120%_10%,theme(colors.violet.600/.12),transparent_60%)]">
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <a
          href="/auth/login"
          className="text-foreground/70 hover:text-foreground mb-6 inline-flex items-center gap-1 text-sm"
        >
          <ChevronLeft className="h-4 w-4" /> Quay lại đăng nhập
        </a>

        <div className="bg-background mx-auto grid w-[min(1100px,100%)] grid-cols-1 overflow-hidden rounded-[28px] shadow-2xl md:grid-cols-2">
          {/* Left - Hero gallery */}
          <div className="relative hidden md:block">
            <img
              key={images[idx]}
              src={images[idx]}
              alt="Welcome"
              className="h-full w-full object-cover transition-all duration-500"
            />
            {/* rounded corner mask */}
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
                Create an Account
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Already have an account?{" "}
                <a
                  href="/auth/login"
                  className="underline underline-offset-4"
                >
                  Log in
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

            <div className="grid gap-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-[13px]">First Name</Label>
                  <div className="relative">
                    <User2 className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                    <Input
                      className={`rounded-full pl-9 ${
                        touched.firstName &&
                        validate({
                          firstName,
                          lastName,
                          displayName,
                          email,
                          password,
                          confirm,
                          terms,
                        }).firstName
                          ? "border-destructive"
                          : ""
                      }`}
                      placeholder="John"
                      value={firstName}
                      onBlur={() =>
                        setTouched((t) => ({ ...t, firstName: true }))
                      }
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  {touched.firstName &&
                    validate({
                      firstName,
                      lastName,
                      displayName,
                      email,
                      password,
                      confirm,
                      terms,
                    }).firstName && (
                      <p className="text-destructive text-xs">
                        {
                          validate({
                            firstName,
                            lastName,
                            displayName,
                            email,
                            password,
                            confirm,
                            terms,
                          }).firstName
                        }
                      </p>
                    )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[13px]">Last Name</Label>
                  <div className="relative">
                    <User className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                    <Input
                      className={`rounded-full pl-9 ${
                        touched.lastName &&
                        validate({
                          firstName,
                          lastName,
                          displayName,
                          email,
                          password,
                          confirm,
                          terms,
                        }).lastName
                          ? "border-destructive"
                          : ""
                      }`}
                      placeholder="Doe"
                      value={lastName}
                      onBlur={() =>
                        setTouched((t) => ({ ...t, lastName: true }))
                      }
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                  {touched.lastName &&
                    validate({
                      firstName,
                      lastName,
                      displayName,
                      email,
                      password,
                      confirm,
                      terms,
                    }).lastName && (
                      <p className="text-destructive text-xs">
                        {
                          validate({
                            firstName,
                            lastName,
                            displayName,
                            email,
                            password,
                            confirm,
                            terms,
                          }).lastName
                        }
                      </p>
                    )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[13px]">Display Name</Label>
                <div className="relative">
                  <UserCircle2 className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    className={`rounded-full pl-9 ${
                      touched.displayName &&
                      validate({
                        firstName,
                        lastName,
                        displayName,
                        email,
                        password,
                        confirm,
                        terms,
                      }).displayName
                        ? "border-destructive"
                        : ""
                    }`}
                    placeholder="John D."
                    value={displayName}
                    onBlur={() =>
                      setTouched((t) => ({ ...t, displayName: true }))
                    }
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>
                {touched.displayName &&
                  validate({
                    firstName,
                    lastName,
                    displayName,
                    email,
                    password,
                    confirm,
                    terms,
                  }).displayName && (
                    <p className="text-destructive text-xs">
                      {
                        validate({
                          firstName,
                          lastName,
                          displayName,
                          email,
                          password,
                          confirm,
                          terms,
                        }).displayName
                      }
                    </p>
                  )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-[13px]">Email Address</Label>
                <div className="relative">
                  <Mail className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    className={`rounded-full pl-9 ${
                      touched.email &&
                      validate({
                        firstName,
                        lastName,
                        displayName,
                        email,
                        password,
                        confirm,
                        terms,
                      }).email
                        ? "border-destructive"
                        : ""
                    }`}
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                {touched.email &&
                  validate({
                    firstName,
                    lastName,
                    displayName,
                    email,
                    password,
                    confirm,
                    terms,
                  }).email && (
                    <p className="text-destructive text-xs">
                      {
                        validate({
                          firstName,
                          lastName,
                          displayName,
                          email,
                          password,
                          confirm,
                          terms,
                        }).email
                      }
                    </p>
                  )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-[13px]">Password</Label>
                <div className="relative">
                  <LockKeyhole className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    className={`rounded-full pl-9 pr-10 ${
                      touched.password &&
                      validate({
                        firstName,
                        lastName,
                        displayName,
                        email,
                        password,
                        confirm,
                        terms,
                      }).password
                        ? "border-destructive"
                        : ""
                    }`}
                    type={showPw ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onBlur={() => setTouched((t) => ({ ...t, password: true }))}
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
                <div className="text-muted-foreground flex items-center gap-2 text-[10px]">
                  <span>Strength</span>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`inline-block h-1.5 w-6 rounded ${
                          i < strength ? "bg-foreground" : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {touched.password &&
                  validate({
                    firstName,
                    lastName,
                    displayName,
                    email,
                    password,
                    confirm,
                    terms,
                  }).password && (
                    <p className="text-destructive text-xs">
                      {
                        validate({
                          firstName,
                          lastName,
                          displayName,
                          email,
                          password,
                          confirm,
                          terms,
                        }).password
                      }
                    </p>
                  )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-[13px]">Confirm Password</Label>
                <div className="relative">
                  <LockKeyhole className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    className={`rounded-full pl-9 pr-10 ${
                      touched.confirm &&
                      validate({
                        firstName,
                        lastName,
                        displayName,
                        email,
                        password,
                        confirm,
                        terms,
                      }).confirm
                        ? "border-destructive"
                        : ""
                    }`}
                    type={showConfirm ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirm}
                    onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
                    onChange={(e) => setConfirm(e.target.value)}
                  />
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground absolute right-2 top-1/2 -translate-y-1/2 rounded p-1"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "Ẩn" : "Hiện"}
                  >
                    {showConfirm ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {touched.confirm &&
                  validate({
                    firstName,
                    lastName,
                    displayName,
                    email,
                    password,
                    confirm,
                    terms,
                  }).confirm && (
                    <p className="text-destructive text-xs">
                      {
                        validate({
                          firstName,
                          lastName,
                          displayName,
                          email,
                          password,
                          confirm,
                          terms,
                        }).confirm
                      }
                    </p>
                  )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-[13px]">Phone (optional)</Label>
                <div className="relative">
                  <Phone className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    className="rounded-full pl-9"
                    inputMode="tel"
                    placeholder="09xx xxx xxx"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="terms"
                  type="checkbox"
                  className="border-muted text-foreground mt-1 h-4 w-4 rounded focus-visible:outline-none"
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                />
                <label
                  htmlFor="terms"
                  className="text-muted-foreground text-sm"
                >
                  I agree to the{" "}
                  <a
                    href="/terms"
                    className="underline underline-offset-4"
                  >
                    Terms
                  </a>{" "}
                  &{" "}
                  <a
                    href="/privacy"
                    className="underline underline-offset-4"
                  >
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>

              <Button
                onClick={(e) => {
                  e.preventDefault();
                  setTouched({
                    firstName: true,
                    lastName: true,
                    displayName: true,
                    email: true,
                    password: true,
                    confirm: true,
                    terms: true,
                  });
                  if (canSubmit) void submit();
                }}
                disabled={submitting || !canSubmit}
                className="h-11 rounded-full text-base"
              >
                {submitting ? "Creating..." : "Create Account"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Tip */}
        <p className="text-muted-foreground mx-auto mt-6 max-w-[1100px] text-center text-xs">
          Đặt các ảnh vào <code>/public/auth/hero-*.jpg</code>. Bạn có thể dùng
          ngay các file mình đính kèm.
        </p>
      </div>
    </div>
  );
}
