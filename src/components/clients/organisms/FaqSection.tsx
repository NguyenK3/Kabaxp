"use client"

import { Accordion } from "@/components/ui/accordion"
import { motion } from "motion/react"
import FaqBadge from "@/components/clients/atoms/FaqBadge";
import FaqItem from "@/components/clients/molecules/FaqItem";

const FaqSection = () =>{
    const faqs = [
        {
            question: "Dữ liệu của tôi có an toàn với nền tảng của bạn không?",
            answer:
                "Chúng tôi sử dụng các giao thức mã hóa để bảo vệ truyền dữ liệu, thường xuyên giám sát các lỗ hổng bảo mật và triển khai các biện pháp bảo mật tiêu chuẩn ngành. Hãy yên tâm, dữ liệu của bạn được an toàn.",
        },
        {
            question: "Bạn cung cấp loại hỗ trợ khách hàng nào?",
            answer:
                "Chúng tôi tự hào cung cấp hỗ trợ khách hàng xuất sắc. Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ bạn với bất kỳ câu hỏi hoặc vấn đề nào bạn có thể gặp phải. Chúng tôi cung cấp nhiều kênh hỗ trợ khác nhau, bao gồm email, trò chuyện trực tiếp và hỗ trợ qua điện thoại.",
        },
        {
            question: "Cơ chế định giá cho giải pháp SaaS của bạn hoạt động như thế nào?",
            answer:
                "Cấu trúc định giá của chúng tôi dựa trên mô hình đăng ký. Chúng tôi cung cấp các gói định giá khác nhau phục vụ cho các cấp độ người dùng, bộ tính năng và giới hạn sử dụng khác nhau. Bạn có thể chọn gói phù hợp nhất với nhu cầu của mình và chúng tôi cung cấp thông tin định giá minh bạch trên trang web của chúng tôi.",
        },
        {
            question: "Làm thế nào để tôi bắt đầu?",
            answer:
                "Để bắt đầu, bạn chỉ cần đăng ký một tài khoản trên trang web của chúng tôi. Sau khi đăng ký, bạn có thể chọn gói phù hợp với nhu cầu của mình và bắt đầu sử dụng nền tảng ngay lập tức. Chúng tôi cũng cung cấp hướng dẫn chi tiết và hỗ trợ để giúp bạn trong quá trình này.",
        },
    ]

    const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    }

    const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } },
    }

    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{once: true, amount: 0.5}}
            // animate="visible"
            variants={sectionVariants}
            className="bg-gray-950 py-20 px-4 text-white"
        >
            <div className="max-w-4xl mx-auto text-center mb-12">
                <motion.div variants={textVariants}>
                    <FaqBadge text="FAQ" />
                </motion.div>
                <motion.h2 variants={textVariants} className="text-5xl font-bold mb-4 mt-4">
                    Một số điều bạn có thể muốn biết
                </motion.h2>
                <motion.p variants={textVariants} className="text-xl text-gray-400">
                    Chúng tôi đã trả lời các câu hỏi để bạn không cần phải hỏi.
                </motion.p>
            </div>

            <Accordion type="single" collapsible className="max-w-3xl mx-auto w-full">
                {faqs.map((faq, index) => (
                    <FaqItem key={index} question={faq.question} answer={faq.answer} index={index} />
                ))}
            </Accordion>
        </motion.section>
    )
}

export default FaqSection