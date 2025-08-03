"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Gauge, Users, User, Briefcase, Link2 } from "lucide-react";
import EmailWaitlistForm from "@/components/clients/molecules/home/EmailWaitlistForm";

const CtaDashboardSection = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 2 } },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const dashboardVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.9 },
    visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.8 } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      // animate="visible"
      variants={sectionVariants}
      className="bg-gray-950 px-4 py-20 text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <motion.h2
            variants={textVariants}
            className="mb-6 text-5xl font-bold"
          >
            Bắt đầu xây dựng ngay hôm nay.
          </motion.h2>
          <motion.p
            variants={textVariants}
            className="mb-8 text-xl text-gray-400"
          >
            Ứng dụng của chúng tôi loại bỏ nhu cầu về các bảng tính phức tạp,
            chuỗi email vô tận, trao quyền cho doanh nghiệp đạt được hiệu quả
            cao hơn.
          </motion.p>
          <EmailWaitlistForm />
        </div>

        <motion.div
          variants={dashboardVariants}
          className="relative h-[400px] w-full overflow-hidden rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-2xl lg:h-[500px]"
        >
          {/* Dashboard Mockup Content */}
          <div className="absolute left-4 top-4 flex gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <div className="absolute right-4 top-4 text-gray-500">...</div>

          <div className="flex h-full pt-8">
            {/* Sidebar */}
            <div className="w-1/4 border-r border-gray-800 pr-4">
              <div className="mb-6 flex items-center gap-2 text-blue-400">
                <Gauge className="h-5 w-5" />
                <span className="font-medium">Dashboard</span>
              </div>
              <div className="mb-4 flex items-center gap-2 text-gray-400">
                <Users className="h-5 w-5" />
                <span>Analytics</span>
              </div>
              <div className="mb-4 flex items-center gap-2 text-gray-400">
                <Briefcase className="h-5 w-5" />
                <span>Collaboration</span>
              </div>
              <div className="mb-4 flex items-center gap-2 text-gray-400">
                <User className="h-5 w-5" />
                <span>AI Assistant</span>
              </div>
              <div className="mb-4 flex items-center gap-2 text-gray-400">
                <Link2 className="h-5 w-5" />
                <span>Automation</span>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 pl-6">
              <h3 className="mb-4 text-xl font-semibold text-white">
                Dashboard
              </h3>
              <div className="mb-6 grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-gray-800 p-4">
                  <p className="text-sm text-gray-400">Users</p>
                  <p className="text-2xl font-bold text-white">5,920</p>
                  <Image
                    src="/placeholder.svg?height=50&width=150"
                    alt="User growth chart"
                    width={150}
                    height={50}
                    className="mt-2"
                  />
                </div>
                <div className="rounded-lg bg-gray-800 p-4">
                  <p className="text-sm text-gray-400">Pageviews</p>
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
              <h4 className="mb-3 text-lg font-semibold text-white">Member</h4>
              <div className="mb-3 flex items-center gap-3">
                <Image
                  src="/placeholder.svg?height=40&width=40"
                  alt="Alex Schiller avatar"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <p className="font-medium text-white">Alex Schiller</p>
                  <p className="text-sm text-gray-400">
                    alexschiller@gmail.com
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-400">Marketing Talent</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CtaDashboardSection;
