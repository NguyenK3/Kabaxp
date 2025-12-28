import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  BellRing,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Loader2,
  Mail,
  Sparkles,
  XCircle,
} from "lucide-react";

import { useJobAlertsSetting } from "@/hooks/useJobAlertsSetting";

// shadcn/ui
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type Props = {
  isLoggedIn: boolean;
  /**
   * compact: dùng trong dropdown LoggedInControls
   * panel: dùng ở trang settings (bigger)
   */
  variant?: "compact" | "panel";
  className?: string;
};

export function JobAlertsToggle({
  isLoggedIn,
  variant = "compact",
  className,
}: Props) {
  const { enabled, loading, toggle } = useJobAlertsSetting(isLoggedIn);

  const [open, setOpen] = React.useState(false);

  if (!isLoggedIn) return null;

  const isOn = !!enabled;

  // Nếu bạn chưa nâng cấp hook để có error, phần error sẽ không hiển thị.
  // Có thể bổ sung error ở hook sau nếu muốn.

  if (variant === "panel") {
    // Nếu bạn vẫn muốn dùng layout lớn ở trang riêng, có thể giữ một UI khác tại đây.
    // Hiện tại ưu tiên compact cho LoggedInControls theo yêu cầu.
  }

  return (
    <Card
      className={cn(
        "relative overflow-hidden border-slate-200/60 bg-white/80 shadow-sm backdrop-blur",
        "mx-3 my-3 rounded-2xl",
        className
      )}
    >
      {/* accent background nhẹ, không làm “nặng” dropdown */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative p-3">
        {/* Row chính */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-2xl border",
                isOn
                  ? "border-emerald-300/50 bg-emerald-500/10"
                  : "border-slate-200 bg-slate-50"
              )}
            >
              {isOn ? (
                <BellRing className="h-5 w-5 text-emerald-600" />
              ) : (
                <Bell className="h-5 w-5 text-slate-600" />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="truncate text-[14px] font-semibold text-slate-900">
                  Job Alerts
                </div>
                <Badge
                  className={cn(
                    "h-5 rounded-lg px-2 text-[11px]",
                    loading
                      ? "border border-slate-200 bg-slate-50 text-slate-600"
                      : isOn
                        ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border border-slate-200 bg-slate-50 text-slate-600"
                  )}
                >
                  {loading ? "Đang xử lý" : isOn ? "Đang bật" : "Đang tắt"}
                </Badge>
              </div>

              <div className="text-[12px] text-slate-600">
                Gợi ý việc làm qua email theo tìm kiếm gần đây.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              checked={isOn}
              disabled={loading}
              onCheckedChange={(v) => void toggle(v)}
            />
          </div>
        </div>

        {/* Actions nhỏ: Chi tiết */}
        <div className="mt-2 flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 rounded-xl px-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen((s) => !s)}
          >
            <Info className="mr-2 h-4 w-4" />
            Chi tiết
            {open ? (
              <ChevronUp className="ml-2 h-4 w-4" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4" />
            )}
          </Button>

          <div className="flex items-center gap-2">
            {loading ? (
              <span className="inline-flex items-center gap-2 text-[12px] text-slate-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Đang cập nhật…
              </span>
            ) : (
              <span className="text-[12px] text-slate-500">
                Tắt/mở bất kỳ lúc nào
              </span>
            )}
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-3">
                <Separator className="bg-slate-200/60" />

                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <MiniFeature
                    icon={<Sparkles className="h-4 w-4" />}
                    title="Cá nhân hoá"
                    desc="Theo từ khoá & hành vi."
                    tone="fuchsia"
                  />
                  <MiniFeature
                    icon={<Mail className="h-4 w-4" />}
                    title="Email gọn"
                    desc="Tổng hợp, hạn chế spam."
                    tone="cyan"
                  />
                  <MiniFeature
                    icon={
                      isOn ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )
                    }
                    title={isOn ? "Đang hoạt động" : "Đang tắt"}
                    desc={
                      isOn ? "Sẽ gửi khi phù hợp." : "Bạn sẽ không nhận email."
                    }
                    tone={isOn ? "emerald" : "slate"}
                  />
                </div>

                <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-[12px] text-slate-600">
                  Mẹo: để bắt đầu nhận gợi ý, hãy tìm kiếm vài lần trong ngày —
                  hệ thống sẽ tổng hợp các job phù hợp.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
}

function MiniFeature(props: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tone: "fuchsia" | "cyan" | "emerald" | "slate";
}) {
  const tone =
    props.tone === "fuchsia"
      ? "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700"
      : props.tone === "cyan"
        ? "border-cyan-200 bg-cyan-50 text-cyan-700"
        : props.tone === "emerald"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-white text-slate-700";

  return (
    <div className={cn("rounded-2xl border p-2.5", tone)}>
      <div className="flex items-start gap-2">
        <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-xl border border-black/5 bg-white/70">
          {props.icon}
        </div>
        <div className="min-w-0">
          <div className="truncate text-[12px] font-semibold">
            {props.title}
          </div>
          <div className="text-[11px] opacity-80">{props.desc}</div>
        </div>
      </div>
    </div>
  );
}
