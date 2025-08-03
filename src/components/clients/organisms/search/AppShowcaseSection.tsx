"use client";

import { motion } from "motion/react";
import { Image } from "@heroui/react";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import AppDownloadLinks from "@/components/clients/molecules/search/AppDownloadLinks";

const AppShowcaseSection = () => {
  return (
    <div className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center md:justify-start"
          >
            <Image
              src="/placeholder.svg?height=400&width=600"
              // alt="Kabaxp App on mobile phones"
              width={600}
              height={400}
              className="h-auto w-full max-w-md rounded-xl object-contain shadow-md"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-text-light text-center md:text-left"
          >
            <TextDisplay
              as="h2"
              className="mb-4 text-3xl font-bold md:text-4xl"
            >
              Build Your Career with the Kabaxp App
            </TextDisplay>
            <TextDisplay
              as="p"
              className="text-text-muted mb-6 text-lg"
            >
              &quot;All-in-one&quot;
              <br />
              Experience CV creation, job searching, application, and more - all
              in one powerful app. Start today!
            </TextDisplay>
            <AppDownloadLinks
              qrCodeSrc="/placeholder.svg?height=120&width=120"
              appStoreSrc="/placeholder.svg?height=50&width=150"
              googlePlaySrc="/placeholder.svg?height=50&width=150"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcaseSection;
