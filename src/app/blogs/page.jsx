// src/app/blogs/page.tsx
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import blogs from "./data/blogsData"; // Updated import path for Next.js

export default function BlogPage() {
  return (
    <>
      <section className="bg-[#111111] w-full py-20 px-4 md:px-8 overflow-hidden relative pb-32">
        <div className="container mx-auto">
          <h2 className="text-white md:text-sm font-semibold mt-24 text-center">
            MY BLOGS
          </h2>
          <h2
            className="text-white text-4xl md:text-6xl font-bold mb-20 mt-6 text-center"
            style={{
              fontFamily: "MangoGrotesque",
              fontSize: "clamp(2rem, 16vw, 16vw)",
            }}
          >
            TECH <span className="text-[#707070]">INSIGHTS</span>
          </h2>

          {/* Blog Cards */}
          <div className="grid md:grid-cols-2 max-w-7xl mx-auto gap-10">
            {blogs.map((blog) => (
              <Link
                href={`/blogs/${blog.id}`} // Changed from 'to' to 'href'
                key={blog.id}
                className="group overflow-hidden"
              >
                <div className="relative w-full h-[400px] overflow-hidden">
                  {" "}
                  {/* Fixed height value */}
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 font-semibold">
                    {blog.category}
                  </div>
                </div>

                {/* Info box pulled slightly up */}
                <div className="bg-[#222222] w-[90%] mx-auto -mt-7 p-6 flex justify-between items-center shadow-lg relative z-10">
                  <div>
                    <h3
                      className="text-white font-extrabold text-lg leading-tight mb-2"
                      style={{
                        fontFamily: "Mangogrotesque",
                        fontSize: "clamp(1.5rem, 3vw, 2rem)", // Adjusted for better responsiveness
                      }}
                    >
                      {blog.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[#AEAEAE] text-sm">
                      <Clock className="w-4 h-4 text-white" />
                      <span>
                        Reading Time:{" "}
                        <span className="text-white">{blog.readingTime}</span>
                      </span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#3E3E3E] border border-white flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
