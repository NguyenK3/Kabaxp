"use client"

import { useState } from "react"
import { motion } from "motion/react"
import PricingHeader from "@/components/clients/organisms/PricingHeader";
import PricingToggle from "@/components/clients/molecules/PricingToggle";
import PricingCard from "@/components/clients/organisms/PricingCard";
import FooterDonation from "@/components/clients/atoms/FooterDonation";

const PricingPage=() =>{
    const [isYearly, setIsYearly] = useState(false)

    const plans = [
        {
            name: "Gói Cơ Bản",
            monthlyPrice: 12,
            yearlyPrice: 10,
            features: [
                "Truy cập không giới hạn tin tuyển dụng",
                "Hỗ trợ ứng tuyển chuyên nghiệp",
                "Tư vấn CV và phỏng vấn",
                "Công cụ theo dõi hồ sơ",
            ],
            description: "Mọi thứ trong gói Cơ Bản",
            buttonVariant: "outline" as const,
        },
        {
            name: "Gói Nâng Cao",
            monthlyPrice: 17,
            yearlyPrice: 14,
            features: [
                "Kết nối với nhà tuyển dụng hàng đầu",
                "Phân tích thị trường việc làm chuyên sâu",
                "Theo dõi hiệu suất ứng tuyển",
                "Bảo mật thông tin ứng viên cao cấp",
                "Giải pháp tìm việc cá nhân hóa",
            ],
            description: "Mọi thứ trong gói Nâng Cao",
            isPopular: true,
            buttonVariant: "default" as const,
        },
        {
            name: "Gói Doanh Nghiệp",
            monthlyPrice: 97,
            yearlyPrice: 78,
            features: [
                "Báo cáo và bảng điều khiển tùy chỉnh",
                "Ưu tiên hiển thị hồ sơ",
                "Bảo mật cấp doanh nghiệp",
                "Giải pháp tuyển dụng tùy chỉnh",
                "Tích hợp hệ thống HR",
                "Quản lý tài khoản chuyên biệt",
            ],
            description: "Quản lý tài khoản chuyên biệt",
            buttonVariant: "outline" as const,
        },
    ]

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                staggerChildren: 0.75, // Delay between children animations
                transition: {duration: 2, when: "beforeChildren", delayChildren: 0.5}
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    }

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }} // amount can be adjusted
            variants={containerVariants}
            className="min-h-screen bg-gray-50 py-16 px-4"
        >
            <div className="max-w-7xl mx-auto">
                <motion.div variants={itemVariants}>
                    <PricingHeader
                        title="Các Gói Tìm Việc Linh Hoạt"
                        subtitle="Chọn gói phù hợp với mục tiêu và nhu cầu tìm việc của bạn"
                        infoText="Tìm việc hiệu quả, không phí ẩn"
                    />
                </motion.div>

                <motion.div variants={itemVariants} className="text-center mb-12">
                    <PricingToggle isYearly={isYearly} setIsYearly={setIsYearly} />
                </motion.div>

                <motion.div variants={containerVariants} className="grid md:grid-cols-3 gap-8 mb-16">
                    {plans.map((plan, index) => (
                        <motion.div key={plan.name} variants={itemVariants}>
                            <PricingCard
                                name={plan.name}
                                price={isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                                isYearly={isYearly}
                                features={plan.features}
                                description={plan.description}
                                isPopular={plan.isPopular}
                                buttonVariant={plan.buttonVariant}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div variants={itemVariants}>
                    <FooterDonation text="Chúng tôi đóng góp 2% phí thành viên cho các chương trình hỗ trợ việc làm cộng đồng" />
                </motion.div>
            </div>
        </motion.div>
    )
}

export default PricingPage