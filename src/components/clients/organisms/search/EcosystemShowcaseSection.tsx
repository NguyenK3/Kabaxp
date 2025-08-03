"use client";

import { motion } from "motion/react";
import EcosystemProductCard from "@/components/clients/molecules/search/EcosystemProductCard";

const EcosystemShowcaseSection = () => {
  const products = [
    {
      name: "Kabaxp.com",
      description: "Smart recruitment technology platform Kabaxp.com",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "HappyTime.ai",
      description: "Employee experience and management platform HappyTime.ai",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "TestCenter.ai",
      description:
        "Employee assessment and skill evaluation platform TestCenter.ai",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "SHiring.ai",
      description:
        "High-performance recruitment management solution SHiring.ai",
      image: "/placeholder.svg?height=100&width=100",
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
          className="text-text-light mb-12 text-center text-3xl font-bold md:text-4xl"
        >
          Kabaxp HR Tech Ecosystem: 4 Key Products
        </motion.h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <EcosystemProductCard
                name={product.name}
                description={product.description}
                image={product.image}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EcosystemShowcaseSection;
