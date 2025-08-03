"use client";

import { motion } from "motion/react";
import { Button, Card } from "@heroui/react";
import { CardContent } from "@/components/ui/card";
import CompanyInfoDisplay from "@/components/clients/molecules/search/CompanyInfoDisplay";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import { Briefcase, ChevronRight, Clock, MapPin } from "lucide-react";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import JobCardFooter from "@/components/clients/molecules/search/JobCardFooter";
import JobTag from "@/components/clients/molecules/search/JobTag";

const JobRecommendationsSection = () => {
  const recommendations = [
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Senior Software Engineer (AI/ML)",
      company: "Tech Innovators Inc.",
      salary: "$2000 - $3500 USD",
      location: "Hanoi",
      typeJob: "Full-time",
      schedule: "Mon-Fri",
      skills: ["Python", "Machine Learning", "AI", "Deep Learning"],
      score: 95,
      explanation: "High match with your AI/ML skills and experience.",
    },
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Product Manager (Fintech)",
      company: "FinServe Solutions",
      salary: "$1800 - $3000 USD",
      location: "Ho Chi Minh City",
      typeJob: "Full-time",
      schedule: "Mon-Fri",
      skills: ["Product Management", "Fintech", "Agile", "Market Research"],
      score: 88,
      explanation:
        "Good match with your product management background and interest in finance.",
    },
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Data Analyst (E-commerce)",
      company: "Global E-Shop",
      salary: "$1000 - $1800 USD",
      location: "Da Nang",
      typeJob: "Full-time",
      schedule: "Mon-Fri",
      skills: ["Data Analysis", "SQL", "Excel", "E-commerce"],
      score: 82,
      explanation:
        "Relevant to your data analysis skills and preferred industry.",
    },
  ];

  return (
    <div className="bg-secondary-dark py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-text-light mb-8 text-center text-3xl font-bold md:text-4xl"
        >
          Personalized Job Recommendations
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-muted mx-auto mb-12 max-w-3xl text-center"
        >
          Based on your profile and preferences, here are the top job
          opportunities tailored for you.
        </motion.p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden rounded-lg border border-gray-100 bg-white shadow-md transition-colors duration-300 hover:bg-gray-50">
                <CardContent className="relative flex h-full flex-col p-6 pt-10">
                  <div className="absolute right-2 top-2 rounded-full bg-orange-300 px-3 py-1 text-xs font-bold text-black">
                    {job.score}% Match
                  </div>
                  <CompanyInfoDisplay
                    logoSrc={job.companyLogo}
                    companyName={job.company}
                    jobTitle={job.title}
                  />
                  <div className="text-text-muted mb-3 flex flex-wrap gap-2 text-sm">
                    <span className="flex items-center gap-1">
                      <IconWrapper
                        icon={Briefcase}
                        className="h-4 w-4"
                      />{" "}
                      {job.typeJob}
                    </span>
                    <span className="flex items-center gap-1">
                      <IconWrapper
                        icon={Clock}
                        className="h-4 w-4"
                      />{" "}
                      {job.schedule}
                    </span>
                    <span className="flex items-center gap-1">
                      <IconWrapper
                        icon={MapPin}
                        className="h-4 w-4"
                      />{" "}
                      {job.location}
                    </span>
                  </div>
                  <div className="mb-4 flex flex-wrap gap-1">
                    {job.skills?.map((skill, skillIndex) => (
                      <JobTag
                        key={skillIndex}
                        text={skill}
                      />
                    ))}
                  </div>
                  <TextDisplay
                    as="p"
                    className="text-text-muted mb-4 text-sm italic"
                  >
                    {job.explanation}
                  </TextDisplay>
                  <JobCardFooter
                    salary={job.salary}
                    location={job.location}
                    showApplyButton={true}
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button
            variant="ghost"
            className="bg-white text-black hover:text-orange-500 hover:underline"
          >
            View All Recommendations{" "}
            <IconWrapper
              icon={ChevronRight}
              className="ml-1 h-4 w-4"
            />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobRecommendationsSection;
