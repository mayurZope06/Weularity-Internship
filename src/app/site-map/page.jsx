export const metadata = {
  title: "Sitemap | Weularity",
};

export default function SitemapPage() {
  const sitemapSections = [
    {
      title: "Main Pages",
      links: [
        { href: "/", label: "Home" },
        { href: "/about", label: "About Us" },
        { href: "/get-started", label: "Get Started" },
        { href: "/contact", label: "Contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { href: "/services", label: "All Services" },
        { href: "/services/web-development", label: "Web Development" },
        { href: "/services/web-design", label: "Web Design" },
        { href: "/services/digital-marketing", label: "Digital Marketing" },
        { href: "/services/seo", label: "SEO Services" },
        { href: "/services/branding", label: "Brand Identity" },
        { href: "/services/ecommerce", label: "E-commerce Solutions" },
        { href: "/services/maintenance", label: "Website Maintenance" },
      ],
    },
    {
      title: "Portfolio & Work",
      links: [
        { href: "/portfolio", label: "Portfolio" },
        { href: "/case-studies", label: "Case Studies" },
        { href: "/testimonials", label: "Client Testimonials" },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "/blog", label: "Blog" },
        { href: "/resources", label: "Resources" },
        { href: "/faq", label: "FAQ" },
        { href: "/support", label: "Support" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/careers", label: "Careers" },
        { href: "/team", label: "Our Team" },
        { href: "/process", label: "Our Process" },
        { href: "/industries", label: "Industries We Serve" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy-policy", label: "Privacy Policy" },
        { href: "/terms-of-service", label: "Terms of Service" },
        { href: "/cookie-policy", label: "Cookie Policy" },
        { href: "/accessibility", label: "Accessibility Statement" },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-light mb-4">Sitemap</h1>
          <p className="text-[#a7a4a4]">
            Navigate through all pages and sections of our website
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
          {sitemapSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h2 className="text-xl font-light border-b border-gray-800 pb-2">
                {section.title}
              </h2>
              <ul className="space-y-2.5">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-[#a7a4a4] hover:text-white transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-[#a7a4a4] rounded-full mr-3 group-hover:bg-white transition-colors duration-200"></span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="space-y-4">
            <h2 className="text-xl font-light">Need Help Finding Something?</h2>
            <p className="text-[#a7a4a4]">
              If you can't find what you're looking for, try our search feature
              or{" "}
              <a
                href="/contact"
                className="underline hover:text-white transition-colors"
              >
                contact our team
              </a>{" "}
              directly. We're here to help.
            </p>
          </div>
        </div>

        <div className="mt-12 p-6 bg-gray-900/30 rounded-lg border border-gray-800">
          <h3 className="text-lg font-light mb-3">XML Sitemap</h3>
          <p className="text-[#a7a4a4] text-sm mb-3">
            For search engines and automated tools, you can access our XML
            sitemap:
          </p>
          <a
            href="/sitemap.xml"
            className="text-[#a7a4a4] hover:text-white transition-colors inline-flex items-center text-sm font-mono"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            sitemap.xml
          </a>
        </div>
      </div>
    </main>
  );
}
