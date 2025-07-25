// components/Partners.jsx
"use client";
import { useRef } from "react";
import AnimatedNumber from "./AnimatedNumber";

export default function Partners() {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative bg-black text-white py-24">
      {/* Header Section */}
      <div className="px-4 md:px-16 flex flex-col md:flex-row justify-between gap-12">
        {/* Left Title */}
        <div className="pt-[0.2em]">
          <h1 className="text-base md:text-2xl font-light text-white">
            Our Partners -
          </h1>
        </div>

        {/* Right Text */}
        <div className="text-right uppercase">
          <h1 className="text-[12vw] md:text-[3vw] leading-none text-white font-light tracking-tight text-left md:text-right">
            Weularity WORKS WITH THE
          </h1>
          <h1 className="text-[12vw] md:text-[3vw] leading-none text-white font-light tracking-tight text-left md:text-right mt-2">
            INDUSTRY&apos;S TOP PLATFORMS.
          </h1>

          {/* Stats */}
          <div className="mt-10 flex flex-col md:flex-row justify-end items-start md:items-center gap-10 md:gap-20">
            {/* Stat 1 */}
            <div className="text-left">
              <AnimatedNumber
                value={60}
                className="text-7xl md:text-8xl font-bold"
              />
              <p className="text-sm md:text-base mt-2 text-white font-light">
                Successful Project
              </p>
            </div>

            {/* Divider */}
            <div className="hidden md:block h-20 w-px bg-white/40" />

            {/* Stat 2 */}
            <div className="text-left">
              <div className="flex items-baseline">
                <AnimatedNumber
                  value={90}
                  className="text-7xl md:text-8xl font-bold"
                />
                <span className="text-4xl md:text-6xl font-bold ml-1">%</span>
              </div>
              <p className="text-sm md:text-base mt-2 text-white font-light">
                Client Satisfaction Rate
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
