// src/app/get-started/page.tsx
import MultiStepForm from "./components/MultiStepForm";
import { Metadata } from "next";

// SEO Metadata
export const metadata: Metadata = {
  title:
    "Get Started - Digital Agency in Jammu | Weularity - Web Development, App Development, Digital Marketing",
  description:
    "Start your digital transformation journey with Weularity, the leading digital agency in Jammu. We specialize in web development, app development, branding, and digital marketing services. Get a free consultation today!",
  keywords:
    "digital agency jammu, web development jammu, app development jammu, digital marketing jammu, branding agency jammu, website development, mobile app development, SEO services jammu, digital agency india",
  openGraph: {
    title: "Get Started with Weularity - Premier Digital Agency in Jammu",
    description:
      "Transform your business with professional web development, app development, and digital marketing services in Jammu. Free consultation available!",
    url: "https://weularity.com/get-started",
    siteName: "Weularity",
    images: [
      {
        url: "https://weularity.com/images/get-started-og.jpg",
        width: 1200,
        height: 630,
        alt: "Weularity Digital Agency Jammu - Get Started",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Get Started with Weularity - Digital Agency in Jammu",
    description:
      "Professional web development, app development, and digital marketing services in Jammu. Start your project today!",
    images: ["https://weularity.com/images/get-started-twitter.jpg"],
  },
  alternates: {
    canonical: "https://weularity.com/get-started",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// JSON-LD Schema for better SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://weularity.com/get-started",
  url: "https://weularity.com/get-started",
  name: "Get Started - Digital Agency Services in Jammu",
  description:
    "Start your digital transformation with Weularity, premier digital agency in Jammu offering web development, app development, and digital marketing services.",
  isPartOf: {
    "@type": "WebSite",
    "@id": "https://weularity.com",
    url: "https://weularity.com",
    name: "Weularity",
    publisher: {
      "@type": "Organization",
      "@id": "https://weularity.com/about",
    },
  },
  about: {
    "@type": "Organization",
    "@id": "https://weularity.com/about",
    name: "Weularity",
    url: "https://weularity.com",
    logo: "https://weularity.com/logo.png",
    description:
      "Leading digital agency in Jammu specializing in web development, app development, branding, and digital marketing services.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jammu",
      addressRegion: "Jammu and Kashmir",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-906-209-3087",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
      areaServed: "IN",
    },
    sameAs: [
      "https://www.facebook.com/weularity",
      "https://www.instagram.com/weularity",
      "https://www.linkedin.com/company/weularity",
      "https://twitter.com/weularity",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Development",
            description: "Professional website development services in Jammu",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "App Development",
            description: "Mobile app development services in Jammu",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Marketing",
            description: "Digital marketing and SEO services in Jammu",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Branding",
            description: "Brand identity and design services in Jammu",
          },
        },
      ],
    },
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://weularity.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Get Started",
        item: "https://weularity.com/get-started",
      },
    ],
  },
  mainEntity: {
    "@type": "ContactPage",
    name: "Get Started with Digital Services",
    description:
      "Contact form to start your digital transformation project with Weularity",
  },
};

export default function GetStartedPage() {
  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-[#0A0A0A] text-white relative overflow-hidden">
        {/* Main Content */}
        <div className="relative z-10">
          {/* Header Section */}
          <header className="container mx-auto px-6 pt-20 md:pb-16">
            <div className="max-w-6xl mx-auto">
              {/* Hero Text */}
              <div className="text-center mb-16">
                <h1 className="text-3xl md:text-7xl lg:text-8xl font-light tracking-tight mb-8 leading-tight">
                  <span className="block">LET&apos;S BUILD</span>
                  <span className="block text-white bg-clip-text uppercase">
                    Something Great
                  </span>
                </h1>

                <p className="text-xs md:text-lg text-[#6f6f6f] max-w-3xl mx-auto leading-relaxed font-light mb-12">
                  Transform your business with <strong>Weularity</strong>, the
                  leading <strong>digital agency in Jammu</strong>. Our team is
                  ready to bring your ideas to life with exceptional{" "}
                  <strong>design</strong> development.
                </p>

                {/* Trust Indicators with SEO Keywords */}
                <div className="hidden md:flex flex-wrap justify-center gap-8 mb-16">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#6f6f6f] rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-300">
                      Free Digital Consultation
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#6f6f6f] rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-300">
                      24-Hour Response Time
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#6f6f6f] rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-300">
                      Custom Digital Solutions
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Form Section */}
          <section
            className="container mx-auto px-6 pb-20"
            aria-labelledby="contact-form-heading"
          >
            <div className="max-w-4xl mx-auto">
              {/* Form Container */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
                <h2 id="contact-form-heading" className="sr-only">
                  Digital Agency Contact Form - Start Your Project
                </h2>
                <MultiStepForm />
              </div>

              {/* Bottom Section */}
              <div className="mt-16 text-center">
                <p className="text-[#a7a4a4] text-sm mb-8">
                  Trusted by <strong>startups and enterprises</strong> across{" "}
                  <strong>Jammu & Kashmir</strong> & <strong>World Wide</strong>{" "}
                  for <strong>digital transformation</strong>
                </p>

                {/* Stats with SEO Keywords */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
                  <div>
                    <div className="text-2xl font-light mb-2 text-white">
                      50+
                    </div>
                    <div className="text-xs text-[#a7a4a4] uppercase tracking-wider">
                      Successful Projects
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-light mb-2 text-white">
                      25+
                    </div>
                    <div className="text-xs text-[#a7a4a4] uppercase tracking-wider">
                      Happy Clients
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-light mb-2 text-white">
                      4.9
                    </div>
                    <div className="text-xs text-[#a7a4a4] uppercase tracking-wider">
                      Client Satisfaction Rating
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-light mb-2 text-white">
                      100%
                    </div>
                    <div className="text-xs text-[#a7a4a4] uppercase tracking-wider">
                      Project Success Rate
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Additional SEO Content - Hidden but crawlable */}
          <section className="sr-only" aria-hidden="true">
            <h2>Digital Agency Services in Jammu</h2>
            <p>
              Weularity is a premier digital agency based in Jammu, Jammu and
              Kashmir, offering comprehensive digital marketing, web
              development, app development, and branding services. Our expert
              team provides custom website development, mobile app development,
              SEO services, social media marketing, and brand identity design
              for businesses across India.
            </p>
            <h3>Our Digital Services Include:</h3>
            <ul>
              <li>Professional Website Development in Jammu</li>
              <li>Mobile App Development Services</li>
              <li>Digital Marketing and SEO Services</li>
              <li>Brand Identity and Logo Design</li>
              <li>E-commerce Development</li>
              <li>Social Media Marketing</li>
              <li>UI/UX Design Services</li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
