import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@heroui/react";
import { CardContent } from "@/components/ui/card";

interface ReviewCardProps {
  review: {
    id: number;
    rating: number;
    title: string;
    content: string;
    createdAt: string;
    reviewer: {
      displayName: string;
      role: string;
    };
  };
  className?: string;
  animationDelay?: string;
}

export const ReviewCard = ({ review, className }: ReviewCardProps) => {
  return (
    <Card
      className={cn(
        "group p-6 transition-shadow duration-300 hover:shadow-xl",
        className
      )}
    >
      <CardContent className="pt-6">
        <div className="mb-4 flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-4 w-4 transition-colors duration-200",
                i < review.rating
                  ? "fill-current text-yellow-400"
                  : "text-gray-300"
              )}
            />
          ))}
        </div>
        <h4 className="mb-2 font-semibold text-gray-900 transition-colors duration-300 group-hover:text-red-600">
          {review.title}
        </h4>
        <p className="mb-4 text-sm italic leading-relaxed text-gray-700">
          "{review.content}"
        </p>
        <div className="text-xs text-gray-500">
          <p className="font-medium">{review.reviewer.displayName}</p>
          <p>{review.reviewer.role}</p>
          <p>{new Date(review.createdAt).toLocaleDateString("vi-VN")}</p>
        </div>
      </CardContent>
    </Card>
  );
};
