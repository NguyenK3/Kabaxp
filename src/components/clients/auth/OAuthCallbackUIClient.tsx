"use client";
import * as React from "react";
import { useSearchParams, useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { getNextParam } from "@/components/clients/home/lib/auth-flow";
import { useAuth } from "@/components/clients/home/lib/auth-store";
import { fetchJSON } from "@/components/clients/auth/lib/api";

export default function OAuthCallbackUIClient() {
  const sp = useSearchParams();
  const params = useParams<{ provider: string }>();
  const provider = params?.provider || "unknown";
  const code = sp.get("code");
  const next = getNextParam(sp);
  const { refresh } = useAuth();

  const [err, setErr] = React.useState<string | null>(null);

  React.useEffect(() => {
    (async () => {
      try {
        if (!code) throw new Error("Thiếu mã ủy quyền (code).");
        const json = await fetchJSON(`/auth/oauth/${provider}/callback`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        if (json?.mfaRequired) return (window.location.href = "/auth/otp");
        if (json?.needEmailVerify)
          return (window.location.href = "/auth/verify-email");

        await refresh(); // cập nhật Header
        window.location.href = next || "/"; // quay lại trang mong muốn
      } catch (e: any) {
        setErr(e?.message ?? "Xử lý OAuth thất bại.");
      }
    })();
  }, [code, provider, next, refresh]);

  return (
    <div className="grid min-h-[100svh] place-items-center p-8">
      {!err ? (
        <div className="text-muted-foreground flex items-center gap-2 text-sm">
          <Loader2 className="h-4 w-4 animate-spin" /> Đang hoàn tất đăng nhập{" "}
          {provider}...
        </div>
      ) : (
        <div className="text-sm text-red-500">{err}</div>
      )}
    </div>
  );
}
