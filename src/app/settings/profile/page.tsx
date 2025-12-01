"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation"; // ✅ thêm

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAccessToken } from "@/api/token";

type Me = {
  id: number;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  displayName?: string | null;
  phoneNumber?: string | null;
  summaryPersonal?: string | null;
  descriptionPersonal?: string | null;
  imagePersonal?: any | null; // JsonB
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";

/** lấy avatar URL từ JsonB để preview */
function getAvatarUrlFromJson(v: any | null | undefined): string | undefined {
  if (!v) return undefined;
  if (typeof v === "string") return v;
  if (typeof v === "object" && typeof v.url === "string") return v.url;
  return undefined;
}

/** helper parse JSON an toàn */
function safeParseJSON(txt: string) {
  try {
    return { ok: true as const, value: JSON.parse(txt) };
  } catch (e: any) {
    return { ok: false as const, message: e?.message ?? "JSON invalid" };
  }
}

export default function ProfileSettingsPage() {
  const router = useRouter(); // ✅ thêm
  const [me, setMe] = useState<Me | null>(null);
  const [loadingMe, setLoadingMe] = useState(true);
  const [saving, setSaving] = useState(false);

  // form state
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [displayName, setDisplayName] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [summaryPersonal, setSummaryPersonal] = useState<string>("");
  const [descriptionPersonal, setDescriptionPersonal] = useState<string>("");

  // ✅ imagePersonal dạng JSON text
  const [imagePersonalText, setImagePersonalText] = useState<string>("");
  const [imagePersonalError, setImagePersonalError] = useState<string>("");

  const token = getAccessToken();

  useEffect(() => {
    let cancelled = false;

    async function loadMe() {
      try {
        setLoadingMe(true);

        const res = await fetch(`${API_BASE}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });

        if (!res.ok) throw new Error("Không lấy được thông tin người dùng");

        const data: Me = await res.json();
        if (cancelled) return;

        setMe(data);

        setFirstName(data.firstName ?? "");
        setLastName(data.lastName ?? "");
        setDisplayName(data.displayName ?? "");
        setPhoneNumber(data.phoneNumber ?? "");
        setSummaryPersonal(data.summaryPersonal ?? "");
        setDescriptionPersonal(data.descriptionPersonal ?? "");

        // ✅ stringify JSON đẹp để user dễ sửa
        const txt =
          data.imagePersonal == null
            ? ""
            : JSON.stringify(data.imagePersonal, null, 2);

        setImagePersonalText(txt);
        setImagePersonalError("");
      } catch (e: any) {
        toast.error(e?.message ?? "Lỗi tải thông tin");
      } finally {
        if (!cancelled) setLoadingMe(false);
      }
    }

    if (token) loadMe();
    else {
      setLoadingMe(false);
      toast.error("Bạn chưa đăng nhập");
    }

    return () => {
      cancelled = true;
    };
  }, [token]);

  // ====== imagePersonal helpers (UX dễ dùng) ======

  function validateImagePersonal(txt: string) {
    if (!txt.trim()) {
      setImagePersonalError("");
      return;
    }
    const parsed = safeParseJSON(txt);
    setImagePersonalError(parsed.ok ? "" : parsed.message);
  }

  function formatImagePersonal() {
    if (!imagePersonalText.trim()) {
      setImagePersonalError("");
      return;
    }
    const parsed = safeParseJSON(imagePersonalText);
    if (!parsed.ok) {
      setImagePersonalError(parsed.message);
      return;
    }
    setImagePersonalError("");
    setImagePersonalText(JSON.stringify(parsed.value, null, 2));
  }

  function setAsUrlJson(url: string) {
    const s = url.trim();
    if (!s) return;
    setImagePersonalError("");
    setImagePersonalText(JSON.stringify(s, null, 2)); // => "https://..."
  }

  function setAsObjectTemplate() {
    const template = {
      url: "https://...",
      provider: "custom",
    };
    setImagePersonalError("");
    setImagePersonalText(JSON.stringify(template, null, 2));
  }

  // ==============================================

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!me) return;

    if (imagePersonalError) {
      toast.error("Hãy sửa JSON imagePersonal trước khi lưu");
      return;
    }

    setSaving(true);
    try {
      const body: Record<string, any> = {};

      if (firstName !== (me.firstName ?? ""))
        body.firstName = firstName || null;
      if (lastName !== (me.lastName ?? "")) body.lastName = lastName || null;
      if (displayName !== (me.displayName ?? ""))
        body.displayName = displayName || null;
      if (phoneNumber !== (me.phoneNumber ?? ""))
        body.phoneNumber = phoneNumber || null;
      if (summaryPersonal !== (me.summaryPersonal ?? ""))
        body.summaryPersonal = summaryPersonal || null;
      if (descriptionPersonal !== (me.descriptionPersonal ?? ""))
        body.descriptionPersonal = descriptionPersonal || null;

      // ✅ imagePersonal PATCH dạng JSON
      const currentText =
        me.imagePersonal == null
          ? ""
          : JSON.stringify(me.imagePersonal, null, 2);

      if (imagePersonalText.trim() !== currentText.trim()) {
        if (imagePersonalText.trim().length === 0) {
          body.imagePersonal = null; // xoá JSON
        } else {
          const parsed = safeParseJSON(imagePersonalText);
          if (!parsed.ok) {
            toast.error("imagePersonal phải là JSON hợp lệ");
            setSaving(false);
            return;
          }
          body.imagePersonal = parsed.value;
        }
      }

      if (Object.keys(body).length === 0) {
        toast("Không có thay đổi nào để lưu");
        return;
      }

      const res = await fetch(`${API_BASE}/auth/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Cập nhật thất bại");
      }

      const updated: Me = await res.json();
      setMe(updated);

      // ✅ cập nhật lại textarea theo dữ liệu mới
      const newText =
        updated.imagePersonal == null
          ? ""
          : JSON.stringify(updated.imagePersonal, null, 2);
      setImagePersonalText(newText);
      validateImagePersonal(newText);

      toast.success("Cập nhật thông tin thành công");

      // ✅ quay về trang chủ sau khi lưu
      router.push("/");
    } catch (e: any) {
      toast.error(e?.message ?? "Có lỗi xảy ra");
    } finally {
      setSaving(false);
    }
  }

  const initials =
    `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase() || "U";

  const avatarUrl = getAvatarUrlFromJson(me?.imagePersonal);

  return (
    <div className="mx-auto max-w-3xl p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Cập nhật thông tin cá nhân</CardTitle>
          </CardHeader>

          <CardContent>
            {loadingMe ? (
              <div className="text-muted-foreground py-10 text-sm">
                Đang tải...
              </div>
            ) : !me ? (
              <div className="text-destructive py-10 text-sm">
                Không có dữ liệu người dùng
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="space-y-6"
              >
                {/* Header */}
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage
                      src={avatarUrl}
                      alt="avatar"
                    />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>

                  <div>
                    <div className="text-lg font-medium">
                      {displayName ||
                        `${firstName} ${lastName}`.trim() ||
                        "Người dùng"}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      {me.email}
                    </div>
                  </div>
                </div>

                {/* Grid fields */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input
                      id="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Nguyên"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Hoàng"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="displayName">Display name</Label>
                    <Input
                      id="displayName"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Hoàng Dev"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone number</Label>
                    <Input
                      id="phoneNumber"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+84..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="summaryPersonal">Summary</Label>
                  <Input
                    id="summaryPersonal"
                    value={summaryPersonal}
                    onChange={(e) => setSummaryPersonal(e.target.value)}
                    placeholder="Backend developer..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descriptionPersonal">Description</Label>
                  <Textarea
                    id="descriptionPersonal"
                    value={descriptionPersonal}
                    onChange={(e) => setDescriptionPersonal(e.target.value)}
                    placeholder="Mô tả chi tiết về bạn..."
                    className="min-h-32"
                  />
                </div>

                {/* ✅ Image personal JSON - UX dễ dùng */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="imagePersonal">imagePersonal (JSON)</Label>

                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          const url = prompt("Nhập URL ảnh:");
                          if (url) setAsUrlJson(url);
                        }}
                      >
                        Dùng URL
                      </Button>

                      <Button
                        type="button"
                        variant="secondary"
                        onClick={setAsObjectTemplate}
                      >
                        Mẫu object
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        onClick={formatImagePersonal}
                      >
                        Format JSON
                      </Button>
                    </div>
                  </div>

                  <Textarea
                    id="imagePersonal"
                    value={imagePersonalText}
                    onChange={(e) => {
                      const v = e.target.value;
                      setImagePersonalText(v);
                      validateImagePersonal(v);
                    }}
                    placeholder={
                      `Nhập JSON. Ví dụ:\n` +
                      `"https://..."\n` +
                      `hoặc\n` +
                      `{\n  "url": "https://..."\n}`
                    }
                    className="min-h-32 font-mono text-xs"
                  />

                  {imagePersonalError ? (
                    <p className="text-destructive text-xs">
                      JSON lỗi: {imagePersonalError}
                    </p>
                  ) : (
                    <p className="text-muted-foreground text-xs">
                      Trường này lưu dạng JSON. Bạn có thể nhập string URL hoặc
                      object. Nút “Dùng URL” sẽ tự tạo JSON hợp lệ.
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3">
                  <motion.div whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      disabled={saving}
                    >
                      {saving ? "Đang lưu..." : "Lưu thay đổi"}
                    </Button>
                  </motion.div>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
