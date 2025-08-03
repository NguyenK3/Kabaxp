"use client";

import { motion } from "motion/react";
import { Button, Card, Image } from "@heroui/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CardContent } from "@/components/ui/card";
import { Building2, ChevronRight, Users } from "lucide-react";

const FeaturedCompaniesSection = () => {
  const companies = [
    {
      logo: "/placeholder.svg?height=60&width=60",
      name: "Daikin Vietnam",
      type: "Multinational",
      industry: "Manufacturing",
      size: "1000+",
      jobs: 0,
      isPro: true,
    },
    {
      logo: "/placeholder.svg?height=60&width=60",
      name: "Global Investment Bank",
      type: "Financial Services",
      industry: "Banking",
      size: "500-1000",
      jobs: 1,
    },
    {
      logo: "/placeholder.svg?height=60&width=60",
      name: "DOJI Gold & Gems Group",
      type: "Local Conglomerate",
      industry: "Retail - FMCG",
      size: "5000+",
      jobs: 30,
    },
    {
      logo: "/placeholder.svg?height=60&width=60",
      name: "VINATEX Textile Group",
      type: "State-owned",
      industry: "Retail - FMCG",
      size: "1000+",
      jobs: 3,
    },
    {
      logo: "/placeholder.svg?height=60&width=60",
      name: "Son Ha Saigon Corp.",
      type: "Private",
      industry: "Manufacturing",
      size: "100-500",
      jobs: 6,
    },
    {
      logo: "/placeholder.svg?height=60&width=60",
      name: "Giang Nam Logistics",
      type: "Private",
      industry: "Import-Export",
      size: "50-100",
      jobs: 10,
    },
    {
      logo: "/placeholder.svg?height=60&width=60",
      name: "Phuc Hung Construction",
      type: "Private",
      industry: "Construction",
      size: "50-100",
      jobs: 1,
    },
    {
      logo: "/placeholder.svg?height=60&width=60",
      name: "FPT International Education",
      type: "Education Group",
      industry: "Education",
      size: "500-1000",
      jobs: 1,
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
          className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center"
        >
          <div>
            <h2 className="text-text-light text-2xl font-bold md:text-3xl">
              Featured Leading Companies
            </h2>
            <p className="text-text-muted">
              Hundreds of reputable companies are hiring on Kabaxp Pro
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              "All",
              "Banking",
              "Real Estate",
              "Construction",
              "IT - Software",
              "Finance",
              "Retail - FMCG",
              "Manufacturing",
            ].map((category, index) => (
              <Button
                key={index}
                variant={category === "All" ? "light" : "faded"}
                size="sm"
                className={
                  category === "All"
                    ? "text-primary rounded-full bg-orange-100 hover:bg-orange-500"
                    : "border-text-muted text-text-muted hover:text-accent rounded-full hover:bg-orange-500"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {companies.map((company, index) => (
              <CarouselItem
                key={index}
                className="flex basis-1/2 flex-col justify-between pl-4 md:basis-1/3 lg:basis-1/5"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="flex h-full flex-col justify-between overflow-hidden rounded-lg border-2 border-gray-100 bg-white transition-colors duration-300 hover:bg-gray-100">
                    <CardContent className="relative flex h-full flex-col items-center justify-between p-4 text-center">
                      <span
                        className={`bg-accent-teal text-primary-dark absolute right-2 top-2 rounded-full px-2 py-1 text-xs ${
                          company.isPro ? "" : "invisible"
                        }`}
                      >
                        Pro Company
                      </span>
                      <Image
                        src={company.logo || "/placeholder.svg"}
                        // alt={`${company.name} logo`}
                        width={80}
                        height={80}
                        className="mb-4 h-20 w-20 rounded-full bg-white object-contain p-2"
                      />
                      <h3 className="text-text-light text-lg font-semibold">
                        {company.name}
                      </h3>
                      <p className="text-text-muted text-sm">
                        {company.industry}
                      </p>
                      <div className="h-[36px]">
                        {company.isPro ? (
                          <Button
                            variant="faded"
                            className="border-accent-teal hover:bg-accent-teal hover:text-primary-dark w-full rounded-full bg-transparent text-black transition-colors"
                          >
                            + Follow
                          </Button>
                        ) : (
                          <div className="h-full"></div>
                        )}
                      </div>

                      <div className="text-text-muted flex flex-wrap gap-2 py-4 text-xs">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" /> {company.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" /> {company.size}
                        </span>
                      </div>
                      <p className="text-base font-bold text-black">
                        {company.jobs} jobs
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-text-light hover:text-black" />
          <CarouselNext className="text-text-light hover:text-black" />
        </Carousel>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row"
        >
          <p className="text-text-muted">Learn more about Kabaxp Pro?</p>
          <Button
            variant="faded"
            className="border-accent-teal hover:bg-accent-teal hover:text-primary-dark rounded-full bg-transparent text-black transition-colors"
          >
            Access Kabaxp Pro <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default FeaturedCompaniesSection;
