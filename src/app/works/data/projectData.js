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
