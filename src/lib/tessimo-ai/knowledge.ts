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
  tagline: "Beyond software. Into intelligence.",
  mission:
    "We are an AI and Software Engineering Company. We build intelligent software, AI-powered systems, workflow automations, mobile apps, and scalable cloud infrastructure that help businesses move forward.",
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
      title: "01. Web & Software Development",
      description:
        "Business website development, custom web applications, SaaS platform development, e-commerce (Custom, Shopify & WordPress), admin dashboards, custom business software, and API development & integration.",
      capabilities: [
        "Business Website & Custom Web Applications",
        "SaaS Platform & Custom Business Software",
        "E-commerce Development & Admin Dashboards",
        "API Development & Integration",
      ],
    },
    {
      title: "02. Artificial Intelligence Solutions",
      description:
        "AI chatbots & virtual assistants, custom AI agents, RAG-based knowledge assistants, AI customer support systems, AI document processing, AI-powered applications, and custom AI integrations.",
      capabilities: [
        "Custom AI Agents & Virtual Assistants",
        "RAG-based Knowledge Assistants",
        "AI Customer Support & Document Processing",
        "AI-powered Applications & Custom Integrations",
      ],
    },
    {
      title: "03. Business Automation",
      description:
        "End-to-end workflow automation, CRM & lead management automation, WhatsApp Business automation, email & appointment booking automation, data processing, and third-party integrations.",
      capabilities: [
        "Workflow, CRM & Lead Management Automation",
        "WhatsApp Business & Email Automation",
        "Appointment & Booking Automation",
        "Data Processing & Third-party Integrations",
      ],
    },
    {
      title: "04. Mobile App Development",
      description:
        "Android app development, iOS app development, cross-platform business applications, API & backend integration, and ongoing app maintenance.",
      capabilities: [
        "Android & iOS Mobile Apps",
        "Cross-platform Business Applications",
        "API & Backend Integration",
        "Active App Maintenance & Updates",
      ],
    },
    {
      title: "05. Cloud, Backend & Infrastructure",
      description:
        "Backend development, database architecture, cloud deployment, server configuration, API infrastructure, CI/CD setup, and recurring website & application maintenance.",
      capabilities: [
        "Backend & Database Architecture",
        "Cloud Deployment & Server Configuration",
        "API Infrastructure & CI/CD Setup",
        "Website, Application & AI Agent Monitoring",
      ],
    },
    {
      title: "06. UI/UX & Digital Product Engineering",
      description:
        "UI/UX design, website redesign, SaaS product design, interactive prototyping, reusable design systems, and product development consulting.",
      capabilities: [
        "UI/UX Design & Website Redesign",
        "SaaS Product Design & Design Systems",
        "Interactive Prototyping",
        "Product Development Consulting",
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
