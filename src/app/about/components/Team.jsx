"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  FaInstagram,
  FaXTwitter,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa6";
import { teamMembers } from "../data/teamData";

// Animation variants (with spring bounce)
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, type: "spring", stiffness: 120 },
  }),
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Weularity",
  url: "https://weularity.com",
  founder: {
    "@type": "Person",
    name: "Jai Thakur",
    jobTitle: "Founder · Designer · Developer",
    gender: "Male",
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "VIT",
    },
    sameAs: [
      "https://instagram.com/jai",
      "https://twitter.com/jai",
      "https://linkedin.com/in/jai",
      "https://youtube.com/@jai",
      "https://jai-thakur.vercel.app/",
    ],
    image: "https://weularity.com/images/jaib&w.png",
    description:
      "I’m passionate about crafting fast, beautiful websites with Next.js. Clean code, sleek design, and pixel-perfect detail — that’s my jam. I don’t just build websites; I build experiences that perform, scale, and stand out.",
  },
  employee: teamMembers
    .filter((member) => member.name !== "Jai Thakur")
    .map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      sameAs: Object.values(member.socials).filter((url) => url && url !== "#"),
      image: `https://weularity.com${member.image}`, // Use absolute URL here
    })),
};

export default function Team() {
  return (
    <div className="min-h-screen bg-black text-white  sm:px-6 md:px-12 py-16 md:py-20 relative overflow-hidden">
      {/* SEO semantic heading */}
      <motion.h1
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mb-16 sm:mb-20"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Meet Our Team
      </motion.h1>

      <div className="grid grid-cols-1 px-4  md:px-14 sm:grid-cols-2 md:grid-cols-3 gap-8 gap-y-4 md:gap-y-6 justify-items-center">
        {teamMembers.map((member, index) => (
          <motion.article
            key={index}
            custom={index}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="relative bg-[#111111] backdrop-blur-lg border border-[#2a2a2a] w-full max-w-md  rounded-sm overflow-hidden  cursor-pointer group"
            itemScope
            itemType="https://schema.org/Person"
          >
            <Link
              href={member.portfolioLink}
              aria-label={`View portfolio of ${member.name}`}
            >
              <div className="p-6">
                <h2
                  className="text-2xl font-bold group-hover:text-[#6f6f6f] transition duration-300"
                  itemProp="name"
                >
                  {member.name}
                </h2>
                <p className="text-sm text-[#aaa]" itemProp="jobTitle">
                  {member.role}
                </p>

                <nav
                  aria-label={`Social links for ${member.name}`}
                  className="flex gap-4 mt-4 text-lg text-[#777]"
                >
                  {member.socials.instagram && (
                    <motion.a
                      whileHover={{ y: -5, color: "#fff" }}
                      href={member.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <FaInstagram />
                    </motion.a>
                  )}
                  {member.socials.twitter && (
                    <motion.a
                      whileHover={{ y: -5, color: "#fff" }}
                      href={member.socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                    >
                      <FaXTwitter />
                    </motion.a>
                  )}
                  {member.socials.linkedin && (
                    <motion.a
                      whileHover={{ y: -5, color: "#fff" }}
                      href={member.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin />
                    </motion.a>
                  )}
                  {member.socials.youtube && (
                    <motion.a
                      whileHover={{ y: -5, color: "#fff" }}
                      href={member.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                    >
                      <FaYoutube />
                    </motion.a>
                  )}
                </nav>
              </div>

              {/* Aspect ratio wrapper to maintain image ratio */}
              <div className="relative w-full aspect-[1.1] rounded-b-md overflow-hidden border-t border-[#2a2a2a]">
                <Image
                  src={member.image}
                  alt={`Photo of ${member.name}`}
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  itemProp="image"
                  priority={index < 3}
                />
              </div>

              <div
                className="px-6 pb-6 pt-4 text-sm text-[#bbb] border-t border-[#2a2a2a]"
                itemProp="description"
              >
                {member.description}
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
