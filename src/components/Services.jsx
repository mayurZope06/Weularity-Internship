"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Monitor,
  Smartphone,
  Send,
  Palette,
  Code,
} from "lucide-react";
import FlipCard from "./animata/card/flip-card";

export default function Services() {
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
    <div ref={containerRef} className="relative bg-black overflow-hidden">
      {/* Header Section */}
      <motion.div
        className="h-[60vh] px-4 md:px-16 flex items-center"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeUp}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="md:flex space-y-6 md:space-y-0 w-full justify-between px-2  md:px-8 items-start">
          <motion.div className="pt-[0.2em]">
            <h1 className="text-base md:text-2xl font-light text-white">
              Services We Provide -
            </h1>
          </motion.div>
          <div className="text-right uppercase">
            <motion.h1
              className="text-3xl md:text-[6vw] text-left leading-none text-white font-light tracking-tight"
              variants={fadeUp}
            >
              Expert Services
            </motion.h1>
            <motion.h1
              className="text-3xl md:text-[6vw] text-left leading-none text-white font-light tracking-tight mt-2"
              variants={fadeUp}
            >
              To Drive Success
            </motion.h1>
          </div>
        </div>
      </motion.div>

      {/* Services Grid */}
      <motion.div
        className="px-4 md:px-16 pb-16"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerStagger}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-6 max-w-7xl mx-auto">
          {/* Top Left - Statistics */}
          <motion.div
            className="lg:row-span-1 flex items-center justify-center lg:justify-start"
            variants={fadeUp}
          >
            <div className="text-white px-2 h-full  w-full ">
              <div className="text-5xl md:text-9xl font-light leading-none mb-4">
                90%
              </div>
              <p className="text-lg font-light text-gray-300">
                Client Satisfaction Rate
              </p>
            </div>
          </motion.div>

          {/* Top Right - Cards */}
          <motion.div
            className="lg:col-span-2  lg:row-span-1 grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={containerStagger}
          >
            <motion.div variants={fadeUp}>
              <FlipCard
                icon={Code}
                title="WEB & APP DEVELOPMENT"
                description="We build fast, responsive, and scalable websites and applications tailored to your business goals."
                subtitle="Custom Development"
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <FlipCard
                icon={Palette}
                title="BRANDING & IDENTITY"
                description="We craft compelling brand visuals and guidelines that define and differentiate your presence."
                subtitle="Brand Strategy"
              />
            </motion.div>
          </motion.div>

          {/* Second Row - Cards */}
          <motion.div
            className="lg:col-start-1 lg:row-start-2  lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={containerStagger}
          >
            <motion.div variants={fadeUp}>
              <FlipCard
                icon={Send}
                title="SOCIAL MEDIA & CONTENT"
                description="We create and manage engaging content that builds community and drives meaningful interactions."
                subtitle="Content Strategy"
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <FlipCard
                icon={Monitor}
                title="UI/UX DESIGN"
                description="We design intuitive and visually striking interfaces that enhance user experience across web and mobile."
                subtitle="Experience Design"
              />
            </motion.div>
          </motion.div>

          {/* Bottom Right - Button */}
          <motion.div
            className="lg:col-start-3  lg:row-start-2 flex  md:py-6 items-end justify-center"
            variants={fadeUp}
          >
            <div className="text-center lg:text-left">
              <p className="text-[#6F6F6F] text-sm mb-6 max-w-xs">
                Enable businesses to thrive online by delivering tailored web
                development
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-[#6F6F6F] hover:border-gray-400 rounded-full px-6 py-3 text-white text-sm transition-colors flex items-center gap-2 mx-auto lg:mx-0"
              >
                <ArrowRight size={16} />
                View All Services
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
