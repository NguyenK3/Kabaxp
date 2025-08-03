"use client";

import { motion } from "motion/react";
import { Button, Image } from "@heroui/react";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import {
  Briefcase,
  ChevronRight,
  Clock,
  Lightbulb,
  MapPin,
  PlayCircle,
} from "lucide-react";
import SearchInputGroup from "@/components/clients/molecules/search/SearchInputGroup";
import LocationSelectGroup from "@/components/clients/molecules/search/LocationSelectGroup";
import StatCard from "@/components/clients/molecules/search/StatCard";

const HeroSectionSearch = () => {
  return (
    <div className="from-primary-dark to-secondary-dark relative overflow-hidden bg-gradient-to-br py-20 md:py-32">
      <div className="absolute inset-0 z-0 opacity-20">
        <Image
          src="/placeholder.svg?height=800&width=1600"
          // alt="Background Pattern"
          className="animate-pulse-slow"
        />
      </div>
      <div className="container relative z-10 mx-auto px-4 text-center md:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-text-light mb-8 text-4xl font-bold md:text-6xl"
        >
          Kabaxp - Your Gateway to Career Success
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-text-muted mx-auto mb-12 max-w-3xl text-lg md:text-xl"
        >
          Find your dream job, build a professional CV, and connect with top
          companies effortlessly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="rounded-4xl max-w-2/3 mx-auto mb-16 flex w-full flex-col items-center gap-4 border-2 border-white bg-white p-4 shadow-sm md:flex-row md:justify-center"
        >
          <SearchInputGroup
            placeholder="Job title, company, or keyword"
            className="min-w-md rounded-4xl w-full border-2"
          />
          <LocationSelectGroup
            placeholder="Location"
            options={[
              { value: "hcm", label: "Ho Chi Minh City" },
              { value: "hn", label: "Hanoi" },
              { value: "dn", label: "Da Nang" },
            ]}
            className="w-full max-w-[200px]"
          />
          <Button className="bg-accent-orange text-primary-dark rounded-full px-8 py-2 text-lg font-semibold shadow-md transition-colors hover:bg-gray-300">
            Search
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="rounded-lg border border-amber-50 bg-white p-6 shadow-sm"
          >
            <TextDisplay
              as="h3"
              className="text-text-light mb-4 text-xl font-semibold"
            >
              Popular Job Categories
            </TextDisplay>
            <ul className="text-text-muted space-y-3">
              {[
                { name: "Sales & Business Development", icon: Briefcase },
                { name: "Marketing & PR", icon: Lightbulb },
                { name: "Customer Service", icon: Clock },
                { name: "HR & Administration", icon: Briefcase },
                { name: "Information Technology", icon: Lightbulb },
                { name: "Manufacturing & Production", icon: Clock },
              ].map((category, index) => (
                <li
                  key={index}
                  className="flex cursor-pointer items-center justify-between transition-colors hover:text-red-400 hover:underline"
                >
                  <span className="flex items-center gap-2">
                    <IconWrapper
                      icon={category.icon}
                      className="h-4 w-4"
                    />{" "}
                    {category.name}
                  </span>
                  <IconWrapper
                    icon={ChevronRight}
                    className="text-text-muted h-4 w-4"
                  />
                </li>
              ))}
            </ul>
            <TextDisplay
              as="div"
              className="text-text-muted mt-4 text-right text-sm"
            >
              1/4
            </TextDisplay>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="group relative flex items-center justify-center overflow-hidden rounded-lg bg-white shadow-xl lg:col-span-2"
          >
            <Image
              src="/placeholder.svg?height=400&width=800"
              alt="Business meeting"
              width={800}
              height={400}
              className="h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4 text-center">
              <IconWrapper
                icon={PlayCircle}
                className="mb-4 h-16 w-16 text-black opacity-80 transition-transform duration-300 group-hover:scale-110"
              />
              <TextDisplay
                as="h3"
                className="text-text-light text-2xl font-bold md:text-3xl"
              >
                Unlock Your Potential, Achieve Success
              </TextDisplay>
              <TextDisplay
                as="p"
                className="text-text-muted mt-2 text-lg"
              >
                Kabaxp - The leading HR Tech ecosystem empowering careers in
                Vietnam.
              </TextDisplay>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 flex flex-col items-center justify-between gap-4 rounded-lg border-2 border-amber-50 bg-white p-6 shadow-sm md:flex-row"
        >
          <div className="text-text-light flex items-center gap-3">
            <IconWrapper
              icon={MapPin}
              className="h-6 w-6 text-black"
            />
            <TextDisplay
              as="span"
              className="text-lg font-semibold"
            >
              Job Market Today: 31/07/2025
            </TextDisplay>
          </div>
          <div className="text-text-light flex flex-wrap items-center justify-center gap-6">
            <StatCard
              value="52,044"
              description="Active Jobs"
              iconSrc="/placeholder.svg?height=40&width=40"
            />
            <StatCard
              value="3,739"
              description="New Jobs Today"
              iconSrc="/placeholder.svg?height=40&width=40"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSectionSearch;
