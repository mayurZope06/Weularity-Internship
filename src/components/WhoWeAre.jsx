"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Head from "next/head";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
  const pathname = usePathname();
  return (
    <>
      <Head>
        <title>
          About Weularity | Leading Digital Agency India | Website Development &
          SaaS Solutions
        </title>
        <meta
          name="description"
          content="Weularity is a premier digital agency in India founded by Jai Thakur, specializing in website development, SaaS solutions, digital marketing, and brand transformation. Serving clients across India, Canada, and Germany from Jammu."
        />
        <meta
          name="keywords"
          content="digital agency india, website development, SaaS solutions, digital marketing agency, branding agency jammu, web development india, digital transformation, weularity"
        />
        <meta
          property="og:title"
          content="About Weularity | Leading Digital Agency India"
        />
        <meta
          property="og:description"
          content="Founded by Jai Thakur in 2024, Weularity transforms businesses through innovative digital solutions, website development, and SaaS products."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://weularity.com/about" />
        <meta
          property="og:image"
          content="https://weularity.com/images/weularity-about-og.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="About Weularity | Digital Agency India"
        />
        <meta
          name="twitter:description"
          content="Leading digital agency specializing in website development, SaaS solutions, and digital marketing across India, Canada, and Germany."
        />

        {/* Enhanced Organization Schema with Weularity Details */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://weularity.com/#organization",
              name: "Weularity",
              alternateName: "Weularity Digital Marketing",
              description:
                "Leading digital agency in India specializing in website development, SaaS solutions, digital marketing, and brand transformation",
              url: "https://weularity.com",
              logo: {
                "@type": "ImageObject",
                url: "https://weularity.com/logo.png",
                width: 600,
                height: 60,
              },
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
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91-6006594966",
                  contactType: "customer service",
                  areaServed: ["IN", "CA", "DE"],
                },
                {
                  "@type": "ContactPoint",
                  telephone: "+91-8082922021",
                  contactType: "sales",
                  areaServed: ["IN", "CA", "DE"],
                },
              ],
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
              serviceArea: [
                {
                  "@type": "GeoCircle",
                  geoMidpoint: {
                    "@type": "GeoCoordinates",
                    latitude: 32.7266,
                    longitude: 74.857,
                  },
                  geoRadius: "50000",
                },
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Digital Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Website Development",
                      description:
                        "Custom website development and web applications",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "SaaS Solutions",
                      description:
                        "Software as a Service development and implementation",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Digital Marketing",
                      description:
                        "SEO, social media marketing, and digital advertising",
                    },
                  },
                ],
              },
              sameAs: [
                "https://instagram.com/weularitydigitalmarketing",
                "https://linkedin.com/company/103681884",
              ],
            }),
          }}
        />

        {/* About Page Schema */}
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
                "@id": "https://weularity.com/#organization",
              },
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://weularity.com",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "About Us",
                    item: "https://weularity.com/about",
                  },
                ],
              },
            }),
          }}
        />

        <link rel="canonical" href="https://weularity.com/about" />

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
        style={{ backgroundColor: "#000000" }}
        role="main"
        aria-labelledby="who-we-are-heading"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        itemScope
        itemType="https://schema.org/AboutPage"
      >
        <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Breadcrumb Navigation for SEO */}
          <nav aria-label="Breadcrumb" className="sr-only">
            <ol itemScope itemType="https://schema.org/BreadcrumbList">
              <li
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                <a itemProp="item" href="https://weularity.com">
                  <span itemProp="name">Home</span>
                </a>
                <meta itemProp="position" content="1" />
              </li>
              <li
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                <span itemProp="name">About Us</span>
                <meta itemProp="position" content="2" />
              </li>
            </ol>
          </nav>

          {/* Left label */}
          <motion.div
            className="absolute top-20 left-4 right-4 sm:left-10 sm:right-auto text-white text-base sm:text-xl font-medium max-w-full overflow-hidden whitespace-nowrap"
            variants={itemVariants}
            role="banner"
          >
            <span>Who we are –</span>
          </motion.div>

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end min-h-screen pt-32 sm:pt-0">
            <motion.article
              className="w-full max-w-2xl text-left md:mr-6 space-y-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              itemScope
              itemType="https://schema.org/Organization"
            >
              <motion.h1
                id="who-we-are-heading"
                className="text-2xl sm:text-3xl lg:text-5xl font-normal leading-snug tracking-tight max-w-[90vw] break-words"
                variants={itemVariants}
                itemProp="name"
              >
                <span className="sr-only">Weularity - </span>
                TRANSFORMING YOUR <strong>DIGITAL BRAND</strong> WITH IMPACTFUL{" "}
                <strong>DESIGN BRANDING</strong> TO DRIVE SUCCESS
              </motion.h1>

              <motion.div
                className="text-sm sm:text-base md:text-lg text-[#6F6F6F] font-light max-w-[90vw] space-y-4"
                variants={itemVariants}
                itemProp="description"
              >
                <p>
                  <strong>Weularity</strong> is a leading{" "}
                  <strong>digital agency in India</strong> founded in{" "}
                  <time dateTime="2024" itemProp="foundingDate">
                    2024
                  </time>
                  . We specialize in transforming businesses through innovative{" "}
                  <strong>website development</strong>, cutting-edge{" "}
                  <strong>SaaS solutions</strong>, and strategic digital
                  marketing.
                </p>

                <p>
                  Based in{" "}
                  <span
                    itemProp="address"
                    itemScope
                    itemType="https://schema.org/PostalAddress"
                  >
                    <span itemProp="addressLocality">Jammu</span>,{" "}
                    <span itemProp="addressRegion">Jammu & Kashmir</span>,{" "}
                    <span itemProp="addressCountry">India</span>
                  </span>
                  , our team of{" "}
                  <span itemProp="numberOfEmployees">
                    5 skilled professionals
                  </span>{" "}
                  serves clients across{" "}
                  <strong>India, Canada, and Germany</strong>, delivering
                  world-class digital solutions that drive measurable business
                  growth.
                </p>
              </motion.div>

              {pathname !== "/about" && (
                <motion.div variants={itemVariants}>
                  <Link href="/about">
                    <motion.button
                      className="group inline-flex items-center space-x-3 border border-white/30 hover:border-white/60 px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/5"
                      aria-label="Learn more about Weularity's services and team"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                    >
                      <ArrowRight
                        className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                      <span className="text-base font-medium tracking-wide">
                        Discover Our Journey
                      </span>
                    </motion.button>
                  </Link>
                </motion.div>
              )}
            </motion.article>
          </div>
        </div>
      </motion.section>
    </>
  );
}
