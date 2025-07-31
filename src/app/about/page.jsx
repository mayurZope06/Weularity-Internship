// app/about/page.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import {
  FaArrowRight,
  FaUsers,
  FaGlobe,
  FaLightbulb,
  FaRocket,
} from "react-icons/fa";
import AnimatedNumber from "@/components/AnimatedNumber";
import Aboutheader from "./components/Aboutheader";
import Aboutadvantage from "./components/Aboutadvantage";
import Team from "./components/Team";
import WhoWeAre from "../../components/WhoWeAre";
import Successful from "../../components/Successful";

// Animation variants matching your existing components
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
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

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    headline: "Transforming Digital Landscapes Since 2024 - About Weularity",
    description:
      "Learn about Weularity’s journey, team, and mission to empower businesses worldwide with state-of-the-art digital solutions.",
    url: "https://weularity.com/about",
    mainEntity: {
      "@type": "Organization",
      "@id": "https://weularity.com/#organization",
      name: "Weularity",
      url: "https://weularity.com",
      logo: "https://weularity.com/logo.png",
      foundingDate: "2024",
      founder: {
        "@type": "Person",
        name: "Jai Thakur",
        jobTitle: "Founder & CEO",
        description:
          "Jai Thakur, Founder and CEO of Weularity, is a passionate developer and designer specializing in Next.js and data science.",
        image: "https://weularity.com/images/jaib&w.png",
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "VIT",
        },
        sameAs: [
          "https://instagram.com/jai",
          "https://twitter.com/jai",
          "https://linkedin.com/in/jai",
          "https://jai-thakur-portfolio.example.com",
        ],
      },
      numberOfEmployees: "5",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gandhi Nagar",
        addressLocality: "Jammu",
        addressRegion: "Jammu & Kashmir",
        postalCode: "180018",
        addressCountry: "India",
      },
      areaServed: [
        {
          "@type": "Country",
          name: "India",
        },
        {
          "@type": "Country",
          name: "Canada",
        },
        {
          "@type": "Country",
          name: "Germany",
        },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: "+91-600659496",
          email: "info@weularity.com",
          areaServed: ["IN", "CA", "DE"],
          availableLanguage: ["English", "Hindi"],
        },
      ],
    },
  };
  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>About Us - Weularity | Digital Agency India</title>
        <meta
          name="description"
          content="Discover Weularity’s inspiring journey, dedicated team, and innovative digital services elevating businesses across India, Canada, and Germany."
        />
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About Us - Weularity" />
        <meta
          property="og:description"
          content="Learn about Weularity's journey, team, and mission to empower businesses worldwide with digital solutions."
        />
        <meta property="og:url" content="https://weularity.com/about" />
        <meta
          property="og:image"
          content="https://weularity.com/og-image-about.jpg"
        />{" "}
        {/* Replace with actual URL */}
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us - Weularity" />
        <meta
          name="twitter:description"
          content="Discover Weularity's dedicated team and innovative digital services delivering success globally."
        />
        <meta
          name="twitter:image"
          content="https://weularity.com/og-image-about.jpg"
        />
        {/* Canonical */}
        <link rel="canonical" href="https://weularity.com/about" />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          key="about-jsonld"
        />
      </Head>
      {/* SEO Schema for About Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": "https://weularity.com/about/#aboutpage",
            name: "About Weularity - Digital Agency India",
            description:
              "Learn about Weularity's journey, team, and mission to transform businesses through innovative digital solutions",
            url: "https://weularity.com/about",
            mainEntity: {
              "@type": "Organization",
              "@id": "https://weularity.com/#organization",
              name: "Weularity",
              foundingDate: "2024",
              founder: {
                "@type": "Person",
                name: "Jai Thakur",
                jobTitle: "Founder & CEO",
                description:
                  "CSE graduate pursuing Masters in Data Science from VIT",
              },
              numberOfEmployees: "5",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Gandhi Nagar",
                addressLocality: "Jammu",
                addressRegion: "Jammu & Kashmir",
                postalCode: "180018",
                addressCountry: "India",
              },
              areaServed: [
                { "@type": "Country", name: "India" },
                { "@type": "Country", name: "Canada" },
                { "@type": "Country", name: "Germany" },
              ],
            },
          }),
        }}
      />

      <main className="bg-black text-white min-h-screen pt-16">
        {/* Hero Section */}
        <motion.section
          className="min-h-screen flex items-center px-4 sm:px-6 lg:px-28 py-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left Content */}
              <motion.div className="space-y-8" variants={itemVariants}>
                <div>
                  <motion.h1
                    className="text-4xl sm:text-5xl lg:text-6xl font-light leading-tight tracking-tight"
                    variants={headingVariants}
                  >
                    TRANSFORMING <strong>DIGITAL LANDSCAPES</strong> SINCE{" "}
                    <strong>2024</strong>
                  </motion.h1>
                </div>

                <motion.p
                  className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl"
                  variants={itemVariants}
                >
                  <strong>Weularity </strong> is a leading digital agency
                  specializing in website development, SaaS solutions, and
                  comprehensive digital transformation for businesses across
                  India, Canada, and Germany.
                </motion.p>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  variants={itemVariants}
                >
                  <Link
                    href="/get-started"
                    className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:scale-105"
                  >
                    <span>Start Your Project</span>
                    <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>

                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 border border-white/30 hover:border-white/60 px-8 py-4 rounded-full font-medium hover:bg-white/5 transition-all duration-300"
                  >
                    <span>Get In Touch</span>
                    <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </motion.div>
              </motion.div>

              {/* Right Image */}
              <motion.div className="relative" variants={itemVariants}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/aboutus.avif" // Add your team/office image here
                    alt="Weularity team working on digital solutions"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          className="py-20 px-4 sm:px-6 lg:px-28"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
              variants={containerVariants}
            >
              <motion.div
                className="text-center flex flex-col items-center"
                variants={itemVariants}
              >
                <AnimatedNumber
                  value={25}
                  className="text-4xl md:text-6xl font-bold text-white leading-none"
                />
                <p className="text-[#6f6f6f] mt-2 text-center">
                  Projects Completed
                </p>
              </motion.div>

              <motion.div
                className="text-center flex flex-col items-center"
                variants={itemVariants}
              >
                <AnimatedNumber
                  value={5}
                  className="text-4xl md:text-6xl font-bold text-white leading-none"
                />
                <p className="text-[#6f6f6f] mt-2 text-center">Team Members</p>
              </motion.div>

              <motion.div
                className="text-center flex flex-col items-center"
                variants={itemVariants}
              >
                <div className="flex items-baseline justify-center">
                  <AnimatedNumber
                    value={99}
                    className="text-4xl md:text-6xl font-bold text-white leading-none"
                  />
                  <span className="text-2xl md:text-4xl font-bold ml-1">%</span>
                </div>
                <p className="text-[#6f6f6f] mt-2 text-center">
                  Client Satisfaction
                </p>
              </motion.div>

              <motion.div
                className="text-center flex flex-col items-center"
                variants={itemVariants}
              >
                <AnimatedNumber
                  value={3}
                  className="text-4xl md:text-6xl font-bold text-white leading-none"
                />
                <p className="text-[#6f6f6f] mt-2 text-center">
                  Countries Served
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <Aboutheader />
        <WhoWeAre />
        <Successful />
        <Aboutadvantage />
        <Team />

        {/* Values Section */}
        <motion.section
          className="py-20 px-4 sm:px-6 lg:px-28 bg-[#151517]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="max-w-7xl mx-auto">
            <motion.div className="text-center mb-16" variants={itemVariants}>
              <p className="text-base text-[#a7a4a4] mb-4">Our Values -</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight tracking-tight">
                WHAT <strong>DRIVES US</strong> FORWARD
              </h2>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={containerVariants}
            >
              <motion.div
                className="text-center p-6 rounded-xl border border-white/10 hover:border-white/20 transition-colors duration-300"
                variants={itemVariants}
              >
                <FaLightbulb className="w-12 h-12 text-[#6f6f6f] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Innovation</h3>
                <p className="text-[#a7a4a4]">
                  Pushing boundaries with cutting-edge solutions and creative
                  approaches to solve complex digital challenges.
                </p>
              </motion.div>

              <motion.div
                className="text-center p-6 rounded-xl border border-white/10 hover:border-white/20 transition-colors duration-300"
                variants={itemVariants}
              >
                <FaUsers className="w-12 h-12 text-[#6f6f6f] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Collaboration</h3>
                <p className="text-[#a7a4a4]">
                  Working closely with clients as partners to understand their
                  vision and deliver solutions that exceed expectations.
                </p>
              </motion.div>

              <motion.div
                className="text-center p-6 rounded-xl border border-white/10 hover:border-white/20 transition-colors duration-300"
                variants={itemVariants}
              >
                <FaRocket className="w-12 h-12 text-[#6f6f6f] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Excellence</h3>
                <p className="text-[#a7a4a4]">
                  Maintaining the highest standards in code quality, design
                  aesthetics, and project delivery timelines.
                </p>
              </motion.div>

              <motion.div
                className="text-center p-6 rounded-xl border border-white/10 hover:border-white/20 transition-colors duration-300"
                variants={itemVariants}
              >
                <FaGlobe className="w-12 h-12 text-[#6f6f6f] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Global Impact</h3>
                <p className="text-[#a7a4a4]">
                  Creating digital solutions that transcend borders and make a
                  meaningful impact on businesses worldwide.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </main>
    </>
  );
}
