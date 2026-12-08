import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Quote,
  PlayCircle,
  Wand2,
  CalendarDays,
  PhoneCall,
  GraduationCap,
  ChevronDown,
  Video,
} from "lucide-react";
import { usePageMeta, setMeta } from "@/hooks/usePageMeta";
import MembershipPricing from "@/components/pricing/MembershipPricing";

// DRAFT community-first landing page (branch "membership-landing-draft").
// Structure follows Tom Ross's 12/8 sales page critique: hero, proof, pain points,
// membership as the answer, outcomes with nested features, testimonials spread out,
// one pricing box, FAQs, final CTA. Every CTA scrolls to the single pricing box.
// Checkout links live in src/lib/membershipPricing.js (swap there for Circle Paywalls).
// Copy source: Projects/Tom Coaching/community-revamp-2026-11/copy/membership-landing-page.md

const ASSET_BASE = "https://base44.app/api/apps/68a7d83d574299e5af5ccbd3/files/mp/public/68a7d83d574299e5af5ccbd3";
const IMAGES = {
  lessons: `${ASSET_BASE}/edc8cf77c_studio2-lessons.webp`,
  events: `${ASSET_BASE}/16c66b2c5_studio2-events.webp`,
  skills: `${ASSET_BASE}/a41abfd15_studio2-skills.webp`,
  daniel: "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3/63884ca7619f498f80f7b2331b4385ff_daniel-levison-creda.jpg",
  matt: "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3/b428412eb_1776045540808.png",
  sam: "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3/1a0d11481d4c44510dfe311abde11817_sam-harrell.png",
};

function goTo(id) {
  return (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

// Visible on the draft only. Marks anything that still needs a source or a decision.
function DraftNote({ children, dark = false }) {
  return (
    <div
      className={`rounded-xl border-2 border-dashed px-4 py-3 text-sm font-medium ${
        dark ? "border-yellow-400/60 bg-yellow-400/10 text-yellow-200" : "border-amber-400 bg-amber-50 text-amber-900"
      }`}
    >
      <span className="font-bold uppercase tracking-wider">Draft note: </span>
      {children}
    </div>
  );
}

function CtaButton({ children = "Start your free trial", className = "" }) {
  return (
    <a
      href="#pricing"
      onClick={goTo("pricing")}
      className={`group inline-flex items-center justify-center rounded-full bg-yellow-400 px-8 py-4 text-base sm:text-lg font-bold text-black shadow-lg shadow-yellow-400/20 transition-all hover:bg-yellow-300 ${className}`}
    >
      {children}
      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Avatar({ image, name }) {
  const initials = name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return image ? (
    <img src={image} alt={name} className="h-14 w-14 flex-none rounded-full border-2 border-blue-200 object-cover" />
  ) : (
    <div className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-lg font-bold text-white">
      {initials}
    </div>
  );
}

function TestimonialCard({ quote, name, role, image, tag, dark = false }) {
  return (
    <figure
      className={`rounded-2xl p-6 sm:p-7 ${
        dark ? "border border-white/10 bg-white/5 text-white" : "border border-slate-200 bg-white shadow-sm"
      }`}
    >
      <Quote className={`h-7 w-7 ${dark ? "text-yellow-400" : "text-blue-600"}`} aria-hidden="true" />
      <blockquote className={`mt-3 text-base sm:text-lg leading-relaxed ${dark ? "text-slate-100" : "text-slate-800"}`}>
        "{quote}"
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-4">
        <Avatar image={image} name={name} />
        <div>
          <p className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>{name}</p>
          <p className={`text-sm ${dark ? "text-slate-300" : "text-slate-500"}`}>{role}</p>
          {tag && <p className={`mt-0.5 text-xs font-semibold uppercase tracking-wider ${dark ? "text-yellow-300" : "text-blue-600"}`}>{tag}</p>}
        </div>
      </figcaption>
    </figure>
  );
}

// ---------- 1. Hero + proof (above the fold) ----------

const FEATURED = [
  { label: "Keynotes", items: ["CREDA Annual Conference", "RE/MAX Commercial Global Symposium", "CORFAC International Summit", "SVN International"] },
  { label: "Workshops", items: ["CREDA"] },
  { label: "Articles", items: ["CRE Daily"] },
  { label: "Podcasts", items: ["Multifamily Media", "Social Surge with Mo Regalado"] },
];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-24 h-[26rem] w-[26rem] rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute top-10 -right-32 h-[24rem] w-[24rem] rounded-full bg-purple-600/25 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-10 pb-8 sm:pt-14 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-widest text-blue-300"
            >
              For CRE brokers, investors, asset managers and operators
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] font-black leading-[1.08] tracking-tight"
            >
              Save time and win more deals in{" "}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-orange-300 bg-clip-text text-transparent">
                commercial real estate
              </span>{" "}
              with AI
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-300"
            >
              CRE AI Studio is the membership for commercial real estate professionals who want to save time, win more deals,
              execute work, and accomplish their goals with AI.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
            >
              <CtaButton />
              <p className="text-sm text-slate-400">
                Join 200+ CRE professionals. 7 days free, then $100/month.
                <br className="hidden sm:block" /> Cancel anytime.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="lg:col-span-5"
          >
            <TestimonialCard
              dark
              quote="Since joining the platform, I'm reclaiming hours every single week. What once took me hours to compile and format now gets done in a fraction of the time using the step-by-step workflows and automation templates CREai is providing."
              name="Daniel Levison"
              role="CEO, CRE Holdings USA"
              image={IMAGES.daniel}
              tag="Studio member"
            />
          </motion.div>
        </div>

        {/* Featured in: text wordmarks only, all verified */}
        <div className="mt-8 border-t border-white/10 pt-5">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            Where you've seen the founders
          </p>
          <div className="mt-3 flex flex-wrap items-baseline justify-center gap-x-8 gap-y-2">
            {FEATURED.map((group) => (
              <span key={group.label} className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{group.label}</span>
                {group.items.map((item, i) => (
                  <span key={item} className="text-sm sm:text-base font-bold text-white/90">
                    {item}
                    {i < group.items.length - 1 && <span className="ml-3 text-slate-600">/</span>}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- 2. Pain points ----------

const PAINS = [
  "You know AI is changing how CRE work gets done, and you feel behind.",
  "You use ChatGPT or Claude like a search engine and get generic answers back.",
  "New tools ship every week. You don't have time to test them all to find the ones worth using.",
  "Generic AI courses don't know what an OM, a rent roll or a BOV is.",
  "When you get stuck, there's no one in your corner who knows both AI and your business.",
];

function Pains() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-blue-600">Sound familiar?</p>
        <h2 className="mt-3 text-center text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
          AI is moving fast. Most CRE pros are figuring it out alone.
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {PAINS.map((p, i) => (
            <li
              key={p}
              className={`flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 ${i === PAINS.length - 1 ? "sm:col-span-2" : ""}`}
            >
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="pt-1 text-base sm:text-lg leading-snug text-slate-800">{p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------- 3. The membership as the answer ----------

function Answer() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">The fix</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            A membership built only for commercial real estate
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            CRE AI Studio is run by commercial real estate professionals who use these tools on real work. We teach what
            works, show you what doesn't, and help you apply it to your own deals.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Every lesson, skill and live session starts from a CRE task: screening OMs, cleaning rent rolls, underwriting,
            prospecting, reporting to owners and investors.
          </p>
          <a
            href="#outcomes"
            onClick={goTo("outcomes")}
            className="mt-6 inline-flex items-center font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            See what you get <ArrowRight className="ml-1 h-4 w-4" />
          </a>
        </div>
        <TestimonialCard
          quote="CRE Studio is the best resource I have found for real estate professionals who want to bring AI into their business. Topher and Jonathan show you live what works, where it works, and when it doesn't. No slop about automating your business overnight. Real use cases, real examples, in real time. There's so much garbage out there, and it is a breath of fresh air to learn from CRE professionals about what actually works."
          name="Zev Nagel"
          role="Qemach Capital; Former COO, Decron Properties"
          tag="Claude Cohort member"
        />
      </div>
    </section>
  );
}

// ---------- 4. Outcomes, each with its features and a matching testimonial ----------

function BookingVisual() {
  return (
    <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-6" aria-hidden="true">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex -space-x-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold text-white">JB</div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-amber-500 to-orange-600 text-sm font-bold text-white">TS</div>
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">CRE AI Studio</p>
        <p className="mt-1 text-xl font-bold text-slate-900">Member 1:1 Call</p>
        <p className="mt-2 text-sm text-slate-600">Bring the deal or workflow you're stuck on. You'll leave with a next step.</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["Week 1", "Q2", "Q3"].map((t, i) => (
            <span key={t} className={`rounded-lg border py-2 text-center text-xs font-semibold ${i === 0 ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 text-slate-700"}`}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CohortVisual() {
  return (
    <div className="relative flex aspect-video w-full flex-col justify-center overflow-hidden bg-slate-900 p-8 text-white" aria-hidden="true">
      <div className="absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-purple-600/40 blur-3xl" />
      <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-orange-500/30 blur-3xl" />
      <span className="relative w-fit rounded-md bg-orange-500/80 px-3 py-1 text-xs font-bold uppercase tracking-wider">Annual members</span>
      <p className="relative mt-4 text-3xl sm:text-4xl font-black leading-tight">Claude Cohort<br />January 2027</p>
      <p className="relative mt-3 text-slate-300">Live sessions, beginner to Claude for CRE teams</p>
    </div>
  );
}

const OUTCOMES = [
  {
    id: "confidence",
    icon: PlayCircle,
    eyebrow: "Outcome 1",
    title: "Get confident with the tools",
    body: "Go from typing questions into a chat box to running AI across your work. Learn one real CRE task at a time, with the tool that does it best.",
    features: [
      "Use-Case Tutorials: step-by-step videos organized by workflow and by role",
      "The Claude for CRE six-part course, on replay, from beginner to running Claude across your work",
      "New lessons added every week",
      "A Foundations course for new members",
    ],
    draft: "The Foundations course is built in staging only (12/8). Confirm launch timing before this goes live, or cut the line.",
    image: IMAGES.lessons,
    imageAlt: "A lesson post inside the CRE AI Studio community",
    testimonial: {
      quote: "I came into the cohort using Claude like a search engine. I left building custom reports that show my clients where their portfolios are leaking performance. Just as valuable is the network of CRE professionals I've met who are leaning into AI the same way. I'm glad to have a seat at the table!",
      name: "Tricia Walthorn",
      role: "Founder, OnwardCRE",
      tag: "Claude Cohort member",
    },
  },
  {
    id: "deals",
    icon: Wand2,
    eyebrow: "Outcome 2",
    title: "Put AI to work on your deals",
    body: "Skip the blank page. Install a skill or paste a prompt that was built and tested on CRE work, then run it on your next deal.",
    features: [
      "The Resource Library: ready-to-run Claude skills for rent roll and T12 analysis, variance reviews, investor reports, due diligence checklists and more",
      "Tested prompts for underwriting, leasing, marketing, asset management and legal review that work in ChatGPT, Claude and Gemini",
      "Guides and short videos for the tools CRE teams actually use",
    ],
    image: IMAGES.skills,
    imageAlt: "A Claude skill in the CRE AI Studio Resource Library",
    testimonial: {
      quote: "I ran your Prospecting Pipeline Claude skill against one I built myself. Yours was much better!",
      name: "Sam Harrell",
      role: "Industrial Broker",
      image: IMAGES.sam,
      tag: "Studio member",
    },
  },
  {
    id: "current",
    icon: CalendarDays,
    eyebrow: "Outcome 3",
    title: "Stay current without doing it alone",
    body: "We test the new tools so you don't have to, then show you what's worth your time. Bring your questions to a live session or post them any day.",
    features: [
      "Three live sessions every month: AI Basics Office Hours, the Claude Update Call and a Live Q&A",
      "Guest sessions with practitioners, like Blake Haggett on AI assistants for brokers, Tristen Palori on building your first CRE app and Mo Regalado on getting found in AI search",
      "Ask Questions, where the founders answer within 24 hours",
    ],
    image: IMAGES.events,
    imageAlt: "A live event page inside CRE AI Studio",
    testimonial: {
      quote: "CRE AI Studio is great for people in the CRE space of all different levels. It has tutorials, skills, and even a community board. One of the biggest wins for me personally is that they are testing several different platforms for use cases, which saves me a lot of time when I am considering my tech stack. I would highly recommend.",
      name: "Milo Spector",
      role: "Studio member",
      draft: "Milo's quote is from Topher's 11/27 note to self and may be a summary of his video. Confirm the wording against the video, and add his headshot (graphics/mockup-assets/milo-spector.jpg).",
    },
  },
  {
    id: "business",
    icon: PhoneCall,
    eyebrow: "Outcome 4",
    title: "Map AI to your own business",
    body: "General lessons only go so far. Get time with the founders to work out where AI fits your role, your team and your deals.",
    features: [
      "A complimentary 1:1 call with Jonathan and Topher when you join",
      "Then book a 1:1 call every quarter to keep building",
      "Bring the deal or workflow you're stuck on. You'll leave with a next step.",
    ],
    visual: "booking",
    testimonial: {
      quote: "I've been building my own brokerage, and I owe them a ton of credit for the guidance they've provided.",
      name: "Matt Cooper, CCIM",
      role: "Principal Broker, Stride Commercial",
      image: IMAGES.matt,
      tag: "Studio member",
      video: true,
    },
  },
  {
    id: "cohort",
    icon: GraduationCap,
    eyebrow: "Annual members",
    title: "Go deeper with the Claude Cohort",
    body: "Annual members get a seat in the January 2027 Claude Cohort, a $599 value, included free.",
    features: [
      "Three live 90-minute sessions starting January 14, 2027",
      "From beginner to Claude for CRE teams",
      "Build your own skills for the work you do every week",
    ],
    visual: "cohort",
    testimonial: {
      quote: "The cohort completely changed how we run our acquisitions business among many other parts of our business. With Cohort's direction, we've built our own Claude skills for scoring sites, screening deals, sourcing off-market properties and drafting LOIs, so work that used to take me days of grinding now comes back in a fraction of the time and in our format. They break it down into easy to follow and replicate steps that were very approachable. I'd recommend it to any CRE operator who wants to actually use AI instead of just reading about it.",
      name: "Mark Robinson, CCIM",
      role: "Principal, PrimeSite",
      tag: "Claude Cohort member",
      draft: "Add Mark's headshot (permission given 12/3; graphics/mockup-assets/mark-robinson-clean.png).",
    },
  },
];

function OutcomeBlock({ o }) {
  const Icon = o.icon;
  return (
    <div id={o.id} className="scroll-mt-24 py-12 lg:py-16 border-t border-slate-200 first:border-t-0">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Image left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-blue-900/10"
        >
          {o.visual === "booking" ? (
            <BookingVisual />
          ) : o.visual === "cohort" ? (
            <CohortVisual />
          ) : (
            <img src={o.image} alt={o.imageAlt} loading="lazy" className="aspect-video w-full object-cover object-top" />
          )}
        </motion.div>

        {/* Outcome, features, matching testimonial */}
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Icon className="h-5 w-5" />
            </span>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">{o.eyebrow}</p>
          </div>
          <h3 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">{o.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">{o.body}</p>
          <ul className="mt-5 space-y-3">
            {o.features.map((f) => (
              <li key={f} className="flex gap-3 text-slate-800">
                <Check className="mt-0.5 h-5 w-5 flex-none text-green-600" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          {o.draft && <div className="mt-4"><DraftNote>{o.draft}</DraftNote></div>}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-14">
        <div className={o.testimonial.video ? "" : "hidden lg:block"}>
          {o.testimonial.video && (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-6 text-center text-amber-900">
              <Video className="h-8 w-8" />
              <p className="text-sm font-semibold">
                Draft note: Matt Cooper's member video embeds here (45 s, on-screen text, no voice; file
                matt-cooper-testimonial.mp4). The current cut says "three founders". Re-cut before it goes live.
              </p>
            </div>
          )}
        </div>
        <div>
          <TestimonialCard {...o.testimonial} />
          {o.testimonial.draft && <div className="mt-3"><DraftNote>{o.testimonial.draft}</DraftNote></div>}
        </div>
      </div>
    </div>
  );
}

function Outcomes() {
  return (
    <section id="outcomes" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">What you get</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Four outcomes. Everything inside is built to get you there.
          </h2>
        </div>
        <div className="mt-8">
          {OUTCOMES.slice(0, 2).map((o) => <OutcomeBlock key={o.id} o={o} />)}

          {/* Case study slot, per Tom: standalone stories spread down the page, no carousel */}
          <div className="my-6">
            <DraftNote>
              Case study slot. Sean's video testimonial was not found (mailboxes, Drive, local). When a case study is
              recorded with Tom's format (where they started, what they learned, the breakthrough, where they are now),
              it goes here as a full-width video plus a short written story.
            </DraftNote>
          </div>

          {OUTCOMES.slice(2).map((o) => <OutcomeBlock key={o.id} o={o} />)}
        </div>
        <div className="mt-10 text-center">
          <CtaButton />
        </div>
      </div>
    </section>
  );
}

// ---------- Proof band before pricing ----------

function ProofBand() {
  return (
    <section className="bg-slate-900 py-16 lg:py-20 text-white">
      <div className="mx-auto max-w-4xl px-6">
        <TestimonialCard
          dark
          quote="The results speak for themselves. A junior team member left earlier this year, yet my team's output, including my own, has only increased."
          name="Jack Holuba"
          role="Private Family Office CRE Platform Executive"
          tag="Claude Cohort member"
        />
      </div>
    </section>
  );
}

// ---------- 6. FAQs ----------

const FAQS = [
  {
    q: "Who is CRE AI Studio for?",
    a: "Commercial real estate professionals who want to use AI on their actual work: brokers, investors, asset managers, developers, analysts and operators. If you want training for a whole team, see our corporate AI training.",
    link: { href: "/training", label: "See corporate AI training" },
  },
  {
    q: "I'm new to AI. Will I be lost?",
    a: "No. Start with the beginner lessons and the Claude course replays, book your complimentary 1:1 call, and bring questions to the monthly AI Basics Office Hours.",
  },
  {
    q: "I already use AI every day. Is this worth it?",
    a: "Yes. New skills and lessons land every week, the monthly Claude Update Call covers what changed, and guest sessions go deep on specific tools and builds.",
  },
  {
    q: "Which AI tools do you cover?",
    a: "Claude, ChatGPT, Gemini and Microsoft Copilot, plus automation tools like Zapier, Make and n8n. We show which tool fits which job.",
  },
  {
    q: "How does the free trial work?",
    a: "Your first 7 days are free. After that it's $100 a month, or $960 a year on the annual plan. Cancel anytime.",
  },
  {
    q: "Monthly or annual?",
    a: "Annual is $960 a year, 20% less than paying monthly, and it includes a seat in the January 2027 Claude Cohort. Monthly is $100 a month.",
  },
  {
    q: "How do the 1:1 calls work?",
    a: "Every new member gets a complimentary 1:1 call with Jonathan and Topher. After that you can book one call every quarter from inside the community.",
  },
];

function Faqs() {
  return (
    <section id="faq" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl md:text-4xl font-black tracking-tight text-slate-900">Questions</h2>
        <div className="mt-10 space-y-4">
          {FAQS.map((item) => (
            <details key={item.q} className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown aria-hidden="true" className="mt-1 h-5 w-5 flex-shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">
                {item.a}{" "}
                {item.link && (
                  <a href={item.link.href} className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
                    {item.link.label}
                  </a>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- 7. Final CTA (no dead end) ----------

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-20 lg:py-28 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-32 left-1/4 h-[24rem] w-[24rem] rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute -top-24 right-1/4 h-[20rem] w-[20rem] rounded-full bg-purple-600/25 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
          Put AI to work in your CRE business this week
        </h2>
        <p className="mt-5 text-lg text-slate-300">7 days free. Then $100/month or $960/year. Cancel anytime.</p>
        <CtaButton className="mt-8 px-10 py-5 text-lg sm:text-xl" />
      </div>
    </section>
  );
}

export default function Membership() {
  usePageMeta({
    title: "CRE AI Studio Membership | AI for Commercial Real Estate Professionals",
    description:
      "The membership for commercial real estate professionals who want to save time, win more deals, execute work, and accomplish their goals with AI. Start a 7-day free trial.",
    path: "/membership",
    appendSiteName: false,
  });

  // Draft: keep out of search until it ships.
  useEffect(() => {
    setMeta("robots", "noindex, nofollow");
    return () => document.head.querySelector('meta[name="robots"]')?.remove();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-amber-400 px-4 py-2 text-center text-sm font-bold text-black">
        DRAFT: community-first landing page for review. Not live. Yellow boxes mark items that still need a source or a decision.
      </div>
      <Hero />
      <Pains />
      <Answer />
      <Outcomes />
      <ProofBand />
      <div className="bg-slate-50 py-16 lg:py-24">
        <MembershipPricing id="pricing" />
      </div>
      <Faqs />
      <FinalCta />
    </div>
  );
}
