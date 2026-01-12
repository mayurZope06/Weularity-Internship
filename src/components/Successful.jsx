"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import AnimatedNumber from "@/components/AnimatedNumber";
import Image from "next/image";

import { projects } from "@/app/works/data/projectData";

export default function Successful() {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  const [totalProjects, setTotalProjects] = useState(0);

  useEffect(() => {
    setTotalProjects(projects.filter((project) => project.featured).length);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [isInView]);

  return (
    <>
      {/* Achievements Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://weularity.com/#organization",
            name: "Weularity",
            achievement: [
              {
                "@type": "Achievement",
                name: "Successful Digital Projects",
                description:
                  "Successfully completed 25+ digital transformation projects for clients across India, Canada, and Germany",
                achievementType: "ProjectCompletion",
              },
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "25",
              bestRating: "5",
            },
            serviceType: [
              "Website Development",
              "SaaS Solutions",
              "Digital Marketing",
              "Brand Development",
            ],
          }),
        }}
      />

      <section
        ref={ref}
        className="w-full min-h-screen bg-black flex items-center justify-center px-4 py-10"
        role="region"
        aria-labelledby="success-heading"
        itemScope
        itemType="https://schema.org/Organization"
      >
        <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center gap-8">
          {/* Left Panel - Stats */}
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-[#151517] text-white p-6 sm:p-10 rounded-xl w-full lg:w-[27%] flex flex-col h-auto lg:h-[30rem]"
            itemScope
            itemType="https://schema.org/Service"
          >
            <header>
              <h2
                id="success-heading"
                className="text-xl sm:text-2xl font-normal leading-tight mb-16 sm:mb-8"
                itemProp="name"
              >
                Successfully built <strong>digital brands</strong> with
                <br />
                experience that drives
                <br />
                real <strong>business success</strong>.
              </h2>
            </header>

            <div
              className="mt-auto"
              itemScope
              itemType="https://schema.org/QuantitativeValue"
            >
              <div
                role="img"
                aria-label={`${totalProjects} successful projects completed`}
                itemProp="value"
                content="25"
              >
                <AnimatedNumber
                  value={totalProjects}
                  className="text-3xl sm:text-8xl font-bold"
                />
              </div>
              <p
                className="text-[#9A9A9A] text-lg sm:text-xl font-normal mt-2"
                itemProp="description"
              >
                Successful <strong>Projects</strong>
              </p>

              {/* Hidden structured data for achievements */}
              <div
                className="sr-only"
                itemScope
                itemType="https://schema.org/Achievement"
              >
                <span itemProp="name">Digital Transformation Projects</span>
                <span itemProp="description">
                  Weularity has successfully delivered 25+ digital
                  transformation projects including website development, SaaS
                  solutions, and digital marketing campaigns for clients across
                  multiple industries and countries.
                </span>
                <meta itemProp="achievementType" content="ProjectCompletion" />
              </div>
            </div>
          </motion.article>

          {/* Right Panel - Responsive Image */}
          <motion.figure
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="w-full lg:w-[70%]"
            role="img"
            aria-labelledby="workspace-caption"
          >
            <div className="relative rounded-sm overflow-hidden w-full aspect-[1.88]">
              <Image
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Modern digital workspace showcasing successful website development and SaaS solutions by Weularity digital agency team in India"
                fill
                className="object-cover"
                priority
                itemProp="image"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 70vw"
              />

              {/* Curtain Animation */}
              <motion.div
                initial={{ scaleY: 1 }}
                animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut", delay: 0.5 }}
                className="absolute inset-0 bg-black origin-top"
                aria-hidden="true"
              />
            </div>

            <figcaption id="workspace-caption" className="sr-only">
              Professional workspace environment representing Weularity's
              successful digital agency operations, showcasing the collaborative
              environment where innovative website development and SaaS
              solutions are created for clients worldwide.
            </figcaption>
          </motion.figure>
        </div>

        {/* Hidden SEO content for additional context */}
        <div className="sr-only">
          <h3>Weularity Digital Agency Success Metrics</h3>
          <ul>
            <li>25+ successful digital transformation projects completed</li>
            <li>Website development expertise across multiple industries</li>
            <li>
              SaaS solutions delivered for clients in India, Canada, and Germany
            </li>
            <li>
              Proven track record in digital marketing and brand development
            </li>
            <li>
              High client satisfaction rate with innovative digital solutions
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
