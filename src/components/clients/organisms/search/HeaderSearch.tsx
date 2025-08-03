"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  MessageSquare,
  UserCircle,
} from "lucide-react";
import { Button } from "@heroui/react";
import NavDropdown from "@/components/clients/molecules/search/NavDropdown";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import { useEffect, useState } from "react";
import LogoDisplay from "@/components/clients/atoms/search/LogoDisplay";
const Header_Search = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className={`fixed top-0 z-50 w-full ${isScrolled ? "bg-white shadow-lg" : "bg-transparent"}`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="#"
            className="flex items-center gap-2"
            prefetch={false}
          >
            <LogoDisplay
              src="/placeholder.svg?height=32&width=100"
              alt="Kabaxp Logo"
              width={100}
              height={32}
            />
          </Link>
          <nav className="hidden items-center gap-4 text-sm font-medium md:flex lg:gap-6">
            <NavDropdown
              label="Jobs"
              icon={Briefcase}
              items={[
                { label: "Find Jobs", href: "#" },
                { label: "Job Categories", href: "#" },
                { label: "Job by Location", href: "#" },
                { label: "Recommended Jobs", href: "#" },
              ]}
            />
            <NavDropdown
              label="Companies"
              icon={Building2}
              items={[
                { label: "Browse Companies", href: "#" },
                { label: "Company Reviews", href: "#" },
              ]}
            />
            <NavDropdown
              label="Learning"
              icon={BookOpen}
              items={[
                { label: "Learning Resources", href: "#" },
                { label: "Assessment Tests", href: "#" },
              ]}
            />
            <Button
              variant="ghost"
              className="hover:text-accent-orange text-base font-semibold text-black"
            >
              Kabaxp Pro
            </Button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="md"
            className="text-text-light rounded-full hover:text-black"
          >
            <IconWrapper
              icon={Bell}
              className="h-5 w-5"
            />
            <span className="sr-only">Notifications</span>
          </Button>
          <Button
            variant="ghost"
            size="md"
            className="text-text-light rounded-full hover:text-black"
          >
            <IconWrapper
              icon={MessageSquare}
              className="h-5 w-5"
            />
            <span className="sr-only">Messages</span>
          </Button>
          <Button
            variant="ghost"
            size="md"
            className="text-text-light rounded-full hover:text-black"
          >
            <IconWrapper
              icon={UserCircle}
              className="h-5 w-5"
            />
            <span className="sr-only">User Profile</span>
          </Button>
          <div className="hidden text-sm md:block">
            <TextDisplay
              as="p"
              className="text-text-muted font-semibold text-red-400"
            >
              Are you a recruiter?
            </TextDisplay>
            <Link
              href="#"
              className="font-semibold text-black hover:text-red-400 hover:underline"
              prefetch={false}
            >
              Post a Job Now
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header_Search;
