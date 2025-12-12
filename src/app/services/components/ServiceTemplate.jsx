"use client";
import React from "react";
import { motion } from "framer-motion";

const riseUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

export default function ServiceTemplate({ title, heroImage, info, steps }) {
  return (
    <div className="bg-black text-white min-h-screen font-sans px-10 md:px-20 py-10 pt-32">
      {/* Header */}
      <header className="text-center">
        <h1 className="text-3xl md:text-[90px] text-left md:text-center tracking-tight pb-5">
          {title}
        </h1>
      </header>

      {/* Hero Image */}
      <div className="relative w-full max-w-[1300px] mx-auto my-10 rounded-lg overflow-hidden">
        {/* Responsive Image Wrapper */}
        <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden">
          <img
            src={heroImage}
            alt={title}
            className="
        w-full h-full object-cover 
        rounded-lg 
        transition-transform duration-700 
        hover:scale-105
      "
          />

          {/* Curtain Animation */}
          <div className="absolute inset-0 flex pointer-events-none z-10">
            <motion.div
              initial={{ height: "100%" }}
              animate={{ height: "0%" }}
              transition={{ duration: 1 }}
              className="bg-black w-1/2 absolute left-0 bottom-0"
            />
            <motion.div
              initial={{ height: "100%" }}
              animate={{ height: "0%" }}
              transition={{ duration: 1 }}
              className="bg-black w-1/2 absolute right-0 bottom-0"
            />
          </div>
        </div>
      </div>

      {/* Info Bar */}
      <div className="flex justify-between text-sm md:text-2xl max-w-6xl mx-auto mb-12">
        {info.map((i, idx) => (
          <span key={idx}>{i}</span>
        ))}
      </div>

      {/* Steps */}
      <section className="text-white py-20 md:px-24">
        <motion.div
          className="max-w-[1300px] mx-auto flex flex-col md:flex-row justify-between"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
        >
          <motion.div
            className="text-[22px] md:text-[25px] mb-5"
            custom={0}
            variants={riseUpVariant}
          >
            Simple Steps -
          </motion.div>

          <motion.h2
            custom={1}
            variants={riseUpVariant}
            className="text-3xl md:text-[90px] font-[400] leading-tight mb-8 md:mb-16"
          >
            HOW WE BRING
            <br /> IDEAS ONLINE
          </motion.h2>
        </motion.div>

        <div className="max-w-[1300px] mx-auto">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              className="group relative flex flex-col md:flex-row justify-between border-b border-neutral-800 py-10 md:py-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={riseUpVariant}
              custom={index + 2}
            >
              <div className="absolute bottom-0 left-0 h-[1px] bg-white w-0 group-hover:w-full transition-all duration-500"></div>

              <div className="flex flex-col md:flex-row gap-6">
                <div
                  className="
    flex items-center justify-center
    text-black 
    text-sm md:text-lg 
    font-semibold
    px-4 md:px-6 
    py-1 md:py-1.5 
    rounded-full 
    bg-white 
    shadow-md 
    group-hover:shadow-white/40 
    transition-all 
    duration-300 
    transform 
    group-hover:scale-105
  "
                >
                  {item.id}
                </div>

                <h3 className="text-[23px] md:text-[40px] font-[400]">
                  {item.title}
                </h3>
              </div>

              <p className="text-lg text-neutral-500 mt-4 md:mt-0 md:w-[330px]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
