// app/onboarding/company/SubscriptionDashboardPage.tsx
"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  Building2,
  BadgeCheck,
  Mail,
  Image as ImageIcon,
  Link as LinkIcon,
  MapPin,
  ChevronRight,
  Plus,
  X,
  Loader2,
  Sparkles,
  Wand2,
} from "lucide-react";

// shadcn/ui (không customize)
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { api } from "@/components/admins/company/api";
import { getAccessToken } from "@/api/token";
import { withIncludes } from "@/components/admins/company/withIncludes";
import { useRouter } from "next/navigation";

// ===== Types =====
type CompanyPayload = {
  name: string;
  emailCompany: string;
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
};

// ===== Fancy background =====
function AuroraBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-24 left-1/2 h-[920px] w-[920px] -translate-x-1/2 rounded-full blur-3xl"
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
  onChange: (next: string[]) => void;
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

function CompanyPreview({ data }: { data: Partial<CompanyPayload> }) {
  const banner =
    data.bannerCompany ||
    "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1920";
  const logo =
    data.logoCompany ||
    "https://dummyimage.com/96x96/1f2937/e5e7eb.png&text=LOGO";
  return (
    <Card className="bg-background/70 overflow-hidden border shadow-2xl">
      <div className="relative">
        <img
          src={banner}
          alt="banner"
          className="h-40 w-full object-cover"
        />
        <div className="from-background/70 absolute inset-0 bg-gradient-to-t to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute -bottom-8 left-6"
        >
          <img
            src={logo}
            alt="logo"
            className="bg-background h-20 w-20 rounded-xl border object-cover shadow-md"
          />
        </motion.div>
      </div>
      <CardHeader className="pl-28 pt-10">
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5" /> {data.name || "Tên công ty"}
          <Badge
            variant="secondary"
            className="ml-2"
          >
            {data.industryCompany || "Industry"}
          </Badge>
        </CardTitle>
        <CardDescription>
          {data.typeCompany || "Type"} •{" "}
          {data.sizeCompany ? `${data.sizeCompany} nhân sự` : "Quy mô"} •{" "}
          {data.foundedYear || "Năm thành lập"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground line-clamp-5 whitespace-pre-line text-sm">
          {data.overviewCompany || "Giới thiệu ngắn gọn sẽ hiển thị tại đây…"}
        </p>
        <Separator className="my-4" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-2 text-sm">
            <Mail className="mt-0.5 h-4 w-4" />{" "}
            {data.emailCompany || "email@company.com"}
          </div>
          <div className="flex items-start gap-2 text-sm">
            <LinkIcon className="mt-0.5 h-4 w-4" />{" "}
            {data.link || "https://company.com"}
          </div>
          <div className="col-span-full flex items-start gap-2 text-sm">
            <MapPin className="mt-0.5 h-4 w-4" />{" "}
            {data.location?.length ? data.location.join(" • ") : "Địa chỉ…"}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CompanyOnboardingPage() {
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState("1");
  const [form, setForm] = useState<CompanyPayload>({
    name: "",
    emailCompany: "",
    logoCompany: "",
    bannerCompany: "",
    typeCompany: "IT Product",
    industryCompany: "Manufacturing and Engineering",
    sizeCompany: 1000,
    location: [""],
    foundedYear: 2010,
    overviewCompany: "",
    imageCompany: [""],
    descriptionCompany: "",
    summaryCompany: "Seeded",
    link: "",
  });

  const steps = [
    {
      id: "1",
      title: "Thông tin cơ bản",
      icon: <BadgeCheck className="h-4 w-4" />,
    },
    {
      id: "2",
      title: "Logo & Banner",
      icon: <ImageIcon className="h-4 w-4" />,
    },
    { id: "3", title: "Địa điểm", icon: <MapPin className="h-4 w-4" /> },
    { id: "4", title: "Giới thiệu", icon: <Sparkles className="h-4 w-4" /> },
    {
      id: "5",
      title: "Thư viện & Link",
      icon: <LinkIcon className="h-4 w-4" />,
    },
    { id: "6", title: "Xem lại & Tạo", icon: <Wand2 className="h-4 w-4" /> },
  ];
  const router = useRouter();

  const progress = useMemo(
    () => (Number(tab) / steps.length) * 100,
    [steps.length, tab]
  );

  function update<K extends keyof CompanyPayload>(k: K, v: CompanyPayload[K]) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  function sanitizePayload(src: CompanyPayload): CompanyPayload {
    return {
      ...src,
      sizeCompany: src.sizeCompany != null ? Number(src.sizeCompany) : null,
      foundedYear: src.foundedYear != null ? Number(src.foundedYear) : null,
      location: (src.location || []).filter(Boolean),
      imageCompany: (src.imageCompany || []).filter(Boolean),
      logoCompany: src.logoCompany || null,
      bannerCompany: src.bannerCompany || null,
      typeCompany: src.typeCompany || null,
      industryCompany: src.industryCompany || null,
      overviewCompany: src.overviewCompany || null,
      descriptionCompany: src.descriptionCompany || null,
      summaryCompany: src.summaryCompany || null,
      link: src.link || null,
    };
  }

  async function handleSubmit() {
    try {
      setSubmitting(true);
      const body = sanitizePayload(form);
      const token = getAccessToken();
      console.log(token);
      await api(withIncludes("/companies", ["employees"]), {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(body),
      }); // POST /companies
      toast.success("Tạo công ty thành công ✨", { description: body.name });
      router.replace("/pricing");
    } catch (e: any) {
      toast.error("Không thể tạo công ty", { description: e.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative isolate min-h-[100svh] overflow-hidden">
      <AuroraBackground />
      <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-cyan-400 via-fuchsia-400 to-amber-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl"
            >
              Company Onboarding
            </motion.h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Nhập dữ liệu theo schema backend, hiệu ứng mượt — màu sắc rực rỡ.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Progress
              value={progress}
              className="w-40"
            />
            <span className="text-muted-foreground text-xs">
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        <Card className="bg-background/70 relative overflow-hidden border shadow-xl">
          <div className="absolute -inset-x-2 -bottom-2 -top-2 -z-10 rounded-3xl bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 opacity-25 blur-2xl" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                <CardTitle className="text-base">Thông tin công ty</CardTitle>
              </div>
              <div className="hidden gap-2 sm:flex">
                {steps.map((s) => (
                  <Button
                    key={s.id}
                    variant={tab === s.id ? "default" : "outline"}
                    onClick={() => setTab(s.id)}
                    size="sm"
                    className="gap-2"
                    type="button"
                  >
                    {s.icon}
                    <span className="hidden sm:inline">{s.title}</span>
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Left: Wizard tabs (bảo đảm nhận click) */}
              <div className="pointer-events-auto relative z-10 order-2 lg:order-1">
                <Tabs
                  value={tab}
                  onValueChange={setTab}
                >
                  <TabsList className="mb-4 grid w-full grid-cols-3 lg:hidden">
                    {steps.slice(0, 3).map((s) => (
                      <TabsTrigger
                        key={s.id}
                        value={s.id}
                        className="gap-1"
                      >
                        {s.icon} {s.title}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {/* Step 1 */}
                  <TabsContent value="1">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <LabeledInput
                        id="name"
                        label="Tên công ty"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Samsung Electronics HCMC CE Complex"
                      />
                      <LabeledInput
                        id="email"
                        label="Email công ty"
                        type="email"
                        value={form.emailCompany}
                        onChange={(e) => update("emailCompany", e.target.value)}
                        placeholder="contact@openai.vn"
                      />
                      <LabeledInput
                        id="type"
                        label="Loại hình"
                        value={form.typeCompany || ""}
                        onChange={(e) => update("typeCompany", e.target.value)}
                        placeholder="IT Product"
                      />
                      <LabeledInput
                        id="industry"
                        label="Ngành nghề"
                        value={form.industryCompany || ""}
                        onChange={(e) =>
                          update("industryCompany", e.target.value)
                        }
                        placeholder="Manufacturing and Engineering"
                      />
                      <LabeledInput
                        id="size"
                        label="Quy mô (nhân sự)"
                        type="number"
                        value={form.sizeCompany ?? ""}
                        onChange={(e) =>
                          update(
                            "sizeCompany",
                            e.target.value === ""
                              ? null
                              : e.target.valueAsNumber
                          )
                        }
                        placeholder="1000"
                      />
                      <LabeledInput
                        id="founded"
                        label="Năm thành lập"
                        type="number"
                        value={form.foundedYear ?? ""}
                        onChange={(e) =>
                          update(
                            "foundedYear",
                            e.target.value === ""
                              ? null
                              : e.target.valueAsNumber
                          )
                        }
                        placeholder="2003"
                      />
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button
                        onClick={() => setTab("2")}
                        className="gap-2"
                        type="button"
                      >
                        Tiếp tục <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </TabsContent>

                  {/* Step 2 */}
                  <TabsContent value="2">
                    <div className="grid gap-4">
                      <LabeledInput
                        id="logo"
                        label="Logo URL"
                        value={form.logoCompany || ""}
                        onChange={(e) => update("logoCompany", e.target.value)}
                        placeholder="https://.../logo.png"
                      />
                      <LabeledInput
                        id="banner"
                        label="Banner URL"
                        value={form.bannerCompany || ""}
                        onChange={(e) =>
                          update("bannerCompany", e.target.value)
                        }
                        placeholder="https://.../banner.jpg"
                      />
                    </div>
                    <div className="mt-4 flex justify-between">
                      <Button
                        variant="outline"
                        onClick={() => setTab("1")}
                        type="button"
                      >
                        Quay lại
                      </Button>
                      <Button
                        onClick={() => setTab("3")}
                        className="gap-2"
                        type="button"
                      >
                        Tiếp tục <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </TabsContent>

                  {/* Step 3 */}
                  <TabsContent value="3">
                    <ArrayInput
                      label="Địa chỉ (nhiều)"
                      placeholder="Số 2, đường Hải Triều, Quận 1, TP.HCM"
                      items={form.location || []}
                      onChange={(v) => update("location", v)}
                      addLabel="Thêm địa chỉ"
                    />
                    <div className="mt-4 flex justify-between">
                      <Button
                        variant="outline"
                        onClick={() => setTab("2")}
                        type="button"
                      >
                        Quay lại
                      </Button>
                      <Button
                        onClick={() => setTab("4")}
                        className="gap-2"
                        type="button"
                      >
                        Tiếp tục <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </TabsContent>

                  {/* Step 4 */}
                  <TabsContent value="4">
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label>Giới thiệu (overviewCompany)</Label>
                        <Textarea
                          rows={6}
                          value={form.overviewCompany || ""}
                          onChange={(e) =>
                            update("overviewCompany", e.target.value)
                          }
                          placeholder="World's Best from Vietnam..."
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label>Mô tả (descriptionCompany)</Label>
                        <Textarea
                          rows={6}
                          value={form.descriptionCompany || ""}
                          onChange={(e) =>
                            update("descriptionCompany", e.target.value)
                          }
                          placeholder="Samsung is a South Korean multinational..."
                        />
                      </div>
                    </div>
                    <div className="mt-4 flex justify-between">
                      <Button
                        variant="outline"
                        onClick={() => setTab("3")}
                        type="button"
                      >
                        Quay lại
                      </Button>
                      <Button
                        onClick={() => setTab("5")}
                        className="gap-2"
                        type="button"
                      >
                        Tiếp tục <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </TabsContent>

                  {/* Step 5 */}
                  <TabsContent value="5">
                    <div className="grid gap-4">
                      <ArrayInput
                        label="Thư viện ảnh (imageCompany)"
                        placeholder="https://.../photo.jpg"
                        items={form.imageCompany || []}
                        onChange={(v) => update("imageCompany", v)}
                        addLabel="Thêm ảnh"
                      />
                      <LabeledInput
                        id="link"
                        label="Website"
                        value={form.link || ""}
                        onChange={(e) => update("link", e.target.value)}
                        placeholder="https://www.samsung.com/vn/"
                      />
                      <LabeledInput
                        id="summary"
                        label="Summary (tuỳ chọn)"
                        value={form.summaryCompany || ""}
                        onChange={(e) =>
                          update("summaryCompany", e.target.value)
                        }
                        placeholder="Seeded"
                      />
                    </div>
                    <div className="mt-4 flex justify-between">
                      <Button
                        variant="outline"
                        onClick={() => setTab("4")}
                        type="button"
                      >
                        Quay lại
                      </Button>
                      <Button
                        onClick={() => setTab("6")}
                        className="gap-2"
                        type="button"
                      >
                        Tiếp tục <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </TabsContent>

                  {/* Step 6 — bỏ phần payload, chỉ để nút tạo */}
                  <TabsContent value="6">
                    <div className="grid gap-4">
                      <p className="text-muted-foreground text-sm">
                        Nhấn <strong>Tạo công ty</strong> để gửi dữ liệu đến{" "}
                        <code>POST /companies</code>.
                      </p>
                      <div className="flex justify-between">
                        <Button
                          variant="outline"
                          onClick={() => setTab("5")}
                          type="button"
                        >
                          Quay lại
                        </Button>
                        <Button
                          onClick={handleSubmit}
                          disabled={submitting}
                          className="gap-2"
                          type="button"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" /> Đang
                              tạo…
                            </>
                          ) : (
                            <>
                              Tạo công ty <ChevronRight className="h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Right: live preview — không chặn click của panel trái */}
              <div className="pointer-events-none relative z-0 order-1 lg:sticky lg:top-6 lg:order-2">
                <CompanyPreview data={form} />
              </div>
            </div>
          </CardContent>

          <CardFooter className="justify-between">
            <div className="text-muted-foreground flex items-center gap-2 text-xs">
              <Badge
                variant="secondary"
                className="gap-1"
              >
                <Wand2 className="h-3.5 w-3.5" /> Rực rỡ
              </Badge>
              <span>
                Wizard nhiều bước, hiệu ứng mượt — tuân thủ shadcn/ui.
              </span>
            </div>
            <span className="text-muted-foreground text-xs">
              Bước {tab}/{steps.length}
            </span>
          </CardFooter>
        </Card>
      </section>
    </div>
  );
}
