import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import MembershipPricing, { withUtm } from "@/components/pricing/MembershipPricing";
import { CIRCLE_CHECKOUT } from "@/lib/membershipPricing";
import { trackBeginCheckout } from "@/lib/visitorTracking";
import { FAQS, Faqs, Features, GlowBackdrop, ProofRow, Scribble, StandoutQuote } from "./Membership";

// Landing pages for the Studio trial Facebook ads: one page per ad, opening with the ad's own words.
// Layout follows the landing page playbook from Graphed's Ad Spy (12/30/2026, 15 competitor pages):
// demo at the top, what you get, member results, price, FAQ, and one button that goes to checkout.
// Kept out of search in Layout.jsx (NOINDEX_FOLLOW_PATHS), logo-only header, not linked from the site.
const V = "https://media.base44.com/videos/public/68a7d83d574299e5af5ccbd3";
const DEMOS = {
  lesson: { src: `${V}/b58f6c0b418d9c55d47bb567aef7c9f3_deep-research-lesson.mp4`, caption: "From a Studio lesson: Claude builds a weekly deal report for one market." },
  check: { src: `${V}/06fd78aa93837a1d72df7c6ab93b8d58_critic-loop-demo.mp4`, caption: "A Studio skill checks a sample broker opinion of value, then fixes it." },
  documents: { src: `${V}/5f6b467d16e5cd187e3bba0b02b43efc_graphed-dd-demo.mp4`, poster: "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3/d203c6b0ea4ecc739a2fd0acae3b1cb5_graphed-dd-demo-poster.jpg", caption: "A Studio skill reads a sample deal folder and fills in a due diligence checklist." },
};

export const AD_PAGES = {
  "/ai/where-to-start": {
    title: "Which AI task do you learn first?",
    headline: <>Which AI task do you <Scribble>learn first?</Scribble></>,
    line: "Step-by-step lessons for commercial real estate, one task at a time.",
    demo: DEMOS.lesson,
  },
  "/ai/plain-english": {
    title: "AI lessons in plain English",
    headline: <>AI lessons in <Scribble>plain English</Scribble></>,
    line: "Made for commercial real estate pros. No coding needed.",
    demo: DEMOS.lesson,
  },
  "/ai/work-you-can-check": {
    title: "Count the time you spend fixing it",
    headline: <>Count the time you <Scribble>spend fixing it</Scribble></>,
    line: "Learn to build the check into your AI work, for commercial real estate.",
    demo: DEMOS.check,
  },
  "/ai/lease-fields": {
    title: "Stop hunting for every lease field",
    headline: <>Stop hunting for <Scribble>every lease field</Scribble></>,
    line: "Learn to turn long leases into a first draft you can check.",
    demo: DEMOS.documents,
  },
  "/ai/data-entry": {
    title: "How much of your week is data entry?",
    headline: <>How much of your week is <Scribble>data entry?</Scribble></>,
    line: "Get ready-to-run AI skills for rent rolls, T12s and investor reports.",
    demo: DEMOS.documents,
  },
};

// The Cohort starts January 14, before these ads run, so its annual perk and FAQ stay off these pages.
const AD_FAQS = FAQS.filter((f) => f.q !== "Monthly or annual?");

function TrialButton() {
  return (
    <a
      href={CIRCLE_CHECKOUT.monthly}
      data-trial-button
      onClick={(e) => {
        trackBeginCheckout("monthly");
        e.currentTarget.href = withUtm(CIRCLE_CHECKOUT.monthly);
      }}
      className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-amber-500 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:opacity-90 sm:px-10 sm:text-xl"
    >
      Start free for 7 days
      <ArrowRight className="ml-2 h-5 w-5 flex-none transition-transform group-hover:translate-x-1" />
    </a>
  );
}

export default function AdLanding({ path }) {
  const page = AD_PAGES[path];
  const reduceMotion = useReducedMotion();
  usePageMeta({ title: page.title, description: page.line, path });

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden rounded-b-[2.5rem] bg-slate-950 pb-14 text-white lg:rounded-b-[4rem] lg:pb-20">
        <GlowBackdrop reduceMotion={reduceMotion} />
        <div className="relative z-10 mx-auto max-w-5xl px-5 pt-10 text-center sm:px-6 lg:pt-14">
          <h1 className="mx-auto max-w-4xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{page.headline}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">{page.line}</p>
          <div className="mt-7 flex flex-col items-center gap-3">
            <TrialButton />
            <p className="text-sm text-slate-400">Then $100 a month. Cancel anytime.</p>
          </div>
          <figure className="mx-auto mt-10 max-w-4xl">
            <video
              src={page.demo.src}
              poster={page.demo.poster}
              autoPlay={!reduceMotion}
              muted
              loop
              controls
              playsInline
              preload="metadata"
              className="w-full rounded-2xl bg-black shadow-2xl shadow-black/50 ring-1 ring-white/10 sm:rounded-3xl"
            />
            <figcaption className="mt-3 text-sm text-slate-400">{page.demo.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-white pt-14 lg:pt-20">
        <h2 className="px-6 text-center text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">What you get as a member</h2>
        <Features />
      </section>

      <section className="bg-white pt-14 lg:pt-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">What members say</h2>
          <div className="mt-4 rounded-[2rem] bg-slate-950 px-4 pb-8 pt-1 text-white sm:px-8">
            <StandoutQuote />
          </div>
        </div>
        <ProofRow />
      </section>

      <MembershipPricing id="pricing" checkout={CIRCLE_CHECKOUT} defaultCycle="monthly" showAnnualPerk={false} />
      <Faqs faqs={AD_FAQS} />
      <div className="px-6 pb-20 text-center">
        <TrialButton />
        <p className="mt-3 text-sm text-slate-500">Then $100 a month. Cancel anytime.</p>
      </div>
    </div>
  );
}
