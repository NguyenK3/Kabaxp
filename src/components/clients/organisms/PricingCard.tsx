"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Crown } from "lucide-react"
import { motion } from "motion/react"
import FeatureItem from "@/components/clients/atoms/FeatureItem";

interface PricingCardProps {
    name: string
    price: number
    isYearly: boolean
    features: string[]
    description: string
    isPopular?: boolean
    buttonVariant: "default" | "outline"
}

const PricingCard = ({
                                name,
                                price,
                                isYearly,
                                features,
                                description,
                                isPopular = false,
                                buttonVariant,
                            }: PricingCardProps) =>{
    const descriptionVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.2 } },
    }

    return (
        <Card
            className={`relative bg-white shadow-lg hover:shadow-xl transition-shadow ${
                isPopular ? "ring-2 ring-purple-500" : ""
            }`}
        >
            {isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-purple-500 text-white px-4 py-1 rounded-full">
                        <Crown className="w-4 h-4 mr-1" />
                        Popular
                    </Badge>
                </div>
            )}

            <CardHeader className="text-center pb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{name}</h3>

                <div className="mb-6">
                    <motion.span
                        key={price} // Key changes when price changes, triggering animation
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="text-4xl font-bold text-gray-900"
                    >
                        ${price}
                    </motion.span>
                    <span className="text-gray-600 ml-1">user/month</span>
                </div>

                <Button
                    variant={buttonVariant}
                    className={`w-full py-3 ${
                        isPopular ? "bg-gray-900 hover:bg-gray-800 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                    }`}
                >
                    <Crown className="w-4 h-4 mr-2" />
                    Bắt Đầu Tìm Việc
                </Button>
            </CardHeader>

            <CardContent>
                {/* Dotted line above description */}
                <div className="border-t border-dashed border-gray-200 pt-4 mb-4" />
                <motion.p
                    initial="hidden"
                    animate="visible"
                    variants={descriptionVariants}
                    className="text-gray-900 font-medium mb-4"
                >
                    {description}
                </motion.p>

                <ul className="space-y-3">
                    {features.map((feature, index) => (
                        <FeatureItem key={index} text={feature} />
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}

export default PricingCard