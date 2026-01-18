import type { Metadata } from "next";
import Script from "next/script";
import { Urbanist } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Clarity from "@/components/Clarity";
import ScrollToTopProvider from "@/components/ScrollToTopProvider";

// Urbanist font configuration
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Enhanced metadata for India-wide presence
export const metadata: Metadata = {
  title: {
    default:
      "Weularity - Leading Digital Agency in India | Web Development, App Development, Digital Marketing",
    template: "%s | Weularity - Digital Agency India",
  },
  description:
    "Leading digital agency in India with headquarters in Jammu. We provide professional web development, app development, digital marketing, and branding services to businesses across India. Transform your digital presence with our expert team.",
  keywords:
    "digital agency india, digital agency, web development india, app development india, digital marketing india, branding agency india, seo services india, website development, mobile app development, digital transformation india, best digital agency india, online marketing india , digital agency, website development, custom websites, SaaS solutions, digital marketing, app development, UI/UX design, branding, SEO services, social media marketing, startup websites, enterprise solutions",
  authors: [{ name: "Jai Thakur", url: "https://weularity.com" }],
  creator: "Jai Thakur",
  publisher: "Weularity",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://weularity.com",
    siteName: "Weularity",
    title: "Weularity - Transform Ideas into Digital Experiences",
    description:
      "Forward-thinking digital agency specializing in custom website development, SaaS solutions, and digital marketing. Serving clients worldwide from India, Canada, and Germany.",
    images: [
      {
        url: "https://weularity.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Weularity Digital Agency India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Weularity - Digital Agency Serving All India",
    description:
      "Professional digital services across India - web development, app development, and digital marketing solutions.",
    images: ["https://weularity.com/images/twitter-image.jpg"],
    creator: "@weularity",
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
  verification: {
    google: "your-google-verification-code",
  },
};

// Updated local business schema for India-wide presence
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "DigitalAgency",
  "@id": "https://weularity.com/#organization",
  name: "Weularity",
  alternateName: "Weularity Digital Agency",
  description:
    "Leading digital agency in India, headquartered in Jammu, specializing in web development, app development, digital marketing, and branding services for businesses across the country.",
  image: [
    "https://weularity.com/images/logo.png",
    "https://weularity.com/images/office.jpg",
    "https://weularity.com/images/team.jpg",
  ],
  logo: "https://weularity.com/images/logo.png",
  telephone: "+91-906-209-3087",
  email: "hello@weularity.com",
  url: "https://weularity.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Your Complete Street Address",
    addressLocality: "Jammu",
    addressRegion: "Jammu and Kashmir",
    postalCode: "180018",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 32.7266,
    longitude: 74.857,
  },
  areaServed: [
    {
      "@type": "Country",
      name: "India",
    },
    {
      "@type": "State",
      name: "Delhi",
    },
    {
      "@type": "State",
      name: "Maharashtra",
    },
    {
      "@type": "State",
      name: "Karnataka",
    },
    {
      "@type": "State",
      name: "Tamil Nadu",
    },
    {
      "@type": "State",
      name: "Uttar Pradesh",
    },
    {
      "@type": "State",
      name: "Gujarat",
    },
    {
      "@type": "State",
      name: "Rajasthan",
    },
    {
      "@type": "State",
      name: "Punjab",
    },
    {
      "@type": "State",
      name: "Haryana",
    },
    {
      "@type": "State",
      name: "Jammu and Kashmir",
    },
  ],
  serviceArea: {
    "@type": "Country",
    name: "India",
  },
  sameAs: [
    "https://www.facebook.com/weularity",
    "https://www.instagram.com/weularity",
    "https://www.linkedin.com/company/weularity",
    "https://twitter.com/weularity",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "16:00",
    },
  ],
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: [
    "Cash",
    "Credit Card",
    "Bank Transfer",
    "UPI",
    "Net Banking",
  ],
  foundingDate: "2023",
  numberOfEmployees: "10-50",
  slogan: "Transforming India's Digital Landscape",
  knowsAbout: [
    "Web Development",
    "Mobile App Development",
    "Digital Marketing",
    "SEO",
    "Branding",
    "UI/UX Design",
    "E-commerce Development",
    "Digital Transformation",
    "Online Marketing",
    "Social Media Marketing",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Services India",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Development India",
          description:
            "Professional website development services across India using modern technologies",
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          provider: {
            "@type": "DigitalAgency",
            "@id": "https://weularity.com/#organization",
          },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development India",
          description:
            "Custom mobile application development for businesses across India",
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          provider: {
            "@type": "DigitalAgency",
            "@id": "https://weularity.com/#organization",
          },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing India",
          description:
            "Comprehensive digital marketing services for Indian businesses",
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          provider: {
            "@type": "DigitalAgency",
            "@id": "https://weularity.com/#organization",
          },
        },
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "50",
    bestRating: "5",
    worstRating: "1",
  },
  makesOffer: [
    {
      "@type": "Offer",
      name: "Free Digital Consultation",
      description: "Free consultation for businesses across India",
      price: "0",
      priceCurrency: "INR",
    },
  ],
};

// Website schema for India
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://weularity.com/#website",
  url: "https://weularity.com",
  name: "Weularity Digital Agency",
  description:
    "Transform ideas into impactful digital experiences with custom website development, SaaS solutions, and digital marketing.",
  publisher: {
    "@type": "Organization",
    "@id": "https://weularity.com/#organization",
  },
  potentialAction: [
    {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://weularity.com/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  ],
  inLanguage: "en-US",
  audience: [
    {
      "@type": "Audience",
      audienceType: "Startups",
    },
    {
      "@type": "Audience",
      audienceType: "Enterprises",
    },
    {
      "@type": "Audience",
      audienceType: "Local Businesses",
    },
  ],
};

// Organization schema
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "DigitalAgency",
  "@id": "https://weularity.com/#organization",
  name: "Weularity",
  url: "https://weularity.com",
  logo: "https://weularity.com/images/logo.png",
  alternateName: "Weularity Digital Agency",
  description:
    "Leading digital agency in India providing web development, app development, digital marketing, and branding services.",
  foundingDate: "2024",
  founder: {
    "@type": "Person",
    name: "Jai Thakur",
    jobTitle: "Founder & CEO",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "VIT (Vellore Institute of Technology)",
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Btech | Master's Degree",
      educationalLevel: "Computer Science & Engineering | Data Science ",
    },
  },
  foundingLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jammu",
      addressRegion: "Jammu and Kashmir",
      addressCountry: "IN",
    },
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: ["+91-600-659-4966", "+91-808-292-2021", "+91-705-189-6282"],
      email: [
        "weularity@weularity.com, careers@weularity.com, jaithakur@weularity.com, rhidyagupta@weularity.com",
      ],
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],

  areaServed: [
    {
      "@type": "Country",
      name: "India",
    },
    {
      "@type": "Country",
      name: "Canada",
    },
    {
      "@type": "Country",
      name: "Germany",
    },
  ],
  serviceArea: [
    {
      "@type": "Country",
      name: "India",
    },
    {
      "@type": "Country",
      name: "Canada",
    },
    {
      "@type": "Country",
      name: "Germany",
    },
  ],
  sameAs: [
    "https://www.instagram.com/weularitydigitalmarketing/",
    "https://www.linkedin.com/company/103681884/",
  ],
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: 5,
  },
  slogan: "Transforming Ideas into Digital Experiences",
  knowsAbout: [
    "Custom Website Development",
    "SaaS Solutions",
    "Modern Web Apps",
    "Digital Marketing",
    "SEO Services",
    "Social Media Marketing",
    "UI/UX Design",
    "Logo Design",
    "Branding",
    "Full-Stack Development",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Services Portfolio",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Website Development",
          description:
            "High-quality websites that catch anyone's eye using cutting-edge technology",
          provider: {
            "@type": "DigitalAgency",
            "@id": "https://weularity.com/#organization",
          },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SaaS Solutions",
          description: "Robust SaaS platforms and modern web applications",
          provider: {
            "@type": "DigitalAgency",
            "@id": "https://weularity.com/#organization",
          },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing",
          description:
            "Comprehensive digital marketing strategies to grow your online presence",
          provider: {
            "@type": "DigitalAgency",
            "@id": "https://weularity.com/#organization",
          },
        },
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "15",
    bestRating: "5",
    worstRating: "1",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Professional Experience",
    recognizedBy: {
      "@type": "Organization",
      name: "Satisfied Clients Worldwide",
    },
  },
  workExample: [
    {
      "@type": "CreativeWork",
      name: "YP Gold Spices Website",
      creator: {
        "@type": "DigitalAgency",
        "@id": "https://weularity.com/#organization",
      },
    },
    {
      "@type": "CreativeWork",
      name: "The Aesthetic Trove E-commerce",
      creator: {
        "@type": "DigitalAgency",
        "@id": "https://weularity.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${urbanist.variable}`}>
      <head>
        {/* Your existing head content */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://assets.calendly.com" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="geo.region" content="IN" />
        <meta name="geo.placename" content="India" />
        <meta name="ICBM" content="20.5937, 78.9629" />
      </head>

      <body className="antialiased">
        {/* Scroll to top on route change */}
        <ScrollToTopProvider />

        {/* ✅ Load Clarity first (client-only) */}
        <Clarity />

        {/* JSON-LD Scripts */}
        <Script
          id="local-business-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {/* Navbar - appears on every page */}
        <Navbar />

        {/* Main content */}
        <main>{children}</main>

        {/* Footer - appears on every page */}
        <Footer />

        {/* External scripts */}
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_TRACKING_ID');
          `}
        </Script>
      </body>
    </html>
  );
}
