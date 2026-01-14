"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedNumber from "./AnimatedNumber";
import { projects } from "@/app/works/data/projectData";

const logos = [
  "/logos/aifblack.jpg",
  "/logos/JG.png",
  "/logos/avgalche.png",
  "/logos/ypgold.png",
  "/logos/icare.png",
  "/logos/tat.png",
  "/logos/funky.png",
  "/logos/lux.png",
  // "/logos/cg.png",
  "/logos/treato.png",
  "/logos/gm.png",
];

export default function Partners() {
  const containerRef = useRef(null);
  const [totalProjects, setTotalProjects] = useState(0);

  useEffect(() => {
    setTotalProjects(projects.filter((project) => project.featured).length);
  }, []);

  return (
    <>
      {/* Background + Stats Section */}
      <div
        ref={containerRef}
        className="relative bg-black min-h-screen text-white md:py-32 py-24 overflow-hidden"
      >
        {/* Header Section */}
        <div className="px-4 md:px-28 md:py-1 flex flex-col md:flex-row justify-between gap-12">
          {/* Left Title */}
          <div className="pt-1">
            <h1 className="text-sm sm:text-base md:text-2xl font-light">
              Our Partners -
            </h1>
          </div>

          {/* Right Content */}
          <div className="w-full md:w-3/4 text-left md:text-right uppercase">
            <h1 className="text-2xl sm:text-3xl md:text-[3vw] leading-tight font-light tracking-tight break-words">
              Weularity WORKS WITH THE
            </h1>
            <h1 className="text-2xl sm:text-3xl md:text-[3vw] leading-tight font-light tracking-tight break-words">
              INDUSTRY&apos;S TOP PLATFORMS.
            </h1>

            {/* Stats */}
            <div className="mt-18 flex flex-col md:flex-row justify-end items-start md:items-center gap-10 md:gap-20">
              {/* Stat 1 */}
              <div className="text-left">
                <AnimatedNumber
                  value={totalProjects}
                  className="text-5xl text-white sm:text-6xl md:text-8xl font-bold"
                />
                <p className="text-xs sm:text-sm md:text-base mt-2 font-light">
                  Successful Project
                </p>
              </div>

              {/* Divider */}
              <div className="hidden md:block h-20 w-px bg-white/40" />

              {/* Stat 2 */}
              <div className="text-left">
                <div className="flex items-baseline">
                  <AnimatedNumber
                    value={99}
                    className="text-5xl sm:text-6xl md:text-8xl font-bold"
                  />
                  <span className="text-2xl sm:text-3xl md:text-6xl font-bold ml-1">
                    %
                  </span>
                </div>
                <p className="text-xs sm:text-sm md:text-base mt-2 font-light">
                  Client Satisfaction Rate
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Moving Logos Row - Increased gap */}
        <div className="bg-black mt-32 md:mt-40 lg:mt-48 py-10 overflow-hidden">
          <motion.div
            className="flex w-max"
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            }}
          >
            {[...logos, ...logos].map((src, index) => (
              <div
                key={index}
                className="w-[45vw] sm:w-[35vw] md:w-[250px] lg:w-[280px] aspect-[16/9] bg-black border border-[#262626] overflow-hidden shrink-0"
              >
                <Image
                  src={src}
                  alt={`Logo ${index}`}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover grayscale brightness-[0.6] hover:grayscale-0 hover:brightness-100 transition duration-300"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
}
