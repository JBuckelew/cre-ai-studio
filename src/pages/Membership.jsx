import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Star,
  Wand2,
  CalendarDays,
  PhoneCall,
  GraduationCap,
  MessageCircle,
  Users,
  Plus,
  Minus,
  Play,
  Presentation,
  Compass,
} from "lucide-react";
import { usePageMeta, setMeta } from "@/hooks/usePageMeta";
import MembershipPricing from "@/components/pricing/MembershipPricing";
import { CIRCLE_CHECKOUT } from "@/lib/membershipPricing";

// Community-first landing page. Live link-only since 12/9 (noindex). Round 4 on branch "membership-landing-draft-2" (12/12):
// Circle Paywalls checkout, flowing carousel replaced by one standout testimonial under the hero plus testimonials
// spread through the page (Tom: "don't stick them all in a carousel"), outcome rows image-left with a matching testimonial.
// Earlier notes (round 3, branch "membership-landing-draft"):
// Round 3 (12/9): laid out on Tom Ross's learn.community page, section for section:
// full-width dark hero (no box) -> "Featured in" (3 logos) -> flowing photo testimonial carousel -> member video
// -> 6 feature cards -> pain story (text) -> "An AI community built for CRE" + everything inside -> one big quote
// -> Is this for you? -> founders with background bullets -> testimonial wall -> ONE pricing box -> FAQs -> final CTA.
// Every CTA scrolls to #pricing. Headshots in public/people/ are one framing (face-detected, side = 1.75x face height).
// Sources: Projects/Tom Coaching/community-revamp-2026-11/ and Projects/CRE AI Studio General/testimonials.md

const MEDIA = "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3";
const SHOTS = {
  tutorials: `${MEDIA}/47e7094e3bbfa8e89612129cb1eaf020_studio-landing-outcome-1-tutorials.webp`,
  skills: `${MEDIA}/ea2e8ffe80211d53f0af504100accbf6_studio-landing-outcome-2-skills.webp`,
  live: `${MEDIA}/f4837d49cde9ac11f8b1a3b05ce2ac7e_studio-landing-outcome-3-live.webp`,
  calls: `${MEDIA}/9998b778f7a991e4f95c56d61702c797_studio-landing-outcome-4-calls.webp`,
  cohort: `${MEDIA}/c1f527fb51d5d6519a2059b4f8ac12fa_studio-landing-cohort-claude-course.webp`,
};
const VIDEO = {
  src: "https://media.base44.com/videos/public/68a7d83d574299e5af5ccbd3/0f140a262c482fc90d677f7ccf994e66_studio-member-testimonials-v6.mp4",
  poster: `${MEDIA}/aa3db1f153e472e750ea5f147c018412_studio-member-testimonials-v6-poster.jpg`,
};
const P = (n) => `/people/${n}.jpg`;
const LOGOS = [
  { name: "CREDA", src: `${MEDIA}/5ea5b3647062ae796297d4cc6598bce2_logo-creda-white.png`, h: "h-8 sm:h-10" },
  { name: "CRE Daily", src: "/logos/credaily-white.svg", h: "h-8 sm:h-10" },
  { name: "Multifamily Media Network", src: "/logos/mmn-white.svg", h: "h-8 sm:h-10" },
];

// Keep plan, price and checkout in view when the sticky navigation takes up much of the screen.
function showPricing(behavior = "auto") {
  const section = document.getElementById("pricing");
  if (!section) return;
  const header = (document.querySelector("nav")?.offsetHeight || 0) + 12;
  const checkout = section.querySelector("a[data-checkout]");
  const top = section.getBoundingClientRect().top;
  const bottom = checkout ? checkout.getBoundingClientRect().bottom : top;
  const delta = Math.max(top - header, bottom + 40 - window.innerHeight);
  window.scrollBy({ top: delta, behavior });
}

function startTrial(event) {
  event.preventDefault();
  const pricing = document.getElementById("pricing");
  const monthly = Array.from(pricing?.querySelectorAll('[role="tab"]') || []).find(tab => tab.textContent.trim() === "Monthly");
  if (monthly?.getAttribute("aria-selected") === "false") monthly.click();
  requestAnimationFrame(() => showPricing(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"));
}

// Draft notes mark anything that still needs Topher. Hidden by default, so the link-only page never shows them;
// add ?draft=1 to the URL to see them.
const SHOW_DRAFT_NOTES = typeof window !== "undefined" && !["creaistudio.com", "www.creaistudio.com"].includes(window.location.hostname) && new URLSearchParams(window.location.search).has("draft");
function DraftNote({ children, dark = false }) {
  if (!SHOW_DRAFT_NOTES) return null;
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

function CtaButton({ children = "Start your 7-day free trial", size = "md", className = "" }) {
  const sizes = { md: "px-8 py-4 text-base sm:text-lg", lg: "px-10 py-5 text-lg sm:text-xl" };
  return (
    <a
      href="#pricing"
      onClick={startTrial}
      className={`group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-amber-500 font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:opacity-90 hover:shadow-xl ${sizes[size]} ${className}`}
    >
      {children}
      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Eyebrow({ children, dark = false, className = "" }) {
  return (
    <p className={`text-sm font-bold uppercase tracking-widest ${dark ? "text-blue-300" : "text-blue-600"} ${className}`}>
      {children}
    </p>
  );
}

// Hand-drawn underline under one phrase of a headline, as on Tom's page.
function Scribble({ children, color = "#f59e0b" }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg aria-hidden="true" viewBox="0 0 200 24" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3.5 w-full sm:h-4">
        <path d="M4 16 C 40 6, 90 4, 130 9 S 185 14, 196 7" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
        <path d="M18 20 C 70 13, 120 13, 170 16" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </svg>
    </span>
  );
}

function Stars({ className = "" }) {
  return (
    <div className={`flex gap-0.5 ${className}`} aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function GlowBackdrop({ reduceMotion }) {
  const orbs = [
    { className: "-top-32 -left-24 h-[26rem] w-[26rem] bg-blue-600/30", x: [0, 70, -20, 0], y: [0, 40, -30, 0], duration: 22 },
    { className: "top-10 -right-32 h-[24rem] w-[24rem] bg-purple-600/25", x: [0, -60, 30, 0], y: [0, 50, -20, 0], duration: 26 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${o.className}`}
          animate={reduceMotion ? undefined : { x: o.x, y: o.y }}
          transition={{ duration: o.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

const fade = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

// ---------- Testimonials (verbatim from testimonials.md and the homepage; `pull` is the bold line) ----------
// Round 4: no carousel. One standout quote under the hero, three proof cards after the video, one matching
// testimonial per outcome row, one big quote, and the wall before pricing.

// Standout testimonial under the hero.
const STANDOUT = {
  quote:
    "We've built our own Claude skills for scoring sites, screening deals, sourcing off-market properties and drafting LOIs, so work that used to take me days of grinding now comes back in a fraction of the time and in our format. They break it down into easy to follow and replicate steps that were very approachable. I'd recommend it to any CRE operator who wants to actually use AI instead of just reading about it.",
  name: "Mark Robinson, CCIM",
  role: "Principal, PrimeSite",
  image: P("mark"),
};

function StandoutQuote() {
  return (
    <figure className="mx-auto mt-8 flex max-w-3xl items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-4 text-left sm:gap-5 sm:p-5">
      <img src={STANDOUT.image} alt={STANDOUT.name} className="h-16 w-16 flex-none rounded-2xl object-cover sm:h-20 sm:w-20" />
      <div className="min-w-0">
        <Stars />
        <blockquote className="mt-2 text-sm font-semibold leading-snug text-white sm:text-base">"{STANDOUT.quote}"</blockquote>
        <figcaption className="mt-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-white">{STANDOUT.name}</span>
          <span className="text-slate-400"> · {STANDOUT.role}</span>
        </figcaption>
      </div>
    </figure>
  );
}

// Proof row after the member video.
const PROOF = [
  {
    pull: "This group is VASTLY underpriced for the value you are all bringing.",
    rest: "I have spent thousands of dollars on AI classes over the past three years.",
    name: "Ben Nolte",
    role: "Senior Advisor, NAI SunVista",
    image: P("ben"),
  },
  {
    pull: "The monthly cost is an absolute no-brainer for anyone trying to improve.",
    rest: "That could be as an individual or a company, crazy value.",
    name: "Matt Cooper, CCIM",
    role: "Principal Broker, Stride Commercial",
    image: P("matt"),
  },
  {
    pull: "They're the ones to learn from.",
    rest: "CRE AI Studio is on the cutting edge of teaching CRE groups how to actually save time with AI in their business, not just talk about it.",
    name: "Blake Haggett, CCIM",
    role: "Founder & Managing Broker, KZB Commercial Real Estate",
    image: P("blake"),
  },
];

function ProofRow() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {PROOF.map((t, i) => (
          <motion.figure
            key={t.name}
            {...fade}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <Stars />
            <blockquote className="mt-3">
              <p className="text-lg font-bold leading-snug text-slate-900">"{t.pull}</p>
              <p className="mt-2 leading-relaxed text-slate-600">{t.rest}"</p>
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-3 pt-5">
              <img src={t.image} alt={t.name} loading="lazy" className="h-12 w-12 flex-none rounded-xl object-cover" />
              <span className="text-sm">
                <span className="block font-bold text-slate-900">{t.name}</span>
                <span className="block text-slate-500">{t.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

const STRIP = ["daniel", "matt", "sarra", "mark", "lauren", "zev", "jack"].map(P);

function MemberVideo() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const play = () => {
    setStarted(true);
    ref.current?.play();
  };
  return (
    <div className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-black shadow-2xl shadow-black/50 ring-1 ring-white/10">
        <video
          ref={ref}
          src={VIDEO.src}
          poster={VIDEO.poster}
          controls={started}
          playsInline
          preload="metadata"
          onPlay={() => setStarted(true)}
          className="aspect-video w-full"
        >
          Your browser does not play this video.
        </video>
        {!started && (
          <button
            type="button"
            onClick={play}
            aria-label="Play the member video"
            className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
          >
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-2xl transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
              <Play className="ml-1 h-8 w-8 fill-blue-600 text-blue-600 sm:h-10 sm:w-10" />
            </span>
          </button>
        )}
      </div>
      <div className="mx-auto -mt-6 flex w-fit items-center gap-3 rounded-full bg-slate-900/95 py-2 pl-2 pr-5 shadow-xl ring-1 ring-white/10 backdrop-blur">
        <div className="flex -space-x-2.5">
          {STRIP.map((src) => (
            <img key={src} src={src} alt="" className="h-9 w-9 rounded-full border-2 border-slate-900 object-cover" />
          ))}
        </div>
        <p className="text-sm leading-tight text-slate-200">
          <span className="font-bold text-white">Hundreds of CRE pros</span>
          <span className="hidden sm:inline"> putting AI to work in their business</span>
        </p>
      </div>
      <div className="mt-6">
        <DraftNote dark>
          Member video v6 (40 s, Matt, Shawn, Milo) holds this spot. Matt says "give me a shout" in it: confirm he is fine with
          that on a public page, or re-cut. His 45 s solo cut is on-screen text only and says "three founders"; re-cut before using it.
        </DraftNote>
      </div>
    </div>
  );
}

// ---------- 1a. Firm panel under the hero CTA (12/15): team training + consulting, visible but second to the trial ----------

function FirmPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.38 }}
      className="mx-auto mt-5 max-w-3xl rounded-3xl border border-white/15 bg-white/[0.06] p-3.5 text-left shadow-[0_20px_60px_-30px_rgba(59,130,246,0.6)] backdrop-blur-md sm:mt-8 sm:px-5 sm:pb-5 sm:pt-[18px]"
    >
      <div>
        <h2 className="text-center text-[11px] font-bold uppercase leading-4 tracking-[0.12em] text-amber-300 sm:text-xs sm:tracking-[0.2em]">
          For commercial real estate firms
        </h2>
        <div className="mt-3 grid gap-2.5 sm:mt-3.5 sm:grid-cols-2 sm:gap-3">
          {FIRM_PATHS.map(({ title, panelTitle, icon: Icon, panelDetail, href }) => (
            <a
              key={title}
              href={href}
              className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-3 py-3 md:gap-3.5 md:px-4 md:py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 hover:bg-white/15"
            >
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-blue-500/25 min-[370px]:h-[42px] min-[370px]:w-[42px] text-blue-200 ring-1 ring-inset ring-blue-300/30 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-base font-bold text-white md:text-[17px]">
                  {panelTitle ?? title}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-0.5 block text-pretty text-sm leading-snug text-slate-300 sm:text-balance">{panelDetail}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ---------- 1. Hero band: full width, no box. Headline, one line, one CTA, Featured in, carousel, video ----------

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative overflow-hidden rounded-b-[2.5rem] bg-slate-950 pb-20 text-white lg:rounded-b-[4rem] lg:pb-28">
      <GlowBackdrop reduceMotion={reduceMotion} />
      <div className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 pt-12 text-center sm:pt-14 lg:pt-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300 sm:text-sm"
          >
            For CRE brokers, investors, asset managers and operators
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-4 max-w-5xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            Save time and <Scribble>win more deals</Scribble> with AI for commercial real estate
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl"
          >
            CRE AI Studio is the community for commercial real estate professionals who want to save time, win more deals,
            execute work, and accomplish their goals with AI.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 flex flex-col items-center gap-3"
          >
            <CtaButton size="lg" />
            <p className="text-sm text-slate-400">Join hundreds of CRE professionals. 7 days free, then $100/month. Cancel anytime.</p>
          </motion.div>

          <FirmPanel />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mx-auto mt-8"
          >
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-slate-500">Featured in</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-14">
              {LOGOS.map((l) => (
                <img key={l.name} src={l.src} alt={l.name} title={l.name} className={`${l.h} w-auto opacity-75`} />
              ))}
            </div>
            <StandoutQuote />
          </motion.div>
        </div>

        <MemberVideo />
      </div>
    </section>
  );
}

// ---------- 2. Feature cards (what you get) ----------

const FEATURES = [
  { icon: GraduationCap, title: "Use-Case Tutorials", body: "Step-by-step video lessons built around real CRE tasks. New lessons every week." },
  { icon: Wand2, title: "Ready-to-use AI skills", body: "Skills for rent roll and T12 analysis, variance reviews, investor reports and due diligence checklists." },
  { icon: CalendarDays, title: "Three live sessions a month", body: "AI Basics Office Hours, the Claude Update Call and a Live Q&A." },
  { icon: PhoneCall, title: "1:1 calls with the founders", body: "A complimentary 1:1 with Jonathan and Topher when you join, then one every quarter." },
  { icon: MessageCircle, title: "Answers within 24 hours", body: "Post a question in Ask Questions and the founders answer within 24 hours." },
  { icon: Users, title: "A community of CRE pros", body: "Hundreds of CRE pros putting AI to work and sharing what works." },
];

// Round 4: sits inside "An AI community built for CRE" (the membership as the answer), right before the outcome rows.
function Features() {
  return (
    <div className="mt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              {...fade}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className="flex items-start gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
            >
              <div className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-md shadow-blue-500/30">
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-600">{body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- 3. The problem, told as a story (text only, as on Tom's page) ----------

function Pain() {
  return (
    <section className="bg-slate-50 py-16 lg:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <motion.h2 {...fade} className="text-center text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Figuring out AI on your own is <Scribble>harder</Scribble> than it looks
        </motion.h2>
        <motion.div {...fade} className="mt-12 space-y-6 text-lg leading-relaxed text-slate-700 sm:text-xl">
          <p>
            You know <strong className="text-slate-900">AI is changing how CRE work gets done</strong>, and you feel behind.
          </p>
          <p>
            You use ChatGPT or Claude like a search engine and <strong className="text-slate-900">get generic answers back</strong>.
            New tools ship every week, and you don't have time to test them all to find the ones worth using.
          </p>
          <p>
            Generic AI courses <strong className="text-slate-900">don't know what an OM, a rent roll or a BOV is</strong>. And when you
            get stuck, <strong className="text-slate-900">there's no one in your corner</strong> who knows both AI and your business.
          </p>
          <p className="text-xl font-bold text-slate-900 sm:text-2xl">That's why we built CRE AI Studio.</p>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- 4. An AI community built for CRE: everything you get inside ----------

function StoryCard({ quote, name, role, image }) {
  return (
    <figure className="flex flex-col gap-5 rounded-3xl border border-blue-100 bg-white p-5 sm:flex-row sm:p-6">
      {image ? (
        <img src={image} alt={name} loading="lazy" className="h-24 w-24 flex-none rounded-2xl object-cover sm:h-28 sm:w-28" />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-24 w-24 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-3xl font-black text-white sm:h-28 sm:w-28"
        >
          {name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
        </div>
      )}
      <div className="flex flex-col">
        <Stars />
        <blockquote className="mt-3 text-base leading-relaxed text-slate-800 sm:text-[1.05rem]">"{quote}"</blockquote>
        <figcaption className="mt-auto pt-4">
          <p className="font-bold text-slate-900">{name}</p>
          <p className="text-sm text-slate-500">{role}</p>
        </figcaption>
      </div>
    </figure>
  );
}

const INSIDE = [
  {
    title: "Get confident with the tools",
    body: "Go from typing questions into a chat box to running AI across your work. Learn one real CRE task at a time, with the tool that does it best.",
    features: [
      "Use-Case Tutorials: step-by-step videos organized by workflow and by role",
      "The Claude for CRE six-part course, on replay, from beginner to running Claude across your work",
      "New lessons added every week",
    ],
    draft: "Foundations course line cut for the link-only launch (built in staging only, 12/8). Confirm launch timing, then add it back or leave it out.",
    image: SHOTS.tutorials,
    alt: "The Use-Case Tutorials space inside CRE AI Studio, with tabs by workflow",
    testimonial: {
      quote:
        "I came into the cohort using Claude like a search engine. I left building custom reports that show my clients where their portfolios are leaking performance. Just as valuable is the network of CRE professionals I've met who are leaning into AI the same way. I'm glad to have a seat at the table!",
      name: "Tricia Walthorn",
      role: "Founder, OnwardCRE",
    },
  },
  {
    title: "Put AI to work on your deals",
    body: "Skip the blank page. Install a skill or paste a prompt that was built and tested on CRE work, then run it on your next deal.",
    features: [
      "The Resource Library: ready-to-run Claude skills for rent roll and T12 analysis, variance reviews, investor reports, due diligence checklists and more",
      "Tested prompts for underwriting, leasing, marketing, asset management and legal review that work in ChatGPT, Claude and Gemini",
      "Guides and short videos for the tools CRE teams actually use",
    ],
    image: SHOTS.skills,
    alt: "Claude skills in the CRE AI Studio Resource Library",
    testimonial: {
      quote: "I ran your Prospecting Pipeline Claude skill against one I built myself. Yours was much better!",
      name: "Sam Harrell",
      role: "Industrial Broker",
      image: P("sam"),
    },
    caseStudySlot: true,
  },
  {
    title: "Stay current without doing it alone",
    body: "We test the new tools so you don't have to, then show you what's worth your time. Bring your questions to a live session or post them any day.",
    features: [
      "Three live sessions every month: AI Basics Office Hours, the Claude Update Call and a Live Q&A",
      "Guest sessions with practitioners, like Blake Haggett on AI assistants for brokers, Tristen Palori on building your first CRE app and Mo Regalado on getting found in AI search",
      "Ask Questions, where the founders answer within 24 hours",
    ],
    image: SHOTS.live,
    alt: "The Live Events calendar inside CRE AI Studio",
    testimonial: {
      quote:
        "CRE AI Studio is great for people in the CRE space of all different levels. It has tutorials, skills, and even a community board. One of the biggest wins for me personally is that they are testing several different platforms for use cases, which saves me a lot of time when I am considering my tech stack. I would highly recommend.",
      name: "Milo Spector",
      role: "Pathway Capital Group",
      image: P("milo"),
    },
  },
  {
    title: "Map AI to your own business with Topher and Jonathan",
    body: "General lessons only go so far. Get time with the founders to work out where AI fits your role, your team and your deals.",
    features: [
      "A complimentary 1:1 call with Jonathan and Topher when you join",
      "Then book a 1:1 call every quarter to keep building",
      "Bring the deal or workflow you're stuck on. You'll leave with a next step.",
    ],
    image: SHOTS.calls,
    alt: "The Book a 1:1 Call space inside CRE AI Studio",
    founders: true,
    testimonial: {
      quote: "I've been building my own brokerage, and I owe them a ton of credit for the guidance they've provided.",
      name: "Matt Cooper, CCIM",
      role: "Principal Broker, Stride Commercial",
      image: P("matt"),
    },
  },
  {
    title: "Go deeper with the Claude Cohort",
    tag: "Free with annual membership",
    body: "Annual members get a seat in the January 2027 Claude Cohort, a $599 value, included free.",
    features: [
      "Three live 90-minute sessions starting January 14, 2027",
      "From beginner to Claude for CRE teams",
      "Build your own skills for the work you do every week",
    ],
    image: SHOTS.cohort,
    alt: "The Claude Six-Part Course inside CRE AI Studio",
  },
];

function InsideRow({ item, flip }) {
  return (
    <motion.div {...fade} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={`relative ${flip ? "lg:order-2" : ""}`}>
        <div className="rounded-[2rem] bg-white p-3 shadow-xl shadow-blue-900/10 ring-1 ring-blue-100 sm:p-4">
          <img src={item.image} alt={item.alt} width="1600" height="1156" loading="lazy" className="w-full rounded-2xl" />
        </div>
        {item.founders && (
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-slate-100">
            <div className="flex flex-none -space-x-3">
              <img src={P("topher")} alt="Topher Stephenson" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
              <img src={P("jonathan")} alt="Jonathan Buckelew" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
            </div>
            <p className="text-sm font-bold leading-tight text-slate-900">
              Topher and Jonathan
              <span className="block text-xs font-medium text-slate-500">Co-founders</span>
            </p>
          </div>
        )}
      </div>
      <div className={flip ? "lg:order-1" : ""}>
        {item.tag && (
          <span className="mb-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
            {item.tag}
          </span>
        )}
        <h3 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{item.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{item.body}</p>
        <ul className="mt-5 space-y-3">
          {item.features.map((f) => (
            <li key={f} className="flex gap-3 text-slate-700">
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-blue-600 text-white">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span className="leading-relaxed">{f}</span>
            </li>
          ))}
        </ul>
        {item.draft && (
          <div className="mt-4">
            <DraftNote>{item.draft}</DraftNote>
          </div>
        )}
      </div>
      {item.testimonial && (
        <div className="lg:order-3 lg:col-span-2 lg:mx-auto lg:max-w-4xl lg:pt-4">
          <StoryCard {...item.testimonial} />
        </div>
      )}
    </motion.div>
  );
}

function Inside() {
  return (
    <section id="inside" className="bg-white pb-16 pt-16 lg:pb-24 lg:pt-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.div {...fade}>
          <Eyebrow>CRE AI Studio</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            An AI community built for <Scribble>commercial real estate</Scribble>
          </h2>
          <p className="mt-7 text-lg leading-relaxed text-slate-600">
            CRE AI Studio is run by commercial real estate professionals who use these tools on real work. We teach what works,
            show you what doesn't, and help you apply it to your own deals.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Every lesson, skill and live session starts from a CRE task: screening OMs, cleaning rent rolls, underwriting,
            prospecting, reporting to owners and investors.
          </p>
        </motion.div>
      </div>
      <Features />
      <div className="mx-3 mt-14 rounded-[2rem] bg-gradient-to-b from-blue-50 to-indigo-50/60 px-5 py-14 sm:mx-4 sm:px-10 lg:rounded-[3rem] lg:px-16 lg:py-20">
        <p className="text-center text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Everything you get inside:</p>
        <div className="mx-auto mt-14 max-w-6xl space-y-20 lg:space-y-28">
          {INSIDE.map((item) => (
            <div key={item.title}>
              {/* Tom: supportive image on the left, matching testimonial under it. */}
              <InsideRow item={item} flip={false} />
              {item.caseStudySlot && SHOW_DRAFT_NOTES && (
                <div className="mt-14">
                  <DraftNote>
                    Case study slot. Sean's video testimonial not found. When a case study is recorded in Tom's format (where they
                    started, what they learned, the breakthrough, where they are now), it goes here as a full-width video plus a short
                    written story.
                  </DraftNote>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <CtaButton size="lg" />
        </div>
      </div>
    </section>
  );
}

// ---------- 5. One big quote (Tom puts a single strong endorsement here) ----------

function BigQuote() {
  return (
    <section className="bg-white pb-16 lg:pb-24">
      <motion.figure {...fade} className="mx-auto max-w-4xl px-6 text-center">
        <Stars className="justify-center" />
        <blockquote className="mt-6 text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
          "The CRE AI Studio team came in and trained over 50 of our brokers on Microsoft Co-Pilot in a single session. I'm also
          personally a member of the CRE AI Studio and can't recommend it enough."
        </blockquote>
        <figcaption className="mt-8 flex items-center justify-center gap-4 text-left">
          <img src={P("angelo")} alt="Angelo Pavanello" className="h-16 w-16 rounded-2xl object-cover" />
          <div>
            <p className="font-bold text-slate-900">Angelo Pavanello</p>
            <p className="text-sm text-slate-500">Vice President, CBRE Canada</p>
          </div>
        </figcaption>
      </motion.figure>
    </section>
  );
}

// ---------- 5b. For teams and firms (12/15, from ChatGPT's 12/15 notes: keep team training and consulting visible) ----------
// Copy reuses the homepage HeroPaths lines and the About page ("separate service, delivered by Jonathan and Topher").

const FIRM_PATHS = [
  {
    title: "Team Training",
    panelTitle: "AI Training for Teams",
    panelDetail: "Private workshops with the AI tools your team already uses.",
    icon: Presentation,
    detail: "Private AI workshops built for your company.",
    href: "/training",
    cta: "See team training",
  },
  {
    title: "AI Consulting",
    panelDetail: "We build AI tools and automations that fit how your team works.",
    icon: Compass,
    detail: "AI built into the way your firm already works.",
    href: "/Consulting",
    cta: "See consulting",
  },
];

function ForFirms() {
  return (
    <section id="firms" className="bg-white pb-16 lg:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fade} className="mx-auto max-w-3xl text-center">
          <Eyebrow>For teams and firms</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Bringing AI to your <Scribble>whole firm?</Scribble>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Jonathan and Topher have trained brokerage teams at CBRE Canada, KLNB and The Stubblebine Company. Team training
            and consulting are separate from the membership.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {FIRM_PATHS.map(({ title, icon: Icon, detail, href, cta }) => (
            <motion.a
              key={title}
              {...fade}
              href={href}
              className="group flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-50/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-8"
            >
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-black text-slate-900">{title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-slate-600">{detail}</p>
              </div>
              <span className="inline-flex items-center font-bold text-blue-600">
                {cta}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- 6. Is this for you? ----------

const FIT_YES = [
  "You work in commercial real estate: brokerage, investment, asset management, development or property management.",
  "You know AI can save you hours, but you're not sure where to start.",
  "You've tried ChatGPT or Claude and gotten generic answers back.",
  "You'd rather learn from CRE pros using these tools on real deals than from a generic AI course.",
  "You want somewhere to bring your questions and get a real answer.",
];
const FIT_ANYWAY = [
  "You've never used AI beyond a chat box. Start with the beginner lessons and your 1:1 call.",
  "You already use AI every day. New skills and lessons land every week.",
  "You're not technical. Every lesson starts from a CRE task, not the tech.",
  "You use ChatGPT, Gemini or Copilot instead of Claude. We cover all four.",
];

function FitCheck() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2 {...fade} className="text-center text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Is this <Scribble>for you?</Scribble>
        </motion.h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {[
            { title: "Yes, if:", items: FIT_YES },
            { title: "It doesn't matter if:", items: FIT_ANYWAY },
          ].map((col) => (
            <motion.div key={col.title} {...fade} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-9">
              <h3 className="text-2xl font-black text-slate-900">{col.title}</h3>
              <ul className="mt-6 space-y-4">
                {col.items.map((t) => (
                  <li key={t} className="flex gap-3 text-lg leading-relaxed text-slate-700">
                    <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-blue-600 text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <CtaButton />
        </div>
      </div>
    </section>
  );
}

// ---------- 7. Founders, with background bullets (from the proposal deck configs) ----------

const FOUNDERS = [
  {
    name: "Topher Stephenson",
    image: P("topher"),
    bullets: [
      "11+ years applying tech in CRE across marketing, leasing and brokerage management",
      "Former Managing Director of The Boulos Company",
      "Keynote speaker at the CREDA Annual Conference, RE/MAX Commercial Global Symposium, CORFAC International Summit and SVN International",
    ],
  },
  {
    name: "Jonathan Buckelew",
    image: P("jonathan"),
    bullets: [
      "11+ years in real estate private equity and multifamily asset management",
      "Industry leader in AI applications for asset management",
      "AI contributor for CRE Daily",
    ],
  },
];

function Founders() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fade} className="mx-auto max-w-3xl text-center">
          <Eyebrow>Who you'll learn from</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Hey, we're <Scribble>Topher and Jonathan</Scribble>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            We live in your world, marketing properties, pushing deals across the finish line, managing portfolios. We'll teach
            you to streamline your CRE workflows using the same tools we're using in the field every single day.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FOUNDERS.map((f) => (
            <motion.div key={f.name} {...fade} className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
              <div className="flex items-center gap-5">
                <img src={f.image} alt={f.name} loading="lazy" className="h-24 w-24 flex-none rounded-2xl object-cover sm:h-28 sm:w-28" />
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{f.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Co-founder</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3">
                {f.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed text-slate-700">
                    <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-blue-600 text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <motion.p {...fade} className="mx-auto mt-8 max-w-3xl text-center text-lg text-slate-700">
          Together they've trained brokerage teams at <strong className="text-slate-900">CBRE Canada, KLNB and The Stubblebine Company</strong>,
          and they answer member questions in the Studio themselves.
        </motion.p>
      </div>
    </section>
  );
}

// ---------- 8. Testimonial wall, right before pricing (as on Tom's page) ----------

const WALL = [
  {
    quote:
      "Using what I learned, I built a bespoke investor portal for a family office client in a few hours. They needed one place to aggregate distribution information and track performance across multiple managers. Now they have a clear visual picture of manager and deal performance, something that would have taken an analyst weeks to put together.",
    name: "Zev Nagel",
    role: "Qemach Capital; Former COO, Decron Properties",
    image: P("zev"),
  },
  {
    quote:
      "CREAI Studio is the real deal, it actually delivers what it promises. As a one man team doing development, buying existing industrial property and brokerage focused on industrial across the Southeast, my days are consumed by market analysis, financial modeling, investor presentations, and lease reviews. Since joining the platform, I'm reclaiming hours every single week.",
    name: "Daniel Levison",
    role: "CEO, CRE Holdings USA",
    image: P("daniel"),
  },
  {
    quote:
      "For the first half of the year, I used Claude at a basic level. Since completing the Cohort, I'm a power user. The coursework is direct and focused. The results speak for themselves. A junior team member left earlier this year, yet my team's output, including my own, has only increased.",
    name: "Jack Holuba",
    role: "Private Family Office CRE Platform Executive",
    image: P("jack"),
  },
  {
    quote:
      "Month 1 complete of the CRE AI Studio! So far, I've learned how to create custom GPT's for our Coldwell Banker Commercial Atlantic company marketing and brand consistency & building custom prompts for those GPT's. If you have not signed up for this course and you work in commercial real estate, you should!",
    name: "Sarra Hochberg",
    role: "Marketing Manager, Coldwell Banker Commercial Atlantic",
    image: P("sarra"),
  },
  {
    quote:
      "CRE AI Studio cuts through the noise. Instead of abstract AI talk, it delivers real, industry-specific workflows that actually work in production. As a proptech founder, this helped me sharpen our product thinking, move faster, and better understand how real estate teams are adopting AI today.",
    name: "Isaac Herrera",
    role: "CEO, Cobroker.AI",
    image: P("isaac"),
  },
  {
    quote:
      "We'd already built most of our systems at Stride before the cohort, from inbox triage and morning briefs to landlord reports and deal follow-up, all tied into Monday.com. The cohort filled in a lot of knowledge gaps we'd left figuring things out on our own.",
    name: "Matt Cooper, CCIM",
    role: "Principal Broker, Stride Commercial",
    image: P("matt"),
  },
];

function Wall() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2 {...fade} className="mx-auto max-w-3xl text-center text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Straight from <Scribble>the members</Scribble>
        </motion.h2>
        <div className="mt-14 gap-5 md:columns-2 lg:columns-3">
          {WALL.map((t) => (
            <motion.figure key={t.name} {...fade} className="mb-5 break-inside-avoid rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center gap-3">
                {t.image ? (
                  <img src={t.image} alt={t.name} loading="lazy" className="h-12 w-12 flex-none rounded-xl object-cover" />
                ) : (
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 font-black text-white" aria-hidden="true">
                    {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </div>
                )}
                <figcaption className="min-w-0">
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </figcaption>
              </div>
              <Stars className="mt-4" />
              <blockquote className="mt-3 leading-relaxed text-slate-700">"{t.quote}"</blockquote>
            </motion.figure>
          ))}
        </div>
        <div className="mt-4">
          <DraftNote>
            Testimonial permissions: Zev's OK is pending. Milo's quote is from Topher's 11/27 note to self; confirm it against his
            video. Sarra's Circle email is now @zamias.net; confirm her current firm before her quote stays.
          </DraftNote>
        </div>
      </div>
    </section>
  );
}

// ---------- 10. FAQ ----------

const FAQS = [
  {
    q: "Who is CRE AI Studio for?",
    a: (
      <>
        Commercial real estate professionals who want to use AI on their actual work: brokers, investors, asset managers,
        developers, analysts and operators. Training a whole team?{" "}
        <a href="/training" className="font-semibold text-blue-600 underline underline-offset-2">
          See corporate AI training
        </a>
        .
      </>
    ),
  },
  {
    q: "I'm new to AI. Will I be lost?",
    a: "No. Start with the beginner lessons and the Claude course replays, book your complimentary 1:1, and bring questions to the monthly AI Basics Office Hours.",
  },
  {
    q: "I already use AI every day. Is this worth it?",
    a: "Yes. New skills and lessons land every week, the monthly Claude Update Call covers what changed, and guest sessions go deep on specific tools and builds.",
  },
  {
    q: "Which AI tools do you cover?",
    a: "Claude, ChatGPT, Gemini and Microsoft Copilot, plus Zapier, Make and n8n, and which tool fits which job.",
  },
  {
    q: "How does the free trial work?",
    a: "The monthly plan starts with 7 days free, then $100 a month. Cancel anytime. The annual plan is $960 a year.",
  },
  {
    q: "Monthly or annual?",
    a: "Annual is $960 a year, 20% less than monthly, and includes a seat in the January 2027 Claude Cohort. Monthly is $100 a month and starts with a 7-day free trial.",
  },
  {
    q: "How do the 1:1 calls work?",
    a: "A complimentary 1:1 with Jonathan and Topher when you join, then one call per quarter, booked from inside the community.",
  },
];

function Faqs({ additionalFaqs }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
              You might be <Scribble>wondering</Scribble>
            </h2>
            <div className="mt-8 flex items-center gap-4 rounded-3xl bg-slate-50 p-5">
              <div className="flex flex-none -space-x-3">
                <img src={P("topher")} alt="Topher Stephenson" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
                <img src={P("jonathan")} alt="Jonathan Buckelew" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
              </div>
              <p className="text-slate-600">
                <span className="font-bold text-slate-900">Still have a question?</span> Members get answers from the founders
                within 24 hours.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-3 lg:col-span-7">
          {[...FAQS, ...additionalFaqs].map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-bold text-slate-900">{f.q}</span>
                  <span
                    className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition-colors ${
                      isOpen ? "bg-blue-600 text-white" : "bg-white text-slate-700"
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div hidden={!isOpen} className="px-6 pb-6 text-base leading-relaxed text-slate-600">{f.a}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- 11. Final CTA: full width, no box ----------

function FinalCta() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative overflow-hidden rounded-t-[2.5rem] bg-slate-950 text-white lg:rounded-t-[4rem]">
      <GlowBackdrop reduceMotion={reduceMotion} />
      <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 text-center lg:py-28">
        <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
          Put AI to work in your CRE business <Scribble>this week</Scribble>
        </h2>
        <p className="mt-6 text-lg text-slate-300">Monthly: 7 days free, then $100/month. Annual: $960/year. Cancel anytime.</p>
        <CtaButton size="lg" className="mt-9" />
      </div>
    </section>
  );
}

export default function Membership() {
  usePageMeta({
    title: "CRE AI Studio Membership | AI for Commercial Real Estate Professionals",
    description:
      "The community for commercial real estate professionals who want to save time, win more deals, execute work, and accomplish their goals with AI. Start a 7-day free trial.",
    path: "/membership",
    appendSiteName: false,
  });

  // The separate campaign URL remains excluded from search.
  useEffect(() => {
    setMeta("robots", "noindex, nofollow");
    return () => document.head.querySelector('meta[name="robots"]')?.remove();
  }, []);

  return <MembershipContent />;
}

// Only the standalone route owns /membership metadata and noindex.
export function MembershipContent({ additionalFaqs = [], defaultCycle = "monthly" }) {
  const content = useRef(null);
  useEffect(() => {
    const container = content.current;
    const nav = document.querySelector('nav');
    if (!container) return;
    const targets = container.querySelectorAll('[id]');
    const updateOffsets = () => {
      const offset = (nav?.offsetHeight || 0) + 12;
      targets.forEach(target => { target.style.scrollMarginTop = offset + 'px'; });
    };
    updateOffsets();
    const observer = nav && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateOffsets) : null;
    if (observer) observer.observe(nav);
    const frame = requestAnimationFrame(() => {
      const anchor = document.getElementById(window.location.hash.slice(1));
      if (!anchor || !container.contains(anchor)) return;
      if (anchor.id === 'pricing') showPricing();
      else anchor.scrollIntoView({ block: 'start' });
    });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={content} className="min-h-screen bg-white">
      {SHOW_DRAFT_NOTES && (
        <div className="bg-amber-400 px-4 py-2 text-center text-sm font-bold text-black">
          DRAFT NOTES ON (?draft=1). Yellow boxes mark items that still need Topher. Without ?draft they never show.
        </div>
      )}
      <Hero />
      <ProofRow />
      <Pain />
      <div id="whats-included"><Inside /></div>
      <BigQuote />
      <div id="training-consulting"><ForFirms /></div>
      <FitCheck />
      <Founders />
      <Wall />
      <div className="bg-white py-16 lg:py-24">
        <MembershipPricing id="pricing" checkout={CIRCLE_CHECKOUT} defaultCycle={defaultCycle} />
      </div>
      <Faqs additionalFaqs={additionalFaqs} />
      <FinalCta />
    </div>
  );
}
