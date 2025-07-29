// components/Footer.jsx
"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaDiscord,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

const Footer = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const headingVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const socialButtonVariants = {
    hover: {
      scale: 1.1,
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  const linkVariants = {
    hover: {
      x: 5,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="relative text-white overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/footerbg.avif"
          alt="Footer background"
          fill
          style={{ objectFit: "cover" }}
          quality={100}
          className="opacity-100"
        />
      </div>

      {/* Top CTA Section with increased spacing */}
      <motion.div
        className="py-32 md:py-40 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold tracking-tight"
          variants={headingVariants}
        >
          LET&apos;S WORK TOGETHER
        </motion.h1>
        <Link
          href="/get-started"
          className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 mt-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:scale-105"
        >
          <span>Start Your Project</span>
          <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
      </motion.div>

      {/* Footer Content */}
      <motion.footer
        className="px-6 md:px-20 py-16 md:py-20 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <motion.div className="space-y-4" variants={itemVariants}>
          <h2 className="text-xl font-bold">WEULARITY</h2>
          <p>Connect with us:</p>
          <div className="flex gap-3">
            {["🎨", "📘", "𝕏", "📸"].map((emoji, index) => (
              <motion.button
                key={index}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
                variants={socialButtonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                {emoji}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h3 className="font-semibold mb-2">Pages</h3>
          <ul className="space-y-1">
            {[
              "Home",
              "About Us",
              "Our Service",
              "Our Works",
              "Blog",
              "Contact Us",
            ].map((item, index) => (
              <motion.li
                key={index}
                variants={linkVariants}
                whileHover="hover"
                className="cursor-pointer"
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h3 className="font-semibold mb-2">Utility Pages</h3>
          <ul className="space-y-1">
            {["404", "Styleguide", "License", "Changelog", "Password"].map(
              (item, index) => (
                <motion.li
                  key={index}
                  variants={linkVariants}
                  whileHover="hover"
                  className="cursor-pointer"
                >
                  {item}
                </motion.li>
              )
            )}
          </ul>
        </motion.div>

        <motion.div className="space-y-3" variants={itemVariants}>
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="font-semibold">Phone:</span> +906 2093 0087
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="font-semibold">Email:</span>{" "}
            weularity@weularity.com
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="font-semibold">Address:</span> <br />
            123 Maplewood Drive, Springfield, <br />
            IL 62704, United States
          </motion.p>
        </motion.div>
      </motion.footer>

      {/* Copyright */}
      <motion.div
        className="border-t border-white/20 text-center text-xs py-6 px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <p>
          Copyright 2025. All rights reserved WEULARITY.
          <span className="ml-2">| Privacy Policy | Terms of Conditions</span>
        </p>
      </motion.div>
    </div>
  );
};

export default Footer;
