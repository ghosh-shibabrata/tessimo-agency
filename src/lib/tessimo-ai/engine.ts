/**
 * Tessimo AI — Offline NLP & Deterministic Intelligence Engine
 * 
 * Works 100% locally in the browser/client without any paid GenAI API.
 * Features:
 * - Multilingual intent extraction (English, Hindi, Hinglish)
 * - Typo tolerance & fuzzy token scoring
 * - Contextual response synthesis with clean formatting
 * - Direct WhatsApp (+91 74329 34247) & Founder Email (shibabrataghosh@tessimo.in) routing
 */

import { TESSIMO_KNOWLEDGE } from "./knowledge";

export interface AIAction {
  label: string;
  type: "link" | "scroll" | "calculator" | "email";
  value: string;
}

export interface TessimoAIResponse {
  id: string;
  intent: string;
  text: string;
  suggestedPills: string[];
  action?: AIAction;
  highlightCard?: {
    title: string;
    badge: string;
    scope: string;
    subtext: string;
    features: string[];
  };
}

// Common Hinglish / English synonym mapping
const SYNONYMS: Record<string, string[]> = {
  pricing: ["price", "pricing", "cost", "rates", "rate", "fees", "fee", "kitna", "kharcha", "paisa", "rupees", "dollar", "budget", "dam", "package", "packages", "plan", "plans", "tier", "tiers", "quote"],
  website: ["website", "web", "site", "landing", "page", "portfolio", "portal", "webpage", "webdesign", "wordpress", "shopify", "woocommerce", "ecommerce", "store", "storefront", "app", "mobile", "saas", "mvp", "ui", "ux", "figma", "seo", "maintenance"],
  automation: ["automation", "automate", "ai", "system", "systems", "bot", "agent", "agents", "rag", "knowledge", "document", "whatsapp", "workflow", "crm", "pipeline", "booking", "leads"],
  retainer: ["retainer", "retainers", "maintenance", "monitoring", "monitor", "monthly", "care", "optimization", "updates", "enhancements"],
  blueprint: ["blueprint", "blueprints", "flagship", "solution", "solutions", "lead intelligence", "intelligent crm", "management system"],
  careers: ["career", "careers", "job", "jobs", "hiring", "hire", "role", "roles", "apply", "team", "join"],
  timeline: ["timeline", "time", "days", "duration", "turnaround", "delivery", "fast", "kitne din", "kab tak", "kab", "speed", "schedule", "week", "weeks"],
  contact: ["contact", "email", "mail", "phone", "number", "call", "reach", "support", "talk", "baat", "connect", "inquiry", "hello"],
  demo: ["demo", "meeting", "consultation", "book", "call", "appointment", "slot", "schedule", "calendar"],
  starter: ["starter", "essential", "basic", "starting", "shuru", "entry"],
  gold: ["gold", "signature", "flagship", "bespoke", "popular", "best"],
  premium: ["premium", "pro", "enterprise", "infrastructure", "high", "top", "full"],
  tech: ["tech", "technology", "stack", "framework", "code", "nextjs", "react", "tailwind", "typescript", "supabase", "wordpress", "shopify", "liquid", "woocommerce"],
  ownership: ["ownership", "ip", "intellectual", "property", "code", "repository", "github", "copyright", "owner", "haq"],
  founder: ["founder", "shibabrata", "ghosh", "shiba", "creator", "architect", "linkedin", "ceo", "who made", "founder kaun hai", "founder kaun"],
};

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u0900-\u097F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function computeRelevance(tokens: string[], keywordGroup: string[]): number {
  let score = 0;
  for (const token of tokens) {
    for (const kw of keywordGroup) {
      if (token === kw) {
        score += 2;
      } else if (token.length > 3 && (kw.includes(token) || token.includes(kw))) {
        score += 1;
      }
    }
  }
  return score;
}

export function processTessimoAIQuery(
  rawQuery: string
): TessimoAIResponse {
  const query = normalizeText(rawQuery);
  const tokens = query.split(" ").filter(Boolean);

  // Score main intents
  const pricingScore = computeRelevance(tokens, SYNONYMS.pricing);
  const websiteScore = computeRelevance(tokens, SYNONYMS.website);
  const automationScore = computeRelevance(tokens, SYNONYMS.automation);
  const timelineScore = computeRelevance(tokens, SYNONYMS.timeline);
  const contactScore = computeRelevance(tokens, SYNONYMS.contact);
  const demoScore = computeRelevance(tokens, SYNONYMS.demo);
  const techScore = computeRelevance(tokens, SYNONYMS.tech);
  const ownershipScore = computeRelevance(tokens, SYNONYMS.ownership);
  const starterScore = computeRelevance(tokens, SYNONYMS.starter);
  const goldScore = computeRelevance(tokens, SYNONYMS.gold);
  const premiumScore = computeRelevance(tokens, SYNONYMS.premium);
  const founderScore = computeRelevance(tokens, SYNONYMS.founder);
  const retainerScore = computeRelevance(tokens, SYNONYMS.retainer);
  const blueprintScore = computeRelevance(tokens, SYNONYMS.blueprint);
  const careersScore = computeRelevance(tokens, SYNONYMS.careers);

  // 1. GREETINGS
  if (
    query === "hi" ||
    query === "hello" ||
    query === "hey" ||
    query === "namaste" ||
    query === "tessimo" ||
    query.startsWith("good morning") ||
    query.startsWith("good evening")
  ) {
    return {
      id: "greeting",
      intent: "GREETING",
      text: `Hello! I am **Tessimo AI**, the engineering intelligence core for **Tessimo Technology** (*Beyond Software. Into Intelligence.*).\n\nI can help you explore our 6 engineering practices—Web & Software Development, AI & RAG Systems, Business Automation, Mobile Apps, Cloud Infrastructure, UI/UX Product Engineering—plus ongoing maintenance retainers.\n\nWhat system would you like to build?`,
      suggestedPills: [
        "Engagement Packages",
        "AI Automation Systems",
        "Delivery Timelines",
        "Contact on WhatsApp",
      ],
      action: {
        label: "Chat on WhatsApp",
        type: "link",
        value: "https://wa.me/917432934247?text=Hi%20Tessimo%2C%20I%27d%20like%20to%20discuss%20a%20project.",
      },
    };
  }

  // 1.5 FOUNDER & LEADERSHIP
  if (founderScore > 0 || tokens.includes("shibabrata") || tokens.includes("ghosh") || tokens.includes("founder")) {
    return {
      id: "founder-profile",
      intent: "FOUNDER",
      text: `### Shibabrata Ghosh — Founder & Lead Technologist\n\nTessimo Technology was founded and is directed by **Shibabrata Ghosh**.\n\n• **Role**: Founder & Lead Creative Technologist\n• **Direct Oversight**: Shibabrata personally architects and reviews all client platforms with zero junior handoffs.\n• **LinkedIn**: [linkedin.com/in/shibabrata-ghosh](https://www.linkedin.com/in/shibabrata-ghosh/)\n• **GitHub**: [github.com/ghosh-shibabrata](https://github.com/ghosh-shibabrata)\n• **Direct Founder Email**: [shibabrataghosh@tessimo.in](mailto:shibabrataghosh@tessimo.in)\n• **WhatsApp**: +91 74329 34247\n\nShibabrata guarantees our under 2-hour executive response protocol and 100% intellectual property ownership.`,
      suggestedPills: [
        "View Founder Section",
        "Engagement Packages",
        "Book a 15-min Demo",
      ],
      action: {
        label: "View Founder Card",
        type: "scroll",
        value: "#disciplines",
      },
    };
  }

  // 2. SPECIFIC ESSENTIAL ARCHITECTURE TIER
  if (starterScore > 0 && (pricingScore > 0 || websiteScore > 0)) {
    const tier = TESSIMO_KNOWLEDGE.websiteTiers[0];
    return {
      id: "starter-tier",
      intent: "STARTER_TIER",
      text: `### Essential Architecture\n\nOur fastest route to a high-converting digital flagship. Engineered for boutique practices, creators, and new ventures.\n\n• **Turnaround**: < 1 Week (3–5 business days)\n• **Included**: Bespoke single-page landing architecture, mobile-first responsive design, WhatsApp/calendar routing, and 7-day post-launch hypercare.\n• **Quotation**: Scoped transparently based on your exact requirements.`,
      highlightCard: {
        title: "Essential Architecture",
        badge: "Rapid 5-Day Launch",
        scope: "Custom Quote • Scope-Based",
        subtext: "3–5 Business Days Delivery",
        features: tier.features.slice(0, 4),
      },
      suggestedPills: [
        "What is Bespoke Flagship?",
        "How about AI Automation?",
        "Discuss Essential Scope",
      ],
      action: {
        label: "Discuss Essential Scope",
        type: "scroll",
        value: "#contact",
      },
    };
  }

  // 3. SPECIFIC BESPOKE DIGITAL FLAGSHIP TIER
  if (goldScore > 0 && (pricingScore > 0 || websiteScore > 0)) {
    const tier = TESSIMO_KNOWLEDGE.websiteTiers[1];
    return {
      id: "flagship-tier",
      intent: "FLAGSHIP_TIER",
      text: `### Bespoke Digital Flagship\n\nOur recommended multi-page brand experience designed for elevated market positioning and automated lead capture.\n\n• **Turnaround**: 1–2 Weeks (7–10 business days)\n• **Included**: Up to 5 bespoke pages, quiet editorial micro-interactions, embedded live appointment booking calendar, technical SEO & analytics.\n• **Warranty**: 14-day dedicated production hypercare.`,
      highlightCard: {
        title: "Bespoke Digital Flagship",
        badge: "Recommended Flagship",
        scope: "Custom Quote • Scope-Based",
        subtext: "7–10 Business Days Delivery",
        features: tier.features.slice(0, 4),
      },
      suggestedPills: [
        "Compare with Enterprise",
        "Add AI Automation",
        "Book a 15-min Demo",
      ],
      action: {
        label: "Discuss Flagship Scope",
        type: "scroll",
        value: "#contact",
      },
    };
  }

  // 4. SPECIFIC ENTERPRISE INFRASTRUCTURE TIER
  if (premiumScore > 0 && (pricingScore > 0 || websiteScore > 0)) {
    const tier = TESSIMO_KNOWLEDGE.websiteTiers[2];
    return {
      id: "enterprise-tier",
      intent: "ENTERPRISE_TIER",
      text: `### Enterprise Infrastructure\n\nUncompromising digital platform architecture with custom integrations, dynamic CMS, payment rails, and high-performance conversion funnels.\n\n• **Turnaround**: 2–3 Weeks\n• **Included**: Up to 10 bespoke platform pages, dynamic Supabase/headless CMS, payment rails (Stripe/Razorpay), webhook lead ingestion.\n• **Warranty**: 30-day dedicated priority hypercare.`,
      highlightCard: {
        title: "Enterprise Infrastructure",
        badge: "Enterprise Grade",
        scope: "Custom Quote • Scope-Based",
        subtext: "2–3 Weeks Delivery",
        features: tier.features.slice(0, 4),
      },
      suggestedPills: [
        "Include AI Automation",
        "Custom Enterprise Scope",
        "Start Enterprise Project",
      ],
      action: {
        label: "Discuss Enterprise Scope",
        type: "scroll",
        value: "#contact",
      },
    };
  }

  // 5. AUTOMATION SYSTEMS & SCOPE
  if (automationScore > 0 && (pricingScore > 0 || tokens.includes("cost") || tokens.includes("quote") || tokens.includes("plan") || tokens.includes("plans"))) {
    return {
      id: "automation-scope",
      intent: "AUTOMATION_SCOPE",
      text: `### Custom AI & Systems\n\nEvery automation engagement is tailored specifically around your operational workflows, channels, and volume.\n\n**What is included:**\n1. **24/7 AI Concierge**: Autonomous web agent that qualifies leads round the clock.\n2. **Instant WhatsApp AI**: Automatic service guidance & 0-delay chat replies.\n3. **Appointment Scheduling**: Auto-calendar qualification via Cal.com / Google Calendar.\n4. **CRM Sync**: Direct live pipeline updates to Airtable, HubSpot, or Google Sheets.\n5. **Health Telemetry**: Ongoing model tuning and workflow monitoring.`,
      highlightCard: {
        title: "Custom AI & Systems",
        badge: "Active Autonomous Flow",
        scope: "Tailored Architecture Proposal",
        subtext: "Milestone-based • Scoped on Discovery",
        features: [
          "24/7 Autonomous AI agent",
          "Instant WhatsApp Business replies",
          "Automated calendar booking sync",
          "Live CRM & Sheet ingestion",
        ],
      },
      suggestedPills: [
        "How WhatsApp bot works",
        "Website + Automation combo",
        "Chat on WhatsApp",
      ],
      action: {
        label: "Discuss Automation Scope",
        type: "scroll",
        value: "#contact",
      },
    };
  }

  // 5B. DOMESTIC & INTERNATIONAL PAYMENT METHODS
  if (
    tokens.some((w) =>
      [
        "payment",
        "payments",
        "pay",
        "upi",
        "neft",
        "rtgs",
        "imps",
        "swift",
        "wire",
        "wise",
        "payoneer",
        "gst",
        "invoice",
        "usd",
        "inr",
        "eur",
        "gbp",
        "bank",
        "visa",
        "mastercard",
        "rupay",
        "credit",
        "debit",
        "billing",
      ].includes(w)
    )
  ) {
    return {
      id: "payment-methods",
      intent: "PAYMENT_RAILS",
      text: `### Accepted Payment Methods (Domestic & International)\n\nTessimo Technology supports verified milestone-based billing across both India and international regions:\n\n**Domestic (India · INR):**\n• UPI & Instant QR (GPay, PhonePe, Paytm, BHIM)\n• NEFT / RTGS / IMPS Direct Bank Transfer\n• Indian Debit/Credit Cards, RuPay & NetBanking (with B2B GST Invoice)\n\n**International (USD, EUR, GBP, AED, SGD, AUD):**\n• SWIFT International Wire Transfer\n• US ACH & EU SEPA Local Bank Rails\n• Wise, Payoneer & Encrypted Corporate Card Links`,
      highlightCard: {
        title: "Tessimo Treasury · Global Settlement",
        badge: "INR & Multi-FX Ready",
        scope: "Domestic + International",
        subtext: "Milestone billing · GST & Commercial Invoices",
        features: [
          "UPI, NEFT/RTGS, Indian Cards & NetBanking",
          "SWIFT Wire, US ACH, EU SEPA, Wise & Payoneer",
          "Multi-currency: INR, USD, EUR, GBP, AED, SGD",
          "Encrypted corporate card payment links",
        ],
      },
      suggestedPills: [
        "View payment rails section",
        "Request custom quote",
        "Chat on WhatsApp",
      ],
      action: {
        label: "Jump to Payment Rails",
        type: "scroll",
        value: "#payment-methods",
      },
    };
  }

  // 6. GENERAL PACKAGES / QUOTATION OVERVIEW (NO PRICES)
  if (pricingScore > 0 || tokens.includes("rates") || tokens.includes("cost") || tokens.includes("package") || tokens.includes("quote")) {
    return {
      id: "packages-overview",
      intent: "PACKAGES_OVERVIEW",
      text: `### Tessimo Technology Engagement Models\n\nWe do not publish generic cheap template prices because every business requires custom engineering around its workflows, security, and integrations:\n\n• **Web & Software Flagship**: Custom web apps, SaaS platforms, dashboards & storefronts *(1–3 weeks)*\n• **AI Agents & RAG Systems**: Grounded AI assistants, document processing & support systems *(1–2 weeks)*\n• **Business & CRM Automation**: WhatsApp Business automation, CRM sync & booking workflows *(5–10 days)*\n• **Cloud, Mobile Apps & Retainers**: Cross-platform apps, backend infra, AI monitoring & ongoing care *(Ongoing)*\n\nMessage us on WhatsApp (**+91 74329 34247**) or submit the project brief to receive a tailored engineering scope within 2 hours.`,
      suggestedPills: [
        "AI Automation Details",
        "Delivery Timelines",
        "Scope Estimator",
        "Chat on WhatsApp",
      ],
      action: {
        label: "Request Custom Quote",
        type: "scroll",
        value: "#contact",
      },
    };
  }

  // 7. WHATSAPP & AUTOMATION FEATURES
  if (tokens.includes("whatsapp") || (automationScore > 0 && !pricingScore)) {
    return {
      id: "whatsapp-automation",
      intent: "WHATSAPP_AUTOMATION",
      text: `### Autonomous 24/7 AI & WhatsApp Systems\n\nOur intelligent systems handle client ingestion continuously:\n\n• **Instant WhatsApp Business AI**: Greets clients immediately, answers product/service queries, and shares links.\n• **Lead Qualification**: Asks focused diagnostic questions to qualify serious prospects.\n• **Automated Booking**: In-chat link to lock a 15-min call directly into your calendar.\n• **CRM Ingestion**: Auto-writes lead name, phone, email, and conversation summary directly into Notion, Airtable, or HubSpot.`,
      suggestedPills: [
        "What is the setup timeline?",
        "Can it integrate with Google Sheets?",
        "Chat on WhatsApp",
      ],
      action: {
        label: "Discuss on WhatsApp",
        type: "link",
        value: "https://wa.me/917432934247?text=Hi%20Tessimo%2C%20I%27m%20interested%20in%20WhatsApp%20%26%20AI%20automation.",
      },
    };
  }

  // 7B. RECURRING ENGINEERING RETAINERS & MONITORING
  if (retainerScore > 0) {
    return {
      id: "recurring-retainers",
      intent: "RETAINERS",
      text: `### Managed Maintenance, AI Monitoring & Monthly Engineering Retainers\n\nTessimo Technology offers continuous engineering retainers so your software and AI stack keep performing cleanly:\n\n• **Website & Application Maintenance**\n• **AI Agent Monitoring** *(accuracy audits, guardrails & webhook health)*\n• **Cloud & Server Management**\n• **Technical Support** *(< 2 hr SLA on WhatsApp & email)*\n• **Performance Optimization & Feature Enhancements**`,
      highlightCard: {
        title: "Monthly Engineering Retainer",
        badge: "Continuous Ops",
        scope: "Tailored Monthly Scope",
        subtext: "Proactive uptime, AI telemetry & feature sprints",
        features: [
          "Website & Application Maintenance",
          "AI Agent Monitoring & Guardrail Audits",
          "Cloud, Server & Performance Tuning",
          "Direct < 2 Hr Engineering Support",
        ],
      },
      suggestedPills: [
        "6 Engineering Practices",
        "Custom Solution Blueprints",
        "Scope Estimator",
        "Chat on WhatsApp",
      ],
      action: {
        label: "Request Retainer Scope",
        type: "scroll",
        value: "#services",
      },
    };
  }

  // 7C. CUSTOM FLAGSHIP SOLUTION BLUEPRINTS
  if (blueprintScore > 0) {
    return {
      id: "solution-blueprints",
      intent: "BLUEPRINTS",
      text: `### Custom Solution Blueprints (Engineered to Order)\n\nProven bespoke architectures we custom-build around your workflows:\n\n• **AI Lead Intelligence** → Sales teams\n• **AI Customer Support** → Businesses\n• **Intelligent CRM** → Startups and SMEs\n• **Business Management System** → Small businesses\n• **AI Knowledge Assistant** → Organizations\n• **Workflow Automation Platform** → Growing companies\n\nEvery blueprint is custom-engineered specifically for your company with 100% IP handover.`,
      suggestedPills: [
        "AI Agents & RAG",
        "Monthly Retainers",
        "6 Engineering Practices",
        "Chat on WhatsApp",
      ],
      action: {
        label: "Explore Blueprints",
        type: "scroll",
        value: "#services",
      },
    };
  }

  // 7D. CAREERS & OPEN ROLES
  if (careersScore > 0) {
    return {
      id: "careers-openings",
      intent: "CAREERS",
      text: `### Careers at Tessimo Technology\n\nWe collaborate with high-ownership builders who want to ship real AI systems and software:\n\n• **01 // Full-Stack Software Engineer** *(Next.js 16, TypeScript, Node.js, PostgreSQL)*\n• **02 // AI Systems & Automation Engineer** *(Custom AI Agents, RAG Pipelines, n8n, WhatsApp API)*\n• **03 // UI/UX & Motion Product Designer** *(Figma Systems, SaaS UX, Prototypes)*\n• **04 // Technical Growth & Solutions Partner** *(B2B Discovery & Partnerships)*\n\nNo formal resumes needed—share your GitHub, portfolio, or live build directly in the **Careers** section.`,
      suggestedPills: [
        "6 Engineering Practices",
        "AI Agents & RAG",
        "Chat on WhatsApp",
      ],
      action: {
        label: "Open Careers Section",
        type: "scroll",
        value: "#careers",
      },
    };
  }

  // 8. TIMELINE & TURNAROUND
  if (timelineScore > 0 || tokens.includes("how long") || tokens.includes("fast")) {
    return {
      id: "timelines",
      intent: "TIMELINE",
      text: `### Delivery & Turnaround Schedules\n\nWe operate with strict milestone velocity:\n\n• **Essential Architecture**: **< 1 Week** *(3 to 5 Business Days)*\n• **Bespoke Digital Flagship**: **1 to 2 Weeks** *(7 to 10 Business Days)*\n• **Enterprise Infrastructure**: **2 to 3 Weeks**\n• **Custom AI & Systems**: **1 to 2 Weeks** *(includes testing & verification)*\n\nEvery project includes live staging previews so you see progress in real time.`,
      suggestedPills: [
        "Essential Architecture details",
        "Website + AI timeline",
        "Start a Project",
      ],
      action: {
        label: "Start a Project",
        type: "scroll",
        value: "#contact",
      },
    };
  }

  // 9. CONTACT / EMAIL / SUPPORT
  if (contactScore > 0 || tokens.includes("support") || tokens.includes("reach") || tokens.includes("office")) {
    return {
      id: "contact-channels",
      intent: "CONTACT",
      text: `### Direct Contact & Support\n\n• **WhatsApp Direct**: [+91 74329 34247](https://wa.me/917432934247)\n• **Support & Inquiries**: [hello@tessimo.in](mailto:hello@tessimo.in)\n• **Founder Direct**: [shibabrataghosh@tessimo.in](mailto:shibabrataghosh@tessimo.in)\n• **Instagram & Facebook**: [@tessimo.ai](https://www.instagram.com/tessimo.ai/)\n• **Response Protocol**: **UNDER 2 BUSINESS HOURS GUARANTEED**\n\nFill out the project consultation brief on this page to send your requirements directly to our WhatsApp, or email **hello@tessimo.in**.`,
      suggestedPills: [
        "Jump to Contact Form",
        "Engagement Packages",
        "Book a 15-min Demo",
      ],
      action: {
        label: "Chat on WhatsApp",
        type: "link",
        value: "https://wa.me/917432934247",
      },
    };
  }

  // 10. DEMO / MEETING
  if (demoScore > 0 || tokens.includes("consultation") || tokens.includes("talk")) {
    return {
      id: "book-demo",
      intent: "DEMO",
      text: `### 15-Minute Strategy & Discovery Consultation\n\nIn this focused 15-minute session, we will:\n1. Audit your current website and conversion bottlenecks.\n2. Review repetitive manual workflows that can be automated.\n3. Recommend the right architecture or automation scope for your business.\n4. Provide a transparent roadmap and quote with zero sales pressure.\n\nSubmit your brief via the form below to connect directly on WhatsApp, or email **shibabrataghosh@tessimo.in**.`,
      suggestedPills: [
        "Fill Contact Form",
        "Engagement Packages",
        "Email shibabrataghosh@tessimo.in",
      ],
      action: {
        label: "Go to Contact Form",
        type: "scroll",
        value: "#contact",
      },
    };
  }

  // 11. INTELLECTUAL PROPERTY & CODE OWNERSHIP
  if (ownershipScore > 0 || tokens.includes("rights") || tokens.includes("github")) {
    return {
      id: "ownership-ip",
      intent: "IP_OWNERSHIP",
      text: `### 100% Intellectual Property & Code Ownership\n\n• **Full Ownership**: You own 100% of the custom code, design files, and database schemas created for your project.\n• **Zero Vendor Lock-in**: At launch, we hand over the full GitHub repository, production environment variables, and deployment dashboard.\n• **Standard Modern Tech**: Built with strictly-typed TypeScript, Next.js 16, and Tailwind CSS so any competent engineer can maintain or extend it seamlessly.`,
      suggestedPills: [
        "What tech stack is used?",
        "Engagement Packages",
        "Start a Project",
      ],
      action: {
        label: "Start a Project",
        type: "scroll",
        value: "#contact",
      },
    };
  }

  // 12. TECH STACK
  if (techScore > 0) {
    return {
      id: "tech-stack",
      intent: "TECH_STACK",
      text: `### Production Architecture & Stack\n\nWe build using modern, reliable technologies:\n\n• **Frontend & Framework**: Next.js 16 App Router, React 19, TypeScript\n• **Styling & Motion**: Tailwind CSS v4, Framer Motion\n• **Backend & Storage**: Supabase (PostgreSQL), Vercel Fluid Compute\n• **Automation Engine**: n8n, Make.com, custom Node.js serverless functions, Cal.com`,
      suggestedPills: [
        "Engagement Packages",
        "AI Automation Systems",
        "Book a 15-min Demo",
      ],
      action: {
        label: "Explore Services",
        type: "scroll",
        value: "#architecture",
      },
    };
  }

  // 13. PROJECT ESTIMATOR / SCOPE BUILDER
  if (tokens.includes("calculator") || tokens.includes("estimate") || tokens.includes("calculate") || tokens.includes("estimator")) {
    return {
      id: "calculator",
      intent: "CALCULATOR",
      text: `### Interactive Scope & Timeline Estimator\n\nUse the **Scope Estimator** button above to pick your website tier, AI automation requirements, and target timeline, then send your brief directly to our WhatsApp (**+91 74329 34247**) for a tailored quotation.`,
      suggestedPills: [
        "Website + AI Bundle",
        "Essential Architecture Only",
        "Chat on WhatsApp",
      ],
      action: {
        label: "Open Scope Estimator",
        type: "calculator",
        value: "estimator",
      },
    };
  }

  // 14. SERVICES OVERVIEW
  if (websiteScore > 0 || tokens.includes("service") || tokens.includes("services") || tokens.includes("what do you do")) {
    return {
      id: "services-overview",
      intent: "SERVICES",
      text: `### Tessimo Technology — 6 Engineering Practices\n\n1. **Web & Software Development**: Custom web apps, SaaS platforms, business websites, e-commerce (Custom, Shopify & WordPress), admin dashboards & APIs.\n2. **Artificial Intelligence Solutions**: Custom AI agents, RAG knowledge assistants, chatbots, AI support & document processing.\n3. **Business Automation**: Workflow, CRM, lead management, WhatsApp Business, email & appointment booking automation.\n4. **Mobile App Development**: Android, iOS & cross-platform business apps with backend integration.\n5. **Cloud, Backend & Infrastructure**: Database architecture, cloud deployment, CI/CD & server ops.\n6. **UI/UX & Product Engineering**: SaaS product UX, prototyping, design systems & consulting.\n\nPlus **Recurring Engineering Retainers** (maintenance, AI agent monitoring, optimization & feature sprints).`,
      suggestedPills: [
        "Engagement Packages",
        "AI Automation Setup",
        "Delivery Timelines",
        "Book a 15-min Demo",
      ],
      action: {
        label: "Explore 6 Practices",
        type: "scroll",
        value: "#services",
      },
    };
  }

  // 15. DEFAULT / FALLBACK
  return {
    id: "fallback",
    intent: "GENERAL_KNOWLEDGE",
    text: `I understand you are inquiring about **Tessimo Technology** — an AI & Software Engineering Company (*Beyond Software. Into Intelligence.*).\n\nWe engineer custom web & SaaS software, grounded AI agents & RAG systems, business workflow automations, mobile apps, and cloud infrastructure—backed by recurring maintenance & AI monitoring retainers.\n\n• **Response Guarantee**: Under 2 business hours\n• **WhatsApp Direct**: [+91 74329 34247](https://wa.me/917432934247)\n• **Support Email**: [hello@tessimo.in](mailto:hello@tessimo.in)\n• **Founder Email**: [shibabrataghosh@tessimo.in](mailto:shibabrataghosh@tessimo.in)\n• **Socials**: [@tessimo.ai](https://www.instagram.com/tessimo.ai/) (Instagram & Facebook)\n\nWhich capability would you like to explore?`,
    suggestedPills: [
      "Engagement Packages",
      "AI Automation Systems",
      "Turnaround Timelines",
      "Chat on WhatsApp",
    ],
    action: {
      label: "Start a Project",
      type: "scroll",
      value: "#contact",
    },
  };
}
