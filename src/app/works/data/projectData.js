// src/data/projectData.js
export const projects = [
  //jhanvigupta
  {
    id: "jhanvi-gupta",
    title: "Jhanvi Gupta",
    subtitle:
      "A versatile digital portfolio blending corporate professionalism and creative influence.",
    category: "Web Development",
    year: "2025",
    client: "Jhanvi Gupta",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Portfolio Experience"],
    featured: true,

    // Images
    images: {
      hero: "images/jg.avif",
      gallery: [
        "images/jhanvi.png",
        "images/jhanvi-2.avif",
        "images/jhanvi-3.webp",
      ],
      before: "images/jhanvi.png",
      after: "/clientimg/gg.png",
    },

    // Case Study Content Sections
    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "Jhanvi Gupta — a marketing consultant at Accenture, MBA graduate from IIM Kozhikode, and B.Tech alumna of NIT — embodies versatility. Alongside her corporate journey, she has grown as a social influencer with 15k+ Instagram followers, sharing her love for traveling, dancing, and content creation. She envisioned a portfolio website that seamlessly unites her professional accomplishments with her creative persona. Weularity set out to design a platform that reflects both worlds with equal finesse.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Jhanvi’s ask was clear yet ambitious — a website where every page feels unique in design and storytelling, yet the entire experience must remain cohesive, minimalistic, and clean. Balancing her professional side with her influencer journey required a highly thoughtful approach. The challenge was to craft a digital presence that was elegant, versatile, and immersive without overwhelming the user.",
      },

      review: {
        heading: "Client Reflection",
        content:
          "I couldn’t be happier with my portfolio website - it’s absolutely brilliant! Jai Thakur transformed my humble ideas effortlessly into a visually stunning, highly interactive site that exceeded all my expectations. Every design element, animation, and aesthetic choice is top-notch and perfectly aligns with what I envisioned. I barely had to guide him; just a bit of feedback on my preferences, and he took it from there with incredible creativity and expertise. The result is seamless, elegant, and truly professional. I would recommend him without hesitation to anyone looking to create a website, regardless of purpose. He has a rare, unique talent that makes the entire process feel effortless.",
        author: "Jhanvi Gupta",
        position: "Marketing Consultant, Accenture | Content Creator",
        img: "/clientimg/gg.png",
      },

      solution: {
        heading: "Our Approach",
        content:
          "Weularity developed a highly versatile portfolio website on Next.js and Tailwind CSS, enhanced with GSAP-powered animations for dynamic yet smooth interactions. The site features distinct sections: a career-focused page highlighting Jhanvi’s corporate journey, a blog section with her insights, an about page sharing her story, a dedicated social page for her influencer presence, and a contact page. Each page carries its own identity while maintaining a minimalistic and cohesive aesthetic, showcasing the perfect blend of professionalism and creativity.",
      },
    },

    // Technical details
    tech: ["Next.js", "Tailwind CSS", "GSAP", "Vercel"],

    // Links
    links: {
      live: "https://www.jhanvigupta.in",
    },

    // SEO
    seo: {
      metaTitle:
        "Jhanvi Gupta Portfolio Website - A Versatile Digital Experience by Weularity",
      metaDescription:
        "Weularity created a bespoke portfolio website for Jhanvi Gupta, marketing consultant at Accenture and social influencer, showcasing her corporate journey, creative content, and insights with a minimal yet dynamic design powered by Next.js, Tailwind CSS, and GSAP.",
      ogImage: "images/jhanvi-hero.webp",
    },
  },

  //avgalche
  {
    id: "av-galche",
    title: "AV GaLche",
    subtitle:
      "A luxury fashion brand reimagined through timeless digital craftsmanship.",
    category: "Web Development",
    year: "2025",
    client: "AV GaLche",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Luxury Digital Experience"],
    featured: true,

    // Images
    images: {
      hero: "images/avgalche.avif",
      gallery: [
        "images/av2.avif",
        "images/avgalche.avif",
        "images/avgalche-3.webp",
      ],
      before: "images/avgalche-old.webp",
      after: "images/avgalche-new.webp",
    },

    // Case Study Content Sections
    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "AV GaLche, a house of refined craftsmanship and modern luxury, sought more than just a website — they wanted a digital flagship. Their existing platform lacked the elegance and immersive feel worthy of their brand. Weularity was entrusted to reimagine their online presence as a seamless blend of artistry, performance, and couture-level detail.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "A luxury brand demands more than visual appeal — it requires precision, emotion, and a narrative that transcends the ordinary. AV GaLche’s previous website failed to deliver this essence. The challenge was to create a complete digital revamp that embodied exclusivity, translated high fashion into a fluid online experience, and ensured uncompromising performance.",
      },

      review: {
        heading: "Client Reflection",
        content:
          "I had struggled with several agencies before, ending up with websites that felt outdated, laggy, and far from what I envisioned for AV GaLche. Then I found Weularity and what a transformation! Jai Thakur, their founder, personally ensured every detail was flawless. The design is sleek, modern, and truly reflects the luxury essence of our brand, while the functionality is seamless and top-notch. I’m beyond impressed with their professionalism, creativity, and dedication. Weularity didn’t just build us a website they built us an experience.",
        author: "Gurvansh Singh Bhatia",
        position: "Founder - AV GaLche",
        img: "/images/gurvansh.jpg",
      },

      solution: {
        heading: "Our Approach",
        content:
          "Weularity crafted an entirely new website using Next.js, Tailwind CSS, and GSAP to deliver cinematic-grade animations and uncompromising performance. Every scroll, transition, and visual detail was engineered to feel bespoke — evoking the tactile quality of luxury fashion. The result is an online presence that doesn't just display a brand, but defines its aura.",
      },
    },

    // Technical details
    tech: ["Next.js", "Tailwind CSS", "GSAP", "Vercel"],

    // Links
    links: {
      live: "https://avgalche.vercel.app/", // Replace with actual AV GaLche link if available
      github: null,
      behance: null, // Replace with real link if available
    },

    // SEO
    seo: {
      metaTitle:
        "AV GaLche Website Revamp - A Luxury Digital Experience by Weularity",
      metaDescription:
        "Weularity redefined AV GaLche’s online presence with a bespoke website built using Next.js, Tailwind CSS, and GSAP animations — setting a new standard for luxury fashion brands.",
      ogImage: "images/avgalche-hero.webp",
    },
  },

  //aesthetic
  {
    id: "the-aesthetic-trove",
    title: "The Aesthetic Trove ",
    subtitle: "A Jewelry website .",
    category: "Web Development",
    year: "2025",
    client: "Preeti Sharma",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design"],
    featured: true,

    // Images
    images: {
      hero: "images/aes.avif",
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
        author: "Preeti Sharma",
        position: "Owner - The Aesthetic Trove",
        img: "/images/preity.jpg",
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
      live: "https://www.theaesthetictrove.com/",
      github: null, // Private project
      behance: null,
    },

    // SEO
    seo: {
      metaTitle: "Weularity Rebrand Case Study - Modern Brand Identity",
      metaDescription:
        "Complete brand transformation resulting in 150% lead increase...",
      ogImage: "images/blog.webp",
    },
  },

  //law template
  {
    id: "clause",
    title: "Cluase LF ",
    subtitle: "Law Firm .",
    category: "Web Development",
    year: "2025",
    client: "Clause LF",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design"],
    featured: true,

    // Images
    images: {
      hero: "images/law.jpg",
      gallery: ["images/law1.avif", "images/law2.png", "images/blog.webp"],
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
        author: "Clause LF",
        position: "Owner",
        img: "/images/law2.png",
      },

      solution: {
        heading: "Our Solution",
        content:
          "Our solution involved a comprehensive approach that addressed both immediate needs and long-term goals. We developed a strategic framework that guided every design decision, ensuring consistency and effectiveness across all touchpoints. The implementation focused on user experience, performance optimization, and scalable architecture.",
      },
    },

    // Technical details
    tech: ["Tailwind CSS", "Framer Motion"],

    // Links
    links: {
      live: "https://clauself.framer.website/",
      github: null, // Private project
    },

    // SEO
    seo: {
      metaTitle: "Weularity Rebrand Case Study - Modern Brand Identity",
      metaDescription:
        "Complete brand transformation resulting in 150% lead increase...",
      ogImage: "images/blog.webp",
    },
  },

  //icare
  {
    id: "icare-centre",
    title: "iCare Centre Social Media Transformation",
    subtitle: "A Digital Uplift for a Modern Eye Care Brand",
    category: "Social Media Management",
    year: "2024–ongoing",
    client: "iCare Centre",
    duration: "Since July 2024",
    services: ["Social Media Management", "Content Creation", "Brand Strategy"],
    featured: true,

    images: {
      hero: "images/icare.jpg",
      gallery: [
        "images/icare-1.webp",
        "images/icare-2.webp",
        "images/icare-3.webp",
      ],
      before: "images/icare-before.webp",
      after: "images/icare-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "A Digital Uplift for a Modern Eye Care Brand",
        content:
          "Starting in July 2024, we partnered with iCare Centre to take their social media from static to strategic. With a focus on authentic, educational content and visually-driven storytelling, we successfully transformed their online presence, growing their follower count from 169 to nearly 3000. The results are a testament to thoughtful strategy, consistency, and deep collaboration with the client.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "iCare Centre needed a strategic overhaul of their social media presence to improve visibility, audience engagement, and brand trust in a medical niche. The goal was to create content that was authentic, educational, and visually appealing while reflecting the doctor’s personal branding.",
      },

      review: {
        heading: "Client Feedback",
        content:
          "Working with Rhidya has been an absolute pleasure. As my social media manager, she’s brought a fresh, strategic vision to my page — and the results speak for themselves. The content she curates is not only visually engaging but also deeply informative and aligned with my values as a doctor and fitness enthusiast. She listens, adapts, and always delivers with consistency and creativity. I’ve seen noticeable growth and engagement since she took over, and I couldn’t be more grateful.",
        author: "Dr. Sanjiv Gupta",
        position: "Founder, iCare Centre",
      },

      solution: {
        heading: "Our Strategy",
        content:
          "We began by auditing iCare Centre's existing digital presence and created a content system that builds credibility, personality, and long-term engagement. Our approach included episodic formats like 'Dr. Sanjiv Reacts', 'Dr. Sanjiv Explains', and a conversational podcast series. We produced reels, carousels, stories, and informative graphics tailored for patient education and brand trust. All design and messaging aligned with the doctor's personal brand — expert yet approachable.",
      },
    },

    tech: ["Instagram", "Canva", "ChatGPT", "CapCut", "InVideo AI"],

    links: {
      live: "https://instagram.com/icarecentre",
      github: null,
      behance: null,
    },

    seo: {
      metaTitle: "iCare Centre Case Study - Social Media Growth by Rhidya",
      metaDescription:
        "A strategic, creative approach to social media management grew iCare Centre's Instagram from 169 to 2998 followers in less than a year. See how we did it.",
      ogImage: "images/icare-og-image.png",
    },
  },

  //ypgold
  {
    id: "ypgold-spices",
    title: "YP Gold Spices ",
    subtitle: "A spices website .",
    category: "Web Development",
    year: "2024",
    client: "Nirupum Garg",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design"],
    featured: true,

    // Images
    images: {
      hero: "images/spices.avif",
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
        author: "Nirupam Garg",
        position: "Owner",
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
      live: "https://www.ypgoldspices.com/",
      github: null, // Private project
    },

    // SEO
    seo: {
      metaTitle: "Weularity Rebrand Case Study - Modern Brand Identity",
      metaDescription:
        "Complete brand transformation resulting in 150% lead increase...",
      ogImage: "images/blog.webp",
    },
  },

  //treato
  {
    id: "treatofood",
    title: "Treato Food ",
    subtitle: "A sleek website for a cloud kitchen.",
    category: "Web Development",
    year: "2025",
    client: "Vikas Choudhary",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design"],
    featured: true,

    // Images
    images: {
      hero: "images/food.avif",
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
      live: "https://www.treatofood.com/",
      github: null, // Private project
    },

    // SEO
    seo: {
      metaTitle: "Weularity Rebrand Case Study - Modern Brand Identity",
      metaDescription:
        "Complete brand transformation resulting in 150% lead increase...",
      ogImage: "images/blog.webp",
    },
  },

  //arora
  {
    id: "arora-projects",
    title: "Arora Projects ",
    subtitle: "A modern website and room visualizer tool.",
    category: "Web Development",
    year: "2025",
    client: "Aman Arora",
    duration: "3 months",
    services: ["Web Development", "UI/UX Design"],
    featured: true,

    // Images
    images: {
      hero: "images/decor.avif",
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
        author: "Aman Arora",
        position: "Owner - Arora Projects",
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
      live: "https://fabric-umber.vercel.app/",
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

  //jvg
  {
    id: "jvg-bedeckers",
    title: "JVGbedeckers",
    subtitle: "Innovative solutions for modern business growth.",
    category: "Web Development",
    year: "2025–ongoing",
    client: "Vikas Choudhary",
    duration: "Ongoing",
    services: ["Web Development", "UI/UX Design"],
    featured: true,

    images: {
      hero: "images/jvg.jpg",
      gallery: [
        "images/jvgbedeckers-1.webp",
        "images/jvgbedeckers-2.webp",
        "images/jvgbedeckers-3.webp",
      ],
      before: "images/jvgbedeckers-before.webp",
      after: "images/jvgbedeckers-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "Project Genesis",
        content:
          "This ongoing project focuses on creating cutting-edge web solutions that drive scalable growth and enhance user experiences. We emphasize a collaborative approach blending innovation with practical design to deliver measurable impact.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "The client required a dynamic and flexible platform that could scale with their evolving business needs, while maintaining a strong brand presence that differentiates them within a competitive landscape.",
      },

      review: {
        heading: "Client Feedback",
        content:
          "Their team was professional, responsive, and delivered a high-quality website that exceeded my expectations. I highly recommend them for any web development needs!",
        author: "Vikas Choudhary",
        position: "Owner - JVGbedeckers",
      },

      solution: {
        heading: "Our Solution",
        content:
          "We implemented a modular and scalable web architecture utilizing the latest technologies. Emphasizing user-centric design and performance, we continuously iterate and improve the platform to support the client's growth and evolving requirements.",
      },
    },

    tech: ["Next.js"],

    links: {
      live: "https://furnit-silk.vercel.app/",
    },

    seo: {
      metaTitle:
        "JVGbedeckers Ongoing Project - Innovative Web Solutions by Team",
      metaDescription:
        "Ongoing development project focused on scalable, user-centric web solutions for JVGbedeckers, fostering business growth and modern brand presence.",
      ogImage: "images/jvgbedeckers-og-image.png",
    },
  },

  // add here

  //jaithakur
  {
    id: "jai-thakur",
    title: "Jai Thakur",
    subtitle:
      "A bold personal portfolio showcasing digital craftsmanship, motion, and modern web experiences.",
    category: "Web Development",
    year: "2025",
    client: "Jai Thakur",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Personal Branding"],
    featured: true,

    images: {
      hero: "images/jaiP.avif",
      gallery: ["images/jai.png", "images/jaiGallery.avif", "images/"],
      before: "images/jai-before.webp",
      after: "images/jai-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "Jai Thakur — founder of Weularity and a creative frontend developer — wanted a portfolio that reflected more than just skills. The vision was to build a digital identity that communicates taste, precision, and storytelling through motion and interaction. The portfolio needed to feel immersive, confident, and unmistakably personal, positioning Jai not only as a developer, but as a digital craftsman who understands brand, design, and experience.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "The challenge was to strike the perfect balance between creativity and restraint. The website needed to feel visually powerful without becoming overwhelming or gimmicky. Every animation, transition, and layout decision had to serve a purpose — reinforcing credibility while maintaining a refined, premium aesthetic suitable for both clients and collaborators.",
      },

      review: {
        heading: "Self Reflection",
        content:
          "This portfolio represents my design philosophy and technical approach at its core. Every interaction, animation, and layout decision was intentional — crafted to reflect how I think about digital experiences.",
        author: "Jai Thakur",
        position: "Founder, Weularity | Frontend Developer",
        img: "/images/jai.png",
      },

      solution: {
        heading: "Our Approach",
        content:
          "The portfolio was built using Next.js and Tailwind CSS, with GSAP-powered animations to create smooth, cinematic interactions. A modular layout system allows each project to stand out while maintaining consistency across the site. Performance, responsiveness, and scalability were prioritized, resulting in a portfolio that feels polished, expressive, and future-ready.",
      },
    },

    tech: ["Next.js", "Tailwind CSS", "GSAP", "Vercel"],

    links: {
      live: "https://jai-thakur.vercel.app/",
    },

    seo: {
      metaTitle:
        "Jai Thakur Portfolio - Creative Frontend Developer & Founder of Weularity",
      metaDescription:
        "Explore Jai Thakur’s personal portfolio showcasing immersive web experiences, modern UI/UX design, and GSAP-powered animations built with Next.js and Tailwind CSS.",
      ogImage: "images/jai.png",
    },
  },

  //taletrove
  {
    id: "tale-trove-blog-template",
    title: "Tale Trove",
    subtitle: "A modern, minimal blog template for storytellers and writers.",
    category: "Web Development",
    year: "2026",
    client: "Template Project",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Content Layout"],
    featured: true,

    images: {
      hero: "images/TaleTroveHero.jpg",
      gallery: [
        "images/TaleTrove1.jpg",
        "images/TaleTrove2.jpg",
        "images/TaleTrove3.jpg",
      ],
      before: "images/TaleTroveB.jpg",
      after: "images/TaleTroveA.jpg",
    },

    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "Tale Trove was envisioned as a sanctuary for long-form content — a space where words take center stage and design quietly supports storytelling. The goal was to create a blog template that feels calm, immersive, and timeless, allowing writers, journalists, and creators to publish meaningful content without distractions. Rather than chasing trends, Tale Trove focuses on clarity, typography, and reading comfort, making it ideal for essays, personal blogs, and editorial-style publications.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "The primary challenge was designing a layout that supports extended reading sessions while remaining visually engaging. Long-form content can easily feel monotonous if typography, spacing, and hierarchy are not handled thoughtfully. Additionally, the template needed to scale — supporting categories, featured stories, author profiles, and future content formats — all without bloating the interface or compromising performance.",
      },

      review: {
        heading: "Design Philosophy",
        content:
          "Tale Trove is built on the belief that good design should disappear behind great content. Every decision was made to enhance readability, flow, and focus.",
        author: "Weularity Design Team",
        position: "Editorial & UX Design",
      },

      solution: {
        heading: "Our Approach",
        content:
          "We designed Tale Trove using a modular content system with strong typographic foundations. Generous white space, consistent rhythm, and responsive layouts ensure a seamless reading experience across devices. Subtle motion is used sparingly to guide attention without disrupting focus. Performance optimization and SEO-friendly structure were built into the core, making Tale Trove both elegant and technically robust.",
      },
    },

    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],

    links: {
      live: "https://blog-template-one.vercel.app/",
    },

    seo: {
      metaTitle: "Tale Trove Blog Template - Minimal Storytelling Website",
      metaDescription:
        "A clean and modern blog template designed for writers and creators who value storytelling, performance, and elegant design.",
      ogImage: "images/taletrove-og.webp",
    },
  },

  //gym
  {
    id: "gym-fitness-template",
    title: "GYM Template",
    subtitle: "A bold and energetic fitness website template.",
    category: "Web Development",
    year: "2026",
    client: "Template Project",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design"],
    featured: true,

    images: {
      hero: "images/gym-after.webp",
      gallery: ["images/gym-1.webp", "images/gym-2.webp", "images/gym-3.webp"],
      before: "images/gym-before.webp",
      after: "images/gym-hero.avif",
    },

    caseStudy: {
      overview: {
        heading: "Brand Energy Meets Digital Impact",
        content:
          "The GYM template was created for fitness brands that thrive on intensity, discipline, and motivation. The vision was to translate physical energy into a digital experience — one that immediately communicates strength, confidence, and professionalism. This template is designed for gyms, personal trainers, and wellness brands looking to convert visitors into members through impactful visuals and clear calls to action.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Fitness websites often struggle to balance visual intensity with usability. Overuse of heavy imagery and animations can slow down performance and overwhelm users. The challenge was to create a high-energy interface that remains fast, readable, and conversion-focused — guiding users toward programs, memberships, and contact actions without friction.",
      },

      review: {
        heading: "Template Insight",
        content:
          "This template reflects movement, power, and focus while maintaining a clean structure that keeps users engaged and motivated.",
        author: "Weularity UI Team",
        position: "Motion & Interface Design",
      },

      solution: {
        heading: "Execution Strategy",
        content:
          "We used bold typography, strong visual hierarchy, and controlled motion to create an immersive fitness experience. Key sections such as programs, trainers, testimonials, and pricing are strategically positioned for maximum impact. The design is fully responsive and optimized for performance, ensuring fast load times even with visually rich content.",
      },
    },

    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],

    links: {
      live: "https://gym-template-vert.vercel.app/",
    },

    seo: {
      metaTitle: "GYM Fitness Website Template - High Impact Design",
      metaDescription:
        "A high-energy fitness website template designed for gyms, trainers, and wellness brands.",
      ogImage: "images/gym-og.webp",
    },
  },

  //gayatrideshpande
  {
    id: "gayatri-deshpande",
    title: "Gayatri Deshpande",
    subtitle:
      "A refined portfolio showcasing architecture, design sensibility, and spatial storytelling.",
    category: "Web Development",
    year: "2025",
    client: "Gayatri Deshpande",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Portfolio Experience"],
    featured: true,

    images: {
      hero: "images/gauri.avif",
      gallery: [
        "images/gayatri2.avif",
        "images/gayatri3.avif",
        "images/gayatri-3.webp",
      ],
      before: "images/gayatri-before.webp",
      after: "images/gayatri-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "Gayatri Deshpande — an architect and design professional — sought a portfolio that reflects her eye for detail, proportion, and spatial thinking. The vision was to translate architectural sensibilities into a digital medium, creating a calm, elegant experience that allows her work to speak for itself.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Architectural portfolios demand restraint. The challenge was to design a website that feels sophisticated and minimal, while still being engaging. Visual balance, whitespace, and image presentation had to be handled with precision to avoid distraction from the work.",
      },

      review: {
        heading: "Client Reflection",
        content:
          "The portfolio feels thoughtful and refined — exactly how I approach design. It presents my work with clarity and elegance without unnecessary noise.",
        author: "Gayatri Deshpande",
        position: "Architect & Designer",
        img: "/images/gauri.avif",
      },

      solution: {
        heading: "Our Approach",
        content:
          "We created a minimal, grid-based layout with careful attention to spacing and typography. The design emphasizes large visuals, smooth transitions, and a neutral palette, ensuring the projects remain the focal point. The result is a timeless digital portfolio aligned with architectural values.",
      },
    },

    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],

    links: {
      live: "https://www.gayatriedeshpande.in",
    },

    seo: {
      metaTitle: "Gayatri Deshpande Portfolio - Architecture & Design Works",
      metaDescription:
        "A minimalist digital portfolio showcasing architectural projects and design sensibility by Gayatri Deshpande, built with modern web technologies.",
      ogImage: "images/gayatri-og.webp",
    },
  },

  //timecraft
  {
    id: "timecraft-saas",
    title: "TimeCraft",
    subtitle: "A productivity SaaS for time tracking and optimization.",
    category: "Web Development",
    year: "2026",
    client: "SaaS Concept",
    duration: "2 months",
    services: ["Web Development", "UI/UX Design", "SaaS Architecture"],
    featured: true,

    images: {
      hero: "images/timecraft-hero.avif",
      gallery: [
        "images/timecraft-1.webp",
        "images/timecraft-2.webp",
        "images/timecraft-3.webp",
      ],
      before: "images/timecraft-before.webp",
      after: "images/timecraft-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "Reimagining Time Management",
        content:
          "TimeCraft was designed as a productivity-focused SaaS concept aimed at individuals and teams seeking better control over their time. The vision was to build a platform that transforms raw time data into meaningful insights — helping users understand where their time goes and how they can optimize it.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Productivity tools often fail by overwhelming users with data. The challenge was to present analytics and tracking information in a way that feels intuitive, actionable, and motivating rather than complex or exhausting.",
      },

      review: {
        heading: "Concept Evaluation",
        content:
          "TimeCraft emphasizes clarity and insight over raw metrics, making productivity improvement feel achievable.",
        author: "Internal SaaS Review",
        position: "Product Strategy",
      },

      solution: {
        heading: "Our SaaS Approach",
        content:
          "We designed clean dashboards with visual summaries, trends, and focused insights. The interface prioritizes ease of use while allowing room for advanced features in the future. Scalability, modular design, and performance optimization were core considerations throughout development.",
      },
    },

    tech: ["Next.js", "Tailwind CSS", "Chart.js"],

    links: {
      live: "https://timecraft-nine.vercel.app/",
    },

    seo: {
      metaTitle: "TimeCraft SaaS - Productivity & Time Tracking Platform",
      metaDescription:
        "A SaaS platform concept focused on time management, productivity, and analytics.",
      ogImage: "images/timecraft-og.webp",
    },
  },

  //sumri
  {
    id: "sum-ri-ai-summarizer",
    title: "Sum-ri",
    subtitle: "An AI-powered text summarization tool.",
    category: "Web Development",
    year: "2026",
    client: "AI Concept Project",
    duration: "2 months",
    services: ["Web Development", "AI Integration", "UI/UX Design"],
    featured: true,

    images: {
      hero: "images/sumri-hero1.avif",
      gallery: [
        "images/sumri-1.webp",
        "images/sumri-2.webp",
        "images/sumri-3.webp",
      ],
      before: "images/sumri-before.webp",
      after: "images/sumri-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "Making Information Digestible",
        content:
          "Sum-ri was created to address the growing challenge of information overload. The vision was to design an AI-powered summarization tool that helps users quickly understand large volumes of content — from articles and reports to notes and research material — without losing essential context.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "AI tools often feel intimidating or opaque. The challenge was to design an experience that feels instant, transparent, and trustworthy, ensuring users understand both the input and the output without friction.",
      },

      review: {
        heading: "Design Reflection",
        content:
          "Sum-ri focuses on reducing cognitive load and helping users focus on what truly matters.",
        author: "Weularity AI Team",
        position: "AI UX Design",
      },

      solution: {
        heading: "AI-First UX",
        content:
          "We designed a minimal interface where results take priority. Clear feedback loops, fast responses, and distraction-free layouts ensure a smooth experience. The product is structured to support future enhancements such as tone selection, length control, and document uploads.",
      },
    },

    tech: ["Next.js", "Tailwind CSS", "OpenAI API"],

    links: {
      live: "https://sum-ri.vercel.app/",
    },

    seo: {
      metaTitle: "Sum-ri AI Summarizer - Smart Text Condensing Tool",
      metaDescription:
        "An AI-powered summarization tool designed for fast, clear, and efficient content understanding.",
      ogImage: "images/sumri-og.webp",
    },
  },

  //digeai
  {
    id: "digeai-template",
    title: "DIGEAI",
    subtitle: "A futuristic AI landing page template.",
    category: "Web Development",
    year: "2026",
    client: "Template Project",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Product Positioning"],
    featured: true,

    images: {
      hero: "images/digeai-hero3.avif",
      gallery: [
        "images/digeai-1.webp",
        "images/digeai-2.webp",
        "images/digeai-3.webp",
      ],
      before: "images/digeai-before.webp",
      after: "images/digeai-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "Positioning AI With Clarity",
        content:
          "DIGEAI was conceptualized as a modern landing page template for AI-driven products and startups. The vision was to demystify artificial intelligence through clean design, clear messaging, and structured storytelling. Rather than overwhelming users with technical jargon, DIGEAI focuses on communicating value, trust, and real-world impact.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "AI products often struggle with perception — either appearing too complex or too abstract. The challenge was to strike the right balance between futuristic aesthetics and user-friendly communication, ensuring that both technical and non-technical audiences could understand the product’s value.",
      },

      review: {
        heading: "Product Perspective",
        content:
          "DIGEAI simplifies AI storytelling without diluting its sophistication, making it suitable for startups, SaaS platforms, and enterprise tools.",
        author: "Weularity Product Team",
        position: "SaaS & AI Design",
      },

      solution: {
        heading: "Design-Led Communication",
        content:
          "We structured the template around strong value propositions, feature explanations, and trust-building sections such as use cases and benefits. Subtle gradients, smooth transitions, and clean layouts reinforce a futuristic yet credible identity. The result is a landing page that converts curiosity into confidence.",
      },
    },

    tech: ["Next.js", "Tailwind CSS", "GSAP"],

    links: {
      live: "https://digital-agency-template-orcin.vercel.app/",
    },

    seo: {
      metaTitle: "DIGEAI AI Landing Template - SaaS Website Design",
      metaDescription:
        "A futuristic AI landing page template designed for SaaS and tech startups.",
      ogImage: "images/digeai-og.webp",
    },
  },

  //rhidyagupta
  {
    id: "rhidya-gupta",
    title: "Rhidya Gupta",
    subtitle:
      "A creative portfolio highlighting strategy-driven social media and digital storytelling.",
    category: "Web Development",
    year: "2025",
    client: "Rhidya Gupta",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Personal Portfolio"],
    featured: true,

    images: {
      hero: "images/rhidya1.avif",
      gallery: [
        "images/rdhiya1010.png",
        "images/rdhiya2.avif",
        "images/rhidya-3.webp",
      ],
      before: "images/rhidya-before.webp",
      after: "images/rhidya-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "Rhidya Gupta — a social media strategist and creative lead — needed a portfolio that communicated clarity, credibility, and creativity. The vision was to design a digital space that reflects her strategic mindset, content sensibility, and brand storytelling skills. The portfolio was meant to feel confident yet approachable, appealing to agencies, founders, and brands alike.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "The key challenge was translating social media work — which is often dynamic and platform-dependent — into a structured, timeless portfolio format. The website needed to present campaigns, visuals, and strategy in a way that felt cohesive and professional without losing the energy of the content itself.",
      },

      review: {
        heading: "Client Reflection",
        content:
          "The website perfectly captures my work and personality. It’s clean, strategic, and visually aligned with how I approach content and branding. The experience feels effortless yet impactful.",
        author: "Rhidya Gupta",
        position: "Social Media Strategist & Creative Lead",
        img: "/images/rdhiya1010.png",
      },

      solution: {
        heading: "Our Approach",
        content:
          "We designed a clean, content-forward layout with clear hierarchy and storytelling flow. Each section highlights strategy, execution, and results, allowing visitors to quickly understand the value behind the visuals. Subtle motion enhances engagement while keeping the focus on clarity and professionalism.",
      },
    },

    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],

    links: {
      live: "https://www.rhidyagupta.in",
    },

    seo: {
      metaTitle:
        "Rhidya Gupta Portfolio - Social Media Strategist & Creative Lead",
      metaDescription:
        "A personal portfolio for Rhidya Gupta showcasing strategy-led social media work, content design, and digital storytelling through a clean, modern web experience.",
      ogImage: "images/rhidya-og.webp",
    },
  },

  //denta
  {
    id: "denta-dental-clinic",
    title: "Denta",
    subtitle:
      "A modern dental clinic website designed to build trust, clarity, and patient confidence.",
    category: "Web Development",
    year: "2025",
    client: "Denta Dental Clinic",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Healthcare Branding"],
    featured: true,

    // Images
    images: {
      hero: "images/denta1.avif",
      gallery: [
        "images/dentaG.avif",
        "images/dentaG2.avif",
        "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1600&q=80",
      ],
      before:
        "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=1600&q=80",
      after:
        "https://images.unsplash.com/photo-1600959907703-125ba1374a12?auto=format&fit=crop&w=1600&q=80",
    },

    // Case Study Content Sections
    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "Denta is a modern dental clinic focused on providing high-quality, patient-first dental care in a calm and reassuring environment. The vision for the website was to mirror this experience digitally — creating a platform that immediately builds trust, communicates professionalism, and reduces the anxiety often associated with dental visits. The clinic wanted a clean, welcoming website that educates patients while encouraging them to take the next step with confidence.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Healthcare websites demand a careful balance between warmth and credibility. The challenge was to present medical information in a way that feels approachable and easy to understand, without compromising accuracy or professionalism. Additionally, the website needed to work seamlessly across devices, load quickly, and guide users effortlessly toward booking appointments or making inquiries.",
      },

      review: {
        heading: "Client Reflection",
        content:
          "The website perfectly reflects how we want our patients to feel — calm, informed, and confident. The design is clean, professional, and easy to navigate. It has significantly improved how new patients perceive our clinic before even stepping inside.",
        author: "Dr. Ananya Mehta",
        position: "Founder & Chief Dentist, Denta",
      },

      solution: {
        heading: "Our Approach",
        content:
          "We designed a minimal, healthcare-focused interface with soft color tones, generous spacing, and clear content hierarchy. Service sections explain treatments in a patient-friendly manner, while strong calls-to-action encourage appointment bookings. Built using Next.js and Tailwind CSS, the website ensures performance, accessibility, and scalability — resulting in a digital presence that feels trustworthy, modern, and human.",
      },
    },

    // Technical details
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],

    // Links
    links: {
      live: "https://dental-sigma.vercel.app/",
    },

    // SEO
    seo: {
      metaTitle:
        "Denta Dental Clinic Website - Modern Healthcare Experience by Weularity",
      metaDescription:
        "Weularity designed a modern dental clinic website for Denta, focused on patient trust, clarity, and seamless appointment booking using Next.js and Tailwind CSS.",
      ogImage:
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    },
  },

  //furnit
  {
    id: "furnit-furniture-brand",
    title: "Furnit",
    subtitle:
      "A refined digital experience for a contemporary furniture and interiors brand.",
    category: "Web Development",
    year: "2025",
    client: "Furnit",
    duration: "1 month",
    services: ["Web Development", "UI/UX Design", "Brand Experience"],
    featured: true,

    // Images
    images: {
      hero: "images/furnit.avif",
      gallery: ["images/furnitG.avif", "images/furnitG1.avif", ""],
      before: "",
      after: "",
    },

    // Case Study Content Sections
    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "Furnit is a modern furniture brand rooted in craftsmanship, functionality, and timeless aesthetics. The vision for the website was to create a digital showroom — a space where users can experience the brand’s design philosophy before experiencing the furniture itself. The website needed to feel premium yet warm, minimal yet expressive, allowing products to shine while reinforcing Furnit’s identity as a thoughtful interiors brand.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Furniture websites often struggle with visual overload or catalog-style layouts that lack emotion. The challenge was to design a platform that feels aspirational while remaining easy to navigate. High-resolution visuals, performance optimization, and a seamless browsing experience had to coexist without slowing down the site or distracting users from the products.",
      },

      review: {
        heading: "Client Reflection",
        content:
          "The website captures our brand beautifully. It feels elegant, calm, and premium — exactly how we want customers to perceive Furnit. The layout, visuals, and overall flow present our products with clarity and sophistication.",
        author: "Furnit Design Team",
        position: "Brand & Interiors",
      },

      solution: {
        heading: "Our Approach",
        content:
          "We designed a clean, grid-based layout that prioritizes imagery, spacing, and material textures. Large visuals, subtle animations, and soft transitions help create an immersive browsing experience. Built with Next.js and Tailwind CSS, the website delivers high performance while maintaining a luxurious feel — resulting in a digital presence that complements Furnit’s physical products.",
      },
    },

    // Technical details
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],

    // Links
    links: {
      live: "https://furnit-silk.vercel.app/",
    },

    // SEO
    seo: {
      metaTitle:
        "Furnit Furniture Website - Contemporary Interiors Experience by Weularity",
      metaDescription:
        "Weularity designed a premium furniture brand website for Furnit, combining minimal design, immersive visuals, and modern web technology to create a refined digital showroom.",
      ogImage: "/images/furnit.avif",
    },
  },

  //weularity
  {
    id: "weularity-agency-website",
    title: "Weularity",
    subtitle:
      "Crafting stunning websites and digital experiences that drive engagement and growth.",
    category: "Web Development",
    year: "2026",
    client: "Weularity",
    duration: "Ongoing",
    services: [
      "Web Development",
      "Digital Marketing",
      "SEO Optimization",
    ],
    featured: true,

    // Images
    images: {
      hero: "images/weularity.avif",
      gallery: [
        "images/weularityG.avif",
        "images/weularityG2.avif",
        "",
      ],
      before:
        "",
      after:
        "",
    },

    // Case Study Content Sections
    caseStudy: {
      overview: {
        heading: "The Vision",
        content:
          "Weularity was envisioned as more than a digital agency — it was built to be a long-term digital growth partner for businesses worldwide. The goal was to create a platform that clearly communicates expertise across design, development, and marketing while inspiring trust through real results, testimonials, and a strong portfolio. The website needed to feel modern, confident, and scalable — capable of growing alongside the agency itself.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Designing an agency website comes with a unique challenge: it must represent multiple disciplines without feeling cluttered. The platform needed to clearly showcase services, projects, testimonials, and trust indicators while maintaining clarity, performance, and visual balance. Additionally, the site had to support SEO, scalability, and future expansion into blogs, case studies, and lead generation funnels.",
      },

      review: {
        heading: "Client Reflection",
        content:
          "Weularity’s website truly reflects who we are as a team. It communicates our expertise, showcases our work, and builds instant credibility with clients. The structure, visuals, and performance align perfectly with our vision of being a premium digital partner.",
        author: "Weularity Team",
        position: "Design, Development & Marketing",
      },

      solution: {
        heading: "Our Approach",
        content:
          "We designed and developed the Weularity website using a modular, component-driven architecture that allows flexibility and scalability. The experience combines bold typography, smooth motion, and clear content hierarchy to guide users through services, projects, and testimonials. Performance optimization, responsive design, and SEO best practices were baked in from day one — resulting in a platform that not only looks powerful but performs exceptionally across devices and regions.",
      },
    },

    // Technical details
    tech: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "SEO",
      "Vercel",
    ],

    // Links
    links: {
      live: "https://weularity-frontend.vercel.app/",
    },

    // SEO
    seo: {
      metaTitle:
        "Weularity - Digital Agency for Web Design, Development & Marketing",
      metaDescription:
        "Weularity is a full-service digital agency crafting stunning websites and digital experiences. We specialize in web development, UI/UX design, SEO, and digital marketing to help businesses grow online.",
      ogImage:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    },
  },

  // -----

  //gmdigital
  {
    id: "gm-digital-freelance-social-media-lead",
    title: "Freelance Social Media Lead at GM Digital",
    subtitle: "Creative Leadership Across Multiple Brands",
    category: "Social Media Management",
    year: "2024–ongoing",
    client: "GM Digital",
    duration: "2024–ongoing",
    services: ["Creative Direction", "Content Strategy", "Pitch Deck Design"],
    featured: true,

    images: {
      hero: "images/gmdigital-hero.jpg",
      gallery: [
        "images/gm-digital-1.webp",
        "images/gm-digital-2.webp",
        "images/gm-digital-3.webp",
      ],
      before: "images/gm-digital-before.webp",
      after: "images/gm-digital-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "Creative Leadership Across Multiple Brands",
        content:
          "As a freelance social media manager at GM Digital, I led content execution and client communication across a diverse portfolio including Pro4ia (US-based tech firm), Pandit Roopnauth Ji (spiritual leader), Atlantis (logistics), and GM Digital’s own brand page. My role blended strategy, design, and direct client management to ensure each brand received premium, tailored content that aligned with their voice and business goals.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Managing multiple brands with distinct voices and audiences while delivering consistently high-quality content and direct client communication demanded top-tier organization, creative direction, and flexibility.",
      },

      review: {
        heading: "Client Feedback",
        content:
          "Rhidya has been the backbone of our content and creative operations. Her ability to manage multiple clients, deliver engaging content consistently, and lead with initiative in both design and client meetings makes her an irreplaceable part of the team. She brings not just execution but ideas, direction, and a deep sense of brand understanding.",
        author: "Gargi Modi",
        position: "CEO, GM Digital",
      },

      solution: {
        heading: "Our Execution Framework",
        content:
          "From scheduling and posting to designing pitch decks and generating content strategies, my approach covered the full social media workflow. For each client, I ensured their digital presence was sharp, strategic, and consistent. I created high-conversion visuals — carousels, reels, stories, and static posts — while also being involved in client meetings to understand pain points and convert them into creative solutions. This hands-on, end-to-end involvement led to consistent growth and premium brand positioning across GM Digital’s clients.",
      },
    },

    tech: [
      "Meta Suite",
      "Canva",
      "InShot",
      "Figma",
      "Google Slides",
      "ChatGPT",
    ],

    links: {
      live: "https://instagram.com/gmdigital.in",
      github: null,
      behance: null,
    },

    seo: {
      metaTitle: "GM Digital Freelance Social Media Work by Rhidya",
      metaDescription:
        "Handled social media for multiple clients under GM Digital — including scheduling, design, client meetings, and growth-focused strategy, And delivered premium digital presence across verticals.",
      ogImage: "images/gm-digital-og-image.png",
    },
  },

  //sunshade
  {
    id: "sun-shade-traders-ad-campaign",
    title: "Ad Campaign & Visual Support for Sun Shade Traders",
    subtitle: "Boosting Local Visibility Through Targeted Ads",
    category: "Ads Management ",
    year: "2024",
    client: "Sun Shade Traders",
    duration: "1 month",
    services: [
      "Ads",
      "Visual Design",
      "Campaign Strategy",
      "Performance Reporting",
    ],
    featured: true,

    images: {
      hero: "images/sun-shade-hero.jpg",
      gallery: [
        "images/sun-shade-1.webp",
        "images/sun-shade-2.webp",
        "images/sun-shade-3.webp",
      ],
      before: "images/sun-shade-before.webp",
      after: "images/sun-shade-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "Boosting Local Visibility Through Targeted Ads",
        content:
          "Sun Shade Traders, a local all-in-one interior and exterior store, approached me for a short-term engagement to enhance their online presence. Over one month, I managed paid ad campaigns and provided graphic design assistance to help them reach a wider local audience and drive footfall to their physical store.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "To rapidly increase in-store visits and brand awareness within a competitive local retail market, leveraging limited campaign time and budget.",
      },

      review: {
        heading: "Client Feedback",
        content: null,
        author: null,
        position: null,
      },

      solution: {
        heading: "Our Execution Plan",
        content:
          "I began by identifying the key audience demographics and local radius targeting for their Facebook and Instagram ad campaigns. I designed engaging visuals that showcased the store's wide product range — from blinds and flooring to exterior cladding. The goal was to boost visibility and in-store visits, which was successfully achieved through a mix of ad creatives and boosted posts. The project wrapped up with detailed performance insights and future recommendations.",
      },
    },

    tech: ["Meta Ads Manager", "Canva", "Instagram Boosting", "Facebook Ads"],

    links: {
      live: null,
      github: null,
      behance: null,
    },

    seo: {
      metaTitle: "Sun Shade Traders Ad Project - Local Business Ads by Rhidya",
      metaDescription:
        "One-month ad and creative design project for a local interiors store. Boosted footfall and visibility through well-targeted campaigns and aesthetic visuals.",
      ogImage: "images/sun-shade-og-image.png",
    },
  },

  //arcign
  {
    id: "arcign-social-media-launch",
    title: "Social Media Launch for Arcign",
    subtitle: "Laying the Digital Foundation for a Modern Design Studio",
    category: "Content Design",
    year: "2024",
    client: "Arcign",
    duration: "1 month",
    services: [
      "Social Media Strategy",
      "Content Design",
      "Reel Creation",
      "Branding",
    ],
    featured: true,

    images: {
      hero: "images/arcign-hero.jpg",
      gallery: [
        "images/arcign-1.webp",
        "images/arcign-2.webp",
        "images/arcign-3.webp",
      ],
      before: "images/arcign-before.webp",
      after: "images/arcign-after.webp",
    },

    caseStudy: {
      overview: {
        heading: "Laying the Digital Foundation for a Modern Design Studio",
        content:
          "Arcign, a boutique architecture and interior design firm, approached me at the early stages of their digital presence. Over the course of a month, I created a launch strategy that focused on branding, content direction, and high-engagement visuals tailored to their aesthetic. The goal was to craft a professional yet modern online identity that resonated with their target audience.",
      },

      challenge: {
        heading: "The Challenge",
        content:
          "Establishing a strong, professional digital presence for a new firm with no prior online footprint, while conveying their unique design philosophy and aesthetic through engaging visual content.",
      },

      review: {
        heading: "Client Feedback",
        content: null,
        author: null,
        position: null,
      },

      solution: {
        heading: "Our Launch Approach",
        content:
          "The project began with a content audit and strategy brainstorm where I developed Arcign’s content pillars, voice, and visual tone. I then designed a set of premium reels, showcasing their ongoing work, design sensibility, and aesthetic inspiration. The highlight was a series of engaging video snippets using cinematic transitions and project highlights that performed exceptionally well in reach and shares.",
      },
    },

    tech: ["Canva", "InShot", "Instagram Strategy", "Reel Editing"],

    links: {
      live: null,
      github: null,
      behance: null,
    },

    seo: {
      metaTitle:
        "Arcign Social Media Launch - Interior Firm reel creation by Rhidya",
      metaDescription:
        "One-month strategy and content design project for a new-age interior design firm. Developed social media identity and created engaging reels to establish their digital presence.",
      ogImage: "images/arcign-og-image.png",
    },
  },

  // More projects...
];

// Helper functions
export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectByCategory = (category) =>
  projects.filter((p) => p.category === category);
export const getProjectById = (id) => projects.find((p) => p.id === id);
