// app/services/page.jsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaCode, FaCloud, FaChartLine, FaPalette } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import Head from "next/head";
import ServicesProblem from "./components/servicesProblem-solving";
import ServicesProcess from "./components/servicesProcess";
import Services from "../../components/Services";

// Animation variants used site-wide
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.6, -0.05, 0.01, 0.99] },
  },
};

// Services data
const services = [
  {
    title: "Website Development",
    description:
      "Custom, responsive websites optimized for performance, SEO, and user experience using modern technologies like Next.js.",
    icon: <FaCode className="text-blue-400 w-10 h-10 mb-4" />,
    link: "/services/web-development",
  },
  {
    title: "SaaS Solutions",
    description:
      "Designing scalable SaaS platforms that empower your business with automation, analytics, and seamless cloud integration.",
    icon: <FaCloud className="text-green-400 w-10 h-10 mb-4" />,
    link: "/services/saas-solutions",
  },
  {
    title: "Digital Marketing",
    description:
      "Comprehensive digital marketing strategies, including SEO, PPC, social media, and content marketing to boost your online presence.",
    icon: <FaChartLine className="text-orange-400 w-10 h-10 mb-4" />,
    link: "/services/digital-marketing",
  },
  {
    title: "UI/UX Design",
    description:
      "Creating intuitive, user-centered designs that offer engaging experiences and drive meaningful customer interactions.",
    icon: <FaPalette className="text-purple-400 w-10 h-10 mb-4" />,
    link: "/services/ui-ux-design",
  },
];

export default function ServicesPage() {
  // JSON-LD Schema for services for SEO
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Weularity Digital Agency Services",
    provider: {
      "@type": "Organization",
      name: "Weularity",
      url: "https://weularity.com",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Weularity Service Catalog",
      itemListElement: services.map((service) => ({
        "@type": "OfferCatalog",
        name: service.title,
        itemListElement: {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        },
      })),
    },
  };

  return (
    <>
      <Head>
        <title>Services - Weularity | Digital Agency India</title>
        <meta
          name="description"
          content="Explore Weularity's comprehensive digital services: Website Development, SaaS Solutions, Digital Marketing, and UI/UX Design. Empower your business today."
        />
        <meta property="og:title" content="Weularity - Services" />
        <meta
          property="og:description"
          content="Discover cutting-edge digital services offered by Weularity to transform your online presence and business growth."
        />
        <meta property="og:url" content="https://weularity.com/services" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://weularity.com/services" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      </Head>

      <Services />
      <ServicesProcess />
      <ServicesProblem />
    </>
  );
}
