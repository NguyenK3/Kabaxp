import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
  color: string;
}

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  delay = 0,
  color,
}: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, delay: delay }}
      className="w-full"
    >
      <Card className="flex h-full flex-col items-center p-6 text-center shadow-lg transition-shadow duration-300 hover:shadow-xl">
        <CardHeader className={"relative w-full place-items-center"}>
          <Icon
            size={50}
            className={`text-shadow-md text-shadow-amber-200 mb-4 ${color}`}
          />
          <CardTitle className="text-shadow-md text-xl font-bold">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          {/* Allow content to grow */}
          <p className="text-shadow-md text-sm italic text-pink-500">
            {description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default FeatureCard;
