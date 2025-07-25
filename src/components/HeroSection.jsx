"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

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

  return (
    <>
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Weularity",
            description:
              "Premier digital agency in Jammu specializing in modern web design, web development, and digital marketing solutions",
            url: "https://weularity.com",
            logo: "https://weularity.com/logo.png",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Jammu",
              addressRegion: "Haryana",
              addressCountry: "India",
            },
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "Business",
              availableLanguage: "English",
            },
            sameAs: [
              "https://linkedin.com/company/weularity",
              "https://twitter.com/weularity",
              "https://instagram.com/weularity",
            ],
            serviceOffered: [
              {
                "@type": "Service",
                name: "Web Design",
                description: "Modern and beautiful website design services",
              },
              {
                "@type": "Service",
                name: "Web Development",
                description: "Custom web application development",
              },
              {
                "@type": "Service",
                name: "Digital Marketing",
                description: "Comprehensive digital marketing solutions",
              },
            ],
          }),
        }}
      />
      <main
        className="relative w-full h-screen overflow-hidden bg-black"
        role="main"
      >
        {/* Video Background with SEO attributes */}
        <section className="absolute inset-0 z-0" aria-label="Hero background">
          <video
            className="w-full h-full object-cover opacity-100"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/bg/bgvideo-poster.jpg"
            aria-label="Weularity digital agency showcase video"
          >
            <source src="/bg/bgvideo.mp4" type="video/mp4" />
            <track
              kind="captions"
              src="/bg/bgvideo-captions.vtt"
              srcLang="en"
              label="English"
            />
          </video>
          <div className="absolute inset-0 bg-black/10" />
        </section>

        {/* Main Content with proper semantic structure */}
        <div className="relative z-10   flex flex-col lg:flex-row lg:items-center lg:justify-between h-full px-6 lg:px-22 py-8 lg:py-0">
          {/* Main Title Section */}
          <header className="flex-1   max-w-4xl mt-16 lg:mt-0">
            <div className="overflow-hidden">
              <h1 className="text-white  font-normal mt-34 lg:mt-0 leading-[0.85] lg:leading-[0.9] md:tracking-[-0.5rem] tracking-tighter">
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
                  FULL-SERVICE
                </motion.div>

                <div className="flex items-center  text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl overflow-hidden">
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
                    DIGITAL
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
                  AGENCY
                </motion.div>
              </h1>
            </div>
          </header>

          {/* Subtitle Section */}
          <section className="flex-1 flex  flex-col items-start lg:items-end justify-start lg:justify-center max-w-md mt-8 lg:mt-0">
            <motion.p
              className="text-white  text-lg lg:text-xl font-light leading-relaxed text-left lg:text-left mb-8 lg:mb-12"
              initial={{ x: 0, y: 30, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{
                duration: 1,
                delay: 2.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              At Weularity, we blend
              <br />
              modern web design
              <br />
              with smart marketing.
            </motion.p>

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
              <button
                className="bg-white text-black px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-300 flex items-center"
                aria-label="Contact Weularity for web design and digital marketing services"
              >
                <span className="mr-2" aria-hidden="true">
                  →
                </span>
                Get Started
              </button>
            </motion.div>
          </section>
        </div>

        {/* Bottom Left - Location with Real Time */}
        <motion.div
          className="absolute bottom-8  left-6 lg:left-22 z-10"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.6,
            delay: 2.6,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          role="status"
          aria-label="Current location and time"
        >
          <div className="flex  items-center text-white text-sm">
            <div
              className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"
              aria-hidden="true"
            ></div>
            <time dateTime={new Date().toISOString()}>
              India, {currentTime}
            </time>
          </div>
        </motion.div>

        {/* Bottom Right - Scroll Indicator */}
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
            className="flex flex-col lg:flex-row items-center text-white text-sm cursor-pointer group"
            aria-label="Scroll down to view more content"
            onClick={() =>
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
            }
          >
            <span className="mb-2 lg:mb-0 lg:mr-3 group-hover:lg:mr-4 transition-all duration-300">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </button>
        </motion.div>
      </main>
    </>
  );
}
