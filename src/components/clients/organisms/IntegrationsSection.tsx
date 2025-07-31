"use client"

import {motion} from "motion/react"
import IntegrationCard from "@/components/clients/molecules/IntegrationCard";

interface IntegrationData {
    pathEnd: string; // tọa độ "x,y" như "80,20"
}

const IntegrationsSection = () => {
    const integrationsData = [
        {
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 text-blue-400"
                >
                    <path
                        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
                    <path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
                    <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
                    <path d="M12 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
                </svg>
            ), // Placeholder for OpenAI
            title: "Mô hình GPT",
            description: "Mô hình GPT để tạo nội dung và xây dựng các trợ lý thông minh.",
            className: "top-[25%] left-[25%]", // Adjusted position for center
            pathEnd: "25 25", // SVG coordinate for center
        },
        {
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 text-blue-400"
                >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="12" y1="3" x2="12" y2="21"></line>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                </svg>
            ), // Placeholder for Notion (simple N)
            title: "Notion",
            description: "Tóm tắt công việc và tổ chức thông tin bằng trợ lý AI mạnh mẽ của Notion.",
            className: "top-[25%] left-[75%]", // Adjusted position for center
            pathEnd: "75 25", // SVG coordinate for center
        },
        {
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 text-blue-400"
                >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                </svg>
            ), // Placeholder for LinkedIn
            title: "LinkedIn",
            description: "Kết nối với LinkedIn và hàng chục công cụ khác trong đó.",
            className: "top-[75%] left-[25%]", // Adjusted position for center
            pathEnd: "25 75", // SVG coordinate for center
        },
        {
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 text-blue-400"
                >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
            ), // Placeholder for X (Twitter)
            title: "Twitter/X",
            description: "Kết nối với Twitter và hàng chục công cụ khác mà không cần code.",
            className: "top-[75%] left-[75%]", // Adjusted position for center
            pathEnd: "75 75", // SVG coordinate for center
        },
    ]

    const sectionVariants = {
        hidden: {opacity: 0},
        visible: {opacity: 1, transition: {staggerChildren: 0.2}},
    }

    const itemVariants = {
        hidden: {opacity: 0, y: 20},
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1.5,
                // repeat: Number.POSITIVE_INFINITY,
                delayChildren: 0.5,
                staggerChildren: 0.2,
                when: "beforeChildren"
            }
        },
    }

    const lineVariants = {
        animate: (i: number) => ({
            x: [0, (i % 2 === 0 ? (i === 0 ? 50 : -50) : 0)],
            y: [0, (i % 2 === 1 ? (i === 1 ? 50 : -50) : 0)],
            pathLength: [0, 1],
            opacity: [0, 0.5, 0],
            scale: [0.2, 1, 0.2],
            transition: {delay: i * 0.3, duration: 1.2, repeat: Infinity}
        })
    };

    const centralIconVariants = {
        animate: {
            scale: [1, 1.1, 1],
            boxShadow: [
                '0 0 0 rgba(0,0,0,0)',
                '0 0 20px rgba(96,165,250,0.7)',
                '0 0 0 rgba(0,0,0,0)'
            ],
            transition: {duration: 3, repeat: Infinity}
        }
    };


    return (
        <motion.div
            initial="hidden"
            // animate="visible"
            whileInView="visible"
            viewport={{once: true, amount: 0.2}} // amount can be adjusted
            variants={sectionVariants}
            className="relative bg-integration text-white py-20 overflow-hidden"
        >
            <div className="absolute inset-0 bg-black/70"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.div
                    variants={itemVariants}
                    className="text-center mb-12">
                  <span
                      className="inline-block italic px-4 py-1 rounded-full bg-purple-600 text-white text-xs font-semibold mb-4">
                    TÍCH HỢP
                  </span>
                    <h2 className="text-5xl font-bold mb-4">Tích Hợp Liền Mạch</h2>
                    <p className="text-xl text-gray-300">Kết nối với các công cụ yêu thích để tối ưu hóa quy trình làm
                        việc
                    </p>
                </motion.div>

                <div className="relative h-[600px] flex items-center justify-center">
                    {/* SVG for connecting lines */}
                    <svg className="absolute inset-0 w-full h-full z-10" viewBox="0 0 100 100"
                         preserveAspectRatio="none">
                        {integrationsData.map((integration, index) => {
                            const [x2, y2] = integration.pathEnd.split(',').map(Number);
                            return (
                                <motion.line
                                    key={index}
                                    x1={50} y1={50}
                                    x2={50} y2={50} // line khởi đầu đều từ center
                                    stroke="#60A5FA"
                                    strokeWidth={1.5}
                                    strokeLinecap="round"
                                    custom={index}
                                    variants={lineVariants}
                                    animate="animate"
                                    initial={{x: 0, opacity: 0, scale: 0}}
                                    style={{
                                        originX: '50%', originY: '50%',
                                    }}
                                    // sau đó translate theo hướng tới (x2,y2)
                                    // dùng style transform tương ứng:
                                    transform={`translate(${(x2 - 50)}px, ${(y2 - 50)}px)`}
                                />
                            );
                        })}
                    </svg>

                    {/* Central Icon - Updated to match the new image */}
                    <motion.div
                        variants={centralIconVariants}
                        initial="animate"
                        animate="animate"
                        className="relative z-20 w-24 h-24 flex items-center justify-center rounded-xl border shadow-xl shadow-blue-500/40
        before:content-[''] before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-br before:from-blue-500/50 before:to-purple-500/50 before:blur-xl before:opacity-70 before:animate-pulse"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                             className="w-12 h-12 text-white">
                            <path d="M12 2L2 12l10 10 10-10L12 2z"/>
                            <path d="M12 2v20"/>
                            <path d="M2 12h20"/>
                            <path d="M12 2L6 12l6 10 6-10z"/>
                        </svg>
                    </motion.div>

                    {/* Integration Cards */}
                    {integrationsData.map((integration, index) => (
                        <IntegrationCard
                            key={index}
                            icon={integration.icon}
                            title={integration.title}
                            description={integration.description}
                            className={integration.className}
                            animationDelay={1.2 + index * 0.1} // Điều chỉnh độ trễ của thẻ để theo sau đường nối
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default IntegrationsSection

