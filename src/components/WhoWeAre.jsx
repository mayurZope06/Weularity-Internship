"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Head from "next/head";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function WhoWeAre() {
  return (
    <>
      <Head>
        <title>Who We Are | Digital Brand Transformation Agency</title>
        <meta
          name="description"
          content="Transform your digital brand with impactful design and strategic branding. Weularity help businesses stand out, connect with audiences, and drive conversions through creative solutions."
        />
        <meta
          name="keywords"
          content="digital brand transformation, branding agency, design agency, brand strategy, digital marketing, website development, brand identity"
        />
        <meta
          property="og:title"
          content="Digital Brand Transformation Agency | Who We Are"
        />
        <meta
          property="og:description"
          content="Transforming digital brands with impactful design and strategic branding to drive success."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://weularity.com" />
        <meta
          property="og:image"
          content="https://weularity.com/images/brand-transformation-og.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Digital Brand Transformation Agency"
        />
        <meta
          name="twitter:description"
          content="Transform your digital brand with impactful design and strategic branding."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Weularity",
              description:
                "Digital brand transformation agency specializing in impactful design and strategic branding",
              url: "https://weularity.com",
              logo: "https://yourwebsite.com/logo.png",
              sameAs: [
                "https://facebook.com/youragency",
                "https://twitter.com/youragency",
                "https://linkedin.com/company/youragency",
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Jammu",
                addressLocality: "Jammu",
                addressRegion: "Jammu & Kashmir",
                postalCode: "180018",
                addressCountry: "India",
              },
            }),
          }}
        />
        <link rel="canonical" href="https://weularity.com" />

        {/* Add critical CSS for instant black background */}
        <style jsx global>{`
          html,
          body,
          #__next {
            background-color: #000000 !important;
            color: white;
          }
        `}</style>
      </Head>

      {/* Add immediate black background styles */}
      <div
        className="fixed inset-0 bg-black z-[-1]"
        style={{ backgroundColor: "#000000" }}
      />

      <motion.section
        className="bg-black text-white min-h-screen relative overflow-x-hidden flex items-center"
        style={{ backgroundColor: "#000000" }} // Inline style for immediate application
        role="main"
        aria-labelledby="who-we-are-heading"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Left label */}
          <motion.div
            className="absolute top-20 left-4 right-4 sm:left-10 sm:right-auto text-white text-base sm:text-xl font-medium max-w-full overflow-hidden whitespace-nowrap"
            variants={itemVariants}
          >
            <span>Who we are –</span>
          </motion.div>

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end min-h-screen pt-32 sm:pt-0">
            <motion.div
              className="w-full max-w-2xl text-left md:mr-6 space-y-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h1
                id="who-we-are-heading"
                className="text-2xl sm:text-3xl lg:text-5xl font-normal leading-snug tracking-tight max-w-[90vw] break-words"
                variants={itemVariants}
              >
                TRANSFORMING YOUR DIGITAL BRAND WITH AN IMPACTFUL DESIGN
                BRANDING TO DRIVE SUCCESS.
              </motion.h1>

              <motion.p
                className="text-sm sm:text-base md:text-lg text-[#6F6F6F] font-light max-w-[90vw]"
                variants={itemVariants}
              >
                We specialize in transforming your digital brand through
                impactful design and strategic branding. Our creative approach
                ensures your brand stands out, connects with your target
                audience, and converts visitors into loyal customers.
              </motion.p>

              <motion.div variants={itemVariants}>
                <motion.button
                  className="group inline-flex items-center space-x-3 border border-white/30 hover:border-white/60 px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/5"
                  aria-label="Learn more about our company"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                >
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <span className="text-base font-medium tracking-wide">
                    About Us
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
