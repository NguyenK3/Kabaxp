"use client";

import {
  Activity,
  Brain,
  Calendar,
  ChevronRight,
  CircleUser,
  CreditCard,
  DollarSign,
  FileText,
  FileTextIcon,
  Lightbulb,
  PiggyBank,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import { Card, CardContent } from "@/components/ui/card";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import { Button } from "@heroui/react";
import CompanyInfoDisplay from "@/components/clients/molecules/search/CompanyInfoDisplay";
import FeatureCardContent from "@/components/clients/molecules/search/FeatureCardContent";
import ToolCardContent from "@/components/clients/molecules/search/ToolCardContent";

const CareerToolsSection = () => {
  const tools = [
    {
      icon: DollarSign,
      name: "Gross-Net Salary Calculator",
      description: "Calculate your take-home pay.",
    },
    {
      icon: TrendingUp,
      name: "Compound Interest Calculator",
      description: "Plan your savings growth.",
    },
    {
      icon: PiggyBank,
      name: "Savings Planner",
      description: "Set goals and track your financial progress.",
    },
    {
      icon: FileText,
      name: "Personal Income Tax Calculator",
      description: "Understand your tax obligations.",
    },
    {
      icon: ShieldCheck,
      name: "One-time Social Insurance Calculator",
      description: "Estimate your social insurance benefits.",
    },
    {
      icon: Calendar,
      name: "Retirement Age Estimator",
      description: "Find out when you can retire based on your plan.",
    },
    {
      icon: Activity,
      name: "Expense Breakdown Tool",
      description: "Analyze your monthly expenses by category.",
    },
    {
      icon: CreditCard,
      name: "Loan Repayment Calculator",
      description: "Visualize your loan payoff timeline and interest.",
    },
  ];

  const brandingFeatures = [
    {
      title: "Kabaxp Profile",
      description:
        "Build your personal brand, showcase your skills, projects, and education.",
      linkText: "Create Profile",
      icon: CircleUser,
    },
    {
      title: "CV Builder 2.0",
      description:
        "Create a professional CV that stands out to recruiters and passes ATS.",
      linkText: "Build CV Now",
      icon: FileTextIcon,
    },
  ];

  const selfUnderstandingTests = [
    {
      title: "MBTI Personality Test",
      description:
        "Understand your personality and decision-making style for better career choices.",
      linkText: "Explore Now",
      icon: Brain,
    },
    {
      title: "MI Multiple Intelligences Test",
      description:
        "Discover your dominant intelligences to find suitable career paths.",
      linkText: "Explore Now",
      icon: Lightbulb,
    },
  ];

  const lightningJobs = [
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Livestream Gamer/Streamer (Female Only)",
      company: "Gaming Hub Inc.",
      location: "Ho Chi Minh City",
    },
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "HR Manager - High Salary",
      company: "Talent Solutions Co.",
      location: "Hanoi",
    },
  ];

  return (
    <div className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Lightning Badge Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <TextDisplay
            as="h2"
            className="text-text-light mb-8 text-center text-2xl font-bold md:text-3xl"
          >
            Lightning Badge Jobs
          </TextDisplay>
          <TextDisplay
            as="p"
            className="text-text-muted mx-auto mb-12 max-w-2xl text-center"
          >
            Recognizing frequent interactions between recruiters and candidates.
          </TextDisplay>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lightningJobs.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden rounded-lg border border-amber-50 bg-white shadow-md transition-colors duration-300 hover:bg-gray-50">
                  <CardContent className="relative flex h-full flex-col justify-between pt-10">
                    <span className="text-primary absolute right-2 top-2 flex items-center gap-1 rounded-full bg-red-200 px-2 py-1 text-xs">
                      <IconWrapper
                        icon={Zap}
                        className="h-3 w-3"
                      />{" "}
                      Lightning
                    </span>
                    <CompanyInfoDisplay
                      logoSrc={job.companyLogo}
                      companyName={job.company}
                      jobTitle={job.title}
                      jobLocation={job.location}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button
              variant="ghost"
              className="text-black hover:text-orange-500 hover:underline"
            >
              View All{" "}
              <IconWrapper
                icon={ChevronRight}
                className="ml-1 h-4 w-4"
              />
            </Button>
          </div>
        </motion.div>

        {/* Personal Branding Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <TextDisplay
            as="h2"
            className="text-text-light mb-12 text-center text-2xl font-bold md:text-3xl"
          >
            Build Your Personal Brand with Kabaxp
          </TextDisplay>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {brandingFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="flex flex-col items-center overflow-hidden rounded-lg border-2 border-amber-50 bg-white p-6 text-center shadow-sm transition-colors duration-300 hover:bg-gray-50 md:flex-row md:text-left">
                  <FeatureCardContent
                    title={feature.title}
                    description={feature.description}
                    linkText={feature.linkText}
                    icon={feature.icon}
                  />
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Self Understanding Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <TextDisplay
            as="h2"
            className="text-text-light mb-12 text-center text-2xl font-bold md:text-3xl"
          >
            Self-Understanding - Enhance Your Value
          </TextDisplay>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {selfUnderstandingTests.map((test, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="flex flex-col items-center overflow-hidden rounded-lg border-2 border-amber-50 bg-white p-6 text-center shadow-sm transition-colors duration-300 hover:bg-gray-50 md:flex-row md:text-left">
                  <FeatureCardContent
                    title={test.title}
                    description={test.description}
                    linkText={test.linkText}
                    icon={test.icon}
                  />
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Superior Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <TextDisplay
            as="h2"
            className="text-text-light mb-12 text-center text-2xl font-bold md:text-3xl"
          >
            Powerful Tools!
          </TextDisplay>
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="flex flex-col flex-wrap items-center justify-between border-2 border-amber-50 bg-white p-4 text-center shadow-md transition-colors duration-300 hover:bg-gray-100">
                  <ToolCardContent
                    icon={tool.icon}
                    name={tool.name}
                    description={tool.description}
                  />
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CareerToolsSection;
