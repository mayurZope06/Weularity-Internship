// src/app/blogs/page.tsx
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import blogs from "./data/blogsData";

// SEO Metadata for this page
export const metadata = {
  title: "Our Blogs | Tech Insights, Web Development & Digital Marketing",
  description:
    "Explore our latest blogs on web development, digital marketing, SEO, and technology trends. Learn from experts and get inspired by actionable insights to grow your business online.",
  keywords: [
    "tech blogs",
    "digital marketing blogs",
    "SEO tips",
    "web development blog",
    "technology trends",
    "online business growth",
  ],
  openGraph: {
    title: "Our Blogs | Tech Insights, Web Development & Digital Marketing",
    description:
      "Stay updated with the latest articles on technology, SEO, website development, and marketing to expand your digital presence.",
    url: "https://yourwebsite.com/blogs",
    type: "website",
    locale: "en_US",
  },
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-[#111111] w-full py-20 px-4 md:px-8 overflow-hidden relative pb-32">
        <div className="container mx-auto">
          {/* Main Heading for SEO */}
          <h1 className="text-white font-semibold mt-24 text-center text-xl md:text-2xl tracking-wide uppercase">
            Our Blogs – Tech Insights & Marketing Tips
          </h1>
          <p className="text-[#AEAEAE] text-center max-w-2xl mx-auto mt-4 mb-6">
            Read expert articles on website development, SEO strategies, digital
            marketing, and technology trends to grow your online presence and
            business success.
          </p>

          {/* Section Title */}
          <h2
            className="text-white text-4xl md:text-6xl font-bold mb-20 mt-6 text-center"
            style={{
              fontFamily: "MangoGrotesque",
              fontSize: "clamp(1.5rem, 8vw, 8vw)",
            }}
          >
            TECH <span className="text-[#707070]">INSIGHTS</span>
          </h2>

          {/* Blog Cards */}
          <div className="grid md:grid-cols-2 max-w-7xl mx-auto gap-10">
            {blogs.map((blog, i) => (
              <Link
                href={`/blogs/${blog.id}`}
                key={blog.id}
                className="group overflow-hidden"
                title={`Read: ${blog.title}`}
              >
                {/* Blog Image */}
                <div className="relative w-full h-[400px] overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={`${blog.title} - ${blog.category} blog post`}
                    fill
                    priority={i < 2} // First two images load faster
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 font-semibold">
                    {blog.category}
                  </div>
                </div>

                {/* Info box */}
                <div className="bg-[#222222] w-[90%] mx-auto -mt-7 p-6 flex flex-col gap-2 shadow-lg relative z-10">
                  <h3
                    className="text-white font-extrabold text-lg leading-tight mb-1"
                    style={{
                      fontFamily: "Mangogrotesque",
                      fontSize: "clamp(1.5rem, 3vw, 2rem)",
                    }}
                  >
                    {blog.title}
                  </h3>
                  <p className="text-[#AEAEAE] text-sm line-clamp-2">
                    {blog.shortDescription ||
                      "Read our full article to know more about this topic and how it can impact your business success."}
                  </p>
                  <div className="flex items-center gap-4 text-[#AEAEAE] text-sm mt-2">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-white" />
                      <span>{blog.readingTime}</span>
                    </div>
                    {blog.date && (
                      <span>
                        {new Date(blog.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <div className="w-10 h-10 rounded-full bg-[#3E3E3E] border border-white flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                      <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            headline: "Our Blogs – Tech Insights & Marketing Tips",
            description:
              "Explore expert insights on SEO, marketing, and tech trends from our latest blogs.",
            publisher: {
              "@type": "Organization",
              name: "Your Company Name",
              logo: {
                "@type": "ImageObject",
                url: "https://yourwebsite.com/logo.png",
              },
            },
            blogPost: blogs.map((b) => ({
              "@type": "BlogPosting",
              headline: b.title,
              url: `https://yourwebsite.com/blogs/${b.id}`,
              image: `https://yourwebsite.com${b.image}`,
              datePublished: b.date || "2025-01-01",
              author: {
                "@type": "Person",
                name: b.author.name,
              },
            })),
          }),
        }}
      />
    </>
  );
}
