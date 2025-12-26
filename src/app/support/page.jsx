"use client";

import { useState } from "react";

export default function SupportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [tier, setTier] = useState(null);

  function detectTier(text) {
    const lower = text.toLowerCase();

    const tiers = [
      {
        name: "🟢 Minor Content Update",
        keywords: [
          // Text & Content
          "text",
          "content",
          "copy",
          "typo",
          "spelling",
          "grammar",
          "wording",
          "paragraph",
          "sentence",
          "description",
          "caption",
          "headline",
          "title",

          // Legal & Policy
          "policy",
          "privacy",
          "terms",
          "disclaimer",
          "legal",
          "gdpr",
          "cookie",
          "terms of service",
          "tos",
          "refund policy",

          // Media
          "image",
          "photo",
          "picture",
          "logo",
          "icon",
          "graphic",
          "replace image",
          "swap image",
          "update image",
          "alt text",

          // Blog & Static Pages
          "blog",
          "article",
          "post",
          "page content",
          "about us",
          "contact info",

          // Basic Elements
          "footer",
          "header",
          "link",
          "url",
          "email address",
          "phone number",
          "address",
          "social media link",
          "copyright",
          "menu item",

          // Minor Updates
          "color change",
          "button text",
          "label",
          "placeholder",
          "tooltip",
          "update price",
          "change date",
        ],
      },
      {
        name: "🔵 Small Change Request",
        keywords: [
          // Tracking & Analytics
          "plugin",
          "pixel",
          "tracking",
          "analytics",
          "google analytics",
          "ga4",
          "facebook pixel",
          "meta pixel",
          "tag manager",
          "gtm",
          "conversion tracking",

          // Forms
          "form",
          "input",
          "dropdown",
          "checkbox",
          "radio button",
          "textarea",
          "form field",
          "validation",
          "placeholder text",
          "form submission",
          "contact form",
          "signup form",

          // Styling
          "css",
          "style",
          "styling",
          "font",
          "font size",
          "spacing",
          "padding",
          "margin",
          "border",
          "shadow",
          "hover effect",
          "background color",
          "alignment",
          "responsive",
          "mobile view",

          // SEO & Meta
          "meta",
          "seo",
          "meta tag",
          "meta description",
          "og tag",
          "open graph",
          "schema",
          "canonical",
          "robots.txt",
          "sitemap",
          "page title",

          // Minor Functionality
          "scroll",
          "anchor link",
          "popup",
          "modal",
          "tooltip",
          "accordion",
          "tab",
          "toggle",
          "show/hide",
          "dropdown menu",
          "navigation",

          // Third-party Tools
          "embed",
          "iframe",
          "widget",
          "chat widget",
          "live chat",
          "chatbot",
          "calendar",
          "map",
          "google maps",
          "video embed",
          "youtube",
        ],
      },
      {
        name: "🟠 Medium Change Request",
        keywords: [
          // Layout & Structure
          "new section",
          "section",
          "redesign",
          "layout",
          "grid",
          "structure",
          "rearrange",
          "reorganize",
          "page layout",
          "landing page",

          // Design Elements
          "animation",
          "transition",
          "parallax",
          "scroll effect",
          "carousel",
          "slider",
          "gallery",
          "lightbox",
          "image gallery",
          "portfolio",

          // Performance
          "performance",
          "optimization",
          "speed",
          "loading",
          "compress",
          "cache",
          "lazy load",
          "minify",

          // Components
          "component",
          "card",
          "banner",
          "hero section",
          "testimonial",
          "pricing table",
          "faq section",
          "team section",
          "cta",
          "call to action",

          // Multi-page Updates
          "template",
          "multiple pages",
          "site-wide",
          "global change",
          "theme update",
          "design system",

          // Forms & User Flow
          "multi-step form",
          "conditional logic",
          "form builder",
          "quiz",
          "calculator",
          "booking form",
          "reservation system",

          // Content Management
          "cms",
          "blog system",
          "post type",
          "category",
          "tag",
          "filter",
          "search",
          "search bar",
          "search functionality",
        ],
      },
      {
        name: "🔴 Large Change / New Scope",
        keywords: [
          // Major Features
          "feature",
          "new feature",
          "functionality",
          "system",
          "platform",

          // Integrations
          "integration",
          "api",
          "third-party",
          "crm",
          "erp",
          "payment gateway",
          "stripe",
          "paypal",
          "zapier",
          "webhook",
          "automation",

          // E-commerce
          "checkout",
          "cart",
          "shopping cart",
          "product page",
          "inventory",
          "payment",
          "transaction",
          "order management",
          "shipping",

          // Custom Development
          "custom",
          "custom development",
          "custom code",
          "backend",
          "database",
          "server",
          "hosting",
          "migration",

          // User Management
          "dashboard",
          "user dashboard",
          "admin panel",
          "login",
          "authentication",
          "user account",
          "profile",
          "registration",
          "membership",
          "subscription",

          // Advanced Features
          "portal",
          "client portal",
          "booking system",
          "appointment",
          "calendar system",
          "notification",
          "email automation",
          "workflow",

          // Major Overhauls
          "rebuild",
          "redesign entire",
          "complete overhaul",
          "new website",
          "multi-language",
          "localization",
          "accessibility compliance",
          "wcag",

          // Complex Integrations
          "salesforce",
          "hubspot",
          "mailchimp",
          "shopify",
          "woocommerce",
          "wordpress",
          "custom crm",
          "inventory system",
        ],
      },
    ];

    for (const tier of tiers) {
      if (tier.keywords.some((word) => lower.includes(word))) {
        return tier.name;
      }
    }

    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const description = form.description.value;
    const detectedTier = detectTier(description);

    const formData = new FormData(form);
    formData.set("detected_tier", detectedTier || "Manual Review Required");

    await fetch("https://formspree.io/f/mqekanok", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    setTier(detectedTier);
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-6 py-24">
        {/* Header */}
        <section className="text-center">
          <h1 className="text-3xl md:text-6xl font-light mb-6">
            Support & Change Requests
          </h1>
          <p className="text-[#6f6f6f] max-w-2xl mx-auto">
            All post-launch updates are handled through a structured written
            process to ensure clarity and quality delivery.
          </p>
        </section>

        {/* Form or Result */}
        {!submitted ? (
          <section className="mt-20 bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="hidden"
                name="detected_tier"
                value={tier || "Pending Classification"}
              />

              <Input label="Name" name="name" required />
              <Input label="Email" name="email" type="email" required />
              <Input label="Website URL" name="website" type="url" />
              <Textarea
                label="Describe your request clearly"
                name="description"
                required
              />

              <button
                type="submit"
                className="rounded-full bg-white text-black px-6 py-3 text-sm font-medium hover:bg-white/90 transition"
              >
                Submit Request
              </button>
            </form>
          </section>
        ) : (
          <section className="mt-20 bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
            <h2 className="text-xl font-light mb-4">✅ Request received</h2>

            {tier ? (
              <>
                <p className="text-[#a7a4a4] mb-4">
                  Based on the details provided, this request appears to fall
                  under:
                </p>
                <p className="text-lg font-medium">{tier}</p>
              </>
            ) : (
              <p className="text-[#a7a4a4]">
                This request requires manual review to determine scope and
                classification.
              </p>
            )}

            <p className="text-xs text-[#6f6f6f] mt-6 max-w-xl mx-auto">
              Final scope, pricing, and timeline will be confirmed after review.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}

/* ---------- Reusable Inputs ---------- */

function Input({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm mb-2">{label}</label>
      <input
        {...props}
        className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-white/20"
      />
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm mb-2">{label}</label>
      <textarea
        {...props}
        rows={5}
        className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-white/20"
      />
    </div>
  );
}
