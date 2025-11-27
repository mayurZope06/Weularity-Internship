"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const QuoteIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="100"
    height="100"
    viewBox="0 0 100 100"
    fill="none"
    stroke="white"
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mb-6"
  >
    <path d="M30 20C20 40 20 50 20 70H40V40H30V20Z" />
    <path d="M70 20C60 40 60 50 60 70H80V40H70V20Z" />
  </svg>
);

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function Reviews() {
  const testimonials = [
    {
      quote:
        "I couldn’t be happier with my portfolio website - Jai Thakur turned my simple ideas into a visually stunning, interactive site that exceeded all expectations. With just minimal feedback, he used his creativity and expertise to deliver a seamless, elegant, and professional result. I’d recommend him to anyone—his rare talent makes the whole process effortless.",
      name: "Jhanvi Gupta",
      designation: "Management Consultant and Content Creator",
      src: "/clientimg/gg.png",
    },
    {
      quote:
        "I had struggled with several agencies before, ending up with websites that felt outdated, laggy, and far from what I envisioned for AV GaLche. Then I found Weularity and what a transformation! Jai Thakur, their founder, personally ensured every detail was flawless. The design is sleek, modern, and truly reflects the luxury essence of our brand. Weularity didn’t just build us a website they built us an experience.",
      name: "Gurvansh Singh Bhatia",
      designation: "Founder - AV GaLche",
      src: "/images/gurvansh.jpg",
    },
    {
      quote:
        "Working with this team has been an absolute pleasure. Their dedication to excellence is unmatched!",
      name: "Nirupam Garg",
      designation: "Owner - YP Gold Spices",
      src: "/images/nipum.jpg",
    },
    {
      quote:
        " Their team was professional, responsive, and delivered a high-quality website that exceeded my expectations. I highly recommend them for any web development needs!",
      name: "Vikas Choudhary",
      designation: "Owner - JVGbedeckers",
      src: "/images/vikasjvg.webp",
    },
    {
      quote:
        "Their ability to transform ideas into reality is remarkable. Their team exceeded our expectations!",
      name: "Er. Sheetal Gondotra",
      designation: "Professor GCET Jammu",
      src: "/images/sheetal.png",
    },

    {
      quote:
        "Weaularity  provided exceptional website services! Their team was professional, responsive, and delivered a high-quality website that exceeded my expectations. I highly recommend them for any web development needs!",
      name: "Vikas Choudhary",
      designation: "Owner - Treato Foods",
      src: "/images/vikastreato.webp",
    },
    {
      quote:
        "Weularity's team is a powerhouse of talent and creativity. They brought our vision to life with precision and flair.",
      name: "Dr. Simmi Dutta",
      designation: "HOD Computer Science - GCET",
      src: "/images/simmi.jpg",
    },
    {
      quote:
        "Working with Rhidya has been a pleasure. As my social media manager, she brought a fresh, strategic vision with content that’s visually engaging and aligned with my values. Her collaborative and responsive approach makes the process smooth. Since she took over, I’ve seen noticeable growth and engagement. Highly recommend her to anyone seeking to elevate their digital presence.",
      name: "Dr. Sanjiv Gupta",
      designation: "Senior Ophthalmologist / Eye Surgeon",
      src: "/images/drsanjiv.jpeg",
    },
    {
      quote:
        "Working with Weularity was an absolute delight! They understood my vision for The Aesthetic Trove perfectly and transformed it into a stunning website that truly reflects my brand. The team was creative, responsive, and detail-oriented—making the entire process seamless. I couldn’t have asked for a better partner to bring my store online.",
      name: "Preity Sharma",
      designation: "Owner - The Aesthetic Trove",
      src: "/images/preity.jpg",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const testimonial = testimonials[index];

  return (
    <section className="relative bg-black overflow-hidden text-white">
      {/* Heading Section */}
      <motion.div
        className="h-auto md:h-[50vh] px-4 md:px-16 flex items-center py-16 md:py-0"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="flex flex-col md:flex-row w-full justify-between gap-8 px-4 md:px-8">
          {/* Left Header */}
          <motion.div className="pt-[0.2em]" variants={fadeInUp}>
            <h2 className="text-sm sm:text-base md:text-2xl font-light text-white">
              What People Say -
            </h2>
          </motion.div>

          {/* Right Header */}
          <motion.div className="uppercase text-left" variants={fadeInUp}>
            <h1 className="text-3xl sm:text-3xl md:text-[5vw] leading-tight font-light tracking-tight break-words text-white">
              satisfied client&apos;s
            </h1>
            <h1 className="text-3xl sm:text-3xl md:text-[5vw] leading-tight font-light tracking-tight break-words text-white">
              sweet words
            </h1>
            <Link href="/testimonials">
              <motion.button
                className="group cursor-pointer inline-flex items-center space-x-3 border border-white/30 hover:border-white/60 px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/5"
                aria-label="Learn more about Weularity's services and team"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
              >
                <ArrowRight
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
                <span className="text-base font-medium tracking-wide">
                  Client Voices
                </span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Testimonials Section */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col  items-center justify-center text-center  py-24 px-6"
      >
        {/* Big Quote Icon */}
        <motion.div
          key="quote-icon"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <QuoteIcon />
        </motion.div>
        <div className="w-full  max-w-4xl h-[280px] md:h-[320px] flex items-center justify-center">
          {/* Quote Carousel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-8">
                {testimonial.quote}
              </h2>

              {/* Person Info */}
              <div className="flex items-center justify-center gap-4">
                <Image
                  src={testimonial.src}
                  alt={testimonial.name}
                  width={64}
                  height={64}
                  className="rounded-full w-16 h-16 object-cover"
                />
                <div className="text-left">
                  <p className="font-semibold text-lg">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">
                    {testimonial.designation}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
