"use client";

import {
  BookOpen,
  ChevronRight,
  FileText,
  Headphones,
  Video,
} from "lucide-react";
import { motion } from "motion/react";
import { Button, Card, Image } from "@heroui/react";
import { CardContent } from "@/components/ui/card";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";

const LearningHubSection = () => {
  const resources = [
    {
      image: "/placeholder.svg?height=150&width=250",
      title: "Mastering Interview Skills",
      type: "Guide",
      icon: BookOpen,
      description: "Comprehensive guide to ace your next job interview.",
    },
    {
      image: "/placeholder.svg?height=150&width=250",
      title: "Introduction to Data Science",
      type: "Video Course",
      icon: Video,
      description: "Learn the basics of data science with practical examples.",
    },
    {
      image: "/placeholder.svg?height=150&width=250",
      title: "Effective Resume Writing Tips",
      type: "Article",
      icon: FileText,
      description: "Tips and tricks to create a resume that gets noticed.",
    },
    {
      image: "/placeholder.svg?height=150&width=250",
      title: "Career Growth Podcast Series",
      type: "Podcast",
      icon: Headphones,
      description: "Interviews with industry leaders on career development.",
    },
  ];

  return (
    <div className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-text-light mb-8 text-center text-3xl font-bold md:text-4xl"
        >
          Kabaxp Learning Hub
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-muted mx-auto mb-12 max-w-3xl text-center"
        >
          Expand your knowledge and skills with our curated collection of
          learning resources.
        </motion.p>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden rounded-lg border border-amber-50 bg-white shadow-md transition-colors duration-300 hover:bg-gray-50">
                <div className={"mx-auto w-fit"}>
                  <Image
                    src={resource.image || "/placeholder.svg"}
                    // alt={resource.title}
                    width={250}
                    height={150}
                    className="h-40 w-full rounded-t-lg object-cover"
                  />
                </div>
                <CardContent className="flex flex-col p-6">
                  <div className="text-text-muted mb-2 flex items-center gap-2 text-sm">
                    <IconWrapper
                      icon={resource.icon}
                      className="text-accent-teal h-4 w-4"
                    />
                    <TextDisplay as="span">{resource.type}</TextDisplay>
                  </div>
                  <TextDisplay
                    as="h3"
                    className="text-text-light mb-2 text-xl font-semibold"
                  >
                    {resource.title}
                  </TextDisplay>
                  <TextDisplay
                    as="p"
                    className="text-text-muted mb-4 flex-grow text-sm"
                  >
                    {resource.description}
                  </TextDisplay>
                  <Button
                    variant="ghost"
                    className="mt-auto text-black hover:text-orange-500 hover:underline"
                  >
                    Read More{" "}
                    <IconWrapper
                      icon={ChevronRight}
                      className="ml-1 h-4 w-4"
                    />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button
            variant="ghost"
            className="text-black hover:text-orange-500"
          >
            Explore All Resources{" "}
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

export default LearningHubSection;
