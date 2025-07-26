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
        "Working with this team has been an absolute pleasure. Their dedication to excellence is unmatched!",
      name: "Nirupam Garg",
      designation: "Owner - YP Gold Spices",
      src: "/images/nipum.jpg",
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
        "Exceptional service and results. They understood our goals and delivered beyond what we imagined!",
      name: "Saksham",
      designation: "UI/UX Designer",
      src: "/images/saksham.jpg",
    },
    {
      quote:
        "Designed a stunning UI/UX that's both eye-catching and super functional—managing users has never been this easy! Amazing",
      name: "Bhanu Priya",
      designation: "Owner - The Aesthetic Trove",
      src: "/images/nopic.png",
    },
    {
      quote:
        "Weularity's team is a powerhouse of talent and creativity. They brought our vision to life with precision and flair.",
      name: "Dr. Simmi Dutta",
      designation: "HOD Computer Science - GCET",
      src: "/images/simmi.jpg",
    },
    // {
    //   quote:
    //     "Made my website for cloud kitchen. Their attention to detail and commitment to quality is truly impressive. They are a great team to work with!",
    //   name: "Vikas Choudhary",
    //   designation: "Owner of Treat Foods",
    //   src: "/images/nopic.png",
    // },
    // {
    //   quote: " They have the skills to develop a cutting edge product.",
    //   name: "Dr. Joyti Mahajan",
    //   designation: "Professor GCET",
    //   src: "/images/nopic.png",
    // },
    // {
    //   quote:
    //     " Bright Team with bright minds. Their attention to detail and commitment to quality is truly impressive. They are a great team to work with! ",
    //   name: "Er. Neeraj Dubey",
    //   designation: "Professor GCET",
    //   src: "/images/nopic.png",
    // },
    {
      quote:
        "The creativity and professionalism they brought to my project was phenomenal. Highly recommend!",
      name: "Gayatri Deshpande",
      designation: "Operations Specialist - Citi India",
      src: "/images/gport2.png",
    },
  ];

  return (
    <section className="relative bg-black overflow-hidden">
      {/* Heading Section */}
      <motion.div
        className="h-auto md:h-[60vh] px-4 md:px-16 flex items-center py-16 md:py-0"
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
          <motion.div
            className="uppercase text-left md:text-right"
            variants={fadeInUp}
          >
            <h1 className="text-[10vw] sm:text-[8vw] md:text-[6vw] leading-tight font-light tracking-tight break-words text-white">
              Real Feedback
            </h1>
            <h1 className="text-[10vw] sm:text-[8vw] md:text-[6vw] leading-tight font-light tracking-tight mt-2 break-words text-white">
              From Real Clients
            </h1>
          </motion.div>
        </div>
      </motion.div>

      {/* Testimonials Section */}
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
