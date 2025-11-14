// "use client";
//
// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { postForm } from "@/components/clients/lib/jobsApi";
//
// type Props = {
//   open: boolean;
//   /** Đặt optional + mặc định NOOP để không còn "onCloseAction is not a function" */
//   onCloseAction?: () => void;
//   jobPostId: number | null;
//   /** Báo ngược lên parent khi nộp thành công để ẩn nút */
//   onAppliedAction?: (res: ApplyResponse) => void;
//   /** NEW: trạng thái đăng nhập; nếu false thì show nhắc đăng nhập */
//   isAuthenticated?: boolean;
//   /** NEW: đường dẫn đi đến trang đăng nhập (mặc định /login?next=...) */
//   loginHref?: string;
// };
//
// type ApplyResponse = {
//   jobPostId: number;
//   resumeLink?: string;
//   latestStage?: string;
//   latestStageAt?: string;
//   appliedAt?: string;
// };
//
// const NOOP = () => {};
//
// export default function ApplyDialog({
//   open,
//   onCloseAction = NOOP,
//   jobPostId,
//   onAppliedAction,
//   isAuthenticated,
//   loginHref,
// }: Props) {
//   const needLogin = isAuthenticated === false;
//
//   // auto build loginHref nếu không truyền
//   const computedLoginHref =
//     loginHref ||
//     (typeof window !== "undefined"
//       ? `/login?next=${encodeURIComponent(window.location.href)}`
//       : "/login");
//
//   const inputRef = useRef<HTMLInputElement | null>(null);
//   const overlayRef = useRef<HTMLDivElement | null>(null);
//
//   const [submitting, setSubmitting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);
//   const [result, setResult] = useState<ApplyResponse | null>(null);
//
//   useEffect(() => {
//     if (open) {
//       setSubmitting(false);
//       setErrorMsg(null);
//       setResult(null);
//       if (inputRef.current) inputRef.current.value = "";
//     }
//   }, [open]);
//
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "Escape") onCloseAction();
//     };
//     document.addEventListener("keydown", onKey);
//     return () => document.removeEventListener("keydown", onKey);
//   }, [open, onCloseAction]);
//
//   const onOverlayClick = useCallback(
//     (e: React.MouseEvent<HTMLDivElement>) => {
//       if (e.target === overlayRef.current) onCloseAction();
//     },
//     [onCloseAction]
//   );
//
//   const onSubmit = useCallback(
//     async (e: React.FormEvent) => {
//       e.preventDefault();
//       setErrorMsg(null);
//       setResult(null);
//
//       const file = inputRef.current?.files?.[0];
//       if (!file) {
//         setErrorMsg("Vui lòng chọn file CV (.pdf/.doc/.docx, ≤10MB).");
//         return;
//       }
//       const okTypes = new Set([
//         "application/pdf",
//         "application/msword",
//         "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
//       ]);
//       if (!okTypes.has(file.type)) {
//         setErrorMsg("Định dạng không được hỗ trợ. Hãy dùng PDF/DOC/DOCX.");
//         return;
//       }
//       if (file.size > 10 * 1024 * 1024) {
//         setErrorMsg("Tệp quá lớn (vượt 10MB). Vui lòng chọn tệp nhỏ hơn.");
//         return;
//       }
//
//       const form = new FormData();
//       form.append("file", file);
//
//       setSubmitting(true);
//       try {
//         const data = await postForm<ApplyResponse>(
//           `/applications/apply-file?jobPostId=${jobPostId}`,
//           form
//         );
//         setResult(data);
//         onAppliedAction?.(data); // báo parent để ẩn nút
//         // setTimeout(onCloseAction, 1200); // nếu muốn tự đóng
//       } catch (err: unknown) {
//         const msg = err instanceof Error ? err.message : "Không gửi được hồ sơ";
//         if (/401|unauthori([zs])ed/i.test(msg)) {
//           setErrorMsg("Phiên đăng nhập đã hết. Vui lòng đăng nhập lại.");
//         } else if (/413|payload too large/i.test(msg)) {
//           setErrorMsg("Tệp quá lớn (vượt 10MB).");
//         } else {
//           setErrorMsg(msg);
//         }
//       } finally {
//         setSubmitting(false);
//       }
//     },
//     [jobPostId, onAppliedAction]
//   );
//
//   if (!open) return null;
//
//   let resumeFileName: string | undefined;
//   if (result?.resumeLink) {
//     const parts = result.resumeLink.split("/");
//     resumeFileName = parts[parts.length - 1] || undefined;
//   }
//
//   const base = (process.env.NEXT_PUBLIC_API_BASE || "").replace(/\/+$/, "");
//   const downloadHref =
//     resumeFileName && base ? `${base}/files/cv/${resumeFileName}` : undefined;
//
//   if (!open) return null;
//   // Nếu chưa đăng nhập: hiển thị hộp nhắc đăng nhập thay vì form upload
//   if (needLogin) {
//     return (
//       <div
//         ref={overlayRef}
//         onClick={onOverlayClick}
//         className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3"
//         role="dialog"
//         aria-modal="true"
//         aria-label="Cần đăng nhập để ứng tuyển"
//       >
//         <div className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/10">
//           <div className="mb-2 text-lg fonts-semibold">
//             Đăng nhập để ứng tuyển
//           </div>
//           <p className="mb-4 text-sm text-neutral-600">
//             Bạn cần <b>đăng nhập</b> trước khi có thể nộp hồ sơ.
//           </p>
//           <div className="mt-2 flex justify-end gap-2">
//             <button
//               type="button"
//               onClick={onCloseAction}
//               className="rounded-lg border px-4 py-2 text-sm"
//             >
//               Đóng
//             </button>
//             <a
//               href={computedLoginHref}
//               className="rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 px-4 py-2 text-sm text-white"
//             >
//               Đăng nhập
//             </a>
//           </div>
//         </div>
//       </div>
//     );
//   }
//
//   return (
//     <div
//       ref={overlayRef}
//       onClick={onOverlayClick}
//       className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3"
//       role="dialog"
//       aria-modal="true"
//       aria-label="Tải CV để ứng tuyển"
//     >
//       <form
//         onSubmit={onSubmit}
//         className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/10"
//       >
//         <div className="mb-3 text-lg fonts-semibold">Tải CV để ứng tuyển</div>
//         <p className="mb-4 text-sm text-neutral-600">
//           Hỗ trợ: <b>PDF, DOC, DOCX</b> (≤10MB). Tệp được lưu an toàn trên máy
//           chủ.
//         </p>
//
//         <input
//           ref={inputRef}
//           type="file"
//           aria-label="Chọn tệp CV để tải lên"
//           accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
//           className="w-full rounded-lg border p-2 text-sm"
//           disabled={submitting}
//         />
//
//         {errorMsg && (
//           <div className="mt-3 rounded-md bg-rose-50 p-2 text-sm text-rose-700 ring-1 ring-rose-200">
//             {errorMsg}
//           </div>
//         )}
//
//         {result && (
//           <div className="mt-3 space-y-1 rounded-md bg-emerald-50 p-2 text-sm text-emerald-800 ring-1 ring-emerald-200">
//             <div>Gửi hồ sơ thành công!</div>
//             {result.appliedAt && (
//               <div>
//                 Thời điểm nộp:{" "}
//                 <code className="rounded bg-white px-1">
//                   {result.appliedAt}
//                 </code>
//               </div>
//             )}
//             {result.latestStage && (
//               <div>
//                 Trạng thái:{" "}
//                 <code className="rounded bg-white px-1">
//                   {result.latestStage}
//                 </code>
//               </div>
//             )}
//             {result.resumeLink && (
//               <div>
//                 CV lưu tại:{" "}
//                 <code className="rounded bg-white px-1">
//                   {result.resumeLink}
//                 </code>
//               </div>
//             )}
//             {downloadHref && (
//               <a
//                 href={downloadHref}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="inline-block text-sky-700 underline"
//               >
//                 Tải CV vừa gửi
//               </a>
//             )}
//           </div>
//         )}
//
//         <div className="mt-4 flex items-center justify-end gap-2">
//           <button
//             type="button"
//             onClick={onCloseAction}
//             className="rounded-lg border px-4 py-2 text-sm"
//           >
//             Đóng
//           </button>
//           <button
//             disabled={submitting}
//             className="rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 px-4 py-2 text-sm text-white disabled:opacity-60"
//           >
//             {submitting ? "Đang gửi..." : "Gửi hồ sơ"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { getAccessToken, clearAccessToken } from "@/api/token";
// Nếu bạn đã cài shadcn/ui, giữ các import dưới. Nếu chưa, có thể thay bằng <button>/<input> thuần.
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  FileText,
  CheckCircle2,
  LogIn,
  X,
  AlertTriangle,
  Lock,
  ArrowRight,
} from "lucide-react";

// ========================= Types =========================
export type ApplyDialogProps = {
  open: boolean;
  onCloseAction?: () => void;
  jobPostId: number | null;
  onAppliedAction?: (res: ApplyResponse) => void;
  /** Nếu false thì hiện nhắc đăng nhập; nếu không truyền, component sẽ tự dò dựa trên token/cookie */
  isAuthenticated?: boolean;
  loginHref?: string;
};

export type ApplyResponse = {
  jobPostId: number;
  resumeLink?: string;
  latestStage?: string;
  latestStageAt?: string;
  appliedAt?: string;
};

const NOOP = () => {};

// ========================= Utils =========================
function isJwtExpired(token: string): boolean {
  try {
    const [_, payloadB64] = token.split(".");
    if (!payloadB64) return false;
    const payloadStr = atob(payloadB64.replace(/-/g, "+").replace(/_/g, "/"));
    const payload = JSON.parse(decodeURIComponent(escape(payloadStr)));
    if (typeof payload.exp !== "number") return false;
    return Date.now() >= payload.exp * 1000 - 5000; // grace 5s
  } catch {
    return false;
  }
}

async function checkSession(): Promise<{
  hasSession: boolean;
  token?: string;
}> {
  const token = getAccessToken();
  if (token && !isJwtExpired(token)) return { hasSession: true, token };
  try {
    const res = await fetch("/auth/me", { credentials: "include" });
    if (res.ok) return { hasSession: true };
  } catch (err) {
    void err;
  }
  return { hasSession: false };
}

function formatBytes(n: number): string {
  if (!Number.isFinite(n)) return "";
  const u = ["B", "KB", "MB", "GB"];
  let i = 0;
  while (n >= 1024 && i < u.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(n < 10 && i > 0 ? 1 : 0)} ${u[i]}`;
}

// ========================= Component =========================
export default function ApplyDialog({
  open,
  onCloseAction = NOOP,
  jobPostId,
  onAppliedAction,
  isAuthenticated,
  loginHref,
}: ApplyDialogProps) {
  const router = useRouter();

  // Hooks luôn ở trên, không đặt sau early-return
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ApplyResponse | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const [hasSession, setHasSession] = useState<boolean>(() => {
    const t = getAccessToken();
    return !!t && !isJwtExpired(t);
  });
  const [forceNeedLogin, setForceNeedLogin] = useState(false);

  const computedLoginHref = useMemo(() => {
    return (
      loginHref ||
      (typeof window !== "undefined"
        ? `/login?next=${encodeURIComponent(window.location.href)}`
        : "/login")
    );
  }, [loginHref]);

  // Đồng bộ phiên khi mở, và khi focus/storage/visibility/pageshow
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const sync = async () => {
      const { hasSession } = await checkSession();
      if (!cancelled) {
        setHasSession(hasSession);
        if (hasSession) setForceNeedLogin(false);
      }
    };
    sync();

    const onFocus = () => sync();
    const onVisibility = () => document.visibilityState === "visible" && sync();
    const onPageShow = () => sync();
    const onStorage = () => sync();

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("storage", onStorage);
    };
  }, [open]);

  useEffect(() => {
    if (isAuthenticated === true) setHasSession(true);
  }, [isAuthenticated]);

  // Reset input khi mở lại dialog
  useEffect(() => {
    if (open && inputRef.current) {
      try {
        inputRef.current.value = "";
      } catch (err) {
        void err;
      }
    }
  }, [open]);

  // ESC để đóng
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseAction();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onCloseAction]);

  const needLogin = forceNeedLogin || (!hasSession && isAuthenticated !== true);

  const onOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === overlayRef.current) onCloseAction();
    },
    [onCloseAction]
  );

  const redirectToLogin = useCallback(() => {
    clearAccessToken();
    setForceNeedLogin(true);
    router.push(computedLoginHref);
  }, [router, computedLoginHref]);

  const onDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const f = e.dataTransfer.files?.[0];
    if (f) setFile(f);
  }, []);

  const onFilePick = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  }, []);

  const onRemoveFile = useCallback(() => setFile(null), []);

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setErrorMsg(null);
      setResult(null);

      if (jobPostId == null) return setErrorMsg("Thiếu mã tin tuyển dụng.");
      const picked = file || inputRef.current?.files?.[0];
      if (!picked)
        return setErrorMsg("Vui lòng chọn file CV (.pdf/.doc/.docx, ≤10MB).");

      const okTypes = new Set([
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ]);
      if (!okTypes.has(picked.type))
        return setErrorMsg(
          "Định dạng không được hỗ trợ. Hãy dùng PDF/DOC/DOCX."
        );
      if (picked.size > 10 * 1024 * 1024)
        return setErrorMsg("Tệp quá lớn (vượt 10MB).");

      const { hasSession, token } = await checkSession();
      if (!hasSession) {
        setErrorMsg("Phiên đăng nhập đã hết. Đang chuyển tới trang đăng nhập…");
        redirectToLogin();
        return;
      }

      const form = new FormData();
      form.append("file", picked);

      setSubmitting(true);
      try {
        const apiBase = (process.env.NEXT_PUBLIC_API_BASE || "").replace(
          /\/+$/,
          ""
        );
        const url = `${apiBase}/applications/apply-file?jobPostId=${jobPostId}`;
        const headers: Record<string, string> = {};
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(url, {
          method: "POST",
          body: form,
          headers,
          credentials: "include",
        });

        if (res.status === 401) {
          setErrorMsg(
            "Phiên đăng nhập đã hết. Đang chuyển tới trang đăng nhập…"
          );
          redirectToLogin();
          return;
        }
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`${res.status} ${res.statusText} ${text}`.trim());
        }

        const data: ApplyResponse = await res.json();
        setResult(data);
        onAppliedAction?.(data);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Không gửi được hồ sơ";
        if (/401|unauthori([zs])ed/i.test(msg)) {
          setErrorMsg(
            "Phiên đăng nhập đã hết. Đang chuyển tới trang đăng nhập…"
          );
          redirectToLogin();
        } else if (/413|payload too large/i.test(msg)) {
          setErrorMsg("Tệp quá lớn (vượt 10MB).");
        } else {
          setErrorMsg(msg);
        }
      } finally {
        setSubmitting(false);
      }
    },
    [jobPostId, file, onAppliedAction, redirectToLogin]
  );

  // Early return an toàn
  if (!open) return null;

  let resumeFileName: string | undefined;
  if (result?.resumeLink) {
    try {
      const url = new URL(
        result.resumeLink,
        typeof window !== "undefined"
          ? window.location.origin
          : "http://localhost"
      );
      resumeFileName = decodeURIComponent(url.pathname.split("/").pop() || "");
    } catch (err) {
      void err;
    }
  }

  // ========================= UI =========================
  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        key="overlay"
        onClick={onOverlayClick}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Tải CV để ứng tuyển"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.form
          onSubmit={onSubmit}
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="w-full max-w-lg"
        >
          <Card className="rounded-2xl border border-neutral-200/70 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Upload className="h-5 w-5" />
                Tải CV để ứng tuyển
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-neutral-600">
                Hỗ trợ <b>PDF, DOC, DOCX</b> (tối đa <b>10MB</b>).
              </p>

              {needLogin ? (
                <div className="space-y-4">
                  {/* Khối hướng dẫn + CTA đăng nhập */}
                  <Alert className="border-amber-300 bg-amber-50">
                    <AlertTitle className="flex items-center gap-2 text-amber-800">
                      <LogIn className="h-4 w-4" /> Bạn cần đăng nhập để nộp hồ
                      sơ
                    </AlertTitle>
                    <AlertDescription className="text-amber-800">
                      Việc đăng nhập giúp lưu CV, theo dõi tiến độ ứng tuyển và
                      nhận cập nhật trạng thái.
                    </AlertDescription>
                  </Alert>

                  <div className="grid gap-4 md:grid-cols-2">
                    {/* Cột trái: các bước */}
                    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="mb-3 text-sm font-medium">
                        Quy trình 3 bước
                      </div>
                      <ol className="space-y-3">
                        <li className="flex items-start gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-xs text-white">
                            1
                          </span>
                          <div>
                            <div className="text-sm font-medium">Đăng nhập</div>
                            <div className="text-xs text-neutral-500">
                              Xác thực tài khoản hoặc tạo tài khoản mới
                            </div>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-xs text-white">
                            2
                          </span>
                          <div>
                            <div className="text-sm font-medium">Tải CV</div>
                            <div className="text-xs text-neutral-500">
                              Hỗ trợ PDF/DOC/DOCX, tối đa 10MB
                            </div>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-xs text-white">
                            3
                          </span>
                          <div>
                            <div className="text-sm font-medium">Gửi hồ sơ</div>
                            <div className="text-xs text-neutral-500">
                              Theo dõi trạng thái xử lý của nhà tuyển dụng
                            </div>
                          </div>
                        </li>
                      </ol>

                      <div className="mt-4 flex gap-2">
                        <Button
                          onClick={() => router.push(computedLoginHref)}
                          className="rounded-xl"
                        >
                          <LogIn className="mr-2 h-4 w-4" /> Đăng nhập để tiếp
                          tục
                        </Button>
                        <Button
                          variant="outline"
                          onClick={onCloseAction}
                          className="rounded-xl"
                        >
                          Đóng
                        </Button>
                      </div>
                    </div>

                    {/* Cột phải: dropzone bị khoá (trực quan) */}
                    <div className="relative rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/60 p-6">
                      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 rounded-2xl bg-white/70">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                          <Lock className="h-5 w-5" />
                        </div>
                        <div className="text-sm font-medium">
                          Đăng nhập để tải CV
                        </div>
                        <div className="text-xs text-neutral-500">
                          Sau khi đăng nhập bạn có thể kéo & thả hoặc chọn tệp
                        </div>
                      </div>
                      <div className="flex min-h-[152px] items-center justify-center text-neutral-400">
                        Khu vực tải CV (bị khoá)
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Dropzone thực tế */}
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onDrop={onDrop}
                    className="group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-300 bg-gradient-to-b from-white to-neutral-50 p-7 text-center ring-1 ring-black/[0.02] transition hover:border-neutral-400 hover:bg-neutral-50"
                  >
                    <input
                      ref={inputRef}
                      type="file"
                      onChange={onFilePick}
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      disabled={submitting}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                      <Upload className="h-5 w-5" />
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Kéo & thả CV vào đây</span>{" "}
                      hoặc <span className="underline">chọn tệp</span>
                    </div>
                    <div className="text-xs text-neutral-500">Tối đa 10MB</div>
                  </label>

                  {/* File preview */}
                  {file && (
                    <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white/70 px-3 py-2">
                      <div className="flex items-center gap-3 truncate">
                        <FileText className="h-4 w-4 text-neutral-700" />
                        <div className="truncate">
                          <div className="truncate text-sm font-medium">
                            {file.name}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {formatBytes(file.size)}
                          </div>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={onRemoveFile}
                        className="hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {/* Error */}
                  {errorMsg && (
                    <Alert variant="destructive">
                      <AlertTitle className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        Lỗi
                      </AlertTitle>
                      <AlertDescription>{errorMsg}</AlertDescription>
                    </Alert>
                  )}

                  {/* Success */}
                  {result && (
                    <Alert className="border-emerald-300 bg-emerald-50">
                      <AlertTitle className="flex items-center gap-2 text-emerald-800">
                        <CheckCircle2 className="h-4 w-4" /> Đã gửi hồ sơ thành
                        công!
                      </AlertTitle>
                      <AlertDescription className="text-emerald-800">
                        {result.latestStage && (
                          <span>
                            Trạng thái: <b>{result.latestStage}</b>.{" "}
                          </span>
                        )}
                        {result.resumeLink && (
                          <span>
                            Tệp:{" "}
                            <a
                              className="underline underline-offset-2"
                              href={result.resumeLink}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {resumeFileNameFrom(result.resumeLink)}
                            </a>
                          </span>
                        )}
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="mt-2 flex justify-end gap-2">
                    <Button
                      type="button"
                      onClick={onCloseAction}
                      variant="outline"
                      className="rounded-xl"
                    >
                      Đóng
                    </Button>
                    <Button
                      disabled={submitting}
                      className="rounded-xl"
                    >
                      {submitting ? "Đang gửi..." : "Gửi hồ sơ"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.form>
      </motion.div>
    </AnimatePresence>
  );
}

function resumeFileNameFrom(urlStr?: string): string | undefined {
  if (!urlStr) return undefined;
  try {
    const u = new URL(
      urlStr,
      typeof window !== "undefined"
        ? window.location.origin
        : "http://localhost"
    );
    return decodeURIComponent(u.pathname.split("/").pop() || "");
  } catch {
    return undefined;
  }
}
