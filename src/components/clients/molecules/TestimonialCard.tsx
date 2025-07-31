"use client"

import {Card, CardContent} from "@/components/ui/card"
import Image from "next/image"
import {motion} from "motion/react"
import client from "@/assets/reviews/client.png"

interface TestimonialCardProps {
    quote: string
    author: string
    title: string
    companyLogo: string // URL to placeholder image
    index: number
}

const TestimonialCard = ({quote, author, title, companyLogo, index}: TestimonialCardProps) => {
    const cardVariants = {
        hidden: {opacity: 0, y: 20, scale: 0.9},
        visible: {opacity: 1, y: 0, scale: 1, transition: {duration: 0.6, delay: index * 0.15}},
    }

    return (
        <motion.div
            variants={cardVariants}
            initial={"visible"}
            whileInView="visible"
            viewport={{once: true, amount: 0.5}}
            animate={{
                x: ['-20%', '50%', '-20%']
            }}
            transition={{
                repeat: Infinity,
                repeatType: 'loop',
                duration: 2000,
                type: 'tween',
                ease: 'easeInOut',
                repeatDelay: 2,
            }}
            className={""}
        >
            <Card className="bg-gray-800 border-gray-700 h-full text-white justify-between">
                <CardContent className="h-full flex flex-col justify-between">
                    <p className="text-gray-300 mb-4 text-base leading-relaxed w-75">{quote}</p>
                    <div className="flex items-center justify-between">
                        <div className="items-center gap-3">
                            <Image
                                src={client.src}
                                alt={`${author}'s avatar`}
                                width={40}
                                height={40}
                                className="rounded-full"
                            />
                            <div>
                                <p className="font-semibold text-white">{author}</p>
                                <p className="text-sm text-gray-400">{title}</p>
                            </div>
                        </div>
                        <Image
                            src={companyLogo || "/placeholder.svg"}
                            alt="Company Logo"
                            width={80}
                            height={24}
                            className="object-contain"
                        />
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

export default TestimonialCard