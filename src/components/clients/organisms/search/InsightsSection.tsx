"use client";

import { motion } from "motion/react";
import StatCard from "@/components/clients/molecules/search/StatCard";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartContainerWrapper from "@/components/clients/molecules/search/ChartContainerWrapper";
import LatestJobListItem from "@/components/clients/molecules/search/LatestJobListItem";
// LatestJobListItem
// ChartContainerWrapper
const InsightsSection = () => {
  const growthData = [
    { name: "Jul 01", value: 50000 },
    { name: "Jul 07", value: 51000 },
    { name: "Jul 15", value: 49000 },
    { name: "Jul 20", value: 52000 },
    { name: "Jul 26", value: 48000 },
    { name: "Jul 31", value: 52044 },
  ];

  const demandData = [
    { name: "Sales", value: 14470 },
    { name: "Admin", value: 12300 },
    { name: "Customer Service", value: 11200 },
    { name: "Marketing", value: 9800 },
    { name: "Consulting", value: 8700 },
    { name: "IT", value: 7500 },
    { name: "Accounting", value: 6400 },
    { name: "Construction", value: 5300 },
  ];

  const latestJobs = [
    {
      companyLogo: "/placeholder.svg?height=32&width=32",
      title: "Quality Control Supervisor...",
      company: "Vietnam Concentrates Co.",
      location: "Ho Chi Minh City",
    },
    {
      companyLogo: "/placeholder.svg?height=32&width=32",
      title: "IT Sales Executive (Website/Software)...",
      company: "NOHA HOST Co.",
      location: "Ho Chi Minh City",
    },
    {
      companyLogo: "/placeholder.svg?height=32&width=32",
      title: "Customer/Document Specialist...",
      company: "ISPTI (Vietnam) Co.",
      location: "Ho Chi Minh City",
    },
  ];

  return (
    <div className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-text-light mb-12 flex flex-wrap items-center justify-around gap-6 rounded-lg border-2 border-amber-50/30 bg-white p-6 shadow-sm"
        >
          <StatCard
            value="3,739"
            description="New Jobs in Last 24h"
            iconSrc="/placeholder.svg?height=60&width=60"
          />
          <StatCard
            value="52,044"
            description="Active Job Listings"
            iconSrc="/placeholder.svg?height=60&width=60"
          />
          <StatCard
            value="18,036"
            description="Hiring Companies"
            iconSrc="/placeholder.svg?height=60&width=60"
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-lg border border-gray-100 bg-white p-6 shadow-xl"
          >
            <TextDisplay
              as="h3"
              className="text-text-light mb-4 text-xl font-semibold"
            >
              Latest Jobs
            </TextDisplay>
            <ul className="space-y-4">
              {latestJobs.map((job, index) => (
                <LatestJobListItem
                  key={index}
                  companyLogo={job.companyLogo}
                  title={job.title}
                  company={job.company}
                  location={job.location}
                />
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <ChartContainerWrapper title="Job Opportunity Growth">
              <LineChart
                data={growthData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#8892B0"
                />
                <XAxis
                  dataKey="name"
                  stroke="#8892B0"
                />
                <YAxis stroke="#8892B0" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F3A5F",
                    border: "none",
                    color: "#CCD6F6",
                  }}
                  itemStyle={{ color: "#CCD6F6" }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#64FFDA"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ChartContainerWrapper>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8"
        >
          <ChartContainerWrapper title="Recruitment Demand by Industry">
            <BarChart
              data={demandData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#8892B0"
              />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={80}
                stroke="#8892B0"
              />
              <YAxis stroke="#8892B0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F3A5F",
                  border: "none",
                  color: "#CCD6F6",
                }}
                itemStyle={{ color: "#CCD6F6" }}
              />
              <Legend />
              <Bar
                dataKey="value"
                fill="#F39C12"
              />
            </BarChart>
          </ChartContainerWrapper>
        </motion.div>
      </div>
    </div>
  );
};

export default InsightsSection;
