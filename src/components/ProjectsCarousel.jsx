"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function ProjectsCarousel() {
  const targetRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], ["0%", "-150%"]);
  const x = useSpring("0%", { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (isHovered) x.set(rawX.get());
  }, [isHovered, rawX, x]);

  useEffect(() => {
    return rawX.onChange((latest) => {
      if (isHovered) x.set(latest);
    });
  }, [isHovered, rawX, x]);

  const projects = [
    { title: "RHRIVE - 2025", img: "images/img1.jpg", categories: ["Design", "Web"] },
    { title: "Q. ARCH - 2025", img: "images/img2.webp", categories: ["Design", "Web"] },
    { title: "OTHER - 2025", img: "images/img3.webp", categories: ["Design"] },
    { title: "NEW - 2025", img: "images/img1.jpg", categories: ["Design"] },
    { title: "ANOTHER - 2025", img: "images/img2.webp", categories: ["Design"] },
  ];

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen flex flex-col justify-center">
        {/* Headings */}
        <div className="flex justify-between items-start mb-8 px-4 md:px-8">
          <h1 className="text-xl md:text-3xl font-light tracking-wide text-gray-300">
            Our Works -
          </h1>
          <h1 className="text-2xl md:text-4xl lg:text-6xl font-light text-white leading-tight tracking-tight max-w-xl text-left">
            Our Work Speaks <br /> Than Words
          </h1>
        </div>

        {/* Carousel */}
        <div
          className="overflow-hidden px-4 md:px-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div
            style={{ x }}
            className="flex space-x-6 md:space-x-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {projects.map((p, i) => {
              const [isCardHovered, setIsCardHovered] = useState(false);
              const cursorX = useMotionValue(0);
              const cursorY = useMotionValue(0);

              return (
                <motion.div
                  key={i}
                  className="relative w-[70vw] sm:w-[50vw] md:w-[35vw] max-w-[500px] aspect-[4/5] flex-shrink-0 overflow-hidden rounded-xl group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  onMouseEnter={() => setIsCardHovered(true)}
                  onMouseLeave={() => setIsCardHovered(false)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    cursorX.set(e.clientX - rect.left);
                    cursorY.set(e.clientY - rect.top);
                  }}
                >
                  <Image
                    src={`/${p.img}`}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 38vw"
                  />

                  {/* Categories */}
                  <div className="absolute top-2 right-2 flex space-x-1 md:space-x-2">
                    {p.categories.map((cat, idx) => (
                      <span
                        key={idx}
                        className="bg-black/70 text-white px-2 py-0.5 rounded-full text-xs md:text-sm"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-2 left-2 text-white text-base md:text-lg font-semibold">
                    {p.title}
                  </div>

                  {/* Big circle follows cursor when hovered */}
                  {isCardHovered && (
                    <motion.div
                      className="absolute w-16 h-16 md:w-20 md:h-20 bg-black rounded-full flex justify-center items-center pointer-events-none"
                      style={{
                        left: cursorX,
                        top: cursorY,
                        x: "-50%",
                        y: "-50%",
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
