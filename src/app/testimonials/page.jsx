"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const testimonials = [
  {
    id: 1,
    video: "/videos/v1.mp4",
    quote:
      "I couldn’t be happier with my portfolio website - it’s absolutely brilliant! Jai Thakur transformed my humble ideas effortlessly into a visually stunning, highly interactive site that exceeded all my expectations. Every design element, animation, and aesthetic choice is top-notch and perfectly aligns with what I envisioned. I barely had to guide him; just a bit of feedback on my preferences, and he took it from there with incredible creativity and expertise. The result is seamless, elegant, and truly professional. I would recommend him without hesitation to anyone looking to create a website, regardless of purpose. He has a rare, unique talent that makes the entire process feel effortless.",
    client: "Jhanvi Gupta, Marketing Consultant at Accenture",
  },
  {
    id: 2,
    video: "/videos/v1.mp4",
    quote:
      "I had struggled with several agencies before, ending up with websites that felt outdated, laggy, and far from what I envisioned for AV GaLche. Then I found Weularity and what a transformation! Jai Thakur, their founder, personally ensured every detail was flawless. The design is sleek, modern, and truly reflects the luxury essence of our brand, while the functionality is seamless and top-notch. I’m beyond impressed with their professionalism, creativity, and dedication. Weularity didn’t just build us a website they built us an experience.",
    client: "Gurvansh Singh, Founder - AV GaLche",
  },
  {
    id: 3,
    video: "/videos/v1.mp4",
    quote:
      "Working with Weularity was the best decision we made this year — truly world-class service.",
    client: "Aisha Khan, Marketing Director at NovaWear",
  },
];

export default function Testimonials() {
  const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    const enableSound = () => setUserInteracted(true);
    window.addEventListener("click", enableSound);
    window.addEventListener("scroll", enableSound);
    window.addEventListener("keydown", enableSound);
    return () => {
      window.removeEventListener("click", enableSound);
      window.removeEventListener("scroll", enableSound);
      window.removeEventListener("keydown", enableSound);
    };
  }, []);

  return (
    <section className="bg-black text-white py-28 px-6 md:px-12">
      {/* 🖤 Weularity-style heading */}
      <div className="container mx-auto ">
        <div className="max-w-6xl mx-auto">
          {/* Clean Hero Text */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8">
              <span className="text-sm font-medium">Client Says</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-light tracking-tight mb-8">
              <span className="block">What our</span>
              <span className="block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Client Says
              </span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-12">
              Crafting experiences that speak louder than words.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-28 max-w-6xl mx-auto">
        {testimonials.map((item, index) => (
          <TestimonialBlock
            key={item.id}
            item={item}
            reverse={index % 2 !== 0}
            userInteracted={userInteracted}
          />
        ))}
      </div>
    </section>
  );
}

function TestimonialBlock({ item, reverse = false, userInteracted }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3, once: false });
  const controls = useAnimation();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      controls.start({ opacity: 1, y: 0 });
      // Start loading video early
      video.load();
      // Try to play once it's ready
      video.play().catch(() => {});
      if (userInteracted) video.muted = false;
    } else {
      video.pause();
    }
  }, [isInView, controls, userInteracted]);

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col md:flex-row items-center gap-10 ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={controls}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="w-full md:w-1/2">
        <video
          ref={videoRef}
          src={item.video}
          className="rounded-2xl w-full shadow-lg"
          playsInline
          muted
          preload="metadata" // ✅ loads early for smooth playback
        />
      </div>
      <div className="w-full md:w-1/2 text-center md:text-left space-y-4">
        <p className="text-xl italic text-gray-300 leading-relaxed">
          “{item.quote}”
        </p>
        <p className="text-lg font-semibold text-gray-100">{item.client}</p>
      </div>
    </motion.div>
  );
}
