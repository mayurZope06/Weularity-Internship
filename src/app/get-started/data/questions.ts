export const serviceQuestions: {
  [key: string]: {
    type: "text" | "select" | "multi-select";
    question: string;
    options?: string[];
    optional?: boolean;
  }[];
} = {
  universal: [
    { type: "text", question: "What is your business name?" },
    {
      type: "text",
      question: "Who is the main point of contact for this project?",
    },
    {
      type: "select",
      question: "Preferred communication method?",
      options: ["Email", "Phone", "WhatsApp", "Slack", "Zoom"],
    },
    {
      type: "select",
      question: "Preferred communication frequency?",
      options: ["Daily", "Weekly", "Bi-weekly", "Only when needed"],
    },
    { type: "text", question: "How did you hear about us?" },
    {
      type: "text",
      question: "Have you worked with any creative agencies before?",
    },
    {
      type: "text",
      question: "What is your expected timeline and launch date?",
    },
    {
      type: "text",
      question: "What are your company’s core values?",
      optional: true,
    },
  ],

  web_dev: [
    { type: "text", question: "What does your business do in 1–2 lines?" },
    {
      type: "select",
      question: "Do you need a new website or a redesign?",
      options: ["New Website", "Redesign"],
    },
    {
      type: "text",
      question: "What is the primary goal of your website or app?",
    },
    {
      type: "multi-select",
      question: "Which features do you need?",
      options: [
        "E-commerce",
        "Blog",
        "Portfolio",
        "User Login",
        "Booking System",
        "Others",
      ],
    },
    {
      type: "multi-select",
      question: "Which platforms should it support?",
      options: ["Mobile", "Tablet", "Desktop", "All"],
    },
    {
      type: "text",
      question: "Do you already have a domain and hosting?",
      optional: true,
    },
    {
      type: "text",
      question: "Do you need content creation (text, images)?",
      optional: true,
    },
    {
      type: "text",
      question: "Do you have branding assets like a logo, fonts, or colors?",
      optional: true,
    },
  ],

  branding: [
    {
      type: "text",
      question: "Tell us about your brand’s story or inspiration.",
    },
    { type: "text", question: "What is your mission and core value?" },
    { type: "text", question: "What makes your brand unique?" },
    {
      type: "multi-select",
      question: "What emotion should your brand convey?",
      options: ["Trust", "Excitement", "Luxury", "Playfulness", "Innovation"],
    },
    { type: "text", question: "Who is your ideal customer?" },
    {
      type: "text",
      question: "Do you already have any brand guidelines or visual style?",
    },
    {
      type: "text",
      question:
        "Are there any brands you admire (or want to avoid looking like)?",
      optional: true,
    },
  ],

  marketing: [
    { type: "text", question: "Describe your business and key competitors." },
    {
      type: "multi-select",
      question: "Which platforms are you currently active on?",
      options: ["Instagram", "Facebook", "LinkedIn", "Google Ads", "None"],
    },
    { type: "text", question: "What are your top 3 marketing goals?" },
    {
      type: "text",
      question:
        "Have you run any paid campaigns before? If yes, what worked/didn’t?",
    },
    {
      type: "text",
      question: "What is your monthly marketing budget?",
      optional: true,
    },
    {
      type: "select",
      question: "How frequently would you like campaign reports?",
      options: ["Weekly", "Bi-weekly", "Monthly"],
    },
  ],

  uiux: [
    {
      type: "text",
      question: "What type of product are we designing? (e.g., website, app)",
    },
    {
      type: "text",
      question: "What’s the main goal or action users should complete?",
    },
    {
      type: "multi-select",
      question: "Which devices should it support?",
      options: ["Mobile", "Tablet", "Desktop"],
    },
    {
      type: "text",
      question: "Do you already have a brand style or design system?",
    },
    {
      type: "text",
      question:
        "Are there any websites or apps you love for design inspiration?",
    },
    {
      type: "text",
      question: "Do you have any accessibility requirements?",
      optional: true,
    },
    {
      type: "text",
      question: "What are some features or design patterns you want to avoid?",
      optional: true,
    },
  ],
};
