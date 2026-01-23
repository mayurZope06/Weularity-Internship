"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import {
  ArrowRight,
  Monitor,
  Smartphone,
  Send,
  Palette,
  Code,
  TrendingUp,
  Search,
  Mail,
} from "lucide-react";
import FlipCard from "./animata/card/flip-card";

export default function Services() {
  const router = useRouter();
  const pathname = usePathname();
  const isServicesPage = pathname === "/services";

  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  // Framer Motion Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  const containerStagger = {
    visible: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <>
      {/* Services Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://weularity.com/services/#services",
            provider: {
              "@type": "Organization",
              "@id": "https://weularity.com/#organization",
              name: "Weularity",
              url: "https://weularity.com",
            },
            serviceType: "Digital Agency Services",
            name: "Complete Digital Solutions",
            description:
              "Comprehensive digital services including website development, SaaS solutions, UI/UX design, branding, and digital marketing",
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
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Digital Services Catalog",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Website Development",
                    description:
                      "Custom website development and web applications using modern technologies",
                    serviceType: "Web Development",
                    category: "Technology",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "SaaS Solutions",
                    description:
                      "Software as a Service development and implementation",
                    serviceType: "SaaS Development",
                    category: "Technology",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "UI/UX Design",
                    description:
                      "User interface and user experience design for web and mobile applications",
                    serviceType: "Design",
                    category: "Design",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Branding & Identity",
                    description:
                      "Brand strategy, visual identity, and brand guidelines development",
                    serviceType: "Branding",
                    category: "Marketing",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Digital Marketing",
                    description:
                      "Social media marketing, content creation, and digital advertising",
                    serviceType: "Digital Marketing",
                    category: "Marketing",
                  },
                },
              ],
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "25",
              bestRating: "5",
            },
          }),
        }}
      />

      <main
        ref={containerRef}
        className="relative bg-black overflow-hidden"
        role="main"
        aria-labelledby="services-heading"
        itemScope
        itemType="https://schema.org/Service"
      >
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
              <span itemProp="name">Services</span>
              <meta itemProp="position" content="2" />
            </li>
          </ol>
        </nav>

        {/* Header Section */}
        <motion.header
          className="h-[60vh] px-4 md:px-16 flex items-center"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="md:flex space-y-6 md:space-y-0 w-full justify-between px-2 md:px-8 items-start">
            <motion.div className="pt-[0.2em]">
              <p className="text-base md:text-2xl font-light text-white">
                Services We Provide -
              </p>
            </motion.div>
            <div className="text-right uppercase">
              <motion.h1
                id="services-heading"
                className="text-3xl md:text-[6vw] text-left leading-none text-white font-light tracking-tight"
                variants={fadeUp}
                itemProp="name"
              >
                Expert <strong>Services</strong>
              </motion.h1>
              <motion.h2
                className="text-3xl md:text-[6vw] text-left leading-none text-white font-light tracking-tight mt-2"
                variants={fadeUp}
              >
                To Drive <strong>Success</strong>
              </motion.h2>
            </div>
          </div>
        </motion.header>

        {/* Services Grid */}
        <motion.section
          className="px-4 md:px-16 pb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerStagger}
          aria-label="Our digital services and client satisfaction"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 auto-rows-max gap-6 max-w-7xl mx-auto">
            {/* Top Left - Statistics */}
            <motion.aside
              className="lg:row-span-1 flex items-center justify-center lg:justify-start"
              variants={fadeUp}
              role="complementary"
              aria-labelledby="satisfaction-rate"
            >
              <div
                className="text-white px-2 h-full w-full"
                itemScope
                itemType="https://schema.org/Rating"
              >
                <div
                  className="text-5xl md:text-9xl font-light leading-none mb-4"
                  itemProp="ratingValue"
                  aria-label="90 percent client satisfaction rate"
                >
                  99%
                </div>
                <p
                  id="satisfaction-rate"
                  className="text-lg font-light text-gray-300"
                  itemProp="description"
                >
                  <strong>Client Satisfaction Rate</strong> for{" "}
                  <strong>Digital Agency Services</strong>
                </p>
                <meta itemProp="bestRating" content="100" />
                <meta itemProp="worstRating" content="0" />
              </div>
            </motion.aside>

            {/* Top Right - Cards */}
            <motion.section
              className="lg:col-span-2 lg:row-span-1 grid grid-cols-1 md:grid-cols-2 gap-4"
              variants={containerStagger}
              aria-label="Core development and branding services"
            >
              <motion.article
                variants={fadeUp}
                itemScope
                itemType="https://schema.org/Service"
              >
                <FlipCard
                  icon={Code}
                  title="WEB & APP DEVELOPMENT"
                  description="We build fast, responsive, and scalable websites and applications tailored to your business goals."
                  subtitle="Custom Development"
                  slug="web-app-development"
                />
                <div className="sr-only">
                  <h3 itemProp="name">Website Development & SaaS Solutions</h3>
                  <p itemProp="description">
                    Professional website development and SaaS solutions by
                    Weularity digital agency. Custom web applications,
                    responsive design, and scalable architecture for businesses
                    in India, Canada, and Germany.
                  </p>
                  <span itemProp="serviceType">Website Development</span>
                  <span itemProp="category">Technology</span>
                </div>
              </motion.article>

              <motion.article
                variants={fadeUp}
                itemScope
                itemType="https://schema.org/Service"
              >
                <FlipCard
                  icon={Palette}
                  title="BRANDING & IDENTITY"
                  description="We craft compelling brand visuals and guidelines that define and differentiate your presence."
                  subtitle="Brand Strategy"
                  slug="branding-identity"
                />
                <div className="sr-only">
                  <h3 itemProp="name">Branding & Digital Identity</h3>
                  <p itemProp="description">
                    Complete branding solutions including logo design, brand
                    guidelines, and digital identity development for businesses
                    seeking strong market presence.
                  </p>
                  <span itemProp="serviceType">Branding</span>
                  <span itemProp="category">Marketing</span>
                </div>
              </motion.article>
            </motion.section>

            {/* Second Row - Cards */}
            <motion.section
              className="lg:col-start-1 lg:row-start-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              variants={containerStagger}
              aria-label="Digital marketing and design services"
            >
              <motion.article
                variants={fadeUp}
                itemScope
                itemType="https://schema.org/Service"
              >
                <FlipCard
                  icon={Send}
                  title="SOCIAL MEDIA & CONTENT"
                  description="We create and manage engaging content that builds community and drives meaningful interactions."
                  subtitle="Content Strategy"
                  slug="social-media-content"
                />
                <div className="sr-only">
                  <h3 itemProp="name">Digital Marketing & Social Media</h3>
                  <p itemProp="description">
                    Comprehensive digital marketing services including social
                    media management, content creation, and SEO optimization for
                    enhanced online visibility.
                  </p>
                  <span itemProp="serviceType">Digital Marketing</span>
                  <span itemProp="category">Marketing</span>
                </div>
              </motion.article>

              <motion.article
                variants={fadeUp}
                itemScope
                itemType="https://schema.org/Service"
              >
                <FlipCard
                  icon={Monitor}
                  title="UI/UX DESIGN"
                  description="We design intuitive and visually striking interfaces that enhance user experience across web and mobile."
                  subtitle="Experience Design"
                  slug="ui-ux-design"
                />
                <div className="sr-only">
                  <h3 itemProp="name">UI/UX Design Services</h3>
                  <p itemProp="description">
                    Professional UI/UX design for web and mobile applications,
                    focusing on user experience optimization and
                    conversion-driven interface design.
                  </p>
                  <span itemProp="serviceType">UI/UX Design</span>
                  <span itemProp="category">Design</span>
                </div>
              </motion.article>

              {isServicesPage && (
                <motion.article
                  variants={fadeUp}
                  itemScope
                  itemType="https://schema.org/Service"
                >
                  <FlipCard
                    icon={TrendingUp}
                    title="DIGITAL MARKETING"
                    description="We drive traffic, leads, and conversions through performance-driven digital marketing strategies."
                    subtitle="Growth Marketing"
                    slug="digital-marketing"
                  />
                  <div className="sr-only">
                    <h3 itemProp="name">Digital Marketing</h3>
                    <p itemProp="description">
                      SEO, paid ads, content marketing, and social media
                      strategies to grow your business online.
                    </p>
                    <span itemProp="serviceType">Digital Marketing</span>
                    <span itemProp="category">Marketing</span>
                  </div>
                </motion.article>
              )}
            </motion.section>

            {/* Third Row - Cards */}
            {isServicesPage && (
              <motion.section
                className="lg:col-start-1 lg:row-start-3 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                variants={containerStagger}
                aria-label="Seo"
              >
                <motion.article
                  variants={fadeUp}
                  itemScope
                  itemType="https://schema.org/Service"
                >
                  <FlipCard
                    icon={Search}
                    title="SEO OPTIMIZATION"
                    description="We improve your search rankings and organic visibility to drive long-term growth."
                    subtitle="Search Visibility"
                    slug="seo"
                  />
                  <div className="sr-only">
                    <h3 itemProp="name">SEO Optimization</h3>
                    <p itemProp="description">
                      Technical SEO, on-page optimization, and content strategy
                      to rank higher on Google.
                    </p>
                    <span itemProp="serviceType">SEO</span>
                    <span itemProp="category">Marketing</span>
                  </div>
                </motion.article>
                <motion.article
                  variants={fadeUp}
                  itemScope
                  itemType="https://schema.org/Service"
                >
                  <FlipCard
                    icon={Mail} // you can change to Mail icon later
                    title="BUSINESS EMAIL"
                    description="Professional business email setup for secure, reliable, and branded communication."
                    subtitle="Email Infrastructure"
                    slug="business-email"
                  />
                  <div className="sr-only">
                    <h3 itemProp="name">Business Email Setup</h3>
                    <p itemProp="description">
                      Professional business email solutions including
                      domain-based email, Google Workspace or Microsoft 365
                      setup, security configuration, and team onboarding.
                    </p>
                    <span itemProp="serviceType">Business Email</span>
                    <span itemProp="category">Infrastructure</span>
                  </div>
                </motion.article>
              </motion.section>
            )}

            {/* Bottom Right - Button */}
            {pathname !== "/services" && (
              <motion.aside
                className="lg:col-start-3 lg:row-start-2 flex md:py-6 items-end justify-center"
                variants={fadeUp}
                role="complementary"
              >
                <div className="text-center lg:text-left">
                  <p className="text-[#6F6F6F] text-sm mb-6 max-w-xs">
                    Enable businesses to thrive online by delivering tailored{" "}
                    <strong>website development</strong> and{" "}
                    <strong>digital solutions</strong>
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="border border-[#6F6F6F] hover:border-gray-400 rounded-full px-6 py-3 text-white text-sm transition-colors flex items-center gap-2 mx-auto lg:mx-0"
                    aria-label="View all digital services offered by Weularity"
                    type="button"
                    onClick={() => router.push("/services")}
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                    Explore All Services
                  </motion.button>
                </div>
              </motion.aside>
            )}
          </div>
        </motion.section>

        {/* Hidden SEO content for additional context */}
        <div className="sr-only">
          <h2>Weularity Digital Agency Services</h2>
          <p>
            Weularity offers comprehensive digital solutions including website
            development, SaaS solutions, UI/UX design, branding, and digital
            marketing services. Based in Jammu, India, we serve clients globally
            across India, Canada, and Germany.
          </p>
          <ul>
            <li>
              Custom Website Development - Responsive, scalable web solutions
            </li>
            <li>
              SaaS Solutions - Software as a Service development and deployment
            </li>
            <li>
              UI/UX Design - User-centered design for web and mobile
              applications
            </li>
            <li>
              Digital Marketing - SEO, social media, and online advertising
            </li>
            <li>
              Branding & Identity - Complete brand strategy and visual identity
            </li>
          </ul>
        </div>
      </main>
    </>
  );
}
