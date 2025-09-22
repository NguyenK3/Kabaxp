"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { postForm } from "@/components/clients/lib/jobsApi";

type Props = {
  open: boolean;
  /** Đặt optional + mặc định NOOP để không còn "onCloseAction is not a function" */
  onCloseAction?: () => void;
  jobPostId: number | null;
  /** Báo ngược lên parent khi nộp thành công để ẩn nút */
  onAppliedAction?: (res: ApplyResponse) => void;
};

type ApplyResponse = {
  jobPostId: number;
  resumeLink?: string;
  latestStage?: string;
  latestStageAt?: string;
  appliedAt?: string;
};

const NOOP = () => {};

export default function ApplyDialog({
  open,
  onCloseAction = NOOP,
  jobPostId,
  onAppliedAction,
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ApplyResponse | null>(null);

  useEffect(() => {
    if (open) {
      setSubmitting(false);
      setErrorMsg(null);
      setResult(null);
      if (inputRef.current) inputRef.current.value = "";
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseAction();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onCloseAction]);

  const onOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === overlayRef.current) onCloseAction();
    },
    [onCloseAction]
  );

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setErrorMsg(null);
      setResult(null);

      const file = inputRef.current?.files?.[0];
      if (!file) {
        setErrorMsg("Vui lòng chọn file CV (.pdf/.doc/.docx, ≤10MB).");
        return;
      }
      const okTypes = new Set([
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ]);
      if (!okTypes.has(file.type)) {
        setErrorMsg("Định dạng không được hỗ trợ. Hãy dùng PDF/DOC/DOCX.");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setErrorMsg("Tệp quá lớn (vượt 10MB). Vui lòng chọn tệp nhỏ hơn.");
        return;
      }

      const form = new FormData();
      form.append("file", file);

      setSubmitting(true);
      try {
        const data = await postForm<ApplyResponse>(
          `/applications/apply-file?jobPostId=${jobPostId}`,
          form
        );
        setResult(data);
        onAppliedAction?.(data); // báo parent để ẩn nút
        // setTimeout(onCloseAction, 1200); // nếu muốn tự đóng
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Không gửi được hồ sơ";
        if (/401|unauthori([zs])ed/i.test(msg)) {
          setErrorMsg("Phiên đăng nhập đã hết. Vui lòng đăng nhập lại.");
        } else if (/413|payload too large/i.test(msg)) {
          setErrorMsg("Tệp quá lớn (vượt 10MB).");
        } else {
          setErrorMsg(msg);
        }
      } finally {
        setSubmitting(false);
      }
    },
    [jobPostId, onAppliedAction]
  );

  if (!open) return null;

  let resumeFileName: string | undefined;
  if (result?.resumeLink) {
    const parts = result.resumeLink.split("/");
    resumeFileName = parts[parts.length - 1] || undefined;
  }

  const base = (process.env.NEXT_PUBLIC_API_BASE || "").replace(/\/+$/, "");
  const downloadHref =
    resumeFileName && base ? `${base}/files/cv/${resumeFileName}` : undefined;

  return (
    <div
      ref={overlayRef}
      onClick={onOverlayClick}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3"
      role="dialog"
      aria-modal="true"
      aria-label="Tải CV để ứng tuyển"
    >
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/10"
      >
        <div className="mb-3 text-lg font-semibold">Tải CV để ứng tuyển</div>
        <p className="mb-4 text-sm text-neutral-600">
          Hỗ trợ: <b>PDF, DOC, DOCX</b> (≤10MB). Tệp được lưu an toàn trên máy
          chủ.
        </p>

        <input
          ref={inputRef}
          type="file"
          aria-label="Chọn tệp CV để tải lên"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="w-full rounded-lg border p-2 text-sm"
          disabled={submitting}
        />

        {errorMsg && (
          <div className="mt-3 rounded-md bg-rose-50 p-2 text-sm text-rose-700 ring-1 ring-rose-200">
            {errorMsg}
          </div>
        )}

        {result && (
          <div className="mt-3 space-y-1 rounded-md bg-emerald-50 p-2 text-sm text-emerald-800 ring-1 ring-emerald-200">
            <div>Gửi hồ sơ thành công!</div>
            {result.appliedAt && (
              <div>
                Thời điểm nộp:{" "}
                <code className="rounded bg-white px-1">
                  {result.appliedAt}
                </code>
              </div>
            )}
            {result.latestStage && (
              <div>
                Trạng thái:{" "}
                <code className="rounded bg-white px-1">
                  {result.latestStage}
                </code>
              </div>
            )}
            {result.resumeLink && (
              <div>
                CV lưu tại:{" "}
                <code className="rounded bg-white px-1">
                  {result.resumeLink}
                </code>
              </div>
            )}
            {downloadHref && (
              <a
                href={downloadHref}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-sky-700 underline"
              >
                Tải CV vừa gửi
              </a>
            )}
          </div>
        )}

        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCloseAction}
            className="rounded-lg border px-4 py-2 text-sm"
          >
            Đóng
          </button>
          <button
            disabled={submitting}
            className="rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 px-4 py-2 text-sm text-white disabled:opacity-60"
          >
            {submitting ? "Đang gửi..." : "Gửi hồ sơ"}
          </button>
        </div>
      </form>
    </div>
  );
}
