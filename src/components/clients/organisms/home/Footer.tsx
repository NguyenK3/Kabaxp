"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";
import { motion } from "motion/react";

const Footer = () => {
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

  const columnVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const socialIconVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  };

  return (
    <motion.footer
      className="bg-gray-900 py-12 text-gray-300 md:py-16"
      variants={footerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className="container mx-auto px-4"
        variants={footerVariants}
      >
        <motion.div
          className="mb-8 grid grid-cols-1 gap-8 border-b border-gray-700 pb-8 md:grid-cols-4 md:gap-12"
          variants={footerVariants}
        >
          {/* Company Info */}
          <motion.div
            className="col-span-1 md:col-span-2"
            variants={columnVariants}
          >
            <h3 className="mb-4 text-2xl font-bold text-white">
              Kabaxp Innovators Hub
            </h3>
            <p className="max-w-md leading-relaxed text-gray-400">
              Connecting the brightest minds in Artificial Intelligence to
              foster collaboration, innovation, and career growth. Join our
              exclusive network today!
            </p>
          </motion.div>

          {/* Navigation Links */}
          <motion.div variants={columnVariants}>
            <h4 className="mb-4 text-lg font-semibold text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Community
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={columnVariants}>
            <h4 className="mb-4 text-lg font-semibold text-white">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Job Board
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Partnerships
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Social Media and Copyright */}
        <motion.div
          className="flex flex-col items-center justify-between md:flex-row"
          variants={footerVariants}
        >
          <motion.div
            className="mb-6 flex space-x-6 md:mb-0"
            variants={footerVariants}
          >
            <motion.a
              href="#"
              aria-label="Facebook"
              className="text-gray-400 transition-colors duration-200 hover:text-white"
              variants={socialIconVariants}
            >
              <FaFacebook size={24} />
            </motion.a>
            <motion.a
              href="#"
              aria-label="Twitter"
              className="text-gray-400 transition-colors duration-200 hover:text-white"
              variants={socialIconVariants}
            >
              <FaTwitter size={24} />
            </motion.a>
            <motion.a
              href="#"
              aria-label="LinkedIn"
              className="text-gray-400 transition-colors duration-200 hover:text-white"
              variants={socialIconVariants}
            >
              <FaLinkedin size={24} />
            </motion.a>
            <motion.a
              href="#"
              aria-label="GitHub"
              className="text-gray-400 transition-colors duration-200 hover:text-white"
              variants={socialIconVariants}
            >
              <FaGithub size={24} />
            </motion.a>
            <motion.a
              href="#"
              aria-label="Email"
              className="text-gray-400 transition-colors duration-200 hover:text-white"
              variants={socialIconVariants}
            >
              <Mail size={24} />
            </motion.a>
          </motion.div>
          <motion.p
            className="text-sm text-gray-500"
            variants={columnVariants}
          >
            &copy; {new Date().getFullYear()} Kabaxp Innovators Hub. All rights
            reserved.
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
