import HeroSection from "@/components/HeroSection";
import WhoWeAre from "@/components/WhoWeAre";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import Successful from "@/components/Successful";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Partners from "@/components/Partners";
import Review from "@/components/Review";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Weularity - Premier Full-Service Digital Agency in Jammu | Web Design & Digital Marketing",
  description:
    "Transform your business with Weularity, the leading digital agency in Gurugram. We create stunning modern websites, powerful web applications, and drive results through strategic digital marketing.",
  keywords: [
    "digital agency",
    "web design",
    "web development",
    "digital marketing",
    "Jammu",
    "modern website design",
    "web applications",
    "SEO services",
    "branding",
    "UI/UX design",
    "full-service agency",
    "best digital agency India",
  ],
  authors: [{ name: "Weularity Team" }],
  creator: "Weularity",
  publisher: "Weularity",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://weularity.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "hi-IN": "/hi-IN",
    },
  },
  openGraph: {
    title: "Weularity - Premier Full-Service Digital Agency in Gurugram",
    description:
      "Transform your business with stunning web design and strategic digital marketing. Leading digital agency in Gurugram specializing in modern websites and web applications.",
    url: "https://weularity.com",
    siteName: "Weularity",
    images: [
      {
        url: "/og/weularity-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Weularity Digital Agency - Modern Web Design & Digital Marketing",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weularity - Premier Digital Agency in Gurugram",
    description:
      "Modern web design meets strategic digital marketing. Transform your business with Weularity.",
    images: ["/twitter/weularity-twitter-card.jpg"],
    creator: "@weularity",
    site: "@weularity",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
  category: "Digital Marketing",
};

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <WhoWeAre />
      <Successful />
      <ProjectsCarousel />
      <Services />
      <Partners />
      <Review />
      <BlogSection />
      <Footer />
    </div>
  );
}
