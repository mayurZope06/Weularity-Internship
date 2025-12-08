// lib/generateSchema.js

export function generateSchema({ title, description, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    mainEntity: {
      "@type": "LocalBusiness",
      name: "Weularity",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jammu",
        addressRegion: "Jammu & Kashmir",
        addressCountry: "India",
      },
      url,
    },
  };
}
