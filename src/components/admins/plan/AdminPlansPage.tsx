"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react"; // Motion (Framer Motion v11+)
import { toast, Toaster } from "sonner";
import {
  Check,
  X,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Shield,
  ChevronDown,
  Loader2,
  DollarSign,
  CalendarClock,
  Hash,
  Star,
  Trash2, // NEW
} from "lucide-react";

// shadcn/ui — dùng component gốc, không customize theme
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// ============================
// Types & helpers
// ============================
export type Plan = {
  id?: number | string;
  code?: string; // mã gói (theo BE)
  name?: string;
  planType?: string; // NEW
  title?: string;
  price?: number | null; // major units (UI nhập)
  priceCents?: number | null; // minor units (BE lưu)
  currency?: string | null; // VND | USD | …
  durationDays?: number | null;
  jobPostQuota?: number | null;
  stripePriceId?: string | null;
  features?: { maxActiveJobPosts?: number } | null; // theo payload BE
  updatedAt?: string;
  createdAt?: string;
  [key: string]: any;
};

// ===== Currency helpers (ISO 4217 minor units) =====
const CURRENCY_MINOR_UNIT: Record<string, number> = {
  VND: 0,
  JPY: 0,
  KRW: 0,
  USD: 2,
  EUR: 2,
  GBP: 2,
  SGD: 2,
  AUD: 2,
  CAD: 2,
  KWD: 3,
  BHD: 3,
  JOD: 3,
  TND: 3,
};
const currencyFractionDigits = (currency?: string | null) =>
  CURRENCY_MINOR_UNIT[(currency || "VND").toUpperCase()] ?? 0;
const toMajor = (amountMinor?: number | null, currency?: string | null) =>
  amountMinor == null || Number.isNaN(amountMinor)
    ? null
    : amountMinor / Math.pow(10, currencyFractionDigits(currency));
const toMinor = (amountMajor?: number | null, currency?: string | null) =>
  amountMajor == null || Number.isNaN(amountMajor)
    ? null
    : Math.round(amountMajor * Math.pow(10, currencyFractionDigits(currency)));
const formatCurrency = (
  amountMajor: number | null | undefined,
  currency?: string | null
) => {
  if (amountMajor == null || Number.isNaN(amountMajor)) return "—";
  const fd = currencyFractionDigits(currency);
  try {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: currency || "VND",
      minimumFractionDigits: fd,
      maximumFractionDigits: fd,
    }).format(amountMajor);
  } catch {
    return `${(amountMajor ?? 0).toLocaleString("vi-VN", {
      minimumFractionDigits: fd,
      maximumFractionDigits: fd,
    })} ${currency || "VND"}`;
  }
};

async function api<T = any>(path: string, init?: RequestInit): Promise<T> {
  const base = (
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE ||
    ""
  ).replace(/\/$/, "");
  const res = await fetch(`${base}${path}`, {
    cache: "no-store",
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${txt || res.statusText}`);
  }
  return res.json();
}

// ============================
// Aurora background (màu mè cho đã mắt)
// ============================
function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.65 }}
        transition={{ duration: 1.2 }}
        className="absolute -top-20 left-1/2 h-[780px] w-[780px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "conic-gradient(from 90deg at 50% 50%, #fde047, #f97316, #ef4444, #ec4899, #8b5cf6, #22d3ee, #84cc16, #fde047)",
          filter: "blur(64px)",
        }}
      />
      {["#22D3EE", "#F472B6", "#A78BFA"].map((c, i) => (
        <motion.div
          key={i}
          className="absolute h-48 w-48 rounded-full opacity-35 blur-2xl"
          style={{ background: c }}
          initial={{ y: 0, x: 0 }}
          animate={{ y: [0, -30, 0, 20, 0], x: [0, 10, -10, 5, 0] }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ============================
// Create / Edit Dialog Form
// ============================
function PlanForm({
  mode,
  initial,
  onSubmit,
  submitting,
}: {
  mode: "create" | "edit";
  initial?: Partial<Plan>;
  onSubmit: (values: Partial<Plan>) => void;
  submitting?: boolean;
}) {
  const [values, setValues] = useState<Partial<Plan>>({
    code: initial?.code ?? "",
    name: initial?.name ?? "",
    planType: initial?.planType ?? "", // NEW
    price:
      initial?.price ??
      toMajor(initial?.priceCents ?? null, initial?.currency) ??
      undefined,
    currency: initial?.currency ?? "VND",
    durationDays: initial?.durationDays ?? 30,
    jobPostQuota: initial?.jobPostQuota ?? 1,
    stripePriceId: initial?.stripePriceId ?? "",
    // highlight: initial?.highlight ?? false,
    features: initial?.features ?? {},
  });

  useEffect(() => {
    setValues((v) => ({
      ...v,
      ...initial,
      price:
        initial?.price ??
        toMajor(initial?.priceCents ?? null, initial?.currency) ??
        v.price,
    }));
  }, [initial]);

  const toNum = (n: any) =>
    typeof n === "string" && n !== ""
      ? Number(n)
      : typeof n === "number"
        ? n
        : undefined;

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const next: Partial<Plan> = {
          ...values,
          price: toNum(values.price),
          durationDays: toNum(values.durationDays),
          jobPostQuota: toNum(values.jobPostQuota),
          features: { maxActiveJobPosts: values.features?.maxActiveJobPosts },
        };
        onSubmit(next);
      }}
    >
      {/* Row: Code / Name / PlanType */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="code">Mã gói</Label>
          <Input
            id="code"
            value={values.code ?? ""}
            onChange={(e) => setValues({ ...values, code: e.target.value })}
            placeholder="BASIC_30D"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="name">Tên gói</Label>
          <Input
            id="name"
            value={values.name ?? ""}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            placeholder="Basic 30 ngày"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="planType">Loại gói (planType)</Label>
          <Input
            id="planType"
            value={values.planType ?? ""}
            onChange={(e) => setValues({ ...values, planType: e.target.value })}
            placeholder="subscription | one_time | ..."
            required
          />
        </div>
      </div>

      {/*<div className="grid gap-2">*/}
      {/*  <Label htmlFor="desc">Mô tả</Label>*/}
      {/*  <Input*/}
      {/*    id="desc"*/}
      {/*    value={values.description ?? ""}*/}
      {/*    onChange={(e) =>*/}
      {/*      setValues({ ...values, description: e.target.value })*/}
      {/*    }*/}
      {/*    placeholder="Mô tả ngắn gọn"*/}
      {/*  />*/}
      {/*</div>*/}

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label
            htmlFor="price"
            className="flex items-center gap-1"
          >
            <DollarSign className="h-4 w-4" /> Giá
          </Label>
          <Input
            id="price"
            inputMode="numeric"
            type="number"
            min={0}
            value={values.price ?? ""}
            onChange={(e) =>
              setValues({
                ...values,
                price:
                  e.target.value === "" ? undefined : e.target.valueAsNumber,
              })
            }
            placeholder="1990000"
          />
        </div>
        <div className="grid gap-2">
          <Label>Tiền tệ</Label>
          <select
            className="bg-background h-10 rounded-md border px-3 text-sm"
            value={values.currency || "VND"}
            onChange={(e) => setValues({ ...values, currency: e.target.value })}
          >
            <option value="VND">VND</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="JPY">JPY</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="grid gap-2">
          <Label
            htmlFor="duration"
            className="flex items-center gap-1"
          >
            <CalendarClock className="h-4 w-4" /> Thời hạn (ngày)
          </Label>
          <Input
            id="duration"
            type="number"
            min={1}
            value={values.durationDays ?? ""}
            onChange={(e) =>
              setValues({
                ...values,
                durationDays:
                  e.target.value === "" ? undefined : e.target.valueAsNumber,
              })
            }
            placeholder="30"
          />
        </div>
        <div className="grid gap-2">
          <Label
            htmlFor="quota"
            className="flex items-center gap-1"
          >
            <Hash className="h-4 w-4" /> Lượt đăng
          </Label>
          <Input
            id="quota"
            type="number"
            min={0}
            value={values.jobPostQuota ?? ""}
            onChange={(e) =>
              setValues({
                ...values,
                jobPostQuota:
                  e.target.value === "" ? undefined : e.target.valueAsNumber,
              })
            }
            placeholder="10"
          />
        </div>
        <div className="grid gap-2">
          <Label
            htmlFor="maxActive"
            className="flex items-center gap-1"
          >
            <Hash className="h-4 w-4" /> Số job mở tối đa
          </Label>
          <Input
            id="maxActive"
            type="number"
            min={0}
            value={values.features?.maxActiveJobPosts ?? ""}
            onChange={(e) =>
              setValues({
                ...values,
                features: {
                  ...(values.features ?? {}),
                  maxActiveJobPosts:
                    e.target.value === "" ? undefined : e.target.valueAsNumber,
                },
              })
            }
            placeholder="20"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="stripe">Stripe Price ID</Label>
          <Input
            id="stripe"
            value={values.stripePriceId ?? ""}
            onChange={(e) =>
              setValues({ ...values, stripePriceId: e.target.value })
            }
            placeholder="price_..."
          />
        </div>
        {/*<div className="grid gap-2">*/}
        {/*  <Label className="flex items-center gap-2">*/}
        {/*    <Star className="h-4 w-4" /> Đề xuất*/}
        {/*  </Label>*/}
        {/*  /!*<div className="flex h-10 items-center rounded-md border px-3">*!/*/}
        {/*  /!*  <Switch*!/*/}
        {/*  /!*    checked={!!values.highlight}*!/*/}
        {/*  /!*    onCheckedChange={(v) => setValues({ ...values, highlight: v })}*!/*/}
        {/*  /!*  />*!/*/}
        {/*  /!*  <span className="text-muted-foreground ml-3 text-sm">*!/*/}
        {/*  /!*    Hiển thị badge "Đề xuất"*!/*/}
        {/*  /!*  </span>*!/*/}
        {/*  /!*</div>*!/*/}
        {/*</div>*/}
      </div>

      <DialogFooter>
        <Button
          type="submit"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang lưu…
            </>
          ) : mode === "create" ? (
            "Tạo gói"
          ) : (
            "Cập nhật gói"
          )}
        </Button>
      </DialogFooter>
    </form>
  );
}

// ============================
// Main Admin Page
// ============================
export default function AdminPlansPage() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Plan | null>(null);

  // fetch list
  useEffect(() => {
    const abort = new AbortController();
    (async () => {
      try {
        setLoading(true);
        const data = await api<Plan[]>("/plans", { signal: abort.signal });
        setPlans(data);
      } catch (e: any) {
        console.error(e);
        toast.error("Không thể tải danh sách gói");
        setPlans([]);
      } finally {
        setLoading(false);
      }
    })();
    return () => abort.abort();
  }, []);

  const filtered = useMemo(() => {
    if (!plans) return [] as Plan[];
    if (!q) return plans;
    const s = q.toLowerCase();
    return plans.filter((p) =>
      // `${p.code ?? ""} ${p.planType ?? ""} ${p.name ?? p.title ?? ""} ${p.description ?? ""} ${p.currency ?? ""} ${p.stripePriceId ?? ""}`
      `${p.code ?? ""} ${p.planType ?? ""} ${p.name ?? p.title ?? ""} ${p.currency ?? ""} ${p.stripePriceId ?? ""}`
        .toLowerCase()
        .includes(s)
    );
  }, [plans, q]);

  // ===== Create & Update mapping theo payload BE =====
  const handleCreate = async (values: Partial<Plan>) => {
    try {
      setCreating(true);
      const priceCents =
        typeof values.price === "number" && !Number.isNaN(values.price)
          ? toMinor(values.price, values.currency ?? "VND")
          : typeof values.priceCents === "number"
            ? values.priceCents
            : null;
      const body = {
        code: values.code!,
        name: values.name!,
        planType: values.planType!, // NEW
        priceCents: priceCents!,
        currency: (values.currency ?? "VND")!,
        durationDays: values.durationDays!,
        jobPostQuota: values.jobPostQuota!,
        stripePriceId: values.stripePriceId!,
        features: {
          maxActiveJobPosts: values.features?.maxActiveJobPosts ?? 20,
        },
      };
      const created = await api<Plan>("/plans", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setPlans((prev) => [created, ...(prev ?? [])]);
      toast.success("Đã tạo gói mới ✨");
    } catch (e: any) {
      toast.error("Tạo gói thất bại", { description: e.message });
    } finally {
      setCreating(false);
    }
  };

  const handleUpdate = async (id: string | number, values: Partial<Plan>) => {
    try {
      setCreating(true);
      const priceCents =
        typeof values.price === "number" && !Number.isNaN(values.price)
          ? toMinor(values.price, values.currency ?? "VND")
          : (values.priceCents ?? null);
      const body = {
        code: values.code,
        name: values.name,
        planType: values.planType, // NEW
        priceCents,
        currency: values.currency,
        durationDays: values.durationDays,
        jobPostQuota: values.jobPostQuota,
        stripePriceId: values.stripePriceId,
        features: { maxActiveJobPosts: values.features?.maxActiveJobPosts },
        // highlight: values.highlight,
        // description: values.description,
      };
      const updated = await api<Plan>(`/plans/${id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      setPlans((prev) => (prev ?? []).map((p) => (p.id === id ? updated : p)));
      toast.success("Đã cập nhật gói ✅");
    } catch (e: any) {
      toast.error("Cập nhật thất bại", { description: e.message });
    } finally {
      setCreating(false);
      setEditing(null);
    }
  };

  // ===== Delete =====
  const handleDelete = async (id: string | number) => {
    try {
      if (!confirm("Bạn có chắc muốn xóa gói này?")) return;
      await api(`/plans/${id}`, { method: "DELETE" });
      setPlans((prev) => (prev ?? []).filter((p) => p.id !== id));
      toast.success("Đã xóa gói 🗑️");
    } catch (e: any) {
      toast.error("Xóa thất bại", {
        description:
          e?.message ||
          "Có thể gói đang được sử dụng. Hãy thử vô hiệu hóa (isActive=false).",
      });
    }
  };

  const rainbow = [
    "from-pink-500 via-fuchsia-500 to-indigo-500",
    "from-amber-400 via-orange-500 to-rose-500",
    "from-emerald-400 via-teal-500 to-cyan-500",
    "from-sky-400 via-indigo-500 to-violet-500",
    "from-lime-400 via-emerald-500 to-teal-500",
    "from-rose-400 via-pink-500 to-violet-500",
  ];

  return (
    <div className="relative isolate min-h-[100svh] overflow-hidden">
      <Aurora />

      <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-amber-400 via-rose-400 to-violet-500 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl"
            >
              Quản trị gói (Pricing Admin)
            </motion.h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Tạo, cập nhật và quản lý gói. Danh sách sắp xếp theo{" "}
              <b>updatedAt desc</b>.
            </p>
          </div>

          {/* Create */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="group"
              >
                <Plus className="mr-2 h-4 w-4" /> Tạo gói
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Tạo gói mới</DialogTitle>
                <DialogDescription>
                  Điền thông tin cơ bản của gói theo schema backend.
                </DialogDescription>
              </DialogHeader>
              <PlanForm
                mode="create"
                onSubmit={handleCreate}
                submitting={creating}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Toolbar + Table */}
        <Card className="bg-background/70 relative overflow-hidden border shadow-xl">
          <div className="absolute -inset-x-2 -bottom-2 -top-2 -z-10 rounded-3xl bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 opacity-25 blur-2xl" />
          <CardHeader className="pb-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <CardTitle className="text-base">Danh sách gói</CardTitle>
              </div>
              <div className="flex w-full items-center gap-2 sm:w-auto">
                <div className="relative w-full sm:w-[320px]">
                  <Search className="text-muted-foreground absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Tìm theo mã, loại, tên, mô tả, Stripe ID…"
                    className="pl-8"
                  />
                </div>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="gap-2"
                    >
                      Lọc <ChevronDown className="h-4 w-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64">
                    <div className="grid gap-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span>Chỉ hiển thị đề xuất</span>
                        {/* quick filter demo: thêm từ khoá đơn giản */}
                        <Switch
                          onCheckedChange={(v) => setQ(v ? "đề xuất true" : "")}
                        />
                      </div>
                      <p className="text-muted-foreground">
                        Có thể thay bằng filter server-side theo tham số query.
                      </p>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1180px] table-fixed">
                <thead>
                  <tr className="text-muted-foreground text-left text-xs">
                    <th className="px-4 py-3">Tên</th>
                    <th className="px-4 py-3">Mã</th>
                    <th className="px-4 py-3">Loại</th>
                    {/* NEW */}
                    <th className="px-4 py-3">Giá</th>
                    <th className="px-4 py-3">Thời hạn</th>
                    <th className="px-4 py-3">Lượt</th>
                    <th className="px-4 py-3">Max đang mở</th>
                    <th className="px-4 py-3">Stripe</th>
                    <th className="px-4 py-3">Đề xuất</th>
                    <th className="px-4 py-3">Cập nhật</th>
                    <th className="px-4 py-3">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={11}
                        className="px-4 py-10 text-center text-sm"
                      >
                        <Loader2 className="mr-2 inline h-4 w-4 animate-spin" />{" "}
                        Đang tải…
                      </td>
                    </tr>
                  ) : (
                    <AnimatePresence initial={false}>
                      {(filtered ?? []).map((p, idx) => (
                        <motion.tr
                          key={String(p.id)}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.25, delay: idx * 0.02 }}
                          className="border-t"
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <div
                                className={`h-6 w-1.5 rounded-full bg-gradient-to-b ${rainbow[idx % rainbow.length]}`}
                              />
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">
                                    {p.name || p.title || `Gói #${p.id}`}
                                  </span>
                                  {/*{p.highlight ? (*/}
                                  {/*  <Badge className="rounded-full">*/}
                                  {/*    Đề xuất*/}
                                  {/*  </Badge>*/}
                                  {/*) : null}*/}
                                </div>
                                {/*<div className="text-muted-foreground line-clamp-1 text-xs">*/}
                                {/*  {p.description}*/}
                                {/*</div>*/}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 font-mono text-xs">
                            {p.code ?? "—"}
                          </td>
                          <td className="px-4 py-4 text-sm">
                            {p.planType ?? "—"}
                          </td>
                          <td className="px-4 py-4 text-sm">
                            {formatCurrency(
                              typeof p.price === "number" &&
                                !Number.isNaN(p.price)
                                ? p.price
                                : toMajor(
                                    p.priceCents as any,
                                    p.currency as any
                                  ),
                              p.currency as any
                            )}{" "}
                            {p.currency ? (
                              <span className="text-muted-foreground">
                                ({p.currency})
                              </span>
                            ) : null}
                          </td>
                          <td className="px-4 py-4 text-sm">
                            {p.durationDays ?? "—"}
                          </td>
                          <td className="px-4 py-4 text-sm">
                            {p.jobPostQuota ?? "—"}
                          </td>
                          <td className="px-4 py-4 text-sm">
                            {p.features?.maxActiveJobPosts ?? "—"}
                          </td>
                          <td className="px-4 py-4 font-mono text-xs">
                            {p.stripePriceId ?? "—"}
                          </td>
                          {/*<td className="px-4 py-4">*/}
                          {/*  {p.highlight ? (*/}
                          {/*    <Check className="h-4 w-4" />*/}
                          {/*  ) : (*/}
                          {/*    <X className="h-4 w-4" />*/}
                          {/*  )}*/}
                          {/*</td>*/}
                          <td className="text-muted-foreground px-4 py-4 text-xs">
                            {p.updatedAt
                              ? new Date(p.updatedAt).toLocaleString("vi-VN")
                              : "—"}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              {/* Edit */}
                              <Dialog
                                open={editing?.id === p.id}
                                onOpenChange={(o) =>
                                  !o ? setEditing(null) : setEditing(p)
                                }
                              >
                                <DialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setEditing(p)}
                                    className="gap-2"
                                  >
                                    <Pencil className="h-4 w-4" /> Sửa
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>Cập nhật gói</DialogTitle>
                                    <DialogDescription>
                                      Chỉnh sửa thông tin và lưu lại để áp dụng.
                                    </DialogDescription>
                                  </DialogHeader>
                                  <PlanForm
                                    mode="edit"
                                    initial={{
                                      ...p,
                                      price:
                                        typeof p.price === "number" &&
                                        !Number.isNaN(p.price)
                                          ? p.price
                                          : (toMajor(
                                              p.priceCents as any,
                                              p.currency as any
                                            ) ?? undefined),
                                    }}
                                    submitting={creating}
                                    onSubmit={(v) => handleUpdate(p.id!, v)}
                                  />
                                </DialogContent>
                              </Dialog>

                              {/* Delete */}
                              <Button
                                variant="destructive"
                                size="sm"
                                className="gap-2"
                                onClick={() => handleDelete(p.id!)}
                              >
                                <Trash2 className="h-4 w-4" /> Xóa
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}

                      {(!filtered || filtered.length === 0) && (
                        <tr>
                          <td
                            colSpan={11}
                            className="text-muted-foreground px-4 py-16 text-center text-sm"
                          >
                            Không có gói nào phù hợp.
                          </td>
                        </tr>
                      )}
                    </AnimatePresence>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
          <CardFooter className="justify-between">
            <div className="text-muted-foreground flex items-center gap-2 text-xs">
              <Shield className="h-3.5 w-3.5" />
              <span>
                Thao tác tạo/cập nhật/xóa gọi trực tiếp REST API theo schema
                backend.
              </span>
            </div>
            <div className="text-muted-foreground text-xs">
              Tổng số: {plans?.length ?? 0}
            </div>
          </CardFooter>
        </Card>

        {/* Tips */}
        <div className="text-muted-foreground mx-auto mt-8 max-w-3xl text-center text-sm">
          <p>
            Endpoint backend: <b>GET /plans</b>, <b>POST /plans</b>,{" "}
            <b>PATCH /plans/:id</b>, <b>DELETE /plans/:id</b>. Đảm bảo CORS &
            auth.
          </p>
        </div>
      </section>

      <Toaster
        richColors
        position="top-right"
      />
    </div>
  );
}
