"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function FAQ() {
  const faqs = [
    {
      question: "What is the cost of making a Website?",
      answer:
        "The cost depends on the features and functionalities you choose for your website. It can range from as low as INR 5,000 for a simple static site to INR 80,000 or more for a fully customized, feature-rich platform. After understanding your requirements, I’ll provide a transparent quote tailored to your needs and budget.",
    },
    {
      question: "What kind of websites do you build?",
      answer:
        "I specialize in creating responsive, user-friendly websites — from personal portfolios and business sites to e-commerce platforms and custom web applications. Each project is tailored to meet your specific goals and audience.",
    },
    {
      question: " How long does it take to complete a website?",
      answer:
        "Project timelines vary based on complexity, but most websites are completed within 2–4 weeks. I provide clear milestones and regular updates to keep everything on track.",
    },
    {
      question: " Do you offer mobile-friendly designs?",
      answer:
        "Absolutely! Every website I build is fully responsive, ensuring it looks and performs great on all devices — mobile, tablet, and desktop.",
    },
    {
      question: "Do you also offer website maintenance?",
      answer:
        "Yes, I offer ongoing support and maintenance packages to keep your site secure, updated, and running smoothly after launch.",
    },
    {
      question: "Can you help with branding and content too?",
      answer:
        "Absolutely! I can assist with branding, content writing, and even design elements like logos and banners to ensure a cohesive, professional look.",
    },
    {
      question: "What is your pricing model?",
      answer:
        "Pricing depends on project scope and features. I offer transparent, customized quotes after a brief consultation, ensuring value for every budget.",
    },
    {
      question: "How do we get started?",
      answer:
        "Simply reach out via the contact form or email me with your project idea. I’ll set up a quick call or meeting to understand your needs and begin the planning process.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[black] w-full py-20 px-4 md:px-8 overflow-hidden">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-16">
        {/* FAQ Heading */}
        <h2
          className="text-white text-7xl md:text-9xl font-bold text-center"
          style={{
            fontFamily: "MangoGrotesque",
            fontSize: "clamp(1rem, 6vw, 16vw)",
          }}
        >
          FAQ
        </h2>

        {/* FAQ List */}
        <div className="w-full flex flex-col gap-10">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group relative border-b border-[#333333] pb-6 flex flex-col items-center text-center"
            >
              {/* Animated separator */}
              <div className="absolute bottom-0 right-0 w-full h-[1px] bg-white transform origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>

              <div
                className="flex flex-col items-center gap-4 cursor-pointer"
                onClick={() => toggleFAQ(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    toggleFAQ(index);
                  }
                }}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <h3
                  className="text-white text-xl md:text-3xl uppercase font-bold tracking-wide"
                  style={{
                    fontFamily: "MangoGrotesque",
                    fontSize: "clamp(2rem, 6vh, 6vh)",
                  }}
                >
                  {faq.question}
                </h3>

                {/* + / - Icon */}
                <div className="relative w-8 h-8 bg-[#222222] rounded-full border border-[#707070] flex items-center justify-center">
                  <span className="absolute w-4 h-[2px] bg-white"></span>
                  <motion.span
                    initial={false}
                    animate={{ height: openIndex === index ? "0px" : "1rem" }} // h-4 = 1rem
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute w-[2px] bg-white"
                  />
                </div>
              </div>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.p
                    id={`faq-answer-${index}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-[#aaaaaa] text-base mt-6 leading-relaxed"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
