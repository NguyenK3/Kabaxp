"use client";

import { motion } from "motion/react";
import PressLogoItem from "@/components/clients/molecules/search/PressLogoItem";

const MediaMentionsSection = () => {
  const pressLogos = [
    "/placeholder.svg?height=50&width=150",
    "/placeholder.svg?height=50&width=150",
    "/placeholder.svg?height=50&width=150",
    "/placeholder.svg?height=50&width=150",
    "/placeholder.svg?height=50&width=150",
    "/placeholder.svg?height=50&width=150",
  ];

  return (
    <div className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-text-light mb-12 text-center text-3xl font-bold md:text-4xl"
        >
          Kabaxp in the News
        </motion.h2>

        <div className="flex flex-wrap items-center justify-center gap-8">
          {pressLogos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <PressLogoItem
                src={logo}
                alt={`Press logo ${index + 1}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MediaMentionsSection;
