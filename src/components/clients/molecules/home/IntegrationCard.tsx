"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface IntegrationCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
  animationDelay?: number;
}

const IntegrationCard = ({
  icon,
  title,
  description,
  className,
  animationDelay = 0,
}: IntegrationCardProps) => {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, delay: animationDelay },
    },
  };

  return (
    <motion.div
      className={`absolute flex max-w-[200px] -translate-x-1/2 -translate-y-1/2 transform flex-col items-center p-4 text-center ${className}`}
      variants={cardVariants}
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl border border-blue-500 bg-gray-800 shadow-lg shadow-blue-500/40">
        {icon}
      </div>
      <h4 className="mb-2 text-lg font-semibold text-white">{title}</h4>
      <p className="text-sm text-gray-400">{description}</p>
    </motion.div>
  );
};

export default IntegrationCard;
