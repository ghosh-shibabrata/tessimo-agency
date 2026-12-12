import React from "react";

export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": "https://tessimo.in/#organization",
    name: "Tessimo Technology",
    alternateName: "Tessimo",
    url: "https://tessimo.in",
    logo: "https://tessimo.in/favicon.ico",
    description:
      "Tessimo Technology is an AI & Software Engineering Company building custom web & SaaS platforms, AI agents, RAG systems, mobile apps, cloud infrastructure, and business automation.",
    slogan: "Beyond software. Into intelligence.",
    email: "hello@tessimo.in",
    telephone: "+917432934247",
    sameAs: [
      "https://www.instagram.com/tessimo.ai/",
      "https://www.facebook.com/tessimo.ai",
      "https://x.com/tessimoai",
      "https://www.linkedin.com/in/shibabrata-ghosh/",
      "https://github.com/ghosh-shibabrata",
    ],
    areaServed: [
      {
        "@type": "Place",
        name: "Global / Worldwide",
      },
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "Country",
        name: "United States",
      },
      {
        "@type": "Country",
        name: "United Kingdom",
      },
      {
        "@type": "Country",
        name: "United Arab Emirates",
      },
    ],
    knowsAbout: [
      "Web & Software Development",
      "Artificial Intelligence Solutions",
      "Custom AI Agents",
      "RAG-based Knowledge Assistants",
      "Business Automation",
      "WhatsApp Business Automation",
      "Mobile App Development",
      "Cloud, Backend & Infrastructure",
      "UI/UX & Digital Product Engineering",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tessimo Technology Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Experiences & Website Development",
            description:
              "Bespoke Next.js 16 web development, editorial brand design systems, and sub-second loading architectures.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Autonomous AI Agents & Intelligent Systems",
            description:
              "Custom conversational AI agents, multi-tool API orchestration, and WhatsApp/CRM workflows.",
          },
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who owns the intellectual property, design assets, and custom code built by Tessimo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "100% of all custom frontend code, design systems, database schemas, and automated workflow configurations belong entirely to your company upon final delivery. There are zero proprietary vendor lock-ins and zero recurring license fees.",
        },
      },
      {
        "@type": "Question",
        name: "How does Tessimo ensure enterprise data privacy and security with AI models?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tessimo enforces strict data boundaries. Your internal business data and customer interactions are never used to train public foundation models. All API webhooks and database instances run in private encrypted environments.",
        },
      },
      {
        "@type": "Question",
        name: "Can our in-house technical team maintain and extend the system after launch?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Tessimo builds using strictly-typed TypeScript on Next.js 16 with standard modular architecture. At launch, comprehensive API documentation, environment runbooks, and a dedicated live technical handoff session are provided.",
        },
      },
      {
        "@type": "Question",
        name: "What is the typical timeline from discovery to production deployment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "High-converting landing page experiences and standalone AI workflow integrations typically launch within 2 to 4 weeks. Full-scale digital platform redesigns and complex multi-tool autonomous systems generally ship in 4 to 8 weeks.",
        },
      },
      {
        "@type": "Question",
        name: "What support and telemetry monitoring does Tessimo provide after going live?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every project includes 30 days of comprehensive production hypercare with real-time error telemetry monitoring, followed by optional quarterly optimization retainers.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
