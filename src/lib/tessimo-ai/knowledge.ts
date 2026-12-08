/**
 * Tessimo AI — Agency Knowledge Base Core
 * Completely self-contained knowledge matrix for Tessimo.
 * Operates 100% deterministically without external Generative AI APIs.
 */

export interface ScopeTier {
  id: string;
  name: string;
  category: "website" | "automation" | "custom";
  scopeType: string;
  description: string;
  timeline: string;
  features: string[];
  recommendedFor: string;
}

export interface AgencyKnowledge {
  name: string;
  tagline: string;
  mission: string;
  email: string;
  whatsapp: string;
  whatsappUrl: string;
  founder: {
    name: string;
    role: string;
    email: string;
    linkedin: string;
    github: string;
    bio: string;
  };
  responseProtocol: string;
  supportAvailability: string;
  demoDuration: string;
  techStack: string[];
  websiteTiers: ScopeTier[];
  automationTier: ScopeTier;
  customPlan: {
    label: string;
    description: string;
  };
  services: {
    title: string;
    description: string;
    capabilities: string[];
  }[];
  turnaroundTimes: {
    service: string;
    timeline: string;
    details: string;
  }[];
  faq: {
    question: string;
    answer: string;
    category: string;
  }[];
}

export const TESSIMO_KNOWLEDGE: AgencyKnowledge = {
  name: "Tessimo Technology",
  tagline: "Digital Architecture & Systems",
  mission:
    "We replace repetitive manual work and fragmented digital experiences with clear, high-performance platforms. Our systems work quietly in the background to capture, qualify, and route your customer operations seamlessly.",
  email: "hello@tessimo.in",
  whatsapp: "+91 74329 34247",
  whatsappUrl: "https://wa.me/917432934247",
  founder: {
    name: "Shibabrata Ghosh",
    role: "Founder & Lead Creative Technologist",
    email: "shibabrataghosh@tessimo.in",
    linkedin: "https://www.linkedin.com/in/shibabrata-ghosh/",
    github: "https://github.com/ghosh-shibabrata",
    bio: "Systems architect and creative technologist leading Tessimo Technology. Personally oversees all client architectures with a guarantee of under 2-hour response, 100% IP ownership, and zero junior handoffs.",
  },
  responseProtocol: "RESPONSE PROTOCOL: UNDER 2 BUSINESS HOURS",
  supportAvailability: "Remote Worldwide • Mon—Fri (24/7 Automated Ingestion)",
  demoDuration: "15-minute executive consultation",
  techStack: [
    "Next.js App Router",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Shopify & Liquid Storefronts",
    "WordPress & WooCommerce",
    "Supabase",
    "Vercel Fluid Compute",
    "Node.js",
    "n8n / Make.com / Custom Webhooks",
    "Cal.com / Calendly integrations",
  ],
  websiteTiers: [
    {
      id: "web-starter",
      name: "Essential Architecture",
      category: "website",
      scopeType: "Custom Quote • Scope-Based",
      description: "High-converting, responsive single-page landing architecture for fast market launch.",
      timeline: "< 1 Week (3–5 Business Days)",
      recommendedFor: "Solo founders, new ventures, and boutique practices wanting a high-speed, modern web presence.",
      features: [
        "Bespoke single-page landing design",
        "Sub-second load performance & Core Web Vitals",
        "Mobile-first responsive architecture",
        "Integrated lead capture with WhatsApp & email routing",
        "SEO meta tags & schema markup",
        "7-day post-launch support",
      ],
    },
    {
      id: "web-flagship",
      name: "Bespoke Digital Flagship",
      category: "website",
      scopeType: "Custom Quote • Scope-Based",
      description: "Comprehensive multi-section brand experience engineered for elevated market positioning.",
      timeline: "1–2 Weeks (7–10 Business Days)",
      recommendedFor: "Growing enterprises and service practices seeking elevated authority and higher conversions.",
      features: [
        "Full multi-page or multi-section architecture",
        "Quiet editorial micro-interactions & typography",
        "Automated lead routing & inquiry intake",
        "Interactive appointment calendar booking embed",
        "Full technical SEO & analytics setup",
        "14-day post-launch optimization warranty",
      ],
    },
    {
      id: "web-enterprise",
      name: "Enterprise Infrastructure",
      category: "website",
      scopeType: "Custom Quote • Scope-Based",
      description: "Enterprise-grade digital flagship with custom integrations, dynamic CMS, and full conversion funnel.",
      timeline: "2–3 Weeks",
      recommendedFor: "Established brands and scaling companies needing uncompromising quality and custom features.",
      features: [
        "Bespoke digital platform architecture",
        "Custom animated visual interactions & UI components",
        "Dynamic CMS integration (Notion / Supabase)",
        "Conversion funnel tracking & CRM webhooks",
        "Enterprise payment processing rails (Stripe / Razorpay)",
        "30-day priority support & technical handoff",
      ],
    },
  ],
  automationTier: {
    id: "auto-systems",
    name: "Custom AI & Systems",
    category: "automation",
    scopeType: "Tailored Architecture Proposal",
    description:
      "Bespoke 24/7 AI automation, WhatsApp lead routing, and CRM/calendar synchronization scoped specifically around your operational workflows.",
    timeline: "1–2 Weeks",
    recommendedFor: "Businesses losing leads after hours or drowning in repetitive manual customer communication.",
    features: [
      "24/7 AI Customer Support Agent (Website & Webchat)",
      "Instant WhatsApp Business AI Response System",
      "Automated calendar qualification & appointment booking",
      "Real-time CRM & Google Sheets / Airtable synchronization",
      "Multi-step automated follow-up sequences",
      "Ongoing workflow health monitoring",
    ],
  },
  customPlan: {
    label: "Custom Scope (Tailored after discovery call)",
    description:
      "For bespoke platforms, multi-agent AI workflows, internal operational tools, or hybrid web + automation systems. Scoped during a 15-minute discovery call or directly on WhatsApp.",
  },
  services: [
    {
      title: "Custom Websites, WordPress & Shopify",
      description:
        "From sub-second custom Next.js platforms to conversion-focused Shopify D2C stores and speed-tuned WordPress sites—built cleanly without sluggish bloat.",
      capabilities: [
        "Next.js 16 custom coded platforms",
        "Shopify & WooCommerce D2C storefronts",
        "Custom WordPress business websites",
        "Built-in conversion funnels & WhatsApp routing",
      ],
    },
    {
      title: "24/7 AI Customer Support",
      description:
        "Autonomous AI support systems that answer questions instantly, qualify inbound leads, and capture contact details around the clock.",
      capabilities: [
        "Zero-latency response",
        "Trained on your business knowledge",
        "Lead scoring & qualification",
        "Escalation to human team when needed",
      ],
    },
    {
      title: "Instant WhatsApp Business AI",
      description:
        "Automate your WhatsApp customer inquiries. The AI answers product queries, shares details, and collects client briefs in seconds.",
      capabilities: [
        "Instant 24/7 replies on WhatsApp",
        "Service & scope guidance",
        "Direct appointment booking inside chat",
        "Auto-sync with CRM",
      ],
    },
    {
      title: "Automatic Appointment Booking",
      description:
        "Remove the back-and-forth friction. Inbound prospects choose available slots directly synced to your Google Calendar or Cal.com.",
      capabilities: [
        "Direct calendar integration",
        "Timezone auto-detection",
        "Automated email & SMS reminders",
        "Zero scheduling conflicts",
      ],
    },
    {
      title: "CRM & Pipeline Synchronization",
      description:
        "Every lead captured from your website, WhatsApp, or AI chat is automatically routed to your CRM in real time.",
      capabilities: [
        "HubSpot, Airtable, Notion, Google Sheets",
        "Instant Slack / WhatsApp / Email notification",
        "Lead enrichment & tagging",
        "No manual data entry required",
      ],
    },
    {
      title: "UI/UX Design, Mobile Apps & SaaS MVPs",
      description:
        "Figma interactive design systems, React Native cross-platform apps, client portals, custom REST APIs, and technical SEO/speed maintenance.",
      capabilities: [
        "Figma clickable prototypes & UI systems",
        "iOS & Android React Native mobile apps",
        "SaaS MVPs, portals & Stripe/Razorpay billing",
        "Core Web Vitals speed & ongoing care",
      ],
    },
  ],
  turnaroundTimes: [
    {
      service: "Essential Architecture",
      timeline: "< 1 Week (3–5 Business Days)",
      details: "Sprint build from initial wireframe to live production launch.",
    },
    {
      service: "Bespoke Digital Flagship",
      timeline: "1–2 Weeks",
      details: "Multi-section custom build with interactive UI and SEO setup.",
    },
    {
      service: "Enterprise Infrastructure",
      timeline: "2–3 Weeks",
      details: "Full bespoke platform with custom CMS, integrations, and deep performance audit.",
    },
    {
      service: "Custom AI & Systems",
      timeline: "1–2 Weeks",
      details: "Full agent configuration, knowledge ingestion, WhatsApp/CRM sync, and end-to-end testing.",
    },
    {
      service: "Custom Enterprise Solution",
      timeline: "Discussed during discovery call",
      details: "Milestone-driven roadmap aligned with your business launch calendar.",
    },
  ],
  faq: [
    {
      category: "Ownership",
      question: "Who owns the code, design, and intellectual property built by Tessimo?",
      answer:
        "You do. You retain 100% full intellectual property and code ownership. We hand over the complete GitHub repository, design files, and deployment keys with zero vendor lock-in.",
    },
    {
      category: "Privacy & Security",
      question: "How does Tessimo ensure client data privacy with AI systems?",
      answer:
        "We enforce strict enterprise data boundaries. Your internal business data and customer conversations are never used to train public foundation models. All databases, webhooks, and tokens run within encrypted environments.",
    },
    {
      category: "Support & Warranty",
      question: "What happens after the project is launched?",
      answer:
        "All projects include post-launch support and hypercare (7 to 30 days depending on your engagement package), plus optional ongoing optimization.",
    },
    {
      category: "Response Time",
      question: "What is your response protocol?",
      answer:
        "Under 2 business hours guaranteed. Reach us directly on WhatsApp at +91 74329 34247, support email hello@tessimo.in, or founder email shibabrataghosh@tessimo.in.",
    },
  ],
};
