"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  BookOpen,
  X,
  Share2,
  CheckCircle2,
  Sparkles,
  Zap,
  Bot,
  Layers,
} from "lucide-react";

interface Article {
  id: string;
  tag: string;
  category: string;
  title: string;
  readTime: string;
  date: string;
  excerpt: string;
  icon: React.ElementType;
  content: {
    lead: string;
    sections: {
      heading: string;
      body: string[];
    }[];
    takeaways: string[];
    statHighlight: {
      number: string;
      label: string;
    };
  };
}

const ARTICLES: Article[] = [
  {
    id: "60-second-rule",
    tag: "01 // CONVERSION AI",
    category: "AI AUTOMATION & SYSTEMS",
    title: "Why Slow Lead Follow-Up Quietly Costs Service Businesses Most Inquiries",
    readTime: "4 min read",
    date: "Nov 2026",
    excerpt:
      "Businesses invest heavily in visibility, yet lose high-intent prospects when inquiries sit unattended after office hours. Here is how 24/7 autonomous ingestion solves the delay.",
    icon: Bot,
    content: {
      lead:
        "Modern buyers expect immediate clarity. When a prospect submits an inquiry in the evening or over the weekend and receives no response until the next business day, they often move on to the first provider who replies.",
      sections: [
        {
          heading: "The After-Hours Inquiry Gap",
          body: [
            "Decision makers frequently research vendors and service providers outside standard 9-to-5 working hours after their daily meetings finish.",
            "If your website relies solely on a static 'We will get back to you in 24 hours' contact form, momentum drops immediately and friction takes over.",
          ],
        },
        {
          heading: "Replacing Static Forms with 24/7 Autonomous Ingestion",
          body: [
            "Autonomous systems operate continuously. When a prospect visits your site at night, an integrated workflow immediately guides them on WhatsApp or webchat, answers common questions clearly, and captures their scope.",
            "Within seconds, the prospect receives a live calendar link to schedule a consultation directly on Google Calendar or Cal.com while your records update automatically.",
          ],
        },
        {
          heading: "Operational Advantage",
          body: [
            "Transitioning from slow manual email threads to immediate WhatsApp and calendar routing removes scheduling friction and ensures no inbound opportunity slips through the cracks.",
          ],
        },
      ],
      takeaways: [
        "High-intent B2B and local buyers frequently inquire outside standard office hours.",
        "Immediate acknowledgment keeps prospect momentum alive before competitors respond.",
        "Automated WhatsApp qualification eliminates manual scheduling back-and-forth.",
      ],
      statHighlight: {
        number: "24/7",
        label: "Continuous automated inquiry capture, qualification, and calendar routing.",
      },
    },
  },
  {
    id: "nextjs-vs-wordpress",
    tag: "02 // SPEED & ARCHITECTURE",
    category: "WEB ARCHITECTURE & PERFORMANCE",
    title: "Next.js 16 vs Legacy Templates: Why Modern Brands Move Beyond Bloated CMS",
    readTime: "3 min read",
    date: "Nov 2026",
    excerpt:
      "Fast page rendering directly shapes visitor trust on mobile networks. A technical look at why modern TypeScript platforms outperform plugin-heavy legacy templates.",
    icon: Zap,
    content: {
      lead:
        "Mobile visitors decide within seconds whether a business feels credible. Legacy template websites weighed down by dozens of third-party plugins frequently suffer from sluggish loads and layout shifts.",
      sections: [
        {
          heading: "The Plugin Debt Trap",
          body: [
            "Traditional page builders force browsers to load heavy scripts, redundant stylesheets, and chained database queries on every visit.",
            "On mobile cellular networks, this produces noticeable lag and jarring visual jumps before the visitor even reads your core offer.",
          ],
        },
        {
          heading: "The Next.js 16 Edge Advantage",
          body: [
            "At Tessimo, we engineer platforms with Next.js App Router, React, and TypeScript. Pages are compiled cleanly and served from global edge CDNs for crisp, immediate interaction.",
            "Removing fragile plugin bloat keeps your codebase clean, secure, and effortless to maintain over time.",
          ],
        },
      ],
      takeaways: [
        "Clean frontend architecture keeps mobile loading fast and layout shifts minimal.",
        "Edge delivery avoids heavy plugin waterfalls and brittle third-party updates.",
        "Strictly-typed TypeScript gives your team complete long-term maintainability.",
      ],
      statHighlight: {
        number: "100%",
        label: "Full source code ownership with modern Next.js and TypeScript architecture.",
      },
    },
  },
  {
    id: "5-day-sprint",
    tag: "03 // METHODOLOGY",
    category: "ENGINEERING METHODOLOGY",
    title: "The 5-Day Web Sprint: How We Build High-Converting Platforms Without 3-Month Delays",
    readTime: "3 min read",
    date: "Nov 2026",
    excerpt:
      "Traditional agency timelines are filled with endless slide decks and bureaucratic meetings. Inside our agile sprint framework: direct code prototyping, live staging previews, and zero fluff.",
    icon: Layers,
    content: {
      lead:
        "Why does a traditional agency take 12 weeks to deliver a 5-page website? Because 70% of their billable hours are spent in internal account management meetings, lengthy email chains, and bureaucratic approvals. We redesigned the delivery model from the ground up.",
      sections: [
        {
          heading: "Prototyping in Production Code",
          body: [
            "Instead of spending three weeks in static Figma mockups that fail to demonstrate real interaction physics, we move directly into production code on Day 2.",
            "Clients receive private staging links where they can test real mobile responsiveness, fluid transitions, and actual intake forms directly on their own phones.",
          ],
        },
        {
          heading: "Milestone-Driven Momentum",
          body: [
            "Day 1: Architectural audit, conversion wireframes, and brand asset ingestion.",
            "Days 2–3: Next.js frontend engineering, bespoke micro-interactions, and mobile tuning.",
            "Day 4: AI automation hooks, WhatsApp/CRM sync, and technical SEO schema deployment.",
            "Day 5: Verification hypercare, live domain DNS migration, and complete code handoff.",
          ],
        },
      ],
      takeaways: [
        "Direct code prototyping eliminates weeks of design-to-development translation friction.",
        "Private staging links let founders test live on their actual mobile devices from Day 2.",
        "100% intellectual property, GitHub repository, and deployment keys are transferred on handoff.",
      ],
      statHighlight: {
        number: "5 Days",
        label: "From initial brief ingestion to verified live production launch for Starter platforms.",
      },
    },
  },
];

export function BlogSection() {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  return (
    <section
      id="blog"
      className="relative w-full bg-[#FAF9F5] py-24 sm:py-32 lg:py-40 overflow-hidden scroll-mt-14"
    >
      {/* Structural Hairlines */}
      <div className="absolute top-0 inset-x-0 h-px bg-[#E2DFD7]" />

      <div className="relative z-10 w-full max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        
        {/* ==============================================================
            SECTION HEADER
           ============================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-2">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3F1EB] border border-[#E2DFD7] text-xs font-mono font-medium text-[#66635E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#191919]" />
              <span>06 // Perspectives & Notes</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#191919] leading-[1.12] tracking-tight">
              Actionable insights. <br />
              <span className="text-[#66635E] italic">Engineered for enduring momentum.</span>
            </h2>

            <p className="text-base text-[#66635E] font-sans leading-relaxed pt-1">
              Field observations, conversion telemetry, and architectural blueprints from the frontlines of modern web engineering and autonomous systems.
            </p>
          </div>

          <div className="shrink-0">
            <span className="text-xs font-mono text-[#66635E] uppercase tracking-wider block font-medium">
              Curated by Tessimo Technology
            </span>
          </div>
        </div>

        {/* ==============================================================
            3-COLUMN EDITORIAL ARTICLE CARDS
           ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((article) => {
            const IconComp = article.icon;

            return (
              <div
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="rounded-[24px] sm:rounded-[28px] bg-[#FAF9F5] border border-[#E2DFD7] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:border-[#191919]/40 cursor-pointer group relative"
              >
                <div className="space-y-4">
                  {/* Category Pill & Read Time */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3F1EB] border border-[#E2DFD7] text-[10px] font-mono font-medium text-[#66635E]">
                      <span>{article.tag}</span>
                    </span>

                    <span className="text-[11px] font-mono text-[#66635E] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#66635E]" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-base sm:text-lg font-serif font-medium text-[#191919] tracking-tight leading-snug group-hover:text-[#66635E] transition-colors">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs text-[#66635E] font-sans leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="pt-5 mt-4 border-t border-[#E2DFD7] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#191919] group-hover:underline flex items-center gap-1">
                    <span>Read Article</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>

                  <span className="text-[11px] font-mono text-[#66635E]">
                    {article.date}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* ==============================================================
          INTERACTIVE ARTICLE READING MODAL (SILKY SMOOTH DRAWER)
         ============================================================== */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 24 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative w-full max-w-[720px] h-[92vh] sm:h-[85vh] max-h-[800px] bg-[#FBFBFD] rounded-t-[28px] sm:rounded-[28px] border-t sm:border border-black/[0.08] shadow-[0_24px_64px_rgba(0,0,0,0.2)] flex flex-col overflow-hidden"
            >
              {/* Header Bar */}
              <div className="px-5 py-4 bg-white/90 backdrop-blur-md border-b border-black/[0.06] flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#0D9488]/10 text-[#0D9488] border border-[#0D9488]/20">
                    {activeArticle.category}
                  </span>
                  <span className="text-xs font-mono text-[#86868B]">
                    • {activeArticle.readTime}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="p-2 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.05] transition-colors cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Editorial Article Content */}
              <div className="flex-1 p-6 sm:p-9 overflow-y-auto space-y-6">
                
                {/* Article Title */}
                <div className="space-y-3 pb-4 border-b border-black/[0.08]">
                  <h1 className="text-2xl sm:text-3xl font-semibold text-[#1D1D1F] tracking-tight leading-snug">
                    {activeArticle.title}
                  </h1>

                  <div className="flex items-center justify-between text-xs text-[#86868B] font-mono">
                    <span>By Shibabrata Ghosh • Tessimo Technology</span>
                    <span>Published {activeArticle.date}</span>
                  </div>
                </div>

                {/* Lead Paragraph */}
                <p className="text-sm sm:text-base text-[#1D1D1F] font-medium leading-relaxed bg-[#F5F5F7] p-4 sm:p-5 rounded-2xl border border-black/[0.04]">
                  {activeArticle.content.lead}
                </p>

                {/* Stat Highlight Card */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-50/60 to-emerald-50/40 border border-teal-200/60 flex items-center gap-4">
                  <div className="text-3xl sm:text-4xl font-mono font-bold text-[#0D9488] shrink-0">
                    {activeArticle.content.statHighlight.number}
                  </div>
                  <p className="text-xs sm:text-sm text-[#1D1D1F] font-medium leading-snug">
                    {activeArticle.content.statHighlight.label}
                  </p>
                </div>

                {/* Content Sections */}
                <div className="space-y-6 pt-2">
                  {activeArticle.content.sections.map((section, idx) => (
                    <div key={idx} className="space-y-3">
                      <h3 className="text-base sm:text-lg font-semibold text-[#1D1D1F] tracking-tight">
                        {section.heading}
                      </h3>
                      {section.body.map((p, pIdx) => (
                        <p key={pIdx} className="text-sm text-[#6E6E73] leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>

                {/* Key Takeaways Box */}
                <div className="p-5 rounded-2xl bg-white border border-black/[0.08] shadow-xs space-y-3">
                  <h4 className="text-xs font-mono font-semibold text-[#1D1D1F] uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>KEY ARCHITECTURAL TAKEAWAYS</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-[#6E6E73]">
                    {activeArticle.content.takeaways.map((point, ptIdx) => (
                      <li key={ptIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Callout at end of article */}
                <div className="p-6 rounded-2xl bg-[#1D1D1F] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold tracking-tight">
                      Ready to deploy this architecture?
                    </h4>
                    <p className="text-xs text-white/70">
                      We build sub-second platforms and 24/7 AI systems in days, not months.
                    </p>
                  </div>

                  <Link
                    href="#contact"
                    onClick={() => setActiveArticle(null)}
                    className="btn-apple-white !py-2 !px-4 text-xs font-semibold shrink-0"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-3 h-3 text-[#0D9488]" />
                  </Link>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
