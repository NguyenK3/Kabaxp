"use client";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

interface FaqItemProps {
  question: string;
  answer: string;
  index: number;
}

const FaqItem = ({ question, answer, index }: FaqItemProps) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: index * 0.1 },
    },
  };

  return (
    <motion.div variants={itemVariants}>
      <AccordionItem
        value={`item-${index}`}
        className="border-b border-gray-700"
      >
        <AccordionTrigger className="py-4 text-lg font-medium text-white hover:no-underline">
          {question}
        </AccordionTrigger>
        <AccordionContent className="pb-4 text-gray-400">
          {answer}
        </AccordionContent>
      </AccordionItem>
    </motion.div>
  );
};

export default FaqItem;
