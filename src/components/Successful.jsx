"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import AnimatedNumber from "@/components/AnimatedNumber";
import Image from "next/image";

export default function Successful() {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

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
    <div
      ref={ref}
      className="w-full min-h-screen bg-black flex items-center justify-center px-4 py-10"
    >
      <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center gap-8">
        {/* Left Panel - Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-[#151517] text-white p-6 sm:p-10 rounded-xl w-full lg:w-[27%] flex flex-col h-auto lg:h-[30rem]"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-normal leading-tight mb-16 sm:mb-8">
              Successfully built brands
              <br />
              experience that drives
              <br />
              real success.
            </h2>
          </div>

          <div className="mt-auto">
            <AnimatedNumber
              value={25}
              className="text-3xl sm:text-8xl font-bold"
            />
            <p className="text-[#9A9A9A] text-lg sm:text-xl font-normal mt-2">
              Successful Project
            </p>
          </div>
        </motion.div>

        {/* Right Panel - Responsive Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="w-full lg:w-[70%]"
        >
          <div className="relative rounded-sm overflow-hidden w-full aspect-[1.88]">
            <Image
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Workspace"
              fill
              className="object-cover"
              priority
            />

            {/* Curtain Animation */}
            <motion.div
              initial={{ scaleY: 1 }}
              animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut", delay: 0.5 }}
              className="absolute inset-0 bg-black origin-top"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
