"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { AnimatedTestimonials } from "./ui/animated-testimonials";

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
        "The attention to detail and innovative features have completely transformed our workflow. This is exactly what we've been looking for.",
      name: "Sarah Chen",
      designation: "Product Manager at TechFlow",
      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Implementation was seamless and the results exceeded our expectations. The platform's flexibility is remarkable.",
      name: "Michael Rodriguez",
      designation: "CTO at InnovateSphere",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "This solution has significantly improved our team's productivity. The intuitive interface makes complex tasks simple.",
      name: "Emily Watson",
      designation: "Operations Director at CloudScale",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Outstanding support and robust features. It's rare to find a product that delivers on all its promises.",
      name: "James Kim",
      designation: "Engineering Lead at DataPro",
      src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "The scalability and performance have been game-changing for our organization. Highly recommend to any growing business.",
      name: "Lisa Thompson",
      designation: "VP of Technology at FutureNet",
      src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <section className="relative bg-black">
      {/* Animated Heading Section */}
      <motion.div
        className="h-[60vh] px-4 md:px-16 flex items-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="flex w-full justify-between px-8 items-start">
          <motion.div className="pt-[0.2em]" variants={fadeInUp}>
            <h2 className="text-base md:text-2xl font-light text-white">
              Services We Provide -
            </h2>
          </motion.div>

          <motion.div className="text-right uppercase" variants={fadeInUp}>
            <h1 className="text-[12vw] md:text-[6vw] text-left leading-none text-white font-light tracking-tight">
              Expert Services
            </h1>
            <h1 className="text-[12vw] md:text-[6vw] leading-none text-white font-light tracking-tight mt-2">
              To Drive Success
            </h1>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated Testimonials Section */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <AnimatedTestimonials testimonials={testimonials} autoplay />
      </motion.div>
    </section>
  );
}

// "use client";

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import Papa from "papaparse";
// import { AnimatedTestimonials } from "./ui/animated-testimonials";

// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.6,
//       ease: "easeOut",
//     },
//   },
// };

// const staggerContainer = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.15,
//     },
//   },
// };

// // Util to convert Google Drive share link to direct image link
// function convertDriveLinkToDirect(link) {
//   const match = link.match(/(?:\/d\/|id=)([a-zA-Z0-9_-]{10,})/);
//   if (match && match[1]) {
//     return `https://drive.google.com/uc?export=view&id=${match[1]}`;
//   }
//   return "/images/img1.jpg";
// }

// export default function Reviews() {
//   const [testimonials, setTestimonials] = useState([]);

//   useEffect(() => {
//     fetch(
//       "https://docs.google.com/spreadsheets/d/e/2PACX-1vTl16zAu_dDzj5YuU1uJ7z5xG2eJ5M0IN9sDmrb4KVnjS10U0g-7VnrJHde1Je9vzfXRjXgyOit2Dda/pub?output=csv"
//     )
//       .then((response) => response.text())
//       .then((csvText) => {
//         const parsed = Papa.parse(csvText, {
//           header: true,
//           skipEmptyLines: true,
//         });

//         const cleanedTestimonials = parsed.data
//           .filter((t) => t["Full Name"] && t["Your Testimonial"])
//           .map((t) => ({
//             quote: t["Your Testimonial"].trim(),
//             name: t["Full Name"].trim(),
//             designation: t["Designation / Company"]?.trim() || "Client",
//             src: convertDriveLinkToDirect(t["Upload Your Photo"]?.trim() || ""),
//           }));

//         setTestimonials(cleanedTestimonials);
//       });
//   }, []);

//   return (
//     <section className="relative bg-black">
//       {/* Heading */}
//       <motion.div
//         className="h-[60vh] px-4 md:px-16 flex items-center"
//         variants={staggerContainer}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.3 }}
//       >
//         <div className="flex w-full justify-between px-8 items-start">
//           <motion.div className="pt-[0.2em]" variants={fadeInUp}>
//             <h2 className="text-base md:text-2xl font-light text-white">
//               Services We Provide -
//             </h2>
//           </motion.div>
//           <motion.div className="text-right uppercase" variants={fadeInUp}>
//             <h1 className="text-[12vw] md:text-[6vw] text-left leading-none text-white font-light tracking-tight">
//               Expert Services
//             </h1>
//             <h1 className="text-[12vw] md:text-[6vw] leading-none text-white font-light tracking-tight mt-2">
//               To Drive Success
//             </h1>
//           </motion.div>
//         </div>
//       </motion.div>

//       {/* Testimonials */}
//       {testimonials.length > 0 && (
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//         >
//           <AnimatedTestimonials testimonials={testimonials} autoplay />
//         </motion.div>
//       )}
//     </section>
//   );
// }
