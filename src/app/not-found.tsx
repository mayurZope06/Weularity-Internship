"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

// Properly typed motion variants for TypeScript
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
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

const headingVariants: Variants = {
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

export default function NotFound() {
  return (
    <>
      {/* SEO Meta for 404 page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Page Not Found - Weularity",
            description:
              "The page you're looking for doesn't exist. Return to Weularity's homepage or start a new project.",
            url: "https://weularity.com/404",
            mainEntity: {
              "@type": "Organization",
              "@id": "https://weularity.com/#organization",
            },
          }),
        }}
      />

      <main
        className="relative min-h-screen bg-black text-white flex items-center justify-center overflow-hidden"
        role="main"
        aria-labelledby="not-found-heading"
      >
        {/* Background image with consistent styling */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/footerbg.avif"
            alt="Weularity digital agency background"
            fill
            style={{ objectFit: "cover" }}
            quality={100}
            className="opacity-30"
            sizes="100vw"
            priority
          />
          {/* Enhanced overlay matching your footer style */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/70 to-black/60 z-10"></div>
        </div>

        {/* Content with proper z-index */}
        <div className="relative z-20 w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.section
            className="text-center space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* 404 Number - Matching your hero section style */}
            <motion.div variants={headingVariants}>
              <h1
                id="not-found-heading"
                className="text-8xl sm:text-9xl md:text-[12rem] font-bold tracking-tight leading-none"
                style={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #888888 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                404
              </h1>
            </motion.div>

            {/* Error Message */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                PAGE NOT FOUND
              </h2>
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                The page you&apos;re looking for doesn&apos;t exist or has been
                moved. Let&apos;s get you back to creating amazing{" "}
                <strong>digital solutions</strong>.
              </p>
            </motion.div>

            {/* Action Buttons - Matching your CTA style */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
            >
              <Link
                href="/"
                className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:scale-105"
                aria-label="Return to Weularity homepage"
              >
                <span>Back to Home</span>
                <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>

              <Link
                href="/get-started"
                className="group inline-flex items-center gap-3 border border-white/30 hover:border-white/60 px-8 py-4 rounded-full font-medium hover:bg-white/5 transition-all duration-300"
                aria-label="Start a new project with Weularity"
              >
                <span>Start a Project</span>
                <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>

            {/* Quick Navigation Links */}
            <motion.div variants={itemVariants} className="pt-8">
              <p className="text-gray-400 mb-4">
                Or explore these popular pages:
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
                <span className="text-gray-600">•</span>
                <Link
                  href="/services"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Our Services
                </Link>
                <span className="text-gray-600">•</span>
                <Link
                  href="/portfolio"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Portfolio
                </Link>
                <span className="text-gray-600">•</span>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          </motion.section>
        </div>
      </main>
    </>
  );
}
