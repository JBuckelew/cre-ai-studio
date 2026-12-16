import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { MembershipContent } from "./Membership";
import { HOME_FAQS, homeFaqJsonLd } from "../components/landing/HomeFaq";

// Preserve the homepage's original questions and links inside the membership accordion.
const resources = {
  "underwriting": "/use-cases/task/underwriting",
  "Claude": "/use-cases/tool/claude",
  "live AI workshops": "/Workshops",
  "property management": "/use-cases/ai-for-property-management-grok-bot-staff",
  "lease abstraction": "/use-cases/ai-lease-abstraction-claude-chatgpt-template",
  "7-day free trial": "/#pricing",
};
const resourcePattern = new RegExp("(" + Object.keys(resources).join("|") + ")", "g");
const additionalFaqs = HOME_FAQS.map(({ q, a }) => {
  const used = new Set();
  const answer = a.split(resourcePattern).map((part, i) => {
    if (!(i % 2) || used.has(part)) return part;
    used.add(part);
    return <a key={i} href={resources[part]} className="text-blue-700 underline underline-offset-2">{part}</a>;
  });
  return { q, a: answer };
});

export default function Home() {
  usePageMeta({
    title: "CRE AI Studio | Learn to Use AI for Commercial Real Estate",
    description: "AI training for commercial real estate pros. Weekly hands-on tutorials & templates, live Q&A, and community of hundreds of CRE pros. Start your 7-day free trial, cancel anytime.",
    path: "/",
    appendSiteName: false,
  });
  return (
    <>
      <style>{`
        @media (max-width: 374px) {
          #inside h2 .whitespace-nowrap { font-size: 7.6vw; }
          main .gap-5 > img.h-24 { width: 4.25rem; height: 4.25rem; }
        }
        @media (min-width: 768px) and (max-width: 910px) {
          nav > div { padding-inline: .5rem; }
          nav > div > div:first-child { gap: .625rem; white-space: nowrap; }
          nav > div > div:first-child a { padding-inline: .3rem; font-size: .8rem; }
          nav > div > div:first-child button { margin-left: .25rem; padding-inline: .5rem; font-size: .8rem; }
        }
      `}</style>
      <MembershipContent additionalFaqs={additionalFaqs} defaultCycle="annual" />
      <script type="application/ld+json" id="creaistudio-home-faqpage">{JSON.stringify(homeFaqJsonLd)}</script>
    </>
  );
}
