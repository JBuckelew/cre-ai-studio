import { usePageMeta } from "@/hooks/usePageMeta";
import { MembershipContent, Scribble } from "./Membership";

// Landing pages for the Studio trial Facebook ads, one per ad promise. Each opens with the same words as its ads.
// Everything below the opening is the membership page, and the button goes to the Circle checkout.
// Ad traffic only: kept out of search in Layout.jsx (NOINDEX_FOLLOW_PATHS), and not linked from the site.
export const AD_PAGES = {
  "/ai/where-to-start": {
    title: "Not sure where to start with AI?",
    headline: <>Not sure <Scribble>where to start</Scribble> with AI?</>,
    line: "Learn one real commercial real estate task at a time, step by step. You also get a 1:1 call with Topher and Jonathan when you join.",
  },
  "/ai/work-you-can-check": {
    title: "Get AI work you can check.",
    headline: <>Get AI work <Scribble>you can check.</Scribble></>,
    line: "Learn to give AI your own model and templates, so you know what it filled in and what to review.",
  },
  "/ai/stop-copying-pdfs": {
    title: "Stop copying numbers out of PDFs.",
    headline: <>Stop <Scribble>copying numbers</Scribble> out of PDFs.</>,
    line: "Install a skill that was built and tested on commercial real estate work, then run it on your next deal.",
  },
  "/ai/find-buyers": {
    title: "Find buyers and prospects with AI.",
    headline: <>Find <Scribble>buyers and prospects</Scribble> with AI.</>,
    line: "Learn how to use deep research and tested prompts to find who is buying properties like yours.",
  },
};

export default function AdLanding({ path }) {
  const page = AD_PAGES[path];
  usePageMeta({ title: page.title, description: page.line, path });
  return <MembershipContent hero={page} />;
}
