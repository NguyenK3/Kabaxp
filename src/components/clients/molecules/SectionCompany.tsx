import {Lightbulb, Zap, CheckCircle, CalendarDays, BookOpen} from "lucide-react";
import {motion, useTransform, useSpring, useScroll} from "motion/react"
import FeatureCard from "@/components/clients/molecules/FeatureCard";

const SectionCompany = () => {
    const {scrollY} = useScroll()
    const parallaxY = useTransform(scrollY, [0, 1000], [0, -500])
    const springParallax = useSpring(parallaxY, {stiffness: 100, damping: 30})

    const containerVariants = {
        hidden: {opacity: 0, y: 20},
        visible: {
            opacity: 1,
            y: 0,
            transition: {duration: 0.6, when: "beforeChildren", delayChildren: 0.1}
        }
    };

    const itemVariants = {
        hidden: {opacity: 0, y: 20},
        visible: {opacity: 1, y: 0}
    };

    const featuresValue = [
        {
            icon: Lightbulb,
            title: "Luyện tập phỏng vấn",
            description: "Thực hành với các câu hỏi phỏng vấn thực tế và nhận phản hồi tức thì.",
            delay: 0.1,
            color: "text-yellow-500"
        },
        {
            icon: CheckCircle,
            title: "Theo dõi tiến độ",
            description: "Giám sát sự tiến bộ của bạn và xác định các lĩnh vực cần cải thiện.",
            delay: 0.2,
            color: "text-blue-300"
        },
        {
            icon: CalendarDays,
            title: "Lên lịch phỏng vấn",
            description: "Quản lý lịch trình phỏng vấn của bạn một cách dễ dàng.",
            delay: 0.3,
            color: "text-green-400"
        },
        {
            icon: BookOpen,
            title: "Tài nguyên học tập",
            description: "Truy cập thư viện tài liệu, mẹo và thủ thuật phỏng vấn phong phú.",
            delay: 0.4,
            color: "text-purple-400"
        }
    ]

    return (
        <div className={"w-full relative mt-10 py-10"}>
            {/* Animated Background Particles */}
            <div
                className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
            <motion.div
                className="absolute inset-1 bg-grid-slate-100 dark:bg-grid-slate-800 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"
                style={{y: springParallax}}
            />

            <div className="relative max-w-7xl mx-auto text-center">
                <motion.div
                    className="mt-10 inline-flex items-center gap-2 px-4 py-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-full border border-slate-200 dark:border-slate-700 mb-8"
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 1}}
                >
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                        }}
                    >
                        <Zap className="h-4 w-4 text-yellow-500"/>
                    </motion.div>
                    <span
                        className="text-sm font-medium italic text-shadow-md text-pink-500">Thiết kế đẳng cấp thế giới</span>
                </motion.div>
            </div>

            <div className={"w-full relative text-center px-20 z-30"}>
                {/*Features Section*/}
                <div className="px-4 z-10">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once: true}}
                        className="text-center mb-12"
                    >
                        <motion.h2
                            variants={itemVariants}
                            className="text-5xl text-shadow-md py-4 font-bold tracking-tight bg-gradient-to-tr from-yellow-500 via-orange-300 to-indigo-600 bg-clip-text text-transparent"
                        >
                            Các tính năng giúp bạn thành công
                        </motion.h2>
                        <motion.p
                            variants={itemVariants}
                            className="mt-4 text-md text-gray-600 dark:text-gray-400 font-semibold italic">
                            Chúng tôi cung cấp mọi thứ bạn cần để tự tin đối mặt với bất kỳ buổi phỏng vấn nào.
                        </motion.p>
                    </motion.div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuresValue.map((feature, index) => (
                            <FeatureCard
                                key={index}
                                icon={feature.icon}
                                color={feature.color}
                                title={feature.title}
                                description={feature.description}
                                delay={feature.delay}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Enhanced Floating Elements */}
            <div
                className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full opacity-20 animate-float"></div>
            <div
                className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full opacity-20 animate-float animation-delay-1000"></div>
            <div
                className="absolute bottom-20 left-20 w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full opacity-20 animate-float animation-delay-2000"></div>
            <div
                className="absolute top-1/2 right-10 w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-20 animate-spin-slow"></div>
            <div
                className="absolute bottom-1/3 right-1/3 w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 animate-pulse-slow"></div>
            <div
                className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full opacity-20 animate-float"></div>
            <div
                className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full opacity-20 animate-float animation-delay-1000"></div>
            <div
                className="absolute bottom-20 left-20 w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full opacity-20 animate-float animation-delay-2000"></div>
            <div
                className="absolute top-1/2 right-10 w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-20 animate-spin-slow"></div>
            <div
                className="absolute bottom-1/3 right-1/3 w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 animate-pulse-slow"></div>

        </div>
    )
}

export default SectionCompany