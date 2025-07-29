// src/data/projectData.js
export const projects = [
  {
    id: "Blog",
    title: "Blog",
    subtitle: "Complete digital transformation for a tech startup",
    category: "Branding & Web Development",
    year: "2024",
    client: "Weularity",
    duration: "3 months",
    services: ["Brand Identity", "Web Development", "UI/UX Design"],
    featured: true,

    // Images
    images: {
      hero: "images/blog.webp",
      gallery: ["images/blog.webp", "images/blog.webp", "images/blog.webp"],
      before: "images/blog.webp",
      after: "images/blog.webp",
    },

    // Case Study Content Sections
    caseStudy: {
      overview: {
        heading: "Project Genesis",
        content:
          "This project represents a comprehensive digital transformation, focusing on creating innovative solutions that drive meaningful results and exceptional user experiences. Our approach combines strategic thinking with creative execution to deliver outstanding results that exceed client expectations and industry standards.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "The client needed a complete digital transformation that would modernize their brand presence while maintaining their core identity. The challenge was to create a solution that would resonate with both existing customers and attract new audiences in an increasingly competitive market, all while ensuring scalability and performance.",
      },

      review: {
        heading: "Client Feedback",
        content:
          "Working with this team was an exceptional experience. They understood our vision immediately and delivered beyond our expectations. The attention to detail and creative approach resulted in a transformation that truly represents our brand.",
        author: "John Smith",
        position: "CEO, Weularity",
      },

      solution: {
        heading: "Our Solution",
        content:
          "Our solution involved a comprehensive approach that addressed both immediate needs and long-term goals. We developed a strategic framework that guided every design decision, ensuring consistency and effectiveness across all touchpoints. The implementation focused on user experience, performance optimization, and scalable architecture.",
      },
    },

    // Technical details
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],

    // Links
    links: {
      live: "https://weularity.com",
      github: null, // Private project
      behance: "https://behance.net/project-link",
    },

    // SEO
    seo: {
      metaTitle: "Weularity Rebrand Case Study - Modern Brand Identity",
      metaDescription:
        "Complete brand transformation resulting in 150% lead increase...",
      ogImage: "images/blog.webp",
    },
  },

  // More projects...
];

// Helper functions
export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectByCategory = (category) =>
  projects.filter((p) => p.category === category);
export const getProjectById = (id) => projects.find((p) => p.id === id);
