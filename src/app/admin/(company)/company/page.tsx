// app/admin/companies/SubscriptionDashboardPage.tsx
"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  Building2,
  Search,
  Plus,
  Filter,
  Loader2,
  Sparkles,
  Pencil,
  Trash2,
  RotateCcw,
  Users2,
  Handshake,
  MessageSquareMore,
  BriefcaseBusiness,
  Star,
  Check,
  X,
  ChevronRight,
  ChevronDown,
  Link as LinkIcon,
} from "lucide-react";

// shadcn/ui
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
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "@/components/admins/company/api";
import { isEmployeeWithToken } from "@/components/admins/jobs/jobsApi";
import TopNav from "@/components/admins/home/company/TopNav";
import HeaderPageClient from "@/components/clients/home/template/HeaderPageClient";
import FooterSearch from "@/components/shared/FooterSearch";

// ===== Types (tối giản theo service) =====
type UserLite = { id: number; displayName?: string | null };
type EmployeeCompany = {
  userId: number;
  roleInCompany?: string | null;
  user?: UserLite | null;
};
type Partner = {
  id: number;
  name: string;
  logoUrl?: string | null;
  website?: string | null;
  description?: string | null;
};
type CompanyPartner = {
  companyId: number;
  partnerId: number;
  partner?: Partner | null;
  partnership?: string | null;
  startedOn?: string | null;
  endedOn?: string | null;
  isActive?: boolean | null;
  isFeatured?: boolean | null;
  sortOrder?: number | null;
  notes?: string | null;
};
type CompanyReview = {
  id: number;
  reviewerId?: number | null;
  rating?: number | null;
  title?: string | null;
  content?: string | null;
  status?: "PENDING" | "APPROVED" | "REJECTED";
  createdAt?: string;
  deletedDate?: string | null;
  reviewer?: UserLite | null;
};
type JobPost = {
  id: number;
  title?: string | null;
  postedDate?: string | null;
  jobDescription?: { job?: { name?: string | null } | null } | null;
  recruiter?: UserLite | null;
  hiringManager?: UserLite | null;
};

type CompanyListItem = {
  id: number;
  name: string;
  logoCompany?: string | null;
  bannerCompany?: string | null;
  emailCompany?: string | null;
  industryCompany?: string | null;
  sizeCompany?: number | null;
  foundedYear?: number | null;
  addedDate?: string | null;
  deletedDate?: string | null;
};
type CompanyDetail = {
  id: number;
  name: string;
  emailCompany?: string | null;
  logoCompany?: string | null;
  bannerCompany?: string | null;
  typeCompany?: string | null;
  industryCompany?: string | null;
  sizeCompany?: number | null;
  location?: string[] | null;
  foundedYear?: number | null;
  overviewCompany?: string | null;
  imageCompany?: string[] | null;
  descriptionCompany?: string | null;
  summaryCompany?: string | null;
  link?: string | null;
  deletedDate?: string | null;
  CompanyReview?: CompanyReview[];
  EmployeeCompany?: EmployeeCompany[];
  CompanyPartner?: CompanyPartner[];
  JobPost?: JobPost[];
};
type ListResp = {
  total: number;
  page: number;
  pageSize: number;
  items: CompanyListItem[];
};

// ===== Fancy background =====
function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-24 left-1/2 h-[900px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "conic-gradient(from 120deg at 50% 50%, #22d3ee, #a78bfa, #f472b6, #f59e0b, #22d3ee)",
          filter: "blur(72px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1 }}
      />
      {["#22D3EE", "#F472B6", "#A78BFA", "#F59E0B"].map((c, i) => (
        <motion.div
          key={i}
          className="absolute h-48 w-48 rounded-full opacity-30 blur-2xl"
          style={{ background: c }}
          initial={{ y: 0, x: 0 }}
          animate={{ y: [0, -35, 0, 25, 0], x: [0, 15, -12, 5, 0] }}
          transition={{
            duration: 14 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function LabeledInput({
  id,
  label,
  ...props
}: React.ComponentProps<typeof Input> & { label: string }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        {...props}
      />
    </div>
  );
}

function ArrayInput({
  label,
  placeholder,
  items,
  onChange,
  addLabel = "Thêm",
}: {
  label: string;
  placeholder: string;
  items: string[];
  onChange: (v: string[]) => void;
  addLabel?: string;
}) {
  const add = () => onChange([...(items || []), ""]);
  const update = (idx: number, v: string) =>
    onChange(items.map((it, i) => (i === idx ? v : it)));
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx));
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <div className="grid gap-2">
        {items?.length ? (
          items.map((it, i) => (
            <div
              key={i}
              className="flex items-center gap-2"
            >
              <Input
                value={it}
                onChange={(e) => update(i, e.target.value)}
                placeholder={placeholder}
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => remove(i)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))
        ) : (
          <p className="text-muted-foreground text-sm">Chưa có mục nào.</p>
        )}
      </div>
      <Button
        type="button"
        onClick={add}
        className="w-fit"
      >
        <Plus className="mr-2 h-4 w-4" /> {addLabel}
      </Button>
    </div>
  );
}

// ===== Dialog chi tiết (tabs) =====
function CompanyDetailDialog({
  id,
  open,
  onOpenChange,
}: {
  id: number | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const [data, setData] = useState<CompanyDetail | null>(null);
  const [tab, setTab] = useState("profile");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const abort = new AbortController();

    async function load() {
      if (!id || !open) return;
      try {
        setBusy(true);
        const include = encodeURIComponent(
          ["reviews", "employees", "partners", "jobPosts"].join(",")
        );
        const d = await api<CompanyDetail>(
          `/companies/${id}?include=${include}`,
          { signal: abort.signal as any }
        );
        setData(d);
      } catch (e: any) {
        toast.error("Không tải được công ty", { description: e.message });
      } finally {
        setBusy(false);
      }
    }

    load();
    return () => abort.abort();
  }, [id, open]);

  async function saveProfile(partial: Partial<CompanyDetail>) {
    if (!id) return;
    try {
      setBusy(true);
      const include = encodeURIComponent(
        ["reviews", "employees", "partners", "jobPosts"].join(",")
      );
      const updated = await api<CompanyDetail>(
        `/companies/${id}?include=${include}`,
        {
          method: "PATCH",
          body: JSON.stringify(partial),
        }
      );
      setData(updated);
      toast.success("Đã lưu thông tin công ty");
    } catch (e: any) {
      toast.error("Lưu thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  async function softDelete() {
    if (!id) return;
    try {
      setBusy(true);
      await api(`/companies/${id}`, { method: "DELETE" });
      toast.success("Đã xoá (soft)");
      onOpenChange(false);
    } catch (e: any) {
      toast.error("Xoá thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  async function restore() {
    if (!id) return;
    try {
      setBusy(true);
      await api(`/companies/${id}/restore`, { method: "PATCH" });
      toast.success("Đã khôi phục");
      onOpenChange(false);
    } catch (e: any) {
      toast.error("Khôi phục thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  // Employees
  async function addEmployee(userId: number, roleInCompany?: string) {
    if (!id) return;
    try {
      setBusy(true);
      await api(`/companies/${id}/employees`, {
        method: "POST",
        body: JSON.stringify({ userId, roleInCompany }),
      });
      toast.success("Đã thêm nhân sự");
      const d = await api<CompanyDetail>(
        `/companies/${id}?include=${encodeURIComponent("employees")}`
      );
      setData((prev) => ({
        ...(prev as any),
        EmployeeCompany: d.EmployeeCompany,
      }));
    } catch (e: any) {
      toast.error("Thêm nhân sự thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  async function removeEmployee(userId: number) {
    if (!id) return;
    try {
      setBusy(true);
      await api(`/companies/${id}/employees/${userId}`, { method: "DELETE" });
      toast.success("Đã xoá nhân sự");
      setData((prev) =>
        prev
          ? {
              ...prev,
              EmployeeCompany: (prev.EmployeeCompany || []).filter(
                (e) => e.userId !== userId
              ),
            }
          : prev
      );
    } catch (e: any) {
      toast.error("Xoá thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  // Partners upsert/remove
  async function upsertPartner(payload: any) {
    if (!id) return;
    try {
      setBusy(true);
      await api(`/companies/${id}/partners`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      toast.success("Đã lưu đối tác");
      const d = await api<CompanyDetail>(
        `/companies/${id}?include=${encodeURIComponent("partners")}`
      );
      setData((prev) => ({
        ...(prev as any),
        CompanyPartner: d.CompanyPartner,
      }));
    } catch (e: any) {
      toast.error("Lưu đối tác thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  async function removePartner(partnerId: number) {
    if (!id) return;
    try {
      setBusy(true);
      await api(`/companies/${id}/partners/${partnerId}`, { method: "DELETE" });
      toast.success("Đã xoá đối tác");
      setData((prev) =>
        prev
          ? {
              ...prev,
              CompanyPartner: (prev.CompanyPartner || []).filter(
                (p) => p.partnerId !== partnerId
              ),
            }
          : prev
      );
    } catch (e: any) {
      toast.error("Xoá thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  // Reviews
  async function updateReview(reviewId: number, patch: Partial<CompanyReview>) {
    if (!id) return;
    try {
      setBusy(true);
      await api(`/companies/${id}/reviews/${reviewId}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });
      toast.success("Đã cập nhật review");
      setData((prev) =>
        prev
          ? {
              ...prev,
              CompanyReview: (prev.CompanyReview || []).map((r) =>
                r.id === reviewId ? { ...r, ...patch } : r
              ),
            }
          : prev
      );
    } catch (e: any) {
      toast.error("Cập nhật thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  async function deleteReview(reviewId: number) {
    if (!id) return;
    try {
      setBusy(true);
      await api(`/companies/${id}/reviews/${reviewId}`, { method: "DELETE" });
      toast.success("Đã xoá review");
      setData((prev) =>
        prev
          ? {
              ...prev,
              CompanyReview: (prev.CompanyReview || []).filter(
                (r) => r.id !== reviewId
              ),
            }
          : prev
      );
    } catch (e: any) {
      toast.error("Xoá thất bại", { description: e.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-5xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" /> {data?.name ?? "Chi tiết công ty"}
          </DialogTitle>
          <DialogDescription>
            Quản lý hồ sơ, nhân sự, đối tác, review, job posts.
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={tab}
          onValueChange={setTab}
          className="mt-2"
        >
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile">Hồ sơ</TabsTrigger>
            <TabsTrigger value="employees">Nhân sự</TabsTrigger>
            <TabsTrigger value="partners">Đối tác</TabsTrigger>
            <TabsTrigger value="reviews">Đánh giá</TabsTrigger>
            <TabsTrigger value="jobs">Job Posts</TabsTrigger>
          </TabsList>

          {/* Profile */}
          <TabsContent
            value="profile"
            className="mt-4"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <LabeledInput
                  id="name"
                  label="Tên"
                  value={data?.name ?? ""}
                  onChange={(e) =>
                    setData((d) => (d ? { ...d, name: e.target.value } : d))
                  }
                />
                <LabeledInput
                  id="email"
                  label="Email"
                  value={data?.emailCompany ?? ""}
                  onChange={(e) =>
                    setData((d) =>
                      d
                        ? {
                            ...d,
                            emailCompany: e.target.value,
                          }
                        : d
                    )
                  }
                />
                <LabeledInput
                  id="type"
                  label="Loại hình"
                  value={data?.typeCompany ?? ""}
                  onChange={(e) =>
                    setData((d) =>
                      d
                        ? {
                            ...d,
                            typeCompany: e.target.value,
                          }
                        : d
                    )
                  }
                />
                <LabeledInput
                  id="industry"
                  label="Ngành nghề"
                  value={data?.industryCompany ?? ""}
                  onChange={(e) =>
                    setData((d) =>
                      d
                        ? {
                            ...d,
                            industryCompany: e.target.value,
                          }
                        : d
                    )
                  }
                />
                <div className="grid grid-cols-2 gap-4">
                  <LabeledInput
                    id="size"
                    label="Quy mô"
                    type="number"
                    value={data?.sizeCompany ?? ""}
                    onChange={(e) =>
                      setData((d) =>
                        d
                          ? {
                              ...d,
                              sizeCompany:
                                e.target.value === ""
                                  ? null
                                  : e.target.valueAsNumber,
                            }
                          : d
                      )
                    }
                  />
                  <LabeledInput
                    id="founded"
                    label="Năm thành lập"
                    type="number"
                    value={data?.foundedYear ?? ""}
                    onChange={(e) =>
                      setData((d) =>
                        d
                          ? {
                              ...d,
                              foundedYear:
                                e.target.value === ""
                                  ? null
                                  : e.target.valueAsNumber,
                            }
                          : d
                      )
                    }
                  />
                </div>
                <LabeledInput
                  id="logo"
                  label="Logo URL"
                  value={data?.logoCompany ?? ""}
                  onChange={(e) =>
                    setData((d) =>
                      d
                        ? {
                            ...d,
                            logoCompany: e.target.value,
                          }
                        : d
                    )
                  }
                />
                <LabeledInput
                  id="banner"
                  label="Banner URL"
                  value={data?.bannerCompany ?? ""}
                  onChange={(e) =>
                    setData((d) =>
                      d
                        ? {
                            ...d,
                            bannerCompany: e.target.value,
                          }
                        : d
                    )
                  }
                />
                <LabeledInput
                  id="link"
                  label="Website"
                  value={data?.link ?? ""}
                  onChange={(e) =>
                    setData((d) => (d ? { ...d, link: e.target.value } : d))
                  }
                />
                <ArrayInput
                  label="Địa chỉ"
                  placeholder="Số 2, Hải Triều, Q1, TP.HCM"
                  items={data?.location || []}
                  onChange={(v) =>
                    setData((d) => (d ? { ...d, location: v } : d))
                  }
                />
              </div>
              <div className="grid gap-2">
                <div className="grid gap-2">
                  <Label>Giới thiệu (overview)</Label>
                  <Textarea
                    rows={6}
                    value={data?.overviewCompany ?? ""}
                    onChange={(e) =>
                      setData((d) =>
                        d
                          ? {
                              ...d,
                              overviewCompany: e.target.value,
                            }
                          : d
                      )
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Mô tả (description)</Label>
                  <Textarea
                    rows={6}
                    value={data?.descriptionCompany ?? ""}
                    onChange={(e) =>
                      setData((d) =>
                        d
                          ? {
                              ...d,
                              descriptionCompany: e.target.value,
                            }
                          : d
                      )
                    }
                  />
                </div>
                <ArrayInput
                  label="Thư viện ảnh"
                  placeholder="https://.../photo.jpg"
                  items={data?.imageCompany || []}
                  onChange={(v) =>
                    setData((d) => (d ? { ...d, imageCompany: v } : d))
                  }
                />
                <LabeledInput
                  id="summary"
                  label="Summary"
                  value={data?.summaryCompany ?? ""}
                  onChange={(e) =>
                    setData((d) =>
                      d
                        ? {
                            ...d,
                            summaryCompany: e.target.value,
                          }
                        : d
                    )
                  }
                />
                <div className="mt-2 flex items-center gap-2">
                  <Button
                    onClick={() =>
                      saveProfile({
                        name: data?.name,
                        emailCompany: data?.emailCompany,
                        typeCompany: data?.typeCompany,
                        industryCompany: data?.industryCompany,
                        sizeCompany: data?.sizeCompany,
                        foundedYear: data?.foundedYear,
                        logoCompany: data?.logoCompany,
                        bannerCompany: data?.bannerCompany,
                        link: data?.link,
                        location: data?.location,
                        overviewCompany: data?.overviewCompany,
                        descriptionCompany: data?.descriptionCompany,
                        imageCompany: data?.imageCompany,
                        summaryCompany: data?.summaryCompany,
                      })
                    }
                    disabled={busy}
                    className="gap-2"
                  >
                    {busy ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Pencil className="h-4 w-4" />
                    )}{" "}
                    Lưu thay đổi
                  </Button>
                  {data?.deletedDate ? (
                    <Button
                      variant="outline"
                      onClick={restore}
                      disabled={busy}
                      className="gap-2"
                    >
                      <RotateCcw className="h-4 w-4" /> Khôi phục
                    </Button>
                  ) : (
                    <Button
                      variant="destructive"
                      onClick={softDelete}
                      disabled={busy}
                      className="gap-2"
                    >
                      <Trash2 className="h-4 w-4" /> Xoá (soft)
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Employees */}
          <TabsContent
            value="employees"
            className="mt-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-2 text-sm font-medium">
                <Users2 className="h-4 w-4" /> Nhân sự
              </h4>
              <AddEmployee
                onAdd={(userId, role) => addEmployee(userId, role)}
                disabled={busy}
              />
            </div>
            <Separator className="my-3" />
            <div className="max-h-[38vh] overflow-auto rounded-md border">
              <table className="w-full text-sm">
                <thead className="text-muted-foreground text-xs">
                  <tr>
                    <th className="px-3 py-2 text-left">User</th>
                    <th className="px-3 py-2 text-left">Role</th>
                    <th className="px-3 py-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.EmployeeCompany || []).map((e) => (
                    <tr
                      key={e.userId}
                      className="border-t"
                    >
                      <td className="px-3 py-2">
                        {e.user?.displayName || `#${e.userId}`}
                      </td>
                      <td className="px-3 py-2">{e.roleInCompany || "—"}</td>
                      <td className="px-3 py-2 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeEmployee(e.userId)}
                          disabled={busy}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {(!data?.EmployeeCompany ||
                    data.EmployeeCompany.length === 0) && (
                    <tr>
                      <td
                        className="text-muted-foreground px-3 py-6 text-center text-xs"
                        colSpan={3}
                      >
                        Chưa có nhân sự
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Partners */}
          <TabsContent
            value="partners"
            className="mt-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-2 text-sm font-medium">
                <Handshake className="h-4 w-4" /> Đối tác
              </h4>
              <UpsertPartner
                onSubmit={upsertPartner}
                disabled={busy}
              />
            </div>
            <Separator className="my-3" />
            <div className="max-h-[38vh] overflow-auto rounded-md border">
              <table className="w-full text-sm">
                <thead className="text-muted-foreground text-xs">
                  <tr>
                    <th className="px-3 py-2 text-left">Tên</th>
                    <th className="px-3 py-2">Loại</th>
                    <th className="px-3 py-2">Nổi bật</th>
                    <th className="px-3 py-2">Hoạt động</th>
                    <th className="px-3 py-2">Sort</th>
                    <th className="px-3 py-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.CompanyPartner || []).map((p) => (
                    <tr
                      key={p.partnerId}
                      className="border-t"
                    >
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          {p.partner?.logoUrl ? (
                            <img
                              src={p.partner.logoUrl}
                              alt={p.partner.name}
                              className="h-6 w-6 rounded border object-cover"
                            />
                          ) : null}
                          <div className="flex flex-col">
                            <span className="font-medium">
                              {p.partner?.name || `#${p.partnerId}`}
                            </span>
                            {p.partner?.website ? (
                              <a
                                href={p.partner.website}
                                target="_blank"
                                rel="noreferrer"
                                className="text-muted-foreground inline-flex items-center gap-1 text-xs"
                              >
                                <LinkIcon className="h-3 w-3" /> Website
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2">{p.partnership || "—"}</td>
                      <td className="px-3 py-2">
                        {p.isFeatured ? <Star className="h-4 w-4" /> : "—"}
                      </td>
                      <td className="px-3 py-2">
                        {p.isActive ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <X className="h-4 w-4" />
                        )}
                      </td>
                      <td className="px-3 py-2">{p.sortOrder ?? "—"}</td>
                      <td className="px-3 py-2 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removePartner(p.partnerId)}
                          disabled={busy}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {(!data?.CompanyPartner ||
                    data.CompanyPartner.length === 0) && (
                    <tr>
                      <td
                        className="text-muted-foreground px-3 py-6 text-center text-xs"
                        colSpan={6}
                      >
                        Chưa có đối tác
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Reviews */}
          <TabsContent
            value="reviews"
            className="mt-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-2 text-sm font-medium">
                <MessageSquareMore className="h-4 w-4" /> Đánh giá
              </h4>
              <span className="text-muted-foreground text-xs">
                Duyệt/sửa nội dung hoặc xoá
              </span>
            </div>
            <Separator className="my-3" />
            <div className="max-h-[38vh] overflow-auto rounded-md border">
              <table className="w-full text-sm">
                <thead className="text-muted-foreground text-xs">
                  <tr>
                    <th className="px-3 py-2 text-left">Người review</th>
                    <th className="px-3 py-2">Rating</th>
                    <th className="px-3 py-2">Trạng thái</th>
                    <th className="px-3 py-2 text-left">Tiêu đề & Nội dung</th>
                    <th className="px-3 py-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.CompanyReview || []).map((r) => (
                    <tr
                      key={r.id}
                      className="border-t align-top"
                    >
                      <td className="px-3 py-2">
                        <div className="flex flex-col">
                          <span className="font-medium">
                            {r.reviewer?.displayName || `#${r.reviewerId}`}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {r.createdAt
                              ? new Date(r.createdAt).toLocaleString("vi-VN")
                              : ""}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <Input
                          type="number"
                          min={1}
                          max={5}
                          defaultValue={r.rating ?? 5}
                          onBlur={(e) =>
                            updateReview(r.id, {
                              rating: e.currentTarget.valueAsNumber,
                            })
                          }
                          disabled
                          readOnly
                          className="w-20"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <Select
                          defaultValue={r.status || "PENDING"}
                          onValueChange={(val) =>
                            updateReview(r.id, { status: val as any })
                          }
                        >
                          <SelectTrigger className="w-[140px]">
                            <SelectValue placeholder="Trạng thái" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="PENDING">PENDING</SelectItem>
                            <SelectItem value="APPROVED">APPROVED</SelectItem>
                            <SelectItem value="REJECTED">REJECTED</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="w-[40%] px-3 py-2">
                        <div className="grid gap-2">
                          <Input
                            defaultValue={r.title ?? ""}
                            onBlur={(e) =>
                              updateReview(r.id, {
                                title: e.currentTarget.value,
                              })
                            }
                            disabled
                            readOnly
                            placeholder="Tiêu đề"
                          />
                          <Textarea
                            defaultValue={r.content ?? ""}
                            onBlur={(e) =>
                              updateReview(r.id, {
                                content: e.currentTarget.value,
                              })
                            }
                            disabled
                            readOnly
                            rows={3}
                          />
                        </div>
                      </td>
                      <td className="px-3 py-2 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteReview(r.id)}
                          disabled={busy}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {(!data?.CompanyReview ||
                    data.CompanyReview.length === 0) && (
                    <tr>
                      <td
                        className="text-muted-foreground px-3 py-6 text-center text-xs"
                        colSpan={5}
                      >
                        Chưa có review
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Job posts */}
          <TabsContent
            value="jobs"
            className="mt-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-2 text-sm font-medium">
                <BriefcaseBusiness className="h-4 w-4" /> Bài đăng tuyển
              </h4>
              <span className="text-muted-foreground text-xs">Chỉ đọc</span>
            </div>
            <Separator className="my-3" />
            <div className="max-h-[38vh] overflow-auto rounded-md border">
              <table className="w-full text-sm">
                <thead className="text-muted-foreground text-xs">
                  <tr>
                    <th className="px-3 py-2 text-left">Tiêu đề</th>
                    <th className="px-3 py-2">Ngày đăng</th>
                    <th className="px-3 py-2">Job</th>
                    <th className="px-3 py-2">Recruiter</th>
                    <th className="px-3 py-2">Hiring Manager</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.JobPost || []).map((j) => (
                    <tr
                      key={j.id}
                      className="border-t"
                    >
                      <td className="px-3 py-2 text-left">
                        {j.title || `#${j.id}`}
                      </td>
                      <td className="px-3 py-2">
                        {j.postedDate
                          ? new Date(j.postedDate).toLocaleDateString("vi-VN")
                          : "—"}
                      </td>
                      <td className="px-3 py-2">
                        {j.jobDescription?.job?.name || "—"}
                      </td>
                      <td className="px-3 py-2">
                        {j.recruiter?.displayName || "—"}
                      </td>
                      <td className="px-3 py-2">
                        {j.hiringManager?.displayName || "—"}
                      </td>
                    </tr>
                  ))}
                  {(!data?.JobPost || data.JobPost.length === 0) && (
                    <tr>
                      <td
                        className="text-muted-foreground px-3 py-6 text-center text-xs"
                        colSpan={5}
                      >
                        Chưa có bài đăng
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="mt-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Đóng
          </Button>
        </DialogFooter>
        {busy ? (
          <div className="bg-background/40 pointer-events-none absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function AddEmployee({
  onAdd,
  disabled,
}: {
  onAdd: (userId: number, role?: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState<number | "">("");
  const [role, setRole] = useState("");
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <Users2 className="h-4 w-4" /> Thêm
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm nhân sự</DialogTitle>
          <DialogDescription>Nhập ID user và vai trò</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <LabeledInput
            id="userId"
            label="User ID"
            type="number"
            value={userId}
            onChange={(e) =>
              setUserId(e.target.value === "" ? "" : e.target.valueAsNumber)
            }
            placeholder="123"
          />
          <LabeledInput
            id="role"
            label="Vai trò"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="HR Manager"
          />
        </div>
        <DialogFooter>
          <Button
            onClick={() => {
              if (userId === "") return;
              onAdd(Number(userId), role || undefined);
              setOpen(false);
            }}
            disabled={disabled}
          >
            Thêm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function UpsertPartner({
  onSubmit,
  disabled,
}: {
  onSubmit: (payload: any) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"create" | "link">("create");
  const [partnerId, setPartnerId] = useState<number | "">("");
  const [partner, setPartner] = useState<Partial<Partner>>({ name: "" });
  const [partnership, setPartnership] = useState<string | undefined>(undefined);
  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [sortOrder, setSortOrder] = useState<number | "">("");
  const [dates, setDates] = useState<{ startedOn?: string; endedOn?: string }>(
    {}
  );
  const [notes, setNotes] = useState("");

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <Handshake className="h-4 w-4" /> Thêm/Upsert
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Upsert Partner</DialogTitle>
          <DialogDescription>
            Tạo mới hoặc liên kết đối tác đã có
          </DialogDescription>
        </DialogHeader>

        <div className="mb-2 flex items-center gap-2">
          <Label>Chế độ:</Label>
          <Select
            value={mode}
            onValueChange={(v) => setMode(v as any)}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="create">Tạo mới</SelectItem>
              <SelectItem value="link">Liên kết sẵn</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {mode === "link" ? (
          <div className="grid gap-3">
            <LabeledInput
              id="partnerId"
              label="Partner ID"
              type="number"
              value={partnerId}
              onChange={(e) =>
                setPartnerId(
                  e.target.value === "" ? "" : e.target.valueAsNumber
                )
              }
              placeholder="456"
            />
          </div>
        ) : (
          <div className="grid gap-3">
            <LabeledInput
              id="pname"
              label="Tên đối tác"
              value={partner.name || ""}
              onChange={(e) =>
                setPartner((p) => ({ ...p, name: e.target.value }))
              }
              placeholder="OpenAI"
            />
            <LabeledInput
              id="pweb"
              label="Website"
              value={partner.website || ""}
              onChange={(e) =>
                setPartner((p) => ({ ...p, website: e.target.value }))
              }
              placeholder="https://..."
            />
            <LabeledInput
              id="plogo"
              label="Logo URL"
              value={partner.logoUrl || ""}
              onChange={(e) =>
                setPartner((p) => ({ ...p, logoUrl: e.target.value }))
              }
              placeholder="https://.../logo.png"
            />
            <div className="grid gap-2">
              <Label>Mô tả</Label>
              <Textarea
                rows={4}
                value={partner.description || ""}
                onChange={(e) =>
                  setPartner((p) => ({
                    ...p,
                    description: e.target.value,
                  }))
                }
              />
            </div>
          </div>
        )}

        <Separator className="my-2" />
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-2">
            <Label>Partnership</Label>
            <Select
              value={partnership}
              onValueChange={(v) => setPartnership(v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="STRATEGIC">STRATEGIC</SelectItem>
                <SelectItem value="TECHNOLOGY">TECHNOLOGY</SelectItem>
                <SelectItem value="CHANNEL">CHANNEL</SelectItem>
                <SelectItem value="SUPPLIER">SUPPLIER</SelectItem>
                <SelectItem value="CUSTOMER">CUSTOMER</SelectItem>
                <SelectItem value="OTHER">OTHER</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Sort order</Label>
            <Input
              type="number"
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(
                  e.target.value === "" ? "" : e.target.valueAsNumber
                )
              }
              placeholder="0"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <LabeledInput
            id="started"
            label="Bắt đầu"
            type="date"
            value={dates.startedOn || ""}
            onChange={(e) =>
              setDates((d) => ({ ...d, startedOn: e.target.value }))
            }
          />
          <LabeledInput
            id="ended"
            label="Kết thúc"
            type="date"
            value={dates.endedOn || ""}
            onChange={(e) =>
              setDates((d) => ({ ...d, endedOn: e.target.value }))
            }
          />
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Switch
              checked={isActive}
              onCheckedChange={setIsActive}
            />
            <span className="text-sm">Active</span>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              checked={isFeatured}
              onCheckedChange={setIsFeatured}
            />{" "}
            <span className="text-sm">Featured</span>
          </div>
        </div>
        <div className="grid gap-2">
          <Label>Ghi chú</Label>
          <Textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <DialogFooter>
          <Button
            disabled={disabled}
            onClick={() => {
              const payload = {
                partnerId:
                  mode === "link"
                    ? partnerId === ""
                      ? undefined
                      : Number(partnerId)
                    : undefined,
                partner: mode === "create" ? partner : undefined,
                partnership,
                startedOn: dates.startedOn
                  ? new Date(dates.startedOn)
                  : undefined,
                endedOn: dates.endedOn ? new Date(dates.endedOn) : undefined,
                isActive,
                isFeatured,
                sortOrder: sortOrder === "" ? undefined : Number(sortOrder),
                notes: notes || undefined,
              };
              onSubmit(payload);
              setOpen(false);
            }}
            className="gap-2"
          >
            Lưu
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ===== Main page (list + filters + pagination) =====
export default function AdminCompaniesPage() {
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState("");
  const [sizeMin, setSizeMin] = useState<number | "">("");
  const [sizeMax, setSizeMax] = useState<number | "">("");
  const [foundedFrom, setFoundedFrom] = useState<number | "">("");
  const [foundedTo, setFoundedTo] = useState<number | "">("");
  const [includeDeleted, setIncludeDeleted] = useState(false);
  const [sort, setSort] = useState<
    "name:asc" | "name:desc" | "addedDate:asc" | "addedDate:desc"
  >("addedDate:desc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const [data, setData] = useState<ListResp | null>(null);
  const [loading, setLoading] = useState(true);

  const [detailId, setDetailId] = useState<number | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  async function fetchList() {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (industry) params.set("industry", industry);
      if (sizeMin !== "") params.set("sizeMin", String(sizeMin));
      if (sizeMax !== "") params.set("sizeMax", String(sizeMax));
      if (foundedFrom !== "") params.set("foundedFrom", String(foundedFrom));
      if (foundedTo !== "") params.set("foundedTo", String(foundedTo));
      if (includeDeleted) params.set("includeDeleted", "true");
      params.set("page", String(page));
      params.set("pageSize", String(pageSize));
      params.set("sort", sort);
      const resp = await api<ListResp>(`/companies?${params.toString()}`); // GET /companies
      setData(resp);
    } catch (e: any) {
      toast.error("Không tải được danh sách");
      setData({ total: 0, page: 1, pageSize, items: [] });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchList(); /* eslint-disable-next-line */
    }, [q, industry, sizeMin, sizeMax, foundedFrom, foundedTo, includeDeleted, sort, page, pageSize]);

  const items = data?.items || [];
  const totalPages = data
    ? Math.max(1, Math.ceil(data.total / data.pageSize))
    : 1;

  const [checkingId, setCheckingId] = useState<number | null>(null);

  return (
    <>
      <HeaderPageClient />
      <TopNav />
      <div className="relative isolate min-h-[100svh] overflow-hidden">
        <Aurora />
        <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-cyan-400 via-fuchsia-400 to-amber-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl"
              >
                Admin Companies
              </motion.h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Quản lý đầy đủ: CRUD, nhân sự, đối tác, review, job posts.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {/*<Link href="/admin/company/onboarding">*/}
              {/*  <Button*/}
              {/*    size="lg"*/}
              {/*    className="gap-2"*/}
              {/*  >*/}
              {/*    <Plus className="h-4 w-4" /> Tạo công ty*/}
              {/*  </Button>*/}
              {/*</Link>*/}
            </div>
          </div>

          <Card className="bg-background/70 relative overflow-hidden border shadow-xl">
            <div className="absolute -inset-x-2 -bottom-2 -top-2 -z-10 rounded-3xl bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 opacity-25 blur-2xl" />
            <CardHeader className="pb-2">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  <CardTitle className="text-base">Danh sách công ty</CardTitle>
                </div>
                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                  <div className="relative w-full sm:w-[300px]">
                    <Search className="text-muted-foreground absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2" />
                    <Input
                      value={q}
                      onChange={(e) => {
                        setPage(1);
                        setQ(e.target.value);
                      }}
                      placeholder="Từ khoá (tên, overview)"
                      className="pl-8"
                    />
                  </div>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="gap-2"
                      >
                        <Filter className="h-4 w-4" /> Bộ lọc{" "}
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[420px]">
                      <div className="grid gap-3">
                        <LabeledInput
                          id="industry"
                          label="Ngành"
                          value={industry}
                          onChange={(e) => {
                            setPage(1);
                            setIndustry(e.target.value);
                          }}
                          placeholder="Manufacturing…"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <LabeledInput
                            id="sizeMin"
                            label="Quy mô từ"
                            type="number"
                            value={sizeMin}
                            onChange={(e) => {
                              setPage(1);
                              setSizeMin(
                                e.target.value === ""
                                  ? ""
                                  : e.target.valueAsNumber
                              );
                            }}
                          />
                          <LabeledInput
                            id="sizeMax"
                            label="đến"
                            type="number"
                            value={sizeMax}
                            onChange={(e) => {
                              setPage(1);
                              setSizeMax(
                                e.target.value === ""
                                  ? ""
                                  : e.target.valueAsNumber
                              );
                            }}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <LabeledInput
                            id="foundedFrom"
                            label="Năm TL từ"
                            type="number"
                            value={foundedFrom}
                            onChange={(e) => {
                              setPage(1);
                              setFoundedFrom(
                                e.target.value === ""
                                  ? ""
                                  : e.target.valueAsNumber
                              );
                            }}
                          />
                          <LabeledInput
                            id="foundedTo"
                            label="đến"
                            type="number"
                            value={foundedTo}
                            onChange={(e) => {
                              setPage(1);
                              setFoundedTo(
                                e.target.value === ""
                                  ? ""
                                  : e.target.valueAsNumber
                              );
                            }}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Bao gồm đã xoá</span>
                          <Switch
                            checked={includeDeleted}
                            onCheckedChange={(v) => {
                              setPage(1);
                              setIncludeDeleted(v);
                            }}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="grid gap-2">
                            <Label>Sắp xếp</Label>
                            <Select
                              value={sort}
                              onValueChange={(v) => {
                                setPage(1);
                                setSort(v as any);
                              }}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="name:asc">Tên ↑</SelectItem>
                                <SelectItem value="name:desc">Tên ↓</SelectItem>
                                <SelectItem value="addedDate:asc">
                                  Ngày thêm ↑
                                </SelectItem>
                                <SelectItem value="addedDate:desc">
                                  Ngày thêm ↓
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label>Kích thước trang</Label>
                            <Select
                              value={String(pageSize)}
                              onValueChange={(v) => {
                                setPage(1);
                                setPageSize(Number(v));
                              }}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="8">8</SelectItem>
                                <SelectItem value="12">12</SelectItem>
                                <SelectItem value="24">24</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence>
                      {items.map((c, idx) => (
                        <motion.div
                          key={c.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: idx * 0.02 }}
                        >
                          <Card className="bg-background/70 group overflow-hidden border">
                            <div className="relative">
                              {c.bannerCompany ? (
                                <img
                                  src={c.bannerCompany}
                                  alt={c.name}
                                  className="h-24 w-full object-cover"
                                />
                              ) : (
                                <div className="h-24 w-full bg-gradient-to-r from-cyan-500/30 via-fuchsia-500/30 to-amber-500/30" />
                              )}
                              <div className="from-background/70 absolute inset-0 bg-gradient-to-t to-transparent" />
                              <div className="absolute -bottom-6 left-4">
                                {c.logoCompany ? (
                                  <img
                                    src={c.logoCompany}
                                    alt={c.name}
                                    className="bg-background h-12 w-12 rounded-lg border object-cover shadow"
                                  />
                                ) : null}
                              </div>
                            </div>
                            <CardHeader className="pl-20 pt-8">
                              <CardTitle className="line-clamp-1 flex items-center gap-2 text-base">
                                <Building2 className="h-4 w-4" /> {c.name}{" "}
                                {c.deletedDate ? (
                                  <Badge variant="destructive">Đã xoá</Badge>
                                ) : null}
                              </CardTitle>
                              <CardDescription className="line-clamp-1">
                                {c.industryCompany || "—"} •{" "}
                                {c.sizeCompany
                                  ? `${c.sizeCompany} nhân sự`
                                  : "—"}
                              </CardDescription>
                            </CardHeader>
                            <CardFooter className="flex items-center justify-between">
                              <div className="text-muted-foreground text-xs">
                                {c.foundedYear
                                  ? `Thành lập ${c.foundedYear}`
                                  : ""}
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="gap-2"
                                  disabled={checkingId === c.id} // khoá khi đang kiểm tra
                                  onClick={async () => {
                                    setCheckingId(c.id);
                                    const ok = await isEmployeeWithToken(c.id);
                                    setCheckingId(null);

                                    if (!ok) {
                                      toast.error(
                                        "Bạn không thuộc công ty này, không thể tiếp tục."
                                      );
                                      return; // CHẶN điều hướng/mở chi tiết
                                    }

                                    setDetailId(c.id);
                                    setDetailOpen(true);
                                  }}
                                >
                                  {checkingId === c.id ? (
                                    <>
                                      <Loader2 className="h-4 w-4 animate-spin" />
                                      Đang kiểm tra…
                                    </>
                                  ) : (
                                    <>
                                      Chi tiết{" "}
                                      <ChevronRight className="h-4 w-4" />
                                    </>
                                  )}
                                </Button>
                              </div>
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  {items.length === 0 && (
                    <div className="text-muted-foreground py-10 text-center text-sm">
                      Không có công ty nào
                    </div>
                  )}
                  <div className="mt-6 flex items-center justify-between">
                    <div className="text-muted-foreground text-xs">
                      Trang {page}/{totalPages} • Tổng {data?.total ?? 0}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                      >
                        Trước
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={page >= totalPages}
                        onClick={() =>
                          setPage((p) => Math.min(totalPages, p + 1))
                        }
                      >
                        Sau
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </section>

        <CompanyDetailDialog
          id={detailId}
          open={detailOpen}
          onOpenChange={(o) => {
            setDetailOpen(o);
            if (!o) {
              fetchList();
            }
          }}
        />
      </div>
      <FooterSearch />
    </>
  );
}
