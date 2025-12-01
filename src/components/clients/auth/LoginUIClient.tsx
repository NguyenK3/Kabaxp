// "use client";
//
// import * as React from "react";
// import { useRef, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Eye,
//   EyeOff,
//   KeySquare,
//   LockKeyhole,
//   LogIn,
//   Mail,
// } from "lucide-react";
//
// // shadcn/ui
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Checkbox } from "@/components/ui/checkbox";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
//
// // helpers
// import { setLoggedInFlag } from "@/components/clients/home/organisms/LoggedInControls";
// import { fetchJSON } from "@/components/clients/auth/lib/api";
//
// /** --------------------------------
//  * Helpers cho next & redirectUrl
//  * -------------------------------- */
// function getNextParam(sp: URLSearchParams | null | any) {
//   const n = sp?.get?.("next");
//   return n && n.startsWith("/") ? n : "/";
// }
//
// function withNext(href: string, next: string) {
//   const sep = href.includes("?") ? "&" : "?";
//   return `${href}${sep}next=${encodeURIComponent(next)}`;
// }
//
// function appBase() {
//   if (typeof window !== "undefined") return window.location.origin;
//   return process.env.NEXT_PUBLIC_APP_BASE || "http://localhost:3000";
// }
//
// type StepKey = "auth" | "mfa";
//
// export default function LoginUIClient() {
//   const router = useRouter();
//   const sp = useSearchParams();
//   const next = getNextParam(sp);
//
//   const [step, setStep] = useState<StepKey>("auth");
//   const [tab, setTab] = useState<"password" | "magic">("password");
//
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [remember, setRemember] = useState(true);
//   const [showPw, setShowPw] = useState(false);
//
//   const [error, setError] = useState<string | null>(null);
//   const [submitting, setSubmitting] = useState(false);
//
//   // Magic link state
//   const [magicSent, setMagicSent] = useState(false);
//   const [sentTo, setSentTo] = useState<string>("");
//   const [resendIn, setResendIn] = useState<number>(0);
//
//   // MFA state
//   const [mfaCode, setMfaCode] = useState<string[]>(Array(6).fill(""));
//   const r0 = useRef<HTMLInputElement>(null);
//   const r1 = useRef<HTMLInputElement>(null);
//   const r2 = useRef<HTMLInputElement>(null);
//   const r3 = useRef<HTMLInputElement>(null);
//   const r4 = useRef<HTMLInputElement>(null);
//   const r5 = useRef<HTMLInputElement>(null);
//   const r = [r0, r1, r2, r3, r4, r5];
//
//   React.useEffect(() => {
//     if (resendIn <= 0) return;
//     const t = setInterval(() => setResendIn((v) => v - 1), 1000);
//     return () => clearInterval(t);
//   }, [resendIn]);
//
//   async function submitAuth() {
//     setSubmitting(true);
//     setError(null);
//     try {
//       if (tab === "magic") {
//         // Gửi email-link + redirectUrl quay về FE (verify-email -> mode=magic -> OTP)
//         const redirectUrl = `${appBase()}/auth/verify-email?mode=magic&next=${encodeURIComponent(
//           next || "/"
//         )}&email=${encodeURIComponent(email)}`; // ✅ giữ nguyên UI, chỉ bổ sung email
//
//         await fetchJSON("/auth/send-verify-email", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           // Tuỳ backend: có thể là { email, redirectUrl } hoặc thêm next
//           body: JSON.stringify({ email, redirectUrl, next }),
//         });
//
//         setMagicSent(true);
//         setSentTo(email);
//         setResendIn(60); // cooldown resend 60s
//         return;
//       }
//
//       // --- Nhánh đăng nhập bằng mật khẩu ---
//       const json = await fetchJSON("/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password, remember }),
//       });
//
//       if (json?.mfaRequired) {
//         setStep("mfa");
//       } else {
//         // Tạm thời: set cờ đã đăng nhập (khi chưa có /auth/me)
//         setLoggedInFlag(true);
//         router.push(next || "/");
//       }
//     } catch (err: any) {
//       setError(err?.message ?? "Đăng nhập thất bại.");
//     } finally {
//       setSubmitting(false);
//     }
//   }
//
//   async function resendMagic() {
//     if (!email) return;
//     setError(null);
//     try {
//       const redirectUrl = `${appBase()}/auth/verify-email?mode=magic&next=${encodeURIComponent(
//         next || "/"
//       )}&email=${encodeURIComponent(email)}`; // ✅ bổ sung email cho link gửi lại
//       await fetchJSON("/auth/send-verify-email", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, redirectUrl, next }),
//       });
//       setResendIn(60);
//     } catch (e: any) {
//       setError(e?.message ?? "Gửi lại liên kết thất bại.");
//     }
//   }
//
//   function setMfaDigit(idx: number, v: string) {
//     const val = v.replace(/\D/g, "").slice(0, 1);
//     setMfaCode((prev) => {
//       const nextArr = [...prev];
//       nextArr[idx] = val;
//       return nextArr;
//     });
//     if (val && idx < 5) r[idx + 1].current?.focus();
//     if (!val && idx > 0) r[idx - 1].current?.focus();
//   }
//
//   async function submitMfa() {
//     setSubmitting(true);
//     setError(null);
//     try {
//       const code = mfaCode.join("");
//       if (code.length !== 6) throw new Error("Vui lòng nhập đủ 6 số.");
//       await fetchJSON("/auth/otp/verify", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ code }),
//       });
//       // Tạm thời: set cờ đã đăng nhập
//       setLoggedInFlag(true);
//       router.push(next || "/");
//     } catch (err: any) {
//       setError(err?.message ?? "Mã OTP không hợp lệ.");
//     } finally {
//       setSubmitting(false);
//     }
//   }
//
//   return (
//     <div className="from-background via-background to-muted/40 relative min-h-[100svh] bg-gradient-to-b">
//       <div className="container relative mx-auto grid min-h-[100svh] place-items-center px-4 py-10">
//         <Card className="border-muted/60 bg-card/80 w=[min(820px,100%)] w-[min(820px,100%)] overflow-hidden backdrop-blur">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2 text-2xl">
//               <LogIn className="text-primary h-5 w-5" /> Đăng nhập
//             </CardTitle>
//             <CardDescription>
//               Đăng nhập bằng mật khẩu hoặc email link.
//             </CardDescription>
//           </CardHeader>
//
//           <CardContent className="grid gap-6">
//             {error && (
//               <Alert variant="destructive">
//                 <AlertTitle>Lỗi</AlertTitle>
//                 <AlertDescription className="whitespace-pre-wrap text-sm">
//                   {error}
//                 </AlertDescription>
//               </Alert>
//             )}
//
//             <AnimatePresence mode="wait">
//               {step === "auth" && (
//                 <motion.div
//                   key="auth"
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -8 }}
//                   transition={{ duration: 0.2 }}
//                   className="grid gap-6"
//                 >
//                   <Tabs
//                     value={tab}
//                     onValueChange={(v) => setTab(v as any)}
//                   >
//                     <TabsList className="grid w-full grid-cols-2">
//                       <TabsTrigger
//                         value="password"
//                         className="gap-2"
//                       >
//                         <KeySquare className="h-4 w-4" /> Mật khẩu
//                       </TabsTrigger>
//                       <TabsTrigger
//                         value="magic"
//                         className="gap-2"
//                       >
//                         <Mail className="h-4 w-4" /> Email link
//                       </TabsTrigger>
//                     </TabsList>
//
//                     {/* ----- Tab: Mật khẩu ----- */}
//                     <TabsContent
//                       value="password"
//                       className="mt-4"
//                     >
//                       <div className="grid gap-4">
//                         <div className="space-y-2">
//                           <Label>Email</Label>
//                           <div className="relative">
//                             <Mail className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
//                             <Input
//                               type="email"
//                               className="pl-9"
//                               placeholder="name@example.com"
//                               value={email}
//                               onChange={(e) => setEmail(e.target.value)}
//                             />
//                           </div>
//                         </div>
//                         <div className="space-y-2">
//                           <Label>Mật khẩu</Label>
//                           <div className="relative">
//                             <LockKeyhole className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
//                             <Input
//                               type={showPw ? "text" : "password"}
//                               className="pl-9 pr-10"
//                               placeholder="••••••••"
//                               value={password}
//                               onChange={(e) => setPassword(e.target.value)}
//                             />
//                             <button
//                               type="button"
//                               className="text-muted-foreground hover:text-foreground absolute right-2 top-1/2 -translate-y-1/2 rounded p-1"
//                               onClick={() => setShowPw((v) => !v)}
//                               aria-label={showPw ? "Ẩn" : "Hiện"}
//                             >
//                               {showPw ? (
//                                 <EyeOff className="h-4 w-4" />
//                               ) : (
//                                 <Eye className="h-4 w-4" />
//                               )}
//                             </button>
//                           </div>
//                         </div>
//                         <div className="flex items-center justify-between">
//                           <div className="flex items-center gap-2">
//                             <Checkbox
//                               id="remember"
//                               checked={remember}
//                               onCheckedChange={(v) => setRemember(Boolean(v))}
//                             />
//                             <Label htmlFor="remember">Ghi nhớ đăng nhập</Label>
//                           </div>
//                           <a
//                             href={withNext("/auth/forgot-password", next)}
//                             className="text-sm underline underline-offset-4"
//                           >
//                             Quên mật khẩu?
//                           </a>
//                         </div>
//
//                         <div className="flex items-center justify-end">
//                           <TooltipProvider>
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={submitAuth}
//                                   disabled={
//                                     submitting ||
//                                     !email ||
//                                     (tab === "password" && !password)
//                                   }
//                                   className="group"
//                                 >
//                                   {submitting ? "Đang xử lý..." : "Đăng nhập"}
//                                   <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent className="max-w-xs text-xs">
//                                 FE gọi API qua <b>NEXT_PUBLIC_API_BASE</b>.
//                               </TooltipContent>
//                             </Tooltip>
//                           </TooltipProvider>
//                         </div>
//                       </div>
//                     </TabsContent>
//
//                     {/* ----- Tab: Email link (magic) ----- */}
//                     <TabsContent
//                       value="magic"
//                       className="mt-4"
//                     >
//                       {!magicSent ? (
//                         <div className="grid gap-4">
//                           <div className="space-y-2">
//                             <Label>Email</Label>
//                             <div className="relative">
//                               <Mail className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
//                               <Input
//                                 type="email"
//                                 className="pl-9"
//                                 placeholder="name@example.com"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                               />
//                             </div>
//                             <p className="text-muted-foreground text-xs">
//                               Chúng tôi sẽ gửi liên kết đăng nhập một lần vào
//                               email của bạn (sau đó yêu cầu OTP).
//                             </p>
//                           </div>
//
//                           <div className="flex items-center justify-end">
//                             <Button
//                               onClick={submitAuth}
//                               disabled={submitting || !email}
//                               className="group"
//                             >
//                               {submitting ? "Đang gửi..." : "Gửi liên kết"}
//                               <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
//                             </Button>
//                           </div>
//                         </div>
//                       ) : (
//                         <div className="bg-muted/30 rounded-lg border p-4 text-sm">
//                           <div className="mb-1 fonts-medium">
//                             Đã gửi liên kết đăng nhập
//                           </div>
//                           <div className="text-muted-foreground">
//                             Vui lòng kiểm tra hộp thư của bạn
//                             <span className="fonts-semibold"> {sentTo}</span>.
//                             <br className="hidden sm:block" />
//                             Liên kết sẽ mở trang <b>xác minh email</b>; sau khi
//                             xác minh xong bạn sẽ được chuyển tới <b>bước OTP</b>
//                             .
//                           </div>
//
//                           <div className="mt-4 flex flex-wrap items-center gap-3">
//                             <a
//                               href={withNext(
//                                 `/auth/verify-email?mode=magic${email ? `&email=${encodeURIComponent(email)}` : ""}`,
//                                 next
//                               )} // ✅ giữ UI cũ, chỉ bổ sung email vào link
//                               className="hover:bg-accent inline-flex items-center rounded-md border px-3 py-2 text-sm fonts-semibold"
//                             >
//                               Tôi đã nhận email → Tiếp tục
//                             </a>
//
//                             <Button
//                               type="button"
//                               variant="outline"
//                               disabled={resendIn > 0}
//                               onClick={resendMagic}
//                               title={
//                                 resendIn > 0
//                                   ? `Gửi lại sau ${resendIn}s`
//                                   : "Gửi lại liên kết"
//                               }
//                             >
//                               Gửi lại {resendIn > 0 ? `(${resendIn}s)` : ""}
//                             </Button>
//                           </div>
//                         </div>
//                       )}
//                     </TabsContent>
//                   </Tabs>
//                 </motion.div>
//               )}
//
//               {step === "mfa" && (
//                 <motion.div
//                   key="mfa"
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -8 }}
//                   transition={{ duration: 0.2 }}
//                   className="grid gap-6"
//                 >
//                   <div className="text-muted-foreground text-sm">
//                     Nhập mã OTP 6 số từ ứng dụng Authenticator
//                   </div>
//                   <div className="flex items-center gap-2">
//                     {r.map((ref, i) => (
//                       <Input
//                         key={i}
//                         ref={ref}
//                         inputMode="numeric"
//                         pattern="\d*"
//                         maxLength={1}
//                         className="h-11 w-11 text-center text-lg"
//                         value={mfaCode[i]}
//                         onChange={(e) => setMfaDigit(i, e.target.value)}
//                       />
//                     ))}
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <Button
//                       variant="ghost"
//                       onClick={() => setStep("auth")}
//                       className="gap-2"
//                     >
//                       <ArrowLeft className="h-4 w-4" /> Quay lại
//                     </Button>
//                     <Button
//                       onClick={submitMfa}
//                       disabled={submitting}
//                       className="group"
//                     >
//                       {submitting ? "Đang xác minh..." : "Xác minh"}
//                       <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
//                     </Button>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </CardContent>
//
//           <CardFooter className="flex items-center justify-between">
//             <div className="text-muted-foreground text-xs">
//               Chưa có tài khoản?{" "}
//               <a
//                 href={withNext("/auth/register", next)}
//                 className="underline"
//               >
//                 Đăng ký
//               </a>
//             </div>
//             <div className="text-muted-foreground text-[10px]">
//               <code>
//                 API: {process.env.NEXT_PUBLIC_API_BASE || "(chưa cấu hình)"} |
//                 next: {next}
//               </code>
//             </div>
//           </CardFooter>
//         </Card>
//       </div>
//     </div>
//   );
// }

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

  // --- MFA OTP (✅ không gọi hook trong loop)
  const otpRefs = React.useRef<(HTMLInputElement | null)[]>([]);
  const [mfaCode, setMfaCode] = React.useState<string[]>(Array(6).fill(""));
  const setOtpRef = React.useCallback(
    (index: number) =>
      (el: HTMLInputElement | null): void => {
        otpRefs.current[index] = el; // ✅ ref callback trả về void → hết TS2322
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
        return;
      }

      // Password login
      const json = await fetchJSON("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, remember }),
      });

      // Cố gắng lấy token theo nhiều dạng phổ biến
      // const token =
      //   json?.token ||
      //   json?.accessToken ||
      //   json?.bearer ||
      //   json?.refreshToken?.token ||
      //   json.headers.get("x-access-token") ||
      //   json.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
      //   "";
      // Backend trả { accessToken, refreshToken, mfaRequired? }
      if (json?.accessToken) setAccessToken(json.accessToken);
      if (json?.refreshToken) setRefreshToken(json.refreshToken);

      if (json?.mfaRequired) {
        setStep("mfa");
      } else {
        window.dispatchEvent(new Event("auth:changed"));
        router.push(next || "/");
      }
    } catch (err: any) {
      setError(err?.message ?? "Đăng nhập thất bại.");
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
    } catch (e: any) {
      setError(e?.message ?? "Gửi lại liên kết thất bại.");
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
      router.push(next || "/");
    } catch (err: any) {
      setError(err?.message ?? "Mã OTP không hợp lệ.");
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
                  className={`h-10 w-16 overflow-hidden rounded-md ring-1 ring-white/20 ${i === idx ? "ring-2 ring-white" : ""}`}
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
                          <span className="font-semibold">{sentTo}</span>. Liên
                          kết sẽ mở trang <b>xác minh email</b>, sau đó chuyển
                          tới <b>bước OTP</b>.
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <a
                            href={withNext(
                              `/auth/verify-email?mode=magic${email ? `&email=${encodeURIComponent(email)}` : ""}`,
                              next
                            )}
                            className="hover:bg-accent inline-flex items-center rounded-md border px-3 py-2 text-sm font-semibold"
                          >
                            Tôi đã nhận email → Tiếp tục
                          </a>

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

                {/* Social: Google + LinkedIn (đổi từ Facebook) */}
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="rounded-full"
                  >
                    {/* Google */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 48 48"
                      className="mr-2"
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.72 1.23 9.22 3.64l6.9-6.9C35.5 2.5 30.14 0 24 0 14.6 0 6.4 5.2 2.5 12.8l8.3 6.4C12.3 13.4 17.7 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.5 24c0-1.6-.14-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.6-4.9 7.4l7.5 5.8C43.9 37.8 46.5 31.4 46.5 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.8 29.2c-1-3-1-6.3 0-9.2l-8.3-6.4C-.6 18.1-.6 29.9 2.5 37.2l8.3-8z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 47.5c6.14 0 11.5-2 15.4-5.4l-7.5-5.8c-2.1 1.4-4.8 2.3-7.9 2.3-6.3 0-11.7-3.9-13.6-9.4l-8.3 6.4C6.4 42.8 14.6 47.5 24 47.5z"
                      />
                    </svg>
                    Google
                  </Button>

                  <Button
                    variant="outline"
                    className="rounded-full"
                  >
                    {/* LinkedIn */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      className="mr-2"
                    >
                      <path
                        fill="#0A66C2"
                        d="M20.451 20.451h-3.554v-5.569c0-1.329-.027-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.943v5.663H9.354V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.601 0 4.267 2.37 4.267 5.454v6.288zM5.337 7.433A2.062 2.062 0 013.28 5.376a2.062 2.062 0 012.057-2.057 2.062 2.062 0 012.057 2.057 2.062 2.062 0 01-2.057 2.057zM3.56 20.451h3.554V9H3.56v11.451z"
                      />
                    </svg>
                    LinkedIn
                  </Button>
                </div>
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
                      ref={setOtpRef(i)} // ✅ callback ref trả về void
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
