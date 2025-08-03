"use client";

import { motion } from "motion/react";
import ImpactStatItem from "@/components/clients/molecules/search/ImpactStatItem";
import { Image } from "@heroui/react";

const ImpactNumbersSection = () => {
  const stats = [
    {
      value: "540,000+",
      description: "Reputable Recruiters",
      details: "Recruiters from all industries, verified by Kabaxp.",
      icon: "/placeholder.svg?height=80&width=80",
    },
    {
      value: "200,000+",
      description: "Leading Companies",
      details:
        "Trusted by top companies like Samsung, Viettel, Vingroup, FPT, Techcombank...",
      icon: "/placeholder.svg?height=80&width=80",
    },
    {
      value: "2,000,000+",
      description: "Jobs Connected",
      details:
        "Kabaxp connects thousands of candidates with attractive job opportunities.",
      icon: "/placeholder.svg?height=80&width=80",
    },
    {
      value: "1,200,000+",
      description: "App Downloads",
      details:
        "Millions of candidates use the Kabaxp app, with 60% having 3+ years of experience.",
      icon: "/placeholder.svg?height=80&width=80",
    },
  ];

  return (
    <div className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-text-light mb-8 text-center text-3xl font-bold md:text-4xl"
        >
          Impressive Numbers
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-muted mx-auto mb-12 max-w-4xl text-center"
        >
          Kabaxp is a leading HR Tech company in Vietnam. With technology as its
          core, especially AI, Kabaxp&apos;s mission is to transform the
          recruitment market for greater efficiency. Through technology, we
          create a platform that allows employees to build CVs, develop personal
          skills, build professional images, and access suitable job
          opportunities.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-text-muted mx-auto mb-12 max-w-4xl text-center"
        >
          With over 9 million users and 200,000+ trusted businesses, Kabaxp
          strives to be a valuable bridge connecting the right people at the
          right time, in the right direction. Kabaxp through technological
          solutions empowers candidates and recruiters, fostering long-term
          partnerships and sustainable business growth.
        </motion.p>

        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ImpactStatItem
                value={stat.value}
                description={stat.description}
                details={stat.details}
                icon={stat.icon}
              />
            </motion.div>
          ))}
          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 transform lg:block">
            <Image
              src="/placeholder.svg?height=150&width=150"
              // alt="Kabaxp stylized logo"
              width={150}
              height={150}
              className="h-36 w-36 object-contain opacity-10"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactNumbersSection;
