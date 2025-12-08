"use client";

import React from "react";
import { Star, MessageCircle, Send, UserCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/clients/company/SectionHeading";
import {
  CompanyReviewsData,
  CompanyReviewBackend,
} from "@/components/clients/company/company";
import ReviewsAutoScroller from "@/components/clients/company/ReviewsAutoScroller";
import { apiFetch } from "@/api/token";
import { buildReviewsData } from "@/components/clients/company/mappers";
import { toast } from "sonner";

interface CompanyReviewsSectionProps {
  companyId: number;
  reviewsData?: CompanyReviewsData;
  companyName?: string;
}

const emptyData: CompanyReviewsData = {
  averageRating: 0,
  totalReviews: 0,
  ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  reviews: [],
};

export const CompanyReviewsSection: React.FC<CompanyReviewsSectionProps> = ({
  companyId,
  reviewsData,
  companyName,
}) => {
  // local copy để cập nhật sau khi gửi review mới
  const [data, setData] = React.useState<CompanyReviewsData>(
    reviewsData ?? emptyData
  );
  const [rating, setRating] = React.useState<number | null>(null);
  const [hoverRating, setHoverRating] = React.useState<number | null>(null);
  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    setData(reviewsData ?? emptyData);
  }, [reviewsData]);

  const { averageRating, totalReviews, ratingDistribution, reviews } = data;

  const dist = [5, 4, 3, 2, 1].map((star) => {
    const count = ratingDistribution[star] ?? 0;
    const pct = totalReviews ? Math.round((count / totalReviews) * 100) : 0;
    return { star, count, pct };
  });

  const effectiveRating = hoverRating ?? rating ?? 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!rating || rating < 1 || rating > 5) {
      toast.warning("Vui lòng chọn số sao (1–5) trước khi gửi đánh giá.");
      return;
    }

    if (!content.trim()) {
      toast.warning("Vui lòng chia sẻ thêm nội dung đánh giá.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = { rating, title: title.trim() || undefined, content };

      // reviewerId sẽ được backend lấy từ current user
      const res = await apiFetch(`/companies/${companyId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Add review failed (${res.status})`);
      }

      const created: CompanyReviewBackend = await res.json();
      console.debug("Created review", created);

      toast.success(
        "Đã gửi đánh giá. Hệ thống sẽ hiển thị sau khi được kiểm duyệt."
      );

      // Refetch toàn bộ reviews để update thống kê + danh sách
      const resList = await apiFetch(`/companies/${companyId}/reviews`, {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      if (!resList.ok) {
        const text = await resList.text();
        throw new Error(text || `Get reviews failed (${resList.status})`);
      }
      const raw: CompanyReviewBackend[] = await resList.json();
      setData(buildReviewsData(raw));

      // Reset form
      setRating(null);
      setHoverRating(null);
      setTitle("");
      setContent("");
    } catch (err: any) {
      const msg = err?.message || "Gửi đánh giá thất bại";
      if (msg === "UNAUTHORIZED") {
        toast.error("Bạn cần đăng nhập để gửi đánh giá.");
      } else {
        toast.error(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Đánh giá từ nhân viên"
          subtitle={`Chia sẻ trải nghiệm làm việc tại ${
            companyName || "công ty"
          }`}
          className="animate-fade-in-up"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Tổng quan rating */}
          <div className="animate-fade-in-up rounded-2xl bg-white p-8 text-center shadow-lg lg:col-span-1">
            <h3 className="mb-4 text-xl font-bold text-gray-900">
              Đánh giá tổng thể
            </h3>
            <div className="mb-4 flex items-center justify-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-7 w-7 transition-colors duration-200",
                      i < Math.round(averageRating)
                        ? "fill-current text-yellow-400"
                        : "text-gray-300"
                    )}
                  />
                ))}
              </div>
              <span className="text-4xl font-bold text-gray-900">
                {averageRating.toFixed(1)}
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Dựa trên <span className="font-semibold">{totalReviews}</span>{" "}
              đánh giá đã được duyệt
            </p>

            {/* Phân bố sao */}
            <div className="mt-8 space-y-2 text-left">
              {dist.map(({ star, count, pct }) => (
                <div
                  key={star}
                  className="flex items-center gap-2"
                >
                  <span className="w-8 text-sm">{star}★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded bg-gray-200">
                    <div
                      className="h-2 bg-indigo-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-sm">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form + danh sách review */}
          <div className="space-y-6 lg:col-span-2">
            {/* Form đánh giá */}
            <div className="animate-fade-in-up rounded-2xl bg-white p-6 shadow-md">
              <div className="mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-indigo-500" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Viết đánh giá của bạn
                </h3>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* chọn sao */}
                <div>
                  <p className="mb-2 text-sm text-gray-700">
                    Mức độ hài lòng chung
                  </p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110 focus:outline-none"
                      >
                        <Star
                          className={cn(
                            "h-8 w-8",
                            star <= effectiveRating
                              ? "fill-current text-yellow-400"
                              : "text-gray-300"
                          )}
                        />
                      </button>
                    ))}
                    {rating && (
                      <span className="ml-3 text-sm text-gray-600">
                        Bạn chọn {rating}/5 sao
                      </span>
                    )}
                  </div>
                </div>

                {/* tiêu đề */}
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Tiêu đề (không bắt buộc)
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="Ví dụ: Môi trường làm việc thân thiện, nhiều cơ hội phát triển..."
                  />
                </div>

                {/* nội dung */}
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Nội dung đánh giá
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={4}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="Chia sẻ ngắn gọn về ưu điểm, điểm cần cải thiện, văn hoá, lương thưởng..."
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <UserCircle2 className="h-4 w-4" />
                    <span>
                      Đánh giá sẽ được kiểm duyệt trước khi hiển thị công khai.
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Đang gửi..." : "Gửi đánh giá"}
                  </button>
                </div>
              </form>
            </div>

            {/* Danh sách review (auto scroll) */}
            <div className="rounded-2xl bg-white p-4 shadow-md">
              {reviews.length > 0 ? (
                <ReviewsAutoScroller
                  reviews={reviews}
                  delay={2600}
                  layout={{ base: 1, sm: 2, lg: 3 }}
                  initialDirection="right"
                />
              ) : (
                <div className="flex items-center justify-center py-8 text-sm text-gray-500">
                  Chưa có đánh giá nào. Hãy là người đầu tiên chia sẻ trải
                  nghiệm của bạn.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
