"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function HeroSection() {
  const [currentTime, setCurrentTime] = useState("");
  const [targetWidth, setTargetWidth] = useState(70);

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      setTargetWidth(screenWidth >= 1024 ? 220 : 60);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const istTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setCurrentTime(istTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Enhanced schema markup with correct Weularity data
  const heroSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://weularity.com/#organization",
    name: "Weularity",
    alternateName: "Weularity Digital Agency",
    description:
      "Forward-thinking digital agency transforming ideas into impactful digital experiences. Specializing in custom website development, SaaS solutions, and digital marketing for businesses worldwide.",
    url: "https://weularity.com",
    logo: "https://weularity.com/images/logo.png",
    image: "https://weularity.com/images/hero-bg.jpg",
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Jai Thakur",
      jobTitle: "Founder & CEO",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "VIT (Vellore Institute of Technology)",
      },
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gandhi Nagar",
      addressLocality: "Jammu",
      addressRegion: "Jammu & Kashmir", // Fixed from Haryana
      postalCode: "180001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 32.7266,
      longitude: 74.857,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-600-659-4966",
        contactType: "customer service",
        areaServed: ["IN", "CA", "DE"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: [
      "https://www.instagram.com/weularitydigitalmarketing/",
      "https://www.linkedin.com/company/103681884/",
      "https://facebook.com/weularity",
      "https://twitter.com/weularity",
    ],
    serviceOffered: [
      {
        "@type": "Service",
        name: "Custom Website Development",
        description:
          "High-quality custom websites that catch anyone's eye using cutting-edge technology",
        serviceType: "Website Development",
        areaServed: ["India", "Canada", "Germany"],
      },
      {
        "@type": "Service",
        name: "SaaS Solutions",
        description:
          "Robust SaaS platforms and modern web applications for businesses",
        serviceType: "Software Development",
        areaServed: ["India", "Canada", "Germany"],
      },
      {
        "@type": "Service",
        name: "Digital Marketing",
        description:
          "Comprehensive digital marketing strategies including SEO, social media, and content marketing",
        serviceType: "Digital Marketing",
        areaServed: ["India", "Canada", "Germany"],
      },
      {
        "@type": "Service",
        name: "Branding & Identity Design",
        description:
          "Complete brand identity design and logo creation services",
        serviceType: "Branding",
        areaServed: ["India", "Canada", "Germany"],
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
            name: "Free Digital Consultation",
            description: "Free consultation for businesses worldwide",
          },
          price: "0",
          priceCurrency: "INR",
        },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "15",
    },
    slogan: "Transforming Ideas into Digital Experiences",
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://weularity.com/#webpage",
    url: "https://weularity.com",
    name: "Weularity - Full-Service Digital Agency | Custom Website Development & Digital Marketing",
    description:
      "Transform your ideas into digital reality with Weularity. We specialize in custom website development, SaaS solutions, and digital marketing for startups and enterprises worldwide.",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://weularity.com/#website",
    },
    about: {
      "@type": "Organization",
      "@id": "https://weularity.com/#organization",
    },
    mainEntity: {
      "@type": "Organization",
      "@id": "https://weularity.com/#organization",
    },
    inLanguage: "en-US",
    datePublished: "2024-01-01",
    dateModified: new Date().toISOString().split("T")[0],
  };

  return (
    <>
      {/* Enhanced SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(heroSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema),
        }}
      />

      <main
        className="relative w-full h-screen overflow-hidden bg-black"
        role="main"
        itemScope
        itemType="https://schema.org/Organization"
      >
        {/* Enhanced Video Background with better SEO attributes */}
        <section
          className="absolute inset-0 z-0"
          aria-label="Weularity digital agency showcase"
        >
          <video
            className="w-full h-full object-cover opacity-100"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="#"
            aria-label="Weularity digital agency showcasing custom website development and digital marketing services"
            title="Weularity Digital Agency - Custom Website Development & Digital Marketing"
          >
            <source src="/bg/bgvideo.mp4" type="video/mp4" />
            <source src="/bg/bgvideo.webm" type="video/webm" />
            <track
              kind="captions"
              src="#"
              srcLang="en"
              label="English captions"
              default
            />
            {/* Fallback for users without video support */}
            <img
              src="/bg/bgvideo-poster.png"
              alt="Weularity Digital Agency - Full-Service Digital Solutions"
              className="w-full h-full object-cover"
            />
          </video>
          <div className="absolute inset-0 bg-black/10" />
        </section>

        {/* Main Content with enhanced semantic structure */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between h-full px-6 lg:px-22 py-8 lg:py-0">
          {/* Enhanced Main Title Section */}
          <header className="flex-1 max-w-4xl mt-16 lg:mt-0">
            <div className="overflow-hidden">
              {/* Primary H1 with keyword optimization */}
              <h1
                className="text-white font-normal mt-34 lg:mt-0 leading-[0.85] lg:leading-[0.9] md:tracking-[-0.5rem] tracking-tighter"
                itemProp="name"
              >
                <motion.div
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                >
                  <span className="sr-only">Weularity - </span>WE - BUILD &
                </motion.div>

                <div className="flex items-center text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl overflow-hidden">
                  <motion.div
                    className="h-[2px] bg-white mr-4 lg:mr-8"
                    initial={{ width: 0 }}
                    animate={{ width: targetWidth }}
                    transition={{
                      duration: 1.2,
                      delay: 1.0,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    aria-hidden="true"
                  />

                  <motion.div
                    initial={{ x: -48, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 1.4,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                  >
                    MANAGE
                  </motion.div>
                </div>

                <motion.div
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 1.8,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                >
                  WEBSITES
                </motion.div>
              </h1>

              {/* Hidden H2 for SEO context */}
              <h2 className="sr-only">
                Custom Website Development, SaaS Solutions, and Digital
                Marketing Services by Weularity
              </h2>
            </div>
          </header>

          {/* Enhanced Subtitle Section */}
          <section
            className="flex-1 flex flex-col items-start lg:items-end justify-start lg:justify-center max-w-md mt-8 lg:mt-0"
            aria-labelledby="hero-description"
          >
            <motion.div
              initial={{ x: 0, y: 30, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{
                duration: 1,
                delay: 2.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <p
                id="hero-description"
                className="text-white text-lg lg:text-xl font-light leading-relaxed text-left lg:text-left mb-8 lg:mb-12"
                itemProp="description"
              >
                At <strong itemProp="name">Weularity</strong>, we design,
                develop, and manage
                <strong> digital solutions</strong> that help 
                <strong> businesses grow</strong>.
              </p>

              <div className="flex flex-row gap-4">
                <a
                href="/get-started"
                className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-300 flex items-center group"
                aria-label="Start your digital transformation project with Weularity"
                itemProp="url"
              >
                <span
                  className="mr-2 group-hover:translate-x-1 transition-transform duration-300"
                  aria-hidden="true"
                >
                </span>
                Get Quote
              </a>

                <Link href="https://www.weularity.com/support">
                  <button className="flex items-center gap-2 border border-white text-white px-6 py-3 rounded-full text-sm hover:bg-white hover:text-black transition-all duration-300">
                    Get Support
                  </button>
                </Link>
              </div>

              {/* Enhanced keywords for SEO */}
              <div className="sr-only">
                <p>
                  Founded by Jai Thakur in 2024, Weularity serves startups and
                  enterprises across India, Canada, and Germany with
                  cutting-edge web development, mobile app development,
                  branding, and digital marketing solutions.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="lg:hidden"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: 2.6,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {/* <a
                href="/get-started"
                className="bg-white text-black px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-300 flex items-center group"
                aria-label="Start your digital transformation project with Weularity"
                itemProp="url"
              >
                <span
                  className="mr-2 group-hover:translate-x-1 transition-transform duration-300"
                  aria-hidden="true"
                >
                  →
                </span>
                Get Quote
              </a> */}
            </motion.div>
          </section>
        </div>

        {/* Enhanced Bottom Left - Location with Real Time */}
        <motion.address
          className="absolute bottom-8 left-6 lg:left-22 z-10 not-italic"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.6,
            delay: 2.6,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          role="status"
          aria-label="Weularity location and current time"
          itemProp="address"
          itemScope
          itemType="https://schema.org/PostalAddress"
        >
          <div className="flex items-center text-white text-sm">
            <div
              className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"
              aria-hidden="true"
              title="Currently online and available"
            ></div>

            <span itemProp="addressCountry"> India</span>
            <time
              dateTime={new Date().toISOString()}
              className="ml-2"
              title="Current local time in India"
            >
              {currentTime} IST
            </time>
          </div>
        </motion.address>

        {/* Enhanced Bottom Right - Scroll Indicator */}
        <motion.div
          className="hidden sm:block absolute bottom-8 right-6 lg:right-22 z-10"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.6,
            delay: 2.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          <button
            className="flex flex-col lg:flex-row items-center text-white text-sm cursor-pointer group focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 rounded-lg p-2"
            aria-label="Scroll down to explore our digital services and portfolio"
            onClick={() =>
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
            }
            type="button"
          >
            <span className="mb-2 lg:mb-0 lg:mr-3 group-hover:lg:mr-4 transition-all duration-300">
              Explore Our Services
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              aria-hidden="true"
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </button>
        </motion.div>

        {/* Additional SEO content (hidden but crawlable) */}
        <div className="sr-only">
          <h3>Our Digital Services</h3>
          <ul>
            <li>Custom Website Development and Modern Web Applications</li>
            <li>SaaS Platform Development and Cloud Solutions</li>
            <li>Digital Marketing and SEO Services</li>
            <li>Brand Identity Design and Logo Creation</li>
            <li>UI/UX Design and User Experience Optimization</li>
            <li>E-commerce Development and Online Store Solutions</li>
          </ul>

          <h3>Serving Clients Worldwide</h3>
          <p>
            Based in Jammu, India, Weularity proudly serves innovative
            businesses across India, Canada, and Germany with comprehensive
            digital solutions that drive growth and success.
          </p>
        </div>
      </main>
    </>
  );
}
