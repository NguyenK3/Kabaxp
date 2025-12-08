// app/companies/[id]/SubscriptionDashboardPage.tsx
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  Building2,
  Link as LinkIcon,
  MapPin,
  MessageSquareMore,
  Star,
  SendHorizonal,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { withIncludes } from "@/components/admins/company/withIncludes";
import { api } from "@/components/admins/company/api";

// ⚠️ Quan trọng: import helper giữ nguyên query string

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
  link?: string | null;
  CompanyPartner?: any[];
  EmployeeCompany?: any[];
  CompanyReview?: any[];
};

type Review = {
  id: number;
  reviewer?: { id: number; displayName?: string | null };
  rating?: number | null;
  title?: string | null;
  content?: string | null;
  createdAt?: string;
};

export default function CompanyPublicDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  const [detail, setDetail] = useState<CompanyDetail | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // review form
  const [reviewerId, setReviewerId] = useState<number | "">("");
  const [rating, setRating] = useState<number | "">("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [status, setStatus] = useState<"PENDING" | "APPROVED" | "REJECTED">(
    "PENDING"
  );

  // id review mà admin đang chỉnh (có thể set từ list phía dưới)
  const [currentReviewId, setCurrentReviewId] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        // ✅ Dùng include lặp lại (đủ 4 quan hệ)
        const url = withIncludes(`/companies/${id}`, [
          "partners",
          "reviews",
          "employees",
          "jobPosts",
        ]);
        console.log("url", url);
        const d = await api<CompanyDetail>(url);

        // Vẫn giữ endpoint riêng để chắc chỉ hiện REVIEW đã APPROVED theo backend
        const rs = await api<Review[]>(`/companies/${id}/reviews`);

        setDetail(d);
        setReviews(rs || []);
      } catch (e: any) {
        toast.error("Không tải được dữ liệu", { description: e.message });
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function updateReviewStatus() {
    try {
      if (!currentReviewId) {
        toast.error("Chưa chọn review để cập nhật");
        return;
      }

      // body chỉ gửi status – backend map sang Prisma.CompanyReviewUpdateInput
      await api(`/companies/${id}/reviews/${currentReviewId}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      toast.success("Đã cập nhật trạng thái review");
      // Refresh lại danh sách review đã duyệt (nếu cần)
      const rs = await api<Review[]>(`/companies/${id}/reviews`);
      setReviews(rs || []);
    } catch (e: any) {
      toast.error("Cập nhật trạng thái thất bại", {
        description: e?.message ?? "Đã có lỗi xảy ra",
      });
    }
  }

  async function submitReview() {
    try {
      if (reviewerId === "") {
        toast.error("Nhập Reviewer ID");
        return;
      }
      const body = {
        reviewerId: Number(reviewerId),
        rating: rating === "" ? undefined : Number(rating),
        title: title || undefined,
        content: content || undefined,
      };
      await api(`/companies/${id}/reviews`, {
        method: "POST",
        body: JSON.stringify(body),
      });
      toast.success("Đã gửi review (đang chờ duyệt)");
      setReviewerId("");
      setRating("");
      setTitle("");
      setContent("");
    } catch (e: any) {
      toast.error("Gửi review thất bại", { description: e.message });
    }
  }

  if (loading) return <div className="px-4 py-10">Đang tải…</div>;
  if (!detail) return <div className="px-4 py-10">Không tìm thấy công ty</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-2xl border"
      >
        {detail.bannerCompany ? (
          <img
            src={detail.bannerCompany}
            className="h-56 w-full object-cover"
          />
        ) : (
          <div className="h-56 w-full bg-gradient-to-r from-cyan-500/30 via-fuchsia-500/30 to-amber-500/30" />
        )}
        <div className="from-background/70 absolute inset-0 bg-gradient-to-t to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-4">
          {detail.logoCompany ? (
            <img
              src={detail.logoCompany}
              className="bg-background h-16 w-16 rounded-xl border object-cover shadow"
            />
          ) : null}
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold">
              <Building2 className="h-5 w-5" />
              {detail.name}
            </h1>
            <p className="text-muted-foreground text-sm">
              {detail.industryCompany || "—"} •{" "}
              {detail.sizeCompany ? `${detail.sizeCompany} nhân sự` : "—"} •{" "}
              {detail.foundedYear || "—"}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Giới thiệu</CardTitle>
            <CardDescription>Thông tin tổng quan</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground whitespace-pre-line text-sm">
              {detail.overviewCompany || "—"}
            </p>
            <Separator className="my-4" />
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <LinkIcon className="mt-0.5 h-4 w-4" />
                {detail.link || "—"}
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4" />
                {detail.location?.length ? detail.location.join(" • ") : "—"}
              </div>
            </div>
            <Separator className="my-4" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(detail.imageCompany || []).slice(0, 8).map((src, i) => (
                <img
                  key={i}
                  src={src}
                  className="h-24 w-full rounded-lg border object-cover"
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/*<Card>*/}
        {/*  <CardHeader>*/}
        {/*    <CardTitle className="flex items-center gap-2">*/}
        {/*      <MessageSquareMore className="h-5 w-5" /> Gửi Review*/}
        {/*    </CardTitle>*/}
        {/*    <CardDescription>Review sẽ ở trạng thái PENDING</CardDescription>*/}
        {/*  </CardHeader>*/}
        {/*  <CardContent className="grid gap-3">*/}
        {/*    <div className="grid gap-2">*/}
        {/*      <Label>Reviewer ID</Label>*/}
        {/*      <Input*/}
        {/*        type="number"*/}
        {/*        value={reviewerId}*/}
        {/*        onChange={(e) =>*/}
        {/*          setReviewerId(*/}
        {/*            e.target.value === "" ? "" : e.target.valueAsNumber*/}
        {/*          )*/}
        {/*        }*/}
        {/*        placeholder="123"*/}
        {/*      />*/}
        {/*    </div>*/}
        {/*    <div className="grid gap-2">*/}
        {/*      <Label>Rating (1-5)</Label>*/}
        {/*      <Input*/}
        {/*        type="number"*/}
        {/*        value={rating}*/}
        {/*        min={1}*/}
        {/*        max={5}*/}
        {/*        onChange={(e) =>*/}
        {/*          setRating(e.target.value === "" ? "" : e.target.valueAsNumber)*/}
        {/*        }*/}
        {/*        placeholder="5"*/}
        {/*      />*/}
        {/*    </div>*/}
        {/*    <div className="grid gap-2">*/}
        {/*      <Label>Tiêu đề</Label>*/}
        {/*      <Input*/}
        {/*        value={title}*/}
        {/*        onChange={(e) => setTitle(e.target.value)}*/}
        {/*        placeholder="Tuyệt vời!"*/}
        {/*      />*/}
        {/*    </div>*/}
        {/*    <div className="grid gap-2">*/}
        {/*      <Label>Nội dung</Label>*/}
        {/*      <Textarea*/}
        {/*        rows={4}*/}
        {/*        value={content}*/}
        {/*        onChange={(e) => setContent(e.target.value)}*/}
        {/*        placeholder="..."*/}
        {/*      />*/}
        {/*    </div>*/}
        {/*    <Button*/}
        {/*      onClick={submitReview}*/}
        {/*      className="gap-2"*/}
        {/*    >*/}
        {/*      <SendHorizonal className="h-4 w-4" /> Gửi review*/}
        {/*    </Button>*/}
        {/*  </CardContent>*/}
        {/*</Card>*/}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquareMore className="h-5 w-5" /> Quản lý review
            </CardTitle>
            <CardDescription>
              Chỉ có thể thay đổi trạng thái review. Nội dung review là do user
              gửi.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-3">
            {/* Thông tin review – chỉ đọc */}
            <div className="grid gap-2">
              <Label>Reviewer ID</Label>
              <Input
                type="number"
                value={reviewerId}
                disabled
                readOnly
              />
            </div>

            <div className="grid gap-2">
              <Label>Rating (1-5)</Label>
              <Input
                type="number"
                value={rating}
                min={1}
                max={5}
                disabled
                readOnly
              />
            </div>

            <div className="grid gap-2">
              <Label>Tiêu đề</Label>
              <Input
                value={title}
                disabled
                readOnly
              />
            </div>

            <div className="grid gap-2">
              <Label>Nội dung</Label>
              <Textarea
                rows={4}
                value={content}
                disabled
                readOnly
              />
            </div>

            {/* Trạng thái – field DUY NHẤT được phép chỉnh sửa */}
            <div className="grid gap-2">
              <Label>Trạng thái</Label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value as "PENDING" | "APPROVED" | "REJECTED"
                  )
                }
                className="border-input bg-background focus-visible:ring-ring h-10 rounded-md border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2"
              >
                <option value="PENDING">PENDING</option>
                <option value="APPROVED">APPROVED</option>
                <option value="REJECTED">REJECTED</option>
              </select>
            </div>

            <Button
              onClick={updateReviewStatus}
              className="mt-2 gap-2"
            >
              <SendHorizonal className="h-4 w-4" /> Cập nhật trạng thái
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" /> Review đã duyệt
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {reviews.length === 0 ? (
              <div className="text-muted-foreground text-sm">
                Chưa có review
              </div>
            ) : (
              reviews.map((r) => (
                <div
                  key={r.id}
                  className="rounded-lg border p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-medium">
                      {r.title || "(Không tiêu đề)"}
                    </div>
                    <Badge variant="secondary">{r.rating ?? "—"}/5</Badge>
                  </div>
                  <div className="text-muted-foreground mb-2 text-xs">
                    {r.reviewer?.displayName
                      ? `by ${r.reviewer.displayName}`
                      : ""}{" "}
                    {r.createdAt
                      ? `• ${new Date(r.createdAt).toLocaleDateString("vi-VN")}`
                      : ""}
                  </div>
                  <div className="whitespace-pre-line text-sm">
                    {r.content || "—"}
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
