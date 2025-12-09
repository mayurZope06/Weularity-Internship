"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import blogs from "../data/blogsData"; // Next.js alias (adjust as needed)
import { Instagram, Linkedin, X, ArrowUpRight, Clock } from "lucide-react";
import { useRef, useEffect } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";

export default function BlogDetailsPage() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === id);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (!blog) {
    return (
      <section className="bg-[#111111] text-white w-full h-screen flex flex-col justify-center items-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Ahh!!</h1>
        <p className="text-gray-400 text-lg mb-8 text-center">
          Oops! The blog you're looking for doesn't exist.
        </p>
        <Link
          href="/blogs"
          className="bg-white text-black px-6 py-3 font-semibold hover:bg-gray-300 transition"
        >
          Go Back to Blogs
        </Link>
      </section>
    );
  }

  const OurStoryButton = () => {
    const wrapperRef = useRef(null);
    const topTextRef = useRef(null);
    const bottomTextRef = useRef(null);
    const boxRef = useRef(null);
    const tlRef = useRef(null);

    useEffect(() => {
      const wrapper = wrapperRef.current;
      const topText = topTextRef.current;
      const bottomText = bottomTextRef.current;
      const box = boxRef.current;

      const onEnter = () => {
        tlRef.current?.kill();
        const tl = gsap.timeline();

        tl.to(
          topText,
          { y: -12, opacity: 0, duration: 0.4, ease: "power2.out" },
          0
        );
        tl.fromTo(
          bottomText,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
          0
        );
        tl.to(
          box,
          { rotate: 180, scale: 0.8, duration: 0.4, ease: "power2.out" },
          0
        );
        tlRef.current = tl;
      };

      const onLeave = () => {
        tlRef.current?.kill();
        const tl = gsap.timeline();

        tl.to(
          bottomText,
          { y: 12, opacity: 0, duration: 0.4, ease: "power2.inOut" },
          0
        );
        tl.fromTo(
          topText,
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.inOut" },
          0
        );
        tl.to(
          box,
          { rotate: 0, scale: 1, duration: 0.4, ease: "power2.inOut" },
          0
        );
        tlRef.current = tl;
      };

      wrapper.addEventListener("mouseenter", onEnter);
      wrapper.addEventListener("mouseleave", onLeave);

      return () => {
        wrapper.removeEventListener("mouseenter", onEnter);
        wrapper.removeEventListener("mouseleave", onLeave);
      };
    }, []);

    return (
      <div ref={wrapperRef} className="flex items-center cursor-pointer">
        <div
          ref={boxRef}
          className="w-14 h-12 bg-[#707070] flex items-center justify-center"
        >
          <FiArrowUpRight className="text-white text-xl" />
        </div>
        <Link
          href="/blogs"
          className="h-12 w-[140px] bg-white text-black px-6 text-sm flex items-center overflow-hidden relative"
          style={{
            fontFamily: "Instruments Sans",
            fontSize: "clamp(1rem, 8px, 8px)",
          }}
        >
          <span ref={topTextRef} className="absolute">
            ALL POSTS
          </span>
          <span ref={bottomTextRef} className="absolute opacity-0">
            ALL POSTS
          </span>
        </Link>
      </div>
    );
  };

  return (
    <>
      <section className="bg-[#111111] text-white w-full px-4 md:px-20 py-20">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between max-w-7xl mx-auto mt-16 items-start md:items-center mb-10">
          <div className="mb-8 md:mb-0">
            <div className="flex gap-8 text-[#AEAEAE] text-sm mb-4">
              <div>
                Category:{" "}
                <span className="text-white font-semibold">
                  {blog.category}
                </span>
              </div>
              <div>
                Reading Time:{" "}
                <span className="text-white font-semibold">
                  {blog.readingTime}
                </span>
              </div>
              <div>
                Posted on:{" "}
                <span className="text-white font-semibold">
                  {new Date(blog.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
            <h1
              className="font-bold mt-8 text-4xl md:text-6xl leading-tight"
              style={{
                fontFamily: "MangoGrotesque",
                fontSize: "clamp(1rem, 2vw, 2vw)",
                lineHeight: "1",
              }}
            >
              {blog.title}
            </h1>
            <p
              className="text-[#AEAEAE] text-lg mt-10"
              style={{
                fontFamily: "Instruments Sans",
                fontSize: "clamp(1rem, 24px, 6vw)",
                lineHeight: "1",
              }}
            >
              {blog.subtitle}
            </p>
          </div>

          {/* Author Info */}
          <div className="flex flex-col items-center">
            <img
              src={blog.author.image}
              alt={blog.author.name}
              className="w-20 h-20 rounded-full object-cover mb-4"
            />
            <h3 className="text-white font-semibold">{blog.author.name}</h3>
            <p className="text-[#AEAEAE] text-sm">{blog.author.role}</p>
            <div className="flex gap-4 mt-4">
              <a
                href={blog.author.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white rounded-full p-2 hover:bg-white hover:text-black transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={blog.author.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white rounded-full p-2 hover:bg-white hover:text-black transition"
              >
                <X className="w-4 h-4" />
              </a>
              <a
                href={blog.author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white rounded-full p-2 hover:bg-white hover:text-black transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Blog Main Image */}
        <div className="w-full md:p-10 overflow-hidden mb-16">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Blog Content */}
        <div
          className="max-w-4xl mx-auto text-[#AEAEAE] leading-relaxed space-y-8"
          style={{
            fontFamily: "Instruments Sans",
            fontSize: "clamp(1rem, 24px, 6vw)",
          }}
        >
          {blog.content.map((paragraph, idx) => {
            const delay = idx * 0.1;

            if (paragraph.startsWith("## ")) {
              return (
                <motion.h2
                  key={idx}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.6, delay }}
                  className="text-white text-3xl font-bold mt-8"
                  style={{ fontFamily: "Instruments Sans" }}
                >
                  {paragraph.replace("## ", "")}
                </motion.h2>
              );
            } else if (paragraph.startsWith("### ")) {
              return (
                <motion.h3
                  key={idx}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.6, delay }}
                  className="text-white text-2xl font-semibold mt-6"
                  style={{ fontFamily: "Instruments Sans" }}
                >
                  {paragraph.replace("### ", "")}
                </motion.h3>
              );
            } else if (paragraph.startsWith("> ")) {
              return (
                <motion.blockquote
                  key={idx}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.6, delay }}
                  className="border-l-4 border-[#ffffff30] pl-4 italic text-[#CCCCCC]"
                >
                  {paragraph.replace("> ", "")}
                </motion.blockquote>
              );
            } else {
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.6, delay }}
                >
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => <p className="mb-4">{children}</p>,
                      strong: ({ children }) => (
                        <strong className="font-bold text-white">
                          {children}
                        </strong>
                      ),
                    }}
                  >
                    {paragraph}
                  </ReactMarkdown>
                </motion.div>
              );
            }
          })}
        </div>

        {/* Other Posts Section */}
        <div className="mt-32 md:p-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <h2
              className="text-5xl md:text-6xl font-bold"
              style={{
                fontFamily: "MangoGrotesque",
                fontSize: "clamp(1rem, 3vw, 3vw)",
                lineHeight: "1",
              }}
            >
              <span className="text-white">OTHER </span>
              <span className="text-[#707070]">POSTS</span>
            </h2>
            <OurStoryButton />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {blogs
              .filter((b) => b.id !== blog.id)
              .slice(0, 2)
              .map((otherBlog) => (
                <Link
                  href={`/blogs/${otherBlog.id}`}
                  key={otherBlog.id}
                  className="group relative overflow-hidden"
                >
                  <div className="relative h-100 overflow-hidden">
                    <img
                      src={otherBlog.image}
                      alt={otherBlog.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 font-semibold">
                      {otherBlog.category}
                    </div>
                  </div>

                  <div className="bg-[#222222] w-[90%] mx-auto -mt-7 p-6 flex justify-between items-center shadow-lg relative z-10">
                    <div>
                      <h3
                        className="text-white font-extrabold text-lg leading-tight mb-2"
                        style={{
                          fontFamily: "Mangogrotesque",
                          fontSize: "clamp(2rem, 3vw, 3vw)",
                        }}
                      >
                        {otherBlog.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[#AEAEAE] text-sm">
                        <Clock className="w-4 h-4 text-white" />
                        <span>
                          Reading Time:{" "}
                          <span className="text-white">
                            {otherBlog.readingTime}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#3E3E3E] border border-white flex items-center justify-center group-hover:bg-white transition">
                      <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black" />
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
