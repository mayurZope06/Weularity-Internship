"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedButton from "./AnimatedButton";

// Import real blogs
import blogs from "@/app/blogs/data/blogsData";

// Framer Motion variants
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function BlogSection() {
  // Show only the latest 3 blogs
  const recentBlogs = blogs.slice(0, 3);

  return (
    <>
      {/* Header */}
      <section>
        <div className="relative bg-[#151517]">
          <div className="h-auto min-h-[60vh] px-4 md:px-16 py-12 flex items-center">
            <div className="flex flex-col md:flex-row w-full justify-between gap-8 px-2 md:px-10">
              <motion.div
                className="pt-[0.2em]"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h1 className="text-base md:text-2xl font-light text-white">
                  Insight -
                </h1>
              </motion.div>

              <motion.div
                className="text-left md:max-w-[700px]"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h1 className="text-sm uppercase md:text-[5vw] leading-none text-white font-light tracking-tight">
                  Recent articles
                </h1>
                <p className="text-sm md:text-2xl leading-snug text-[#6F6F6F] font-light mt-2">
                  Transforming your digital presence with innovative design and
                  impactful development.
                </p>

                <div className="mt-10">
                  <AnimatedButton
                    label="CONTACT US"
                    href="/contact"
                    iconBg="#000000"
                    textColor="white"
                    textBg="#000"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Cards */}
      <section>
        <motion.div
          className="bg-[#151517] py-20 px-4 md:px-12"
          initial="hidden"
          whileInView="show"
          variants={containerVariants}
          viewport={{ once: true }}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {recentBlogs.map((post) => (
              <Link href={`/blogs/${post.id}`} key={post.id}>
                <motion.div
                  className="text-white cursor-pointer"
                  variants={cardVariants}
                >
                  <div className="relative overflow-hidden rounded-xl group">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-[250px] overflow-hidden rounded-xl"
                    >
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={500}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </motion.div>

                    <div className="absolute top-4 right-4 bg-white text-black text-xs px-4 py-1 rounded-full font-medium shadow-md">
                      {post.category}
                    </div>
                  </div>

                  <div className="flex justify-between text-xs text-white/50 mt-4">
                    <span>{post.readingTime}</span>
                    <span>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-medium leading-snug">
                    {post.title}
                  </h3>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
