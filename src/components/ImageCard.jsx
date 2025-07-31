// components/ImageCard.jsx
"use client";
import { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ImageCard({ p, size = "default" }) {
  const [isCardHovered, setIsCardHovered] = useState(false);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springX = useSpring(cursorX, { damping: 25, stiffness: 300 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 300 });

  // Size variants - "default" maintains your current sizing
  const sizeClasses = {
    small: "w-[70vw] sm:w-[40vw] md:w-[25vw] max-w-[400px]",
    default: "w-[90vw] sm:w-[50vw] md:w-[35vw] max-w-[500px]", // Your current size
    large: "w-[95vw] sm:w-[60vw] md:w-[45vw] max-w-[600px]",
    xlarge: "w-full sm:w-[80vw] md:w-[60vw] max-w-[700px]",
    xxlarge: "w-full max-w-[800px]",
  };

  // Responsive text sizes based on card size
  const textSizes = {
    small: {
      title: "text-sm md:text-base",
      category: "text-xs",
      cursor: "w-12 h-12 md:w-14 md:h-14",
    },
    default: {
      title: "text-lg md:text-xl",
      category: "text-xs md:text-sm",
      cursor: "w-16 h-16 md:w-20 md:h-20",
    },
    large: {
      title: "text-xl md:text-2xl",
      category: "text-sm md:text-base",
      cursor: "w-18 h-18 md:w-22 md:h-22",
    },
    xlarge: {
      title: "text-2xl md:text-3xl",
      category: "text-sm md:text-base",
      cursor: "w-20 h-20 md:w-24 md:h-24",
    },
    xxlarge: {
      title: "text-3xl md:text-4xl",
      category: "text-base md:text-lg",
      cursor: "w-24 h-24 md:w-28 md:h-28",
    },
  };

  const currentSize = sizeClasses[size] || sizeClasses.default;
  const currentTextSizes = textSizes[size] || textSizes.default;

  return (
    <Link href={`/works/${p.id}`} className="block">
      <motion.div
        className={`relative ${currentSize} md:aspect-[1/1] aspect-[4/5] flex-shrink-0 overflow-hidden rounded-sm group cursor-pointer`}
        onMouseEnter={() => setIsCardHovered(true)}
        onMouseLeave={() => setIsCardHovered(false)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          cursorX.set(e.clientX - rect.left);
          cursorY.set(e.clientY - rect.top);
        }}
      >
        <motion.div
          className={`w-full h-full relative`} // <-- ensure 'relative' is present here!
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
              className={`bg-black backdrop-blur-sm text-white px-3 py-1.5 rounded-full ${currentTextSizes.category} font-medium`}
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
          className={`absolute bottom-3 left-3 text-white ${currentTextSizes.title} font-semibold drop-shadow-lg`}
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
            className={`absolute ${currentTextSizes.cursor} bg-[#151517] backdrop-blur-sm rounded-full flex justify-center items-center pointer-events-none z-10`}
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
    </Link>
  );
}
