"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"

interface IntegrationCardProps {
    icon: ReactNode
    title: string
    description: string
    className?: string
    animationDelay?: number
}

const IntegrationCard = ({ icon, title, description, className, animationDelay = 0 }: IntegrationCardProps) =>{
    const cardVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, delay: animationDelay } },
    }

    return (
        <motion.div
            className={`absolute flex flex-col items-center text-center p-4 max-w-[200px] transform -translate-x-1/2 -translate-y-1/2 ${className}`}
            variants={cardVariants}
        >
            <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gray-800 border border-blue-500 shadow-lg shadow-blue-500/40 mb-4">
                {icon}
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
            <p className="text-gray-400 text-sm">{description}</p>
        </motion.div>
    )
}

export default IntegrationCard