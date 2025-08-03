"use client";

import { motion } from "motion/react";

interface FooterDonationProps {
  text: string;
}

const FooterDonation = ({ text }: FooterDonationProps) => {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }, // Add a slight delay
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={footerVariants}
      className="text-center"
    >
      <div className="flex items-center justify-center gap-2 text-gray-600">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200">
          <span className="text-xs">💝</span>
        </div>
        <span>{text}</span>
      </div>
    </motion.div>
  );
};

export default FooterDonation;
