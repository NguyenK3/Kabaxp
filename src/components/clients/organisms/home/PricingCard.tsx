"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Crown } from "lucide-react";
import { motion } from "motion/react";
import FeatureItem from "@/components/clients/atoms/home/FeatureItem";

interface PricingCardProps {
  name: string;
  price: number;
  isYearly: boolean;
  features: string[];
  description: string;
  isPopular?: boolean;
  buttonVariant: "default" | "outline";
}

const PricingCard = ({
  name,
  price,
  isYearly,
  features,
  description,
  isPopular = false,
  buttonVariant,
}: PricingCardProps) => {
  const descriptionVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.2 } },
  };

  return (
    <Card
      className={`relative bg-white shadow-lg transition-shadow hover:shadow-xl ${
        isPopular ? "ring-2 ring-purple-500" : ""
      }`}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform">
          <Badge className="rounded-full bg-purple-500 px-4 py-1 text-white">
            <Crown className="mr-1 h-4 w-4" />
            Popular
          </Badge>
        </div>
      )}

      <CardHeader className="pb-4 text-center">
        <h3 className="mb-4 text-xl font-semibold text-gray-900">{name}</h3>

        <div className="mb-6">
          <motion.span
            key={price} // Key changes when price changes, triggering animation
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="text-4xl font-bold text-gray-900"
          >
            ${price}
          </motion.span>
          <span className="ml-1 text-gray-600">user/month</span>
        </div>

        <Button
          variant={buttonVariant}
          className={`w-full py-3 ${
            isPopular
              ? "bg-gray-900 text-white hover:bg-gray-800"
              : "bg-gray-100 text-gray-900 hover:bg-gray-200"
          }`}
        >
          <Crown className="mr-2 h-4 w-4" />
          Bắt Đầu Tìm Việc
        </Button>
      </CardHeader>

      <CardContent>
        {/* Dotted line above description */}
        <div className="mb-4 border-t border-dashed border-gray-200 pt-4" />
        <motion.p
          initial="hidden"
          animate="visible"
          variants={descriptionVariants}
          className="mb-4 font-medium text-gray-900"
        >
          {description}
        </motion.p>

        <ul className="space-y-3">
          {features.map((feature, index) => (
            <FeatureItem
              key={index}
              text={feature}
            />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default PricingCard;
