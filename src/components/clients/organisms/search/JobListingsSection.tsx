"use client";

import { motion } from "motion/react";
import { Button, Card, Image } from "@heroui/react";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Star,
  Tag,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CardContent } from "@/components/ui/card";

const JobListingsSection = () => {
  const jobs = [
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Marketing Team Lead - Req. 2...",
      company: "ABC Solutions Inc.",
      salary: "$15 - $30M VND",
      location: "Ho Chi Minh City",
      typeJob: "Full-time",
      schedule: "Mon-Fri",
      skills: ["Marketing", "Leadership", "Strategy"],
      tag: "New",
      tagColor: "bg-red-500",
    },
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Office Administrator",
      company: "Global Commerce Co.",
      salary: "Negotiable",
      location: "Ho Chi Minh City",
      typeJob: "Full-time",
      schedule: "Mon-Fri",
      skills: ["Administration", "Communication"],
      tag: "Hot",
      tagColor: "bg-orange-500",
    },
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Business Development Consultant",
      company: "Elite Home Group",
      salary: "$15 - $30M VND",
      location: "Ho Chi Minh City",
      typeJob: "Full-time",
      schedule: "Flexible",
      skills: ["Sales", "Consulting", "Negotiation"],
    },
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Customer Service Specialist",
      company: "Galaxy Debt Trading",
      salary: "$15 - $30M VND",
      location: "Ho Chi Minh City",
      typeJob: "Part-time",
      schedule: "Shift-based",
      skills: ["Customer Support", "Problem Solving"],
      tag: "New",
      tagColor: "bg-red-500",
    },
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Data Scientist (Pro)",
      company: "Leading Tech Group",
      salary: "$800 - $1500 USD",
      location: "Hanoi",
      typeJob: "Full-time",
      schedule: "Mon-Fri",
      skills: ["Data Science", "Machine Learning", "Python"],
      tag: "Pro",
      tagColor: "bg-accent-teal",
    },
    {
      companyLogo: "/placeholder.svg?height=40&width=40",
      title: "Sales & Marketing Executive",
      company: "Global Export-Import Co.",
      salary: "$10 - $20M VND",
      location: "Ho Chi Minh City",
      typeJob: "Full-time",
      schedule: "Mon-Sat",
      skills: ["Sales", "Marketing", "Export"],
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
          className="mb-8 flex items-center justify-between"
        >
          <h2 className="text-text-light text-2xl font-bold md:text-3xl">
            Top Job Picks{" "}
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-sm font-medium text-black">
              <Star className="fill-accent-teal mr-1 h-4 w-4 text-black" />
              Kabaxp AI
            </span>
          </h2>
          <Button
            variant="flat"
            className="hover:text-accent-orange text-black"
          >
            View All <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 flex flex-wrap items-center gap-3"
        >
          <div className="text-text-muted flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm">
            <MapPin className="h-4 w-4" />
            Filter by: Location
          </div>
          <Button
            variant="shadow"
            size="sm"
            className="border-text-muted text-text-muted rounded-full bg-transparent hover:bg-gray-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          {[
            "Ho Chi Minh City",
            "District 1",
            "District 2",
            "District 3",
            "District 4",
            "District 5",
            "District 6",
          ].map((city, index) => (
            <Button
              key={index}
              variant={city === "Ho Chi Minh City" ? "light" : "faded"}
              size="sm"
              className={
                city === "Ho Chi Minh City"
                  ? "text-primary fonts-bold rounded-full bg-orange-200 hover:bg-gray-50"
                  : "border-text-muted text-text-muted fonts-bold rounded-full hover:bg-green-50"
              }
            >
              {city}
            </Button>
          ))}
          <Button
            variant="faded"
            size="sm"
            className="border-text-muted text-text-muted rounded-full bg-transparent hover:bg-white"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-text-light border-accent-teal/30 mb-6 flex items-center gap-2 rounded-lg border bg-white p-3 text-sm"
        >
          <Image
            src="/placeholder.svg?height=20&width=20"
            // alt="Info icon"
            width={20}
            height={20}
            className="h-5 w-5"
          />
          <span>Hover over job titles for more details.</span>
          <Button
            variant="ghost"
            size="sm"
            className="text-text-muted hover:text-text-light ml-auto h-6 w-6"
          >
            <span className="sr-only">Close</span>x
          </Button>
        </motion.div>

        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 w-full">
            {jobs.map((job, index) => (
              <CarouselItem
                key={index}
                className="basis-1/2 pl-4 md:basis-1/3 lg:basis-1/4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={"hover:bg-gray-50"}
                >
                  <Card className="flex h-full flex-col flex-wrap justify-between overflow-hidden rounded-xl border-2 border-amber-50 bg-white shadow-md transition-colors duration-300 hover:bg-gray-50">
                    <CardContent className="relative flex h-full flex-col justify-between p-4 pt-10">
                      {job.tag && (
                        <span
                          className={`absolute right-2 top-2 rounded-full px-2 py-1 text-xs text-white ${job.tagColor}`}
                        >
                          {job.tag}
                        </span>
                      )}
                      <div className="mb-4 flex items-center gap-3">
                        <Image
                          src={job.companyLogo || "/placeholder.svg"}
                          // alt={`${job.company} logo`}
                          width={48}
                          height={48}
                          className="h-12 w-12 rounded-full bg-white object-contain p-1"
                        />
                        <div>
                          <h3 className="text-text-light w-full truncate text-lg font-semibold">
                            {job.title}
                          </h3>
                          <p className="text-text-muted truncate text-sm">
                            {job.company} - {job.location}
                          </p>
                        </div>
                      </div>
                      <div className="text-text-muted mb-2 flex flex-wrap gap-2 text-xs">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-3 w-3" /> {job.typeJob}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {job.schedule}
                        </span>
                      </div>
                      <div className="mb-4 flex flex-wrap gap-1">
                        {job.skills?.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="inline-flex items-center rounded-full bg-white py-0.5 text-xs text-black"
                          >
                            <Tag className="mr-1 h-3 w-3" /> {skill}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto border-t border-amber-50 pt-4">
                        <p className="text-base font-bold text-red-400">
                          {job.salary}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-black hover:bg-amber-50" />
          <CarouselNext className="text-black hover:bg-gray-50" />
        </Carousel>

        <div className="text-text-muted mt-8 text-center text-sm">
          1 / 34 pages
        </div>
      </div>
    </div>
  );
};

export default JobListingsSection;
