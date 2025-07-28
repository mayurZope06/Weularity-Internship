"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const allBlogs = [
  // Add more blogs here or fetch from CMS/API
  {
    id: 1,
    title: "A key advantage lies in its powerful software capabilities.",
    category: "Web Design",
    readTime: "05 mins read",
    date: "March 22, 2025",
    image: "/images/blog.webp",
  },
  {
    id: 2,
    title: "Marketing strategies for digital domination.",
    category: "Marketing",
    readTime: "06 mins read",
    date: "April 10, 2025",
    image: "/images/blog.webp",
  },
  {
    id: 3,
    title: "Modern app development that scales.",
    category: "Development",
    readTime: "07 mins read",
    date: "May 2, 2025",
    image: "/images/blog.webp",
  },
  {
    id: 4,
    title: "SEO is not dead: it's evolving.",
    category: "SEO",
    readTime: "04 mins read",
    date: "May 18, 2025",
    image: "/images/blog.webp",
  },
  {
    id: 5,
    title: "Brand identity matters more than ever.",
    category: "Branding",
    readTime: "05 mins read",
    date: "June 1, 2025",
    image: "/images/blog.webp",
  },
  {
    id: 6,
    title: "Web animation and user attention.",
    category: "UX/UI",
    readTime: "08 mins read",
    date: "June 12, 2025",
    image: "/images/blog.webp",
  },
];

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function BlogPage() {
  return (
    <main className="bg-[#1e1e1e] text-white min-h-screen">
      {/* Header */}
      <section className="flex items-center justify-center min-h-screen px-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-light uppercase tracking-tight">
            Recent Articles
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 mt-4 max-w-2xl mx-auto">
            Explore our latest insights in web design, branding, development,
            and more.
          </p>
        </div>
      </section>

      {/* Blog Cards */}
      <section className="px-4 md:px-12 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {allBlogs.map((post) => (
            <motion.div
              key={post.id}
              className="text-white"
              initial="hidden"
              whileInView="show"
              variants={cardVariants}
              viewport={{ once: true }}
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
                <span>{post.readTime}</span>
                <span>{post.date}</span>
              </div>
              <h3 className="mt-2 text-lg font-medium leading-snug">
                {post.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
