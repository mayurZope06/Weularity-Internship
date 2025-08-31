"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ImageCard from "./ImageCard";
import * as GiIcons from "react-icons/gi";
import Link from "next/link";

export default function ProjectsCarousel() {
  const containerRef = useRef(null);
  const carouselRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress: containerProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: carouselProgress } = useScroll({
    target: carouselRef,
    offset: ["start start", "end start"],
  });

  const rawX = useTransform(carouselProgress, [0, 1], ["0vw", "-112.5vw"]);
  const x = useSpring(rawX, { stiffness: 100, damping: 30, mass: 0.8 });

  useEffect(() => {
    const unsubscribe = carouselProgress.onChange((value) => {
      console.log("Carousel Scroll Progress:", value.toFixed(3));
      console.log("Transform X:", rawX.get());
    });
    return unsubscribe;
  }, [carouselProgress, rawX]);

  const projects = [
    {
      id: "av-galche",
      type: "image",
      title: "AV GaLche - 2025",
      img: "images/avgalche.avif",
      categories: ["Design", "Web Design"],
    },
    {
      id: "arora-projects",
      type: "image",
      title: "ARORA PROJECTS - 2025",
      img: "images/decor.avif",
      categories: ["Design", "Web Design"],
    },
    {
      id: "the-aesthetic-trove",
      type: "image",
      title: "THE AESTHETIC TROVE - 2025",
      img: "images/aes.avif",
      categories: ["Design", "Web Design"],
    },

    {
      type: "text",
      title: "All Works",
      badge: "10+ Works",
      icon: "GiFallingStar",
      description:
        "Empowering businesses to succeed online through customized web development solutions.",
    },
  ];

  return (
    <div ref={containerRef} className="relative bg-[#151517]">
      {/* Header Section */}
      <div className="h-auto md:h-[60vh] px-4 md:px-16 py-10 md:py-0 flex items-start md:items-center">
        <div className="flex flex-col md:flex-row w-full justify-between px-4 md:px-8 gap-6 md:gap-0">
          <div>
            <h1 className="text-sm md:text-2xl font-light text-white">
              Our Works -
            </h1>
          </div>
          <div className="text-left md:text-right">
            <h1 className="text-2xl md:text-[6vw] leading-none text-white font-light tracking-tight">
              OUR WORK SPEAKS
            </h1>
            <h1 className="text-2xl md:text-[6vw] leading-none text-white font-light tracking-tight mt-2">
              LOUDER THAN WORDS
            </h1>
          </div>
        </div>
      </div>

      {/* --- MOBILE LAYOUT (vertical scroll) --- */}
      <div className="md:hidden px-4 space-y-10 pb-16">
        {projects.map((p, i) => {
          if (p.type === "image") {
            return <ImageCard key={i} p={p} />;
          }

          const IconComponent = GiIcons[p.icon.trim()];

          return (
            <div
              key={i}
              className="relative w-full aspect-[4/5] overflow-hidden rounded-sm bg-[#151517] p-6 flex flex-col justify-between  border border-[#6F6F6F]"
            >
              <div className="absolute top-4 right-4 bg-white text-black text-sm font-semibold px-4 py-2 rounded-full">
                {p.badge}
              </div>
              <div className="text-white text-4xl mb-4">
                {IconComponent && <IconComponent size={40} />}
              </div>
              <p className="text-[#6F6F6F] text-sm leading-relaxed mt-42">
                {p.description}
              </p>
              <button className="flex items-center gap-2 w-1/2 text-white border border-[#6F6F6F] px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors duration-300">
                <ArrowRight className="w-4 h-4" />
                {p.title}
              </button>
            </div>
          );
        })}
      </div>

      {/* --- DESKTOP LAYOUT (horizontal carousel) --- */}
      <div ref={carouselRef} className="hidden md:block h-[400vh]">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex gap-6 md:gap-10 pl-8"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {projects.map((p, i) => {
              if (p.type === "image") {
                return <ImageCard key={i} p={p} />;
              }

              const IconComponent = GiIcons[p.icon.trim()];

              return (
                <motion.div
                  key={i}
                  className="relative w-[70vw] sm:w-[50vw] md:w-[35vw] max-w-[500px] aspect-[1/1] flex-shrink-0 overflow-hidden rounded-xl bg-[#151517] border border-[#6F6F6F] p-6 flex flex-col justify-between"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute top-4 right-4 bg-white text-black text-sm font-semibold px-4 py-2 rounded-full">
                    {p.badge}
                  </div>
                  <div className="text-white text-4xl mb-4">
                    {IconComponent && <IconComponent size={40} />}
                  </div>
                  <p className="text-[#6F6F6F] text-sm md:text-base leading-relaxed mt-48">
                    {p.description}
                  </p>
                  <Link href="/works">
                    <button className="flex items-center gap-2 w-1/3 text-white border border-[#6F6F6F] px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors duration-300">
                      <ArrowRight className="w-4 h-4" />
                      {p.title}
                    </button>
                  </Link>
                </motion.div>
              );
            })}
            <div className="w-[50vw] flex-shrink-0" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
