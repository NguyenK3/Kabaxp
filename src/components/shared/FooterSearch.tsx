"use client";

import LogoDisplay from "@/components/clients/atoms/search/LogoDisplay";
import Link from "next/link";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import EcosystemProductCard from "@/components/clients/molecules/search/EcosystemProductCard";
import SocialMediaButton from "@/components/clients/molecules/search/SocialMediaButton";
import FooterLinkColumn from "@/components/clients/molecules/search/FooterLinkColumn";
import { Image } from "@heroui/react";
import { Facebook, Linkedin, Twitter, Youtube } from "lucide-react";
import { motion } from "motion/react";

const FooterSearch = () => {
  const aboutLinks = [
    { label: "Introduction", href: "#" },
    { label: "Press Corner", href: "#" },
    { label: "Careers at Kabaxp", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Operating Regulations", href: "#" },
  ];

  const profileCvLinks = [
    { label: "Manage Your CV", href: "#" },
    { label: "CV Writing Guide", href: "#" },
    { label: "Industry CV Library", href: "#" },
    { label: "CV Review", href: "#" },
  ];

  const partnerLinks = [
    { label: "TestCenter", href: "#" },
    { label: "TopHR", href: "#" },
    { label: "ViecNgay", href: "#" },
    { label: "Happy Time", href: "#" },
  ];

  const careerBuildingLinks = [
    { label: "Best Jobs", href: "#" },
    { label: "High-Paying Jobs", href: "#" },
    { label: "Management Jobs", href: "#" },
    { label: "IT Jobs", href: "#" },
    { label: "Senior Jobs", href: "#" },
    { label: "Part-time Jobs", href: "#" },
  ];

  const exploreLinks = [
    { label: "Kabaxp Mobile App", href: "#" },
    { label: "Gross-Net Salary Calculator", href: "#" },
    { label: "Compound Interest Calculator", href: "#" },
    { label: "Savings Planner", href: "#" },
    { label: "Unemployment Insurance Calculator", href: "#" },
    { label: "MBTI Test", href: "#" },
    { label: "MI Test", href: "#" },
  ];

  const ecosystemProducts = [
    {
      name: "Kabaxp.com",
      description: "Smart recruitment technology platform Kabaxp.com",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "HappyTime.ai",
      description: "Employee experience and management platform HappyTime.ai",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "TestCenter.ai",
      description:
        "Employee assessment and skill evaluation platform TestCenter.ai",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "SHiring.ai",
      description:
        "High-performance recruitment management solution SHiring.ai",
      image: "/placeholder.svg?height=80&width=80",
    },
  ];

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <footer className="border-t border-amber-50 bg-white py-12 md:py-20">
      <motion.div
        className="container mx-auto px-4 md:px-6"
        variants={footerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="#"
              className="flex items-center gap-2"
              prefetch={false}
            >
              <LogoDisplay
                src="/placeholder.svg?height=40&width=120"
                // alt="Kabaxp Logo"
                width={120}
                height={40}
              />
            </Link>
            <TextDisplay
              as="p"
              className="text-text-muted text-sm font-semibold"
            >
              Unlock Your Potential - Achieve Success
            </TextDisplay>
            <div className="flex gap-2">
              <SocialMediaButton
                icon={Facebook}
                label="Facebook"
                href="#"
              />
              <SocialMediaButton
                icon={Linkedin}
                label="LinkedIn"
                href="#"
              />
              <SocialMediaButton
                icon={Youtube}
                label="YouTube"
                href="#"
              />
              <SocialMediaButton
                icon={Twitter}
                label="Twitter"
                href="#"
              />
            </div>
          </div>

          <FooterLinkColumn
            title="About Kabaxp"
            links={aboutLinks}
          />

          <div>
            <FooterLinkColumn
              title="Profile & CV"
              links={profileCvLinks}
            />
            <TextDisplay
              as="h3"
              className="text-text-light mb-4 mt-6 text-lg font-semibold"
            >
              Partners
            </TextDisplay>
            <FooterLinkColumn
              title=""
              links={partnerLinks}
            />
          </div>

          <div>
            <FooterLinkColumn
              title="Career Building"
              links={careerBuildingLinks}
            />
            <TextDisplay
              as="h3"
              className="text-text-light mb-4 mt-6 text-lg font-semibold"
            >
              Explore
            </TextDisplay>
            <FooterLinkColumn
              title=""
              links={exploreLinks}
            />
          </div>
        </div>

        <div className="mt-12 border-t border-white pt-8">
          <TextDisplay
            as="h3"
            className="text-text-light mb-4 text-lg font-semibold"
          >
            Kabaxp Vietnam JSC
          </TextDisplay>
          <div className="text-text-muted grid grid-cols-1 gap-4 text-sm md:grid-cols-2 lg:grid-cols-3">
            <TextDisplay as="p">
              <span className="font-semibold">Business Registration No:</span>{" "}
              0123456789
            </TextDisplay>
            <TextDisplay as="p">
              <span className="font-semibold">
                Employment Service License No:
              </span>{" "}
              18/SLĐTBXH-GP
            </TextDisplay>
            <TextDisplay as="p">
              <span className="font-semibold">Hanoi Office:</span> F5 - HCMC
              Branch, 1 Vo Van Ngan, Linh Trung Ward, Thu Duc City, Vietnam
            </TextDisplay>
            <TextDisplay as="p">
              <span className="font-semibold">HCMC Branch:</span> Dali Building,
              24C Phan Dang Luu, Gia Dinh Ward, HCMC, Vietnam
            </TextDisplay>
            <div className="flex items-center justify-center lg:col-span-1 lg:justify-end">
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="QR Code"
                width={100}
                height={100}
                className="h-24 w-24 rounded-lg border-2 border-amber-50 bg-white p-2"
              />
            </div>
          </div>
          <TextDisplay
            as="p"
            className="text-text-muted mt-2 text-right text-sm"
          >
            kabaxp.com
          </TextDisplay>
        </div>

        <div className="mt-8">
          <TextDisplay
            as="h3"
            className="text-text-light mb-4 text-lg font-semibold"
          >
            Kabaxp HR Tech Ecosystem
          </TextDisplay>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystemProducts.map((product, index) => (
              <EcosystemProductCard
                key={index}
                name={product.name}
                description={product.description}
                image={product.image}
              />
            ))}
          </div>
        </div>

        <TextDisplay
          as="p"
          className="text-text-muted mt-12 text-center text-sm"
        >
          © 2014-2025 Kabaxp Vietnam JSC. All rights reserved.
        </TextDisplay>
      </motion.div>
    </footer>
  );
};

export default FooterSearch;
