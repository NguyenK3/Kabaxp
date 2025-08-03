"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

const EmailWaitlistForm = () => {
  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } },
  };

  return (
    <motion.div
      variants={formVariants}
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
    >
      <Input
        type="email"
        placeholder="your@email.com"
        className="flex-1 border-gray-700 bg-gray-800 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
      />
      <Button className="bg-white px-6 py-3 font-semibold text-gray-900 hover:bg-gray-200">
        Join waitlist
      </Button>
    </motion.div>
  );
};

export default EmailWaitlistForm;
