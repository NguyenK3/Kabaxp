"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@heroui/react";

const CommunitySection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const globeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { duration: 1, delay: 0.8 } },
  };

  return (
    <motion.div
      className={
        "relative flex flex-col items-center justify-center overflow-hidden bg-white px-4 py-20 text-center"
      }
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        className="z-10 max-w-3xl"
        variants={containerVariants}
      >
        <motion.p
          className="mb-2 text-lg text-gray-600"
          variants={itemVariants}
        >
          Join Our Community
        </motion.p>
        <motion.h1
          className="mb-6 text-5xl font-bold leading-tight md:text-6xl"
          variants={itemVariants}
        >
          Join an <span className="text-orange-500">Exclusive</span> Job Kabaxp
          Network
        </motion.h1>
        <motion.p
          className="mx-auto mb-8 max-w-2xl text-lg text-gray-500"
          variants={itemVariants}
        >
          JJoin our private community to access insider job leads, expert career
          advice, and valuable resources you won’t find on LinkedIn or any
          public platform.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Button className="group rounded-full bg-orange-500 px-8 py-6 text-lg text-white shadow-lg transition-all duration-300 ease-in-out hover:bg-orange-600">
            Join Our Community - It&apos;s Free
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Globe and Avatars */}
      <motion.div
        className="relative mt-16 flex aspect-[2/1] w-full max-w-5xl items-center justify-center bg-black md:mt-24"
        variants={globeVariants}
      >
        <div className={"absolute w-full"}>
          <div className={"bg-community h-96 w-full"}></div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CommunitySection;
