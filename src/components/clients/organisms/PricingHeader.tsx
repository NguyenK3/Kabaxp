"use client"

import { motion } from "motion/react"
import InfoBadge from "@/components/clients/atoms/InfoBadge";

interface PricingHeaderProps {
    title: string
    subtitle: string
    infoText: string
}

const PricingHeader = ({ title, subtitle, infoText }: PricingHeaderProps)=> {
    const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    }

    return (
        <div className="text-center mb-12">
            <motion.div initial="hidden" animate="visible" variants={textVariants}>
                <InfoBadge text={infoText} />
            </motion.div>
            <motion.h1
                initial="hidden"
                animate="visible"
                variants={textVariants}
                className="text-5xl font-bold text-gray-900 mb-4"
            >
                {title}
            </motion.h1>
            <motion.p initial="hidden" animate="visible" variants={textVariants} className="text-xl text-gray-600 mb-8">
                {subtitle}
            </motion.p>
        </div>
    )
}

export default PricingHeader