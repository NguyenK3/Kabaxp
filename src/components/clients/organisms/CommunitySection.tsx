"use client";

import {ArrowRight} from "lucide-react";
import {motion} from "motion/react";
import {Button} from "@heroui/react";

const CommunitySection = () => {

    const containerVariants = {
        hidden: {opacity: 0},
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    }

    const itemVariants = {
        hidden: {opacity: 0, y: 20},
        show: {opacity: 1, y: 0, transition: {duration: 0.6}},
    }

    const globeVariants = {
        hidden: {opacity: 0, scale: 0.8},
        show: {opacity: 1, scale: 1, transition: {duration: 1, delay: 0.8}},
    }

    return (
        <motion.div
            className={"relative flex flex-col items-center justify-center py-20 px-4 text-center overflow-hidden bg-white"}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
        >
            <motion.div className="max-w-3xl z-10" variants={containerVariants}>
                <motion.p className="text-lg text-gray-600 mb-2" variants={itemVariants}>Join Our Community</motion.p>
                <motion.h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" variants={itemVariants}>
                    Join an <span className="text-orange-500">Exclusive</span> Job Kabaxp Network
                </motion.h1>
                <motion.p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto" variants={itemVariants}>
                    JJoin our private community to access insider job leads, expert career advice, and valuable
                    resources you won’t find on LinkedIn or any public platform.
                </motion.p>
                <motion.div variants={itemVariants}>
                    <Button className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 ease-in-out group">
                        Join Our Community - It&apos;s Free
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                </motion.div>
            </motion.div>

            {/* Globe and Avatars */}
            <motion.div
                className="relative w-full bg-black max-w-5xl aspect-[2/1] mt-16 md:mt-24 flex items-center justify-center"
                variants={globeVariants}
            >
                <div className={"w-full absolute"}>
                    <div className={"bg-community w-full h-96"}></div>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default CommunitySection;