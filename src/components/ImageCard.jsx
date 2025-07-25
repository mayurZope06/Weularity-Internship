// components/ImageCard.jsx
"use client";
import { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function ImageCard({ p }) {
  const [isCardHovered, setIsCardHovered] = useState(false);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springX = useSpring(cursorX, { damping: 25, stiffness: 300 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 300 });

  return (
    <motion.div
      className="relative w-[70vw] sm:w-[50vw] md:w-[35vw] max-w-[500px] md:aspect-[1/1] aspect-[4/5] flex-shrink-0 overflow-hidden rounded-xl group cursor-pointer"
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        cursorX.set(e.clientX - rect.left);
        cursorY.set(e.clientY - rect.top);
      }}
    >
      <motion.div
        className="w-full h-full"
        animate={isCardHovered ? { scale: 1.08 } : { scale: 1 }}
        transition={{
          duration: 0.6,
          ease: [0.23, 1, 0.32, 1],
        }}
      >
        <Image
          src={`/${p.img}`}
          alt={p.title}
          fill
          className="object-cover transition-transform duration-500 ease-in-out"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Categories */}
      <motion.div
        className="absolute top-3 right-3 flex space-x-2"
        initial={{ opacity: 0.8, y: -5 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {p.categories.map((cat, idx) => (
          <motion.span
            key={idx}
            className="bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs md:text-sm font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: idx * 0.1,
              duration: 0.3,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(0, 0, 0, 0.9)",
            }}
          >
            {cat}
          </motion.span>
        ))}
      </motion.div>

      {/* Title */}
      <motion.div
        className="absolute bottom-3 left-3 text-white text-lg md:text-xl font-semibold drop-shadow-lg"
        initial={{ opacity: 0.9, y: 5 }}
        whileHover={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.3 },
        }}
      >
        {p.title}
      </motion.div>

      {/* Cursor Follower */}
      {isCardHovered && (
        <motion.div
          className="absolute w-16 h-16 md:w-20 md:h-20 bg-[#151517] backdrop-blur-sm rounded-full flex justify-center items-center pointer-events-none z-10"
          style={{
            left: springX,
            top: springY,
            x: "-50%",
            y: "-50%",
          }}
          initial={{
            opacity: 0,
            scale: 0.5,
            rotate: -90,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: {
              duration: 0.3,
              ease: [0.23, 1, 0.32, 1],
            },
          }}
          exit={{
            opacity: 0,
            scale: 0.5,
            rotate: 90,
            transition: {
              duration: 0.2,
            },
          }}
        >
          <motion.div
            animate={{
              x: [0, 2, 0],
              transition: {
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
