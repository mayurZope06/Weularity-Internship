import { notFound } from "next/navigation";
import { getSeoPage } from "../lib/getSeoPage";
import { generateSchema } from "../lib/generateSchema";
import { extractHeadings } from "../lib/extractHeadings";
import { addHeadingIds } from "../lib/addHeadingIds";
import TableOfContents from "../components/TableOfContents";
import Link from "next/link";

export async function generateMetadata({ params }) {
  // Wait for params first
  const { slug } = await params; // ✅ Fixed here too

  // Then fetch your SEO page
  const page = getSeoPage(slug); // or await if getSeoPage is async

  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `https://weularity.com/seo/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `https://weularity.com/seo/${page.slug}`,
      siteName: "Weularity",
      type: "website",
    },
  };
}

export default async function SEOPage({ params }) {
  const { slug } = await params; // ✅ Fixed: Added await
  const page = getSeoPage(slug); // synchronous local lookup

  if (!page) return notFound();

  const schema = generateSchema({
    title: page.title,
    description: page.description,
    url: `https://weularity.com/seo/${page.slug}`,
  });

  const headings = extractHeadings(page.content);
  const htmlWithIds = addHeadingIds(page.content, headings);

  return (
    <main className="max-w-5xl mx-auto px-6 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <nav className="text-sm text-gray-600 mb-4">
        <Link href="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/seo" className="hover:underline">
          SEO Pages
        </Link>{" "}
        / <span className="text-black">{page.heading}</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-4xl font-bold">{page.heading}</h1>
        <p className="text-lg text-gray-700 mt-2 max-w-3xl">
          {page.description}
        </p>
      </header>

      <TableOfContents headings={headings} />

      <article
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: htmlWithIds }}
      />

      <div className="mt-16 p-8 bg-white rounded-2xl border border-[#A5A5A5] text-center">
        <h2 className="text-2xl text-black font-semibold mb-3">
          Want a High-Quality Website for Your Business?
        </h2>
        <p className="text-gray-700 mb-6">
          Get a modern, fast and SEO-optimized website built by Weularity.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-black text-white px-6 py-3 rounded-xl hover:bg-white hover:border border border-black hover:text-black transition"
        >
          Contact Us Now
        </Link>
      </div>
    </main>
  );
}

//new ui/ux
// import React from "react";
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { getSeoPage } from "../lib/getSeoPage";
// import { generateSchema } from "../lib/generateSchema";
// import { extractHeadings } from "../lib/extractHeadings";
// import { addHeadingIds } from "../lib/addHeadingIds";
// import {
//   ChevronRight,
//   Check,
//   TrendingUp,
//   Zap,
//   Award,
//   MapPin,
//   Phone,
//   Mail,
//   ArrowRight,
// } from "lucide-react";

// export async function generateMetadata({ params }) {
//   const { slug } = await params;
//   const page = getSeoPage(slug);

//   if (!page) return {};

//   return {
//     title: page.title,
//     description: page.description,
//     keywords: page.keywords,
//     alternates: {
//       canonical: `https://weularity.com/seo/${page.slug}`,
//     },
//     openGraph: {
//       title: page.title,
//       description: page.description,
//       url: `https://weularity.com/seo/${page.slug}`,
//       siteName: "Weularity",
//       type: "website",
//     },
//   };
// }

// export default async function SEOPage({ params }) {
//   const { slug } = await params;
//   const page = getSeoPage(slug);

//   if (!page) return notFound();

//   const schema = generateSchema({
//     title: page.title,
//     description: page.description,
//     url: `https://weularity.com/seo/${page.slug}`,
//   });

//   const headings = extractHeadings(page.content);
//   const htmlWithIds = addHeadingIds(page.content, headings);

//   return (
//     <main className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
//       />

//       {/* Hero Section */}
//       <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
//         {/* Subtle Background Pattern */}
//         <div className="absolute inset-0 opacity-5">
//           <div
//             className="absolute inset-0"
//             style={{
//               backgroundImage:
//                 "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
//               backgroundSize: "40px 40px",
//             }}
//           ></div>
//         </div>

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
//           {/* Breadcrumb */}
//           <nav className="text-sm text-gray-400 mb-8 flex items-center gap-2 flex-wrap">
//             <Link href="/" className="hover:text-white transition-colors">
//               Home
//             </Link>
//             <ChevronRight className="w-4 h-4" />
//             <Link href="/seo" className="hover:text-white transition-colors">
//               SEO Pages
//             </Link>
//             <ChevronRight className="w-4 h-4" />
//             <span className="text-white font-medium">{page.heading}</span>
//           </nav>

//           {/* Hero Grid */}
//           <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
//             {/* Main Content - 2 columns */}
//             <div className="lg:col-span-2">
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
//                 {page.heading}
//               </h1>
//               <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed max-w-3xl">
//                 {page.description}
//               </p>

//               <div className="flex flex-col sm:flex-row gap-4">
//                 <Link
//                   href="/contact"
//                   className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-100 transition-colors"
//                 >
//                   Get Free Consultation
//                   <ArrowRight className="w-5 h-5" />
//                 </Link>
//                 <a
//                   href="#services"
//                   className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white hover:text-black transition-colors"
//                 >
//                   View Our Services
//                 </a>
//               </div>
//             </div>

//             {/* Quick Benefits Card - 1 column */}
//             <div className="bg-white/10 backdrop-blur-sm p-6 lg:p-8 rounded-2xl border border-white/20">
//               <h2 className="text-xl lg:text-2xl font-bold mb-6">
//                 Why Choose Us?
//               </h2>
//               <ul className="space-y-4">
//                 {[
//                   "Fast delivery with premium quality",
//                   "SEO-optimized from day one",
//                   "Mobile-friendly responsive design",
//                   "Dedicated support & maintenance",
//                   "Trusted by 500+ businesses",
//                 ].map((benefit, idx) => (
//                   <li key={idx} className="flex items-start gap-3">
//                     <div className="bg-green-500 rounded-full p-1 mt-0.5">
//                       <Check className="w-4 h-4 text-white" />
//                     </div>
//                     <span className="text-gray-100 text-base">{benefit}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content Area */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
//         <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
//           {/* Sidebar - Table of Contents */}
//           <aside className="lg:col-span-3">
//             <div className="lg:sticky lg:top-6">
//               <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
//                 <div className="flex items-center gap-2 mb-4">
//                   <div className="w-1 h-6 bg-black rounded-full"></div>
//                   <h2 className="text-lg font-bold text-black">
//                     Table of Contents
//                   </h2>
//                 </div>
//                 <nav className="space-y-1">
//                   {headings.map((heading) => (
//                     <a
//                       key={heading.id}
//                       href={`#${heading.id}`}
//                       className="block text-gray-700 hover:text-black hover:bg-gray-50 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border-l-2 border-transparent hover:border-black"
//                       style={{
//                         paddingLeft: `${(heading.level - 2) * 12 + 12}px`,
//                       }}
//                     >
//                       {heading.text}
//                     </a>
//                   ))}
//                 </nav>
//               </div>
//             </div>
//           </aside>

//           {/* Main Content */}
//           <div className="lg:col-span-9">
//             {/* Content Sections with Better Spacing */}
//             <article className="space-y-6">
//               <div
//                 className="prose prose-lg max-w-none
//                   prose-headings:scroll-mt-24
//                   prose-h2:text-3xl prose-h2:font-bold prose-h2:text-black prose-h2:mb-6 prose-h2:mt-12 prose-h2:pb-3 prose-h2:border-b-2 prose-h2:border-gray-200
//                   prose-h3:text-2xl prose-h3:font-bold prose-h3:text-black prose-h3:mb-4 prose-h3:mt-8
//                   prose-p:text-gray-700 prose-p:text-lg prose-p:leading-relaxed prose-p:mb-6
//                   prose-ul:my-6 prose-ul:space-y-3
//                   prose-li:text-gray-700 prose-li:text-base prose-li:leading-relaxed prose-li:pl-2
//                   prose-strong:text-black prose-strong:font-semibold
//                   prose-em:text-gray-800
//                   prose-a:text-black prose-a:font-bold prose-a:no-underline prose-a:bg-black prose-a:text-white prose-a:px-6 prose-a:py-3 prose-a:rounded-xl prose-a:inline-flex prose-a:items-center prose-a:gap-2 hover:prose-a:bg-gray-800
//                   [&>ul]:bg-white [&>ul]:p-6 [&>ul]:rounded-xl [&>ul]:border [&>ul]:border-gray-200 [&>ul]:shadow-sm
//                   [&>ul>li]:flex [&>ul>li]:items-start [&>ul>li]:gap-3
//                   [&>ul>li]:before:content-['✓'] [&>ul>li]:before:flex-shrink-0 [&>ul>li]:before:w-6 [&>ul>li]:before:h-6 [&>ul>li]:before:bg-green-100 [&>ul>li]:before:text-green-700 [&>ul>li]:before:rounded-full [&>ul>li]:before:flex [&>ul>li]:before:items-center [&>ul>li]:before:justify-center [&>ul>li]:before:text-sm [&>ul>li]:before:font-bold
//                   [&>p]:bg-white [&>p]:p-6 [&>p]:rounded-xl [&>p]:border [&>p]:border-gray-100 [&>p]:shadow-sm
//                 "
//                 dangerouslySetInnerHTML={{ __html: htmlWithIds }}
//               />
//             </article>

//             {/* Service Highlights Grid */}
//             <div
//               id="services"
//               className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
//             >
//               {[
//                 {
//                   icon: TrendingUp,
//                   title: "Boost Conversions",
//                   desc: "Turn visitors into customers",
//                   color: "bg-blue-500",
//                 },
//                 {
//                   icon: Zap,
//                   title: "Lightning Fast",
//                   desc: "Superior performance & speed",
//                   color: "bg-yellow-500",
//                 },
//                 {
//                   icon: Award,
//                   title: "SEO Optimized",
//                   desc: "Rank higher on Google",
//                   color: "bg-green-500",
//                 },
//               ].map((service, idx) => (
//                 <div
//                   key={idx}
//                   className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
//                 >
//                   <div
//                     className={`inline-flex items-center justify-center w-14 h-14 ${service.color} text-white rounded-xl mb-4`}
//                   >
//                     <service.icon className="w-7 h-7" />
//                   </div>
//                   <h3 className="font-bold text-xl mb-2 text-black">
//                     {service.title}
//                   </h3>
//                   <p className="text-gray-600">{service.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Massive CTA Section */}
//       <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white py-16 lg:py-24 relative overflow-hidden">
//         {/* Background Pattern */}
//         <div className="absolute inset-0 opacity-5">
//           <div
//             className="absolute inset-0"
//             style={{
//               backgroundImage:
//                 "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
//               backgroundSize: "40px 40px",
//             }}
//           ></div>
//         </div>

//         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
//           <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-white/20">
//             🚀 Limited Time Offer
//           </div>
//           <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
//             Ready to Transform Your
//             <br />
//             Business Online?
//           </h2>
//           <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
//             Join 500+ businesses that chose Weularity for their digital success.
//             Get a modern, high-performance website that drives real results.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
//             <Link
//               href="/contact"
//               className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-xl text-xl font-bold hover:bg-gray-100 transition-colors shadow-lg w-full sm:w-auto justify-center"
//             >
//               Start Your Project Now
//               <ArrowRight className="w-6 h-6" />
//             </Link>
//           </div>

//           <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
//             <div className="flex items-center gap-2">
//               <Check className="w-5 h-5 text-green-400" />
//               <span>Free Consultation</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Check className="w-5 h-5 text-green-400" />
//               <span>24-48hr Response</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Check className="w-5 h-5 text-green-400" />
//               <span>Expert Team</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Trust Signals & Social Proof */}
//       <div className="bg-white py-12 lg:py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl lg:text-4xl font-bold text-black mb-3">
//               Trusted by Businesses Across India
//             </h2>
//             <p className="text-gray-600 text-lg">
//               Numbers that speak for themselves
//             </p>
//           </div>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               {
//                 number: "500+",
//                 label: "Projects Delivered",
//                 color: "text-blue-600",
//               },
//               {
//                 number: "98%",
//                 label: "Client Satisfaction",
//                 color: "text-green-600",
//               },
//               {
//                 number: "7-21",
//                 label: "Days Turnaround",
//                 color: "text-purple-600",
//               },
//               {
//                 number: "24/7",
//                 label: "Support Available",
//                 color: "text-orange-600",
//               },
//             ].map((stat, idx) => (
//               <div
//                 key={idx}
//                 className="bg-gradient-to-br from-gray-50 to-white p-6 lg:p-8 rounded-2xl border-2 border-gray-200 text-center hover:border-black transition-colors"
//               >
//                 <div
//                   className={`text-4xl lg:text-5xl xl:text-6xl font-bold ${stat.color} mb-2`}
//                 >
//                   {stat.number}
//                 </div>
//                 <div className="text-gray-700 font-semibold text-sm lg:text-base">
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Contact Bar */}
//       <div className="bg-gray-900 text-white py-6">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-center md:text-left">
//             <div className="flex items-center gap-3">
//               <div className="bg-white/10 p-2 rounded-lg">
//                 <MapPin className="w-5 h-5 text-white" />
//               </div>
//               <span className="text-sm text-gray-300">Jammu, J&K, India</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <div className="bg-white/10 p-2 rounded-lg">
//                 <Phone className="w-5 h-5 text-white" />
//               </div>
//               <span className="text-sm text-gray-300">
//                 Quick Response Guaranteed
//               </span>
//             </div>
//             <Link
//               href="/contact"
//               className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
//             >
//               <Mail className="w-5 h-5" />
//               <span>Contact Us Today</span>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }
