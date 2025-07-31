"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import {Gauge, Users, User, Briefcase, Link2} from "lucide-react"
import EmailWaitlistForm from "@/components/clients/molecules/EmailWaitlistForm";

const CtaDashboardSection = () => {
    const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 2 } },
    }

    const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    }

    const dashboardVariants = {
        hidden: { opacity: 0, x: 50, scale: 0.9 },
        visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.8} },
    }

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{once: true, amount: 0.5}}
            // animate="visible"
            variants={sectionVariants}
            className="bg-gray-950 py-20 px-4 text-white"
        >
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div className="text-center lg:text-left">
                    <motion.h2 variants={textVariants} className="text-5xl font-bold mb-6">
                        Bắt đầu xây dựng ngay hôm nay.
                    </motion.h2>
                    <motion.p variants={textVariants} className="text-xl text-gray-400 mb-8">
                        Ứng dụng của chúng tôi loại bỏ nhu cầu về các bảng tính phức tạp, chuỗi email vô tận, trao quyền cho doanh
                        nghiệp đạt được hiệu quả cao hơn.
                    </motion.p>
                    <EmailWaitlistForm />
                </div>

                <motion.div
                    variants={dashboardVariants}
                    className="relative w-full h-[400px] lg:h-[500px] bg-gray-900 rounded-xl p-6 shadow-2xl border border-gray-800 overflow-hidden"
                >
                    {/* Dashboard Mockup Content */}
                    <div className="absolute top-4 left-4 flex gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                        <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                    </div>
                    <div className="absolute top-4 right-4 text-gray-500">...</div>

                    <div className="flex h-full pt-8">
                        {/* Sidebar */}
                        <div className="w-1/4 pr-4 border-r border-gray-800">
                            <div className="flex items-center gap-2 text-blue-400 mb-6">
                                <Gauge className="w-5 h-5" />
                                <span className="font-medium">Dashboard</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400 mb-4">
                                <Users className="w-5 h-5" />
                                <span>Analytics</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400 mb-4">
                                <Briefcase className="w-5 h-5" />
                                <span>Collaboration</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400 mb-4">
                                <User className="w-5 h-5" />
                                <span>AI Assistant</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400 mb-4">
                                <Link2 className="w-5 h-5" />
                                <span>Automation</span>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="flex-1 pl-6">
                            <h3 className="text-xl font-semibold text-white mb-4">Dashboard</h3>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-gray-800 p-4 rounded-lg">
                                    <p className="text-gray-400 text-sm">Users</p>
                                    <p className="text-2xl font-bold text-white">5,920</p>
                                    <Image
                                        src="/placeholder.svg?height=50&width=150"
                                        alt="User growth chart"
                                        width={150}
                                        height={50}
                                        className="mt-2"
                                    />
                                </div>
                                <div className="bg-gray-800 p-4 rounded-lg">
                                    <p className="text-gray-400 text-sm">Pageviews</p>
                                    <p className="text-2xl font-bold text-white">221,768</p>
                                    <Image
                                        src="/placeholder.svg?height=50&width=150"
                                        alt="Pageview chart"
                                        width={150}
                                        height={50}
                                        className="mt-2"
                                    />
                                </div>
                            </div>
                            <h4 className="text-lg font-semibold text-white mb-3">Member</h4>
                            <div className="flex items-center gap-3 mb-3">
                                <Image
                                    src="/placeholder.svg?height=40&width=40"
                                    alt="Alex Schiller avatar"
                                    width={40}
                                    height={40}
                                    className="rounded-full"
                                />
                                <div>
                                    <p className="text-white font-medium">Alex Schiller</p>
                                    <p className="text-gray-400 text-sm">alexschiller@gmail.com</p>
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm">Marketing Talent</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default CtaDashboardSection