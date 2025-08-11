import type React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/clients/atoms/company/AnimatedNumber";

interface CompanyStatCardProps {
  icon: React.ElementType;
  value: number | string;
  label: string;
  iconBgColor: string;
  iconColor: string;
  className?: string;
  animationDelay?: string;
}

export const CompanyStatCard = ({
  icon: Icon,
  value,
  label,
  iconBgColor,
  iconColor,
  className,
}: CompanyStatCardProps) => {
  return (
    <Card
      className={cn(
        "border-0 text-center shadow-lg transition-shadow duration-300 hover:shadow-xl",
        className
      )}
    >
      <CardContent className="pb-6 pt-8">
        <div
          className={`mx-auto mb-4 h-16 w-16 rounded-full ${iconBgColor} flex items-center justify-center`}
        >
          <Icon className={`h-8 w-8 ${iconColor}`} />
        </div>
        <div className="mb-2 text-3xl font-bold text-gray-900">
          {typeof value === "number" ? <AnimatedNumber value={value} /> : value}
        </div>
        <p className="text-gray-600">{label}</p>
      </CardContent>
    </Card>
  );
};
