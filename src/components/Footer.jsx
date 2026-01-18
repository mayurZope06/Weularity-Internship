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
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  // Your existing animation variants...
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

  // Updated social media links data (only 4 platforms)
  const socialLinks = [
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/weularityagency/",
      label: "Follow Weularity on Instagram",
      color: "hover:bg-pink-500/20",
    },
    {
      icon: FaLinkedinIn,
      href: "https://linkedin.com/company/103681884",
      label: "Connect with Weularity on LinkedIn",
      color: "hover:bg-blue-500/20",
    },
    {
      icon: FaTwitter,
      href: "https://twitter.com/weularity",
      label: "Follow Weularity on Twitter",
      color: "hover:bg-sky-500/20",
    },
    {
      icon: FaDiscord,
      href: "https://discord.gg/weularity",
      label: "Join Weularity Discord Community",
      color: "hover:bg-indigo-500/20",
    },
  ];

  // Navigation data
  const navigationPages = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  const servicePages = [
    { name: "Website Development", href: "/services/web-app-development" },
    { name: "SEO", href: "/services/seo" },
    { name: "Digital Marketing", href: "/services/digital-marketing" },
    { name: "UI/UX Design", href: "/services/ui-ux-design" },
    { name: "Branding & Identity", href: "/services/branding-identity" },
    { name: "Social Media Management", href: "/services/social-media-content" },
  ];

  const companyPages = [
    { name: "Career Opportunities", href: "/careers" },
    { name: "Client Testimonials", href: "/testimonials" },
    { name: "Case Studies", href: "/works" },
    { name: "Our Process", href: "/process" },
    { name: "Get Quote", href: "/get-started" },
    { name: "Support", href: "/support" },
  ];

  return (
    <>
      {/* Enhanced Footer Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://weularity.com/#organization",
            name: "Weularity",
            url: "https://weularity.com",
            logo: "https://weularity.com/logo.png",
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+91-6006594966",
                contactType: "customer service",
                areaServed: ["IN", "CA", "DE"],
                availableLanguage: ["English", "Hindi"],
              },
              {
                "@type": "ContactPoint",
                email: "info@weularity.com",
                contactType: "customer support",
              },
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Gandhi Nagar",
              addressLocality: "Jammu",
              addressRegion: "Jammu & Kashmir",
              postalCode: "180018",
              addressCountry: "India",
            },
            sameAs: [
              "https://instagram.com/weularitydigitalmarketing",
              "https://linkedin.com/company/103681884",
              "https://twitter.com/weularity",
              "https://discord.gg/weularity",
            ],
          }),
        }}
      />

      <div
        className="relative text-white overflow-hidden"
        style={{
          background: "transparent",
          minHeight: "100vh",
        }}
        role="contentinfo"
        aria-label="Weularity footer section"
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/footerbg.avif"
            alt="Weularity digital agency footer background"
            fill
            style={{ objectFit: "cover" }}
            quality={100}
            className="opacity-100"
            sizes="100vw"
          />
          {/* Enhanced overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20 z-10"></div>
        </div>

        {/* Content with proper z-index */}
        <div className="relative z-20">
          {/* Top CTA Section */}
          <motion.section
            className="py-20 md:py-32 lg:py-40 text-center px-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            aria-labelledby="cta-heading"
          >
            <motion.h1
              id="cta-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-4 md:mb-6"
              variants={headingVariants}
            >
              LET&apos;S WORK TOGETHER
            </motion.h1>
            <motion.p
              className="text-base md:text-lg lg:text-xl text-[#6f6f6f] mb-6 md:mb-8 max-w-2xl mx-auto px-4"
              variants={itemVariants}
            >
              Ready to transform your business with cutting-edge digital
              solutions? Let's create something amazing together.
            </motion.p>
            <motion.div variants={itemVariants}>
              <Link
                href="/get-started"
                className="group inline-flex items-center gap-3 bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:scale-105 text-sm md:text-base"
                aria-label="Start your digital transformation project with Weularity"
              >
                <span>Start Your Project</span>
                <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </motion.section>

          {/* Footer Content with Responsive Layout */}
          <motion.footer
            className="px-4 sm:px-6 md:px-8 lg:px-28 py-12 md:py-20 lg:py-24 text-sm md:text-base"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {/* Desktop Layout - Keep your custom layout */}
            <div className="hidden lg:grid lg:grid-cols-[1fr_20px_1fr_1fr_1fr] lg:gap-0">
              {/* Company Info & Social Links - Takes more space */}
              <motion.div
                className="space-y-6"
                variants={itemVariants}
                itemScope
                itemType="https://schema.org/Organization"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-4" itemProp="name">
                    WEULARITY
                  </h2>
                  <p
                    className="text-[#A7A4A4] mb-6 text-base leading-relaxed"
                    itemProp="description"
                  >
                    Leading <strong>digital agency in India</strong>{" "}
                    specializing in website development, SaaS solutions, and
                    digital transformation.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-4 text-white text-lg">
                    Connect with us:
                  </h3>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => {
                      const IconComponent = social.icon;
                      return (
                        <motion.a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-12 h-12 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 ${social.color} hover:scale-110`}
                          variants={socialButtonVariants}
                          whileHover="hover"
                          whileTap="tap"
                          aria-label={social.label}
                          itemProp="sameAs"
                        >
                          <IconComponent className="w-5 h-5" />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

              {/* Spacer column for larger gap */}
              <div className="flex w-[800px] justify-between ml-46">
                {/* Company Navigation */}
                <motion.nav
                  variants={itemVariants}
                  aria-label="Main navigation"
                >
                  <h3 className="font-semibold mb-6 text-white text-lg">
                    Company
                  </h3>
                  <ul className="space-y-3">
                    {navigationPages.map((page, index) => (
                      <motion.li
                        key={index}
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        <Link
                          href={page.href}
                          className="text-[#A7A4A4] hover:text-white transition-colors duration-200 flex items-center group text-base"
                        >
                          <span className="group-hover:translate-x-1 transition-transform duration-200">
                            {page.name}
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </motion.nav>

                {/* Services */}
                <motion.nav
                  variants={itemVariants}
                  aria-label="Services navigation"
                >
                  <h3 className="font-semibold mb-6 text-white text-lg">
                    Our Services
                  </h3>
                  <ul className="space-y-3">
                    {servicePages.map((service, index) => (
                      <motion.li
                        key={index}
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        <Link
                          href={service.href}
                          className="text-[#A7A4A4] hover:text-white transition-colors duration-200 flex items-center group text-base"
                        >
                          <span className="group-hover:translate-x-1 transition-transform duration-200">
                            {service.name}
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </motion.nav>

                {/* Quick Actions */}
                <motion.nav
                  variants={itemVariants}
                  aria-label="Quick actions navigation"
                >
                  <h3 className="font-semibold mb-6 text-white text-lg">
                    Quick Actions
                  </h3>
                  <ul className="space-y-3">
                    {companyPages.map((page, index) => (
                      <motion.li
                        key={index}
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        <Link
                          href={page.href}
                          className="text-[#A7A4A4] hover:text-white transition-colors duration-200 flex items-center group text-base"
                        >
                          <span className="group-hover:translate-x-1 transition-transform duration-200">
                            {page.name}
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </motion.nav>
              </div>
            </div>

            {/* Mobile & Tablet Layout - Better UX */}
            <div className="lg:hidden">
              {/* Company Info & Social - Full width on mobile */}
              <motion.div
                className="mb-8 text-center sm:text-left"
                variants={itemVariants}
                itemScope
                itemType="https://schema.org/Organization"
              >
                <div className="mb-6">
                  <h2
                    className="text-xl sm:text-2xl font-bold mb-3"
                    itemProp="name"
                  >
                    WEULARITY
                  </h2>
                  <p
                    className="text-gray-300 mb-4 text-sm sm:text-base leading-relaxed max-w-md mx-auto sm:mx-0"
                    itemProp="description"
                  >
                    Leading <strong>digital agency in India</strong>{" "}
                    specializing in website development, SaaS solutions, and
                    digital transformation.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-white">
                    Connect with us:
                  </h3>
                  <div className="flex gap-3 justify-center sm:justify-start">
                    {socialLinks.map((social, index) => {
                      const IconComponent = social.icon;
                      return (
                        <motion.a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 ${social.color} hover:scale-110`}
                          variants={socialButtonVariants}
                          whileHover="hover"
                          whileTap="tap"
                          aria-label={social.label}
                          itemProp="sameAs"
                        >
                          <IconComponent className="w-4 sm:w-5 h-4 sm:h-5" />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

              {/* Navigation Grid - 2 columns on mobile, 3 on tablet */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-6">
                {/* Company Navigation */}
                <motion.nav
                  variants={itemVariants}
                  aria-label="Main navigation"
                  className="text-center sm:text-left"
                >
                  <h3 className="font-semibold mb-4 text-white">Company</h3>
                  <ul className="space-y-2">
                    {navigationPages.slice(0, 4).map((page, index) => (
                      <motion.li
                        key={index}
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        <Link
                          href={page.href}
                          className="text-[#A7A4A4] hover:text-white transition-colors duration-200 block py-1 text-sm sm:text-base"
                        >
                          {page.name}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </motion.nav>

                {/* Services */}
                <motion.nav
                  variants={itemVariants}
                  aria-label="Services navigation"
                  className="text-center sm:text-left"
                >
                  <h3 className="font-semibold mb-4 text-white">
                    Our Services
                  </h3>
                  <ul className="space-y-2">
                    {servicePages.slice(0, 4).map((service, index) => (
                      <motion.li
                        key={index}
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        <Link
                          href={service.href}
                          className="text-[#A7A4A4] hover:text-white transition-colors duration-200 block py-1 text-sm sm:text-base"
                        >
                          {service.name}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </motion.nav>

                {/* Quick Actions */}
                <motion.nav
                  variants={itemVariants}
                  aria-label="Quick actions navigation"
                  className="text-center sm:text-left sm:col-span-2 md:col-span-1"
                >
                  <h3 className="font-semibold mb-4 text-white">
                    Quick Actions
                  </h3>
                  <ul className="space-y-2">
                    {companyPages.slice(0, 4).map((page, index) => (
                      <motion.li
                        key={index}
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        <Link
                          href={page.href}
                          className="text-[#A7A4A4] hover:text-white transition-colors duration-200 block py-1 text-sm sm:text-base"
                        >
                          {page.name}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </motion.nav>
              </div>
            </div>
          </motion.footer>

          {/* Enhanced Copyright Section */}
          <motion.div
            className="border-t border-white/20 text-center py-6 md:py-8 px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="max-w-4xl mx-auto">
              <p className="text-xs sm:text-sm text-[#A7A4A4] mb-2">
                Copyright © 2025{" "}
                <strong className="text-white">WEULARITY</strong>. All rights
                reserved.
              </p>
              <p className="text-xs text-[#A7A4A4] mb-3">
                Leading Digital Agency in India | Serving clients globally
                across India, Canada & Germany
              </p>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs">
                <Link
                  href="/privacy-policy"
                  className="text-[#A7A4A4] hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <span className="text-white">•</span>
                <Link
                  href="/terms-of-service"
                  className="text-[#A7A4A4] hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
                <span className="text-white">•</span>
                <Link
                  href="/cookie-policy"
                  className="text-[#A7A4A4] hover:text-white transition-colors"
                >
                  Cookie Policy
                </Link>
                <span className="text-white">•</span>
                <Link
                  href="/site-map"
                  className="text-[#A7A4A4] hover:text-white transition-colors"
                >
                  Sitemap
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

// Git/GitHub
//2nd comment

export default Footer;

//hi there...why so error?
//dont know yet
