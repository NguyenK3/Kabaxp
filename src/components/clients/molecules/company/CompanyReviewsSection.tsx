import type React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/clients/atoms/company/SectionHeading";
import { ReviewCard } from "@/components/clients/molecules/company/ReviewCard";

interface CompanyReviewsSectionProps {
  reviewsData: {
    averageRating: number;
    totalReviews: number;
    ratingDistribution: { [key: number]: number };
    reviews: Array<React.ComponentProps<typeof ReviewCard>["review"]>;
  };
}

export const CompanyReviewsSection = ({
  reviewsData,
}: CompanyReviewsSectionProps) => {
  const { averageRating, totalReviews, ratingDistribution, reviews } =
    reviewsData;
  const maxRatingCount = Math.max(...Object.values(ratingDistribution));

  return (
    <div className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Đánh giá từ nhân viên"
          subtitle="Những chia sẻ chân thực về trải nghiệm làm việc tại C-Store"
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
              {[5, 4, 3, 2, 1].map((star) => (
                <div
                  key={star}
                  className="flex items-center space-x-2"
                >
                  <span className="text-sm font-medium text-gray-700">
                    {star} sao
                  </span>
                  <div className="h-2.5 w-full rounded-full bg-gray-200">
                    <div
                      className="h-2.5 rounded-full bg-yellow-400 transition-all duration-500 ease-out"
                      style={{
                        width: `${(ratingDistribution[star] / maxRatingCount) * 100 || 0}%`,
                      }}
                    ></div>
                  </div>
                  <span className="w-8 text-right text-sm text-gray-600">
                    {ratingDistribution[star] || 0}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Individual Reviews */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-2">
            {reviews.map((review, index) => (
              <ReviewCard
                key={review.id}
                review={review}
                className="animate-fade-in-up"
                animationDelay={`${index * 100 + 300}ms`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
