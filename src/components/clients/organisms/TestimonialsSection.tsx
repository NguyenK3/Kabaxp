"use client"

import {motion} from "framer-motion"
import TestimonialBadge from "@/components/clients/atoms/TestimonialBadge";
import TestimonialCard from "@/components/clients/molecules/TestimonialCard";

export function TestimonialsSection() {
    const testimonials = [
        {
            quote:
                "Với các tính năng hỗ trợ mạnh mẽ và khả năng tự động hóa, chúng tôi đã có thể cung cấp hỗ trợ nhanh hơn và cá nhân hóa hơn cho khách hàng của mình.",
            author: "Emily Johnson",
            title: "Business Manager",
            companyLogo: "/placeholder.svg?height=24&width=80",
        },
        {
            quote:
                "Các công cụ quản lý dự án mạnh mẽ, các tính năng giao tiếp tích hợp và bảng điều khiển tùy chỉnh đã giúp việc cộng tác trở nên dễ dàng.",
            author: "John Smith",
            title: "Product Manager",
            companyLogo: "/placeholder.svg?height=24&width=80",
        },
        {
            quote:
                "Các công cụ phản hồi và phân tích cũng đã giúp chúng tôi có được những hiểu biết có giá trị và liên tục cải thiện dịch vụ của mình. Giống như có văn phòng ảo của riêng chúng tôi!",
            author: "David Brown",
            title: "Business Owner",
            companyLogo: "/placeholder.svg?height=24&width=80",
        },
    ]

    const sectionVariants = {
        hidden: {opacity: 0, y: 50},
        visible: {opacity: 1, y: 0, transition: {duration: 0.8}},
    }

    const textVariants = {
        hidden: {opacity: 0, y: 20},
        visible: {opacity: 1, y: 0, transition: {duration: 0.5, delay: 0.2}},
    }

    const duplicated = Array.from({length: 6}, () => testimonials).flat();

    return (
        <div className={"w-full"}>
            <motion.div
                whileInView="visible"
                viewport={{once: true, amount: 0.5}}
                variants={sectionVariants}
                initial="hidden"
                whileHover="hover"
                // animate="visible"
                transition={{duration: 0.5}}
                className="bg-gray-950 py-20 text-white"
            >
                <div className="max-w-7xl mx-auto text-center mb-12">
                    <motion.div
                        variants={textVariants}
                    >
                        <TestimonialBadge text="ĐÁNH GIÁ"/>
                    </motion.div>
                    <motion.h2
                        variants={textVariants}
                        className="text-5xl font-bold mb-4 mt-4"
                    >
                        Mọi người đang nói gì
                    </motion.h2>
                    <motion.p
                        variants={textVariants}
                        className="text-xl text-gray-400 text-wrap w-2/3 mx-auto mt-10"
                    >
                        Khách hàng của chúng tôi tiếp tục là cốt lõi của doanh nghiệp và phản hồi của họ minh họa rõ
                        ràng sự
                        thành
                        công trong nỗ lực của chúng tôi.
                    </motion.p>
                </div>

                <div
                    className={"mt-16 container mask-ellipse mask-x-from-80% mask-x-to-transparent mask-y-from-85% mask-y-to-transparent mx-auto shadow-md justify-center items-center"}>
                    <div className={"contain-content px-6 w-max overflow-x-hidden container"}>
                        <motion.div
                            className={"flex flex-nowrap justify-center items-center gap-8"}
                            initial={{x: 0}}
                            whileInView="visible"
                            viewport={{once: true, amount: 0.5}}
                            animate={{
                                x: ['0%', '50%', '0%']
                            }}
                            transition={{
                                repeat: Infinity,
                                repeatType: 'loop',
                                duration: 20,
                                type: 'tween',
                                ease: 'easeInOut',
                                repeatDelay: 2,
                            }}
                        >
                            {duplicated.map((testimonial, index) => (
                                <TestimonialCard
                                    key={index}
                                    quote={testimonial.quote}
                                    author={testimonial.author}
                                    title={testimonial.title}
                                    companyLogo={testimonial.companyLogo}
                                    index={index}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default TestimonialsSection