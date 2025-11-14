import type React from "react";
import { cn } from "@/lib/utils";
import { Card } from "@heroui/react";
import { CardContent } from "@/components/ui/card";

interface ValuePropCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  iconBgColor: string;
  iconColor: string;
  className?: string;
  animationDelay?: string;
}

export function ValuePropCard({
  icon: Icon,
  title,
  description,
  iconBgColor,
  iconColor,
  className,
}: ValuePropCardProps) {
  return (
    <Card
      className={cn(
        "group p-8 text-center transition-shadow duration-300 hover:shadow-xl",
        className
      )}
    >
      <CardContent className="pt-6">
        <div
          className={cn(
            "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110",
            iconBgColor
          )}
        >
          <Icon className={cn("h-8 w-8", iconColor)} />
        </div>
        <h3 className="mb-4 text-xl font-semibold text-gray-900 transition-colors duration-300 group-hover:text-red-600">
          {title}
        </h3>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
}
