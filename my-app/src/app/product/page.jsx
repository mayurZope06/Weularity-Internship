// "use client";

// import { motion } from "framer-motion";

// export default function ProductDetailPage() {
//   // Animation variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut",
//       },
//     },
//   };

//   const imageVariants = {
//     hidden: { opacity: 0, scale: 0.8, rotate: -5 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       rotate: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//     hover: {
//       scale: 1.05,
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut",
//       },
//     },
//   };

//   const titleVariants = {
//     hidden: { opacity: 0, x: -50 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.7,
//         ease: "easeOut",
//       },
//     },
//   };

//   const buttonVariants = {
//     rest: { scale: 1 },
//     hover: {
//       scale: 1.05,
//       backgroundColor: "#8b6f4f",
//       transition: {
//         duration: 0.2,
//         ease: "easeInOut",
//       },
//     },
//     tap: { scale: 0.95 },
//   };

//   const accordionVariants = {
//     rest: { scale: 1 },
//     hover: {
//       scale: 1.02,
//       transition: {
//         duration: 0.2,
//       },
//     },
//   };

//   return (
//     <div className="bg-[#f4ede7] min-h-screen text-[#3b2a1a]">
//       {/* Navbar */}
//       {/* <nav className="h-20 bg-[#f6efe9] flex items-center justify-center">
//         <h1 className="text-3xl font-serif tracking-wide text-[#3b2a1a]">
//           CARESKIN
//         </h1>
//       </nav> */}

//       {/* Main Section */}
//       <motion.div
//         className="px-24 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//       >
//         {/* LEFT SIDE */}
//         <motion.div variants={containerVariants}>
//           <motion.h1
//             className="text-[64px] leading-tight font-serif text-[#6b4f3a]"
//             variants={titleVariants}
//           >
//             Radiance Boost <br /> Brightening Serum
//           </motion.h1>

//           <motion.div
//             className="mt-6 text-2xl text-[#3b2a1a]"
//             variants={itemVariants}
//           >
//             <span className="font-semibold">$ 45.00 USD</span>
//             <motion.span
//               className="line-through ml-4 text-[#7a5a44]"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.5, duration: 0.5 }}
//             >
//               $ 60.00 USD
//             </motion.span>
//           </motion.div>

//           <motion.p
//             className="mt-6 max-w-xl leading-relaxed text-[#3b2a1a]"
//             variants={itemVariants}
//           >
//             Designed to enhance the natural radiance of normal skin, providing a
//             balanced glow
//           </motion.p>

//           {/* Quantity + Button */}
//           <motion.div
//             className="mt-10 flex items-center border border-[#6b4f3a] rounded-xl overflow-hidden max-w-md text-[#3b2a1a]"
//             variants={itemVariants}
//           >
//             <span className="px-6">Quantity</span>

//             <motion.input
//               type="number"
//               defaultValue={1}
//               className="w-16 text-center outline-none bg-transparent text-[#3b2a1a]"
//               whileFocus={{ scale: 1.05 }}
//               transition={{ duration: 0.2 }}
//             />

//             <motion.button
//               className="ml-auto bg-[#6b4f3a] text-white px-10 py-4 text-lg"
//               variants={buttonVariants}
//               initial="rest"
//               whileHover="hover"
//               whileTap="tap"
//             >
//               Add to Cart
//             </motion.button>
//           </motion.div>

//           {/* Description Bar */}
//           <motion.div
//             className="mt-16 border-t border-[#6b4f3a] pt-6 flex justify-between items-center text-lg text-[#3b2a1a] cursor-pointer"
//             variants={itemVariants}
//             whileHover="hover"
//             initial="rest"
//           >
//             <span>Description</span>
//             <motion.span
//               className="text-2xl"
//               whileHover={{ rotate: 90 }}
//               transition={{ duration: 0.3 }}
//             >
//               +
//             </motion.span>
//           </motion.div>

//           {/* Information Bar */}
//           <motion.div
//             className="mt-6 border-t border-[#6b4f3a] pt-6 flex justify-between items-center text-lg text-[#3b2a1a] cursor-pointer"
//             variants={itemVariants}
//             whileHover="hover"
//             initial="rest"
//           >
//             <span>Information</span>
//             <motion.span
//               className="text-2xl"
//               whileHover={{ rotate: 90 }}
//               transition={{ duration: 0.3 }}
//             >
//               +
//             </motion.span>
//           </motion.div>
//         </motion.div>

//         {/* RIGHT SIDE IMAGE */}
//         <motion.div
//           className="bg-white rounded-3xl p-12 flex justify-center"
//           variants={imageVariants}
//           whileHover="hover"
//         >
//           <motion.img
//             src="https://cdn.prod.website-files.com/668521b5a30a7a291060e31e/6697bd0d91593165697f01e1_product-02.jpg"
//             alt="Product"
//             className="h-[480px] object-contain"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           />
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// }
