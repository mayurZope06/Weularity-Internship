// "use client";
// import { useRef, useState, useEffect } from "react";
// import { motion, useScroll, useTransform, useSpring } from "framer-motion";
// import { ArrowRight } from "lucide-react";

// export default function ProjectsCarousel() {
//   const targetRef = useRef(null);
//   const [isHovered, setIsHovered] = useState(false);

//   const { scrollYProgress } = useScroll({
//     target: targetRef,
//     offset: ["start start", "end end"],
//   });

//   // Always compute scroll-based rawX
//   const rawX = useTransform(scrollYProgress, [0, 1], ["0%", "-150%"]);

//   // Smooth animated x we will set depending on hover
//   const x = useSpring("0%", { stiffness: 80, damping: 20 });

//   // Effect: whenever hover state changes, update x
//   useEffect(() => {
//     if (isHovered) {
//       x.set(rawX.get());
//     } else {
//       x.set("0%");
//     }
//   }, [isHovered, rawX, x]);

//   // Keep x updated while scrolling and hovered
//   useEffect(() => {
//     return rawX.onChange((latest) => {
//       if (isHovered) {
//         x.set(latest);
//       }
//     });
//   }, [isHovered, rawX, x]);

//   const projects = [
//     { title: "RHRIVE - 2025", img: "images/img1.jpg", categories: ["Design", "Web Design"] },
//     { title: "Q. ARCH - 2025", img: "images/img2.webp", categories: ["Design", "Web Design"] },
//     { title: "OTHER - 2025", img: "images/img3.webp", categories: ["Design"] },
//     { title: "NEW - 2025", img: "images/img1.jpg", categories: ["Design"] },
//     { title: "ANOTHER - 2025", img: "images/img2.webp", categories: ["Design"] },
//   ];

//   return (
//     <section ref={targetRef} className="relative h-[300vh] bg-black">
//       <div className="sticky top-0 h-screen flex flex-col justify-center">

//         {/* Top headings */}
//         <div className="flex justify-between items-start mb-12 px-8">
//           <h1 className="text-3xl md:text-4xl font-light tracking-wide text-gray-300">
//             Our Works -
//           </h1>
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight tracking-tight max-w-xl text-right">
//             Our Work Speaks <br /> Than Words
//           </h1>
//         </div>

//         {/* Carousel */}
//         <div
//           className="overflow-hidden px-8" // hides scrollbar
//           onMouseEnter={() => setIsHovered(true)}
//           onMouseLeave={() => setIsHovered(false)}
//         >
//           <motion.div style={{ x }} className="flex space-x-12">

//             {projects.map((p, i) => (
//               <motion.div
//                 key={i}
//                 className="relative w-[38vw] max-w-[550px] aspect-[4/5] max-h-[550px] flex-shrink-0 overflow-hidden rounded-xl group"
//                 whileHover={{ scale: 1.05 }}
//               >
//                 <img src={p.img} alt={p.title} className="w-full h-full object-cover" />

//                 {/* Categories */}
//                 <div className="absolute top-4 right-4 flex space-x-2">
//                   {p.categories.map((cat, idx) => (
//                     <span key={idx} className="bg-black/70 text-white px-3 py-1 rounded-full text-xs">
//                       {cat}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Title */}
//                 <div className="absolute bottom-4 left-4 text-white text-lg font-semibold">
//                   {p.title}
//                 </div>

//                 {/* Big center circle with arrow on hover */}
//                 <div className="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition">
//                   <div className="w-20 h-20 md:w-24 md:h-24 bg-black rounded-full flex justify-center items-center">
//                     <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
//                   </div>
//                 </div>
//               </motion.div>
//             ))}



//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }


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
    if (isHovered) {
      x.set(rawX.get());
    }
  }, [isHovered, rawX, x]);

  useEffect(() => {
    return rawX.onChange((latest) => {
      if (isHovered) {
        x.set(latest);
      }
    });
  }, [isHovered, rawX, x]);

  const projects = [
    { title: "RHRIVE - 2025", img: "images/img1.jpg", categories: ["Design", "Web Design"] },
    { title: "Q. ARCH - 2025", img: "images/img2.webp", categories: ["Design", "Web Design"] },
    { title: "OTHER - 2025", img: "images/img3.webp", categories: ["Design", "Web Design"] },
    { title: "NEW - 2025", img: "images/img1.jpg", categories: ["Design", "Web Design"] },
    { title: "ANOTHER - 2025", img: "images/img2.webp", categories: ["Design", "Web Design"] },
  ];

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen flex flex-col justify-center">

        {/* Headings */}
        <div className="flex justify-between items-start mb-12 px-8">
          <h1 className="text-3xl md:text-4xl font-light tracking-wide text-gray-300">
            Our Works -
          </h1>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight tracking-tight max-w-xl text-left">
            Our Work Speaks Than Words
          </h1>
        </div>

        {/* Carousel */}
        <div
          className="overflow-hidden px-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
          <motion.div style={{ x }} className="flex space-x-12">
            {projects.map((p, i) => {
              const [isCardHovered, setIsCardHovered] = useState(false);
              const cursorX = useMotionValue(0);
              const cursorY = useMotionValue(0);

              return (
                <motion.div
                  key={i}
                  className="relative w-[38vw] max-w-[550px] aspect-[4/5] max-h-[550px] flex-shrink-0 overflow-hidden rounded-xl group cursor-pointer"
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
                  <div className="absolute top-4 right-4 flex space-x-2">
                    {p.categories.map((cat, idx) => (
                      <span key={idx} className="bg-black text-white px-3 py-1 rounded-full text-xl">
                        {cat}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-4 left-4 text-white text-4xl font-semibold">
                    {p.title}
                  </div>

                  {/* Big circle appears only when hovered */}
                  {isCardHovered && (
                    <motion.div
                      className="absolute w-20 h-20 md:w-24 md:h-24 bg-black rounded-full flex justify-center items-center pointer-events-none"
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
                      <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
