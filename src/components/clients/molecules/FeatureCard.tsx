import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import type { LucideIcon } from "lucide-react"
import {motion} from "motion/react";

interface FeatureCardProps {
    icon: LucideIcon
    title: string
    description: string
    delay?: number
    color: string
}

const FeatureCard = ({icon: Icon, title, description, delay = 0, color}: FeatureCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: delay }}
            className="w-full"
        >
            <Card className="flex flex-col items-center text-center p-6 h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className={"w-full relative place-items-center"}>
                    <Icon size={50} className={`mb-4 text-shadow-md text-shadow-amber-200 ${color}`} />
                    <CardTitle className="text-xl font-bold text-shadow-md">{title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    {/* Allow content to grow */}
                    <p className="text-sm text-shadow-md italic text-pink-500">{description}</p>
                </CardContent>
            </Card>
        </motion.div>
    )
}

export default FeatureCard