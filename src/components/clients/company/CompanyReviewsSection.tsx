import type React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/clients/company/SectionHeading";
import { ReviewCard } from "@/components/clients/company/ReviewCard";
import {
  CompanyReviewsData,
  CompanyReviewUI,
} from "@/components/clients/company/company";
import ReviewsAutoScroller from "@/components/clients/company/ReviewsAutoScroller";

interface CompanyReviewsSectionProps {
  reviewsData: CompanyReviewsData;
  companyName: string | undefined;
}

export const CompanyReviewsSection = ({
  reviewsData,
  companyName,
}: CompanyReviewsSectionProps) => {
  const { averageRating, totalReviews, ratingDistribution, reviews } =
    reviewsData;
  const maxRatingCount = Math.max(...Object.values(ratingDistribution));
  // Tính % phân bố (nếu cần vẽ thanh %)
  const dist = [5, 4, 3, 2, 1].map((star) => {
    const count = ratingDistribution[star] ?? 0;
    const pct = totalReviews ? Math.round((count / totalReviews) * 100) : 0;
    return { star, count, pct };
  });

  return (
    <div className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Đánh giá từ nhân viên"
          subtitle={`Những chia sẻ chân thực về trải nghiệm làm việc tại ${companyName || "công ty"}`}
          className="animate-fade-in-up"
        />

        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Overall Rating Summary */}
          <div className="animate-fade-in-up rounded-lg bg-white p-8 text-center shadow-lg delay-200 lg:col-span-1">
            <h3 className="mb-4 text-xl font-bold text-gray-900">
              Đánh giá tổng thể
            </h3>
            <div className="mb-4 flex items-center justify-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-8 w-8 transition-colors duration-200",
                      i < Math.floor(averageRating)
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
            <p className="text-lg text-gray-600">
              Dựa trên {totalReviews} đánh giá
            </p>

            {/* Rating Distribution Bars */}
            <div className="mt-8 space-y-2">
              {dist.map(({ star, count, pct }) => (
                <div
                  key={star}
                  className="flex items-center gap-2"
                >
                  <span className="w-8 text-sm">{star}★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded bg-gray-200">
                    <div
                      className="h-2 bg-gray-800"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-sm">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Individual Reviews */}
          <div className="mx-5 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-2">
            <div className="relative w-full">
              {" "}
              {/* optional wrapper */}
              <ReviewsAutoScroller
                reviews={reviewsData.reviews}
                delay={2600}
                layout={{ base: 1, sm: 2, lg: 3 }}
                initialDirection="right"
              />
            </div>

            {reviews.length === 0 && (
              <div className="text-sm text-gray-500">Chưa có đánh giá nào.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
