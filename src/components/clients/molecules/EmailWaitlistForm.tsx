"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { motion } from "motion/react"

const EmailWaitlistForm=() =>{
    const formVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } },
    }

    return (
        <motion.div variants={formVariants} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <Input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:ring-blue-500 focus:border-blue-500"
            />
            <Button className="bg-white text-gray-900 hover:bg-gray-200 font-semibold px-6 py-3">Join waitlist</Button>
        </motion.div>
    )
}

export default EmailWaitlistForm