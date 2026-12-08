import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Star,
  PlayCircle,
  Wand2,
  CalendarDays,
  PhoneCall,
  GraduationCap,
  ChevronDown,
  Video,
  Users,
  MessageCircle,
  ShieldCheck,
  Clock,
  Search,
  BookX,
  UserX,
  TrendingDown,
} from "lucide-react";
import { usePageMeta, setMeta } from "@/hooks/usePageMeta";
import MembershipPricing from "@/components/pricing/MembershipPricing";

// DRAFT community-first landing page (branch "membership-landing-draft").
// Look and feel borrowed from the live homepage: dark rounded hero card with drifting glows,
// light slate sections with a dot grid, blue eyebrows, font-black headings, blue-to-amber CTAs,
// homepage testimonial cards, and the "Inside the Studio" tab explorer (reworked around outcomes).
// Structure follows Tom Ross's 12/8 sales page critique. Every CTA scrolls to the one pricing box.
// Checkout links live in src/lib/membershipPricing.js.
// Copy: Projects/Tom Coaching/community-revamp-2026-11/copy/membership-landing-page.md
// Product shots: Projects/Tom Coaching/community-revamp-2026-11/graphics/landing-shots/ (compose.py)

const MEDIA = "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3";
const SHOTS = {
  tutorials: `${MEDIA}/47e7094e3bbfa8e89612129cb1eaf020_studio-landing-outcome-1-tutorials.webp`,
  skills: `${MEDIA}/ea2e8ffe80211d53f0af504100accbf6_studio-landing-outcome-2-skills.webp`,
  live: `${MEDIA}/f4837d49cde9ac11f8b1a3b05ce2ac7e_studio-landing-outcome-3-live.webp`,
  calls: `${MEDIA}/9998b778f7a991e4f95c56d61702c797_studio-landing-outcome-4-calls.webp`,
  cohort: `${MEDIA}/c1f527fb51d5d6519a2059b4f8ac12fa_studio-landing-cohort-claude-course.webp`,
};
const PEOPLE = {
  daniel: `${MEDIA}/63884ca7619f498f80f7b2331b4385ff_daniel-levison-creda.jpg`,
  matt: `${MEDIA}/b428412eb_1776045540808.png`,
  sam: `${MEDIA}/1a0d11481d4c44510dfe311abde11817_sam-harrell.png`,
  mark: `${MEDIA}/e425a26c95c8a05bf20a95504a3997e0_mark-robinson.jpg`,
};

function goTo(id) {
  return (e) => {
    if (e) e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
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

// Same button as the homepage "Start Your 7-Day Free Trial".
function CtaButton({ children = "Start your 7-day free trial", size = "md", className = "" }) {
  const sizes = {
    md: "px-8 py-4 text-base sm:text-lg",
    lg: "px-10 py-5 text-lg sm:text-xl",
  };
  return (
    <a
      href="#pricing"
      onClick={goTo("pricing")}
      className={`group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-amber-500 font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:opacity-90 hover:shadow-xl ${sizes[size]} ${className}`}
    >
      {children}
      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Eyebrow({ children, dark = false }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-widest ${dark ? "text-blue-300" : "text-blue-600"}`}>{children}</p>
  );
}

function Avatar({ image, name, size = "h-14 w-14", ring = "border-blue-200" }) {
  const initials = name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return image ? (
    <img src={image} alt={name} className={`${size} flex-none rounded-full border-2 ${ring} object-cover`} />
  ) : (
    <div
      className={`${size} flex flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-lg font-bold text-white`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

function Stars({ className = "" }) {
  return (
    <div className={`flex gap-1 ${className}`} aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

// Company in the homepage's amber gradient, as on the homepage testimonial cards.
function Role({ role, company, dark }) {
  return (
    <p className={`text-sm ${dark ? "text-slate-300" : "text-slate-600"}`}>
      {role}
      {company && (
        <>
          {role ? ", " : ""}
          <span className="bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text font-semibold text-transparent">
            {company}
          </span>
        </>
      )}
    </p>
  );
}

// The homepage testimonial card, light or on a dark card.
function TestimonialCard({ quote, name, role, company, image, tag, dark = false, large = false }) {
  return (
    <figure
      className={`h-full rounded-2xl p-6 sm:p-7 transition-shadow duration-300 ${
        dark
          ? "border border-white/10 bg-white/[0.06] text-white backdrop-blur"
          : "border-2 border-slate-100 bg-white shadow-sm hover:border-blue-200 hover:shadow-xl"
      }`}
    >
      <figcaption className="flex items-center gap-4">
        <Avatar image={image} name={name} ring={dark ? "border-white/30" : "border-blue-200"} />
        <div>
          <p className={`text-lg font-bold ${dark ? "text-white" : "text-slate-900"}`}>{name}</p>
          <Role role={role} company={company} dark={dark} />
        </div>
      </figcaption>
      <div className="mt-4 flex items-center gap-3">
        <Stars />
        {tag && (
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
              dark ? "bg-white/10 text-blue-200" : "bg-blue-50 text-blue-700"
            }`}
          >
            {tag}
          </span>
        )}
      </div>
      <blockquote
        className={`mt-3 leading-relaxed ${large ? "text-base sm:text-lg" : "text-sm sm:text-base"} ${
          dark ? "text-slate-100" : "text-slate-700"
        }`}
      >
        "{quote}"
      </blockquote>
    </figure>
  );
}

// The homepage hero backdrop: drifting glows and a faded dot grid.
function GlowBackdrop({ reduceMotion }) {
  const orbs = [
    { className: "-top-32 -left-24 h-[26rem] w-[26rem] bg-blue-600/35", x: [0, 70, -20, 0], y: [0, 40, -30, 0], duration: 22 },
    { className: "top-10 -right-32 h-[24rem] w-[24rem] bg-purple-600/30", x: [0, -60, 30, 0], y: [0, 50, -20, 0], duration: 26 },
    { className: "bottom-0 left-1/3 h-[20rem] w-[20rem] bg-orange-500/15", x: [0, 40, -50, 0], y: [0, -40, 20, 0], duration: 30 },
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
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 35%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 35%, black 30%, transparent 75%)",
        }}
      />
    </div>
  );
}

function DarkCard({ children, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <div
      className={`relative overflow-hidden rounded-3xl lg:rounded-[2.5rem] border-2 border-white/10 bg-slate-900 text-white shadow-2xl shadow-blue-500/20 ${className}`}
    >
      <GlowBackdrop reduceMotion={reduceMotion} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function DotGrid() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(circle_at_center,#e2e8f0_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-40"
    />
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
  const reduceMotion = useReducedMotion();
  return (
    <section className="bg-slate-50 px-3 pt-3 pb-6 sm:px-4 sm:pt-4 lg:pb-8">
      <DarkCard className="mx-auto max-w-screen-2xl">
        <style>{`
          @keyframes hero-sheen { 0% { background-position: 0% center; } 100% { background-position: 100% center; } }
        `}</style>
        <div className="px-6 pt-10 pb-8 sm:px-10 sm:pt-14 lg:px-16 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-200 sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                For CRE brokers, investors, asset managers and operators
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-black leading-[1.07] tracking-tight sm:text-5xl lg:text-[3.6rem]"
              >
                <span className="relative inline-block text-blue-400">
                  Save time
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-2.5 w-full sm:-bottom-2 sm:h-3"
                  >
                    <motion.path
                      d="M3 9 C 30 3, 70 2, 117 6"
                      fill="none"
                      stroke="url(#membership-underline)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: reduceMotion ? 1 : 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.7, ease: "easeInOut" }}
                    />
                    <defs>
                      <linearGradient id="membership-underline" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>{" "}
                and{" "}
                <span
                  className="bg-clip-text text-transparent animate-[hero-sheen_4s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
                  style={{
                    backgroundImage: "linear-gradient(90deg, #a855f7, #ec4899, #f97316, #ec4899, #a855f7)",
                    backgroundSize: "300% auto",
                  }}
                >
                  win more deals
                </span>{" "}
                in commercial real estate with AI
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                CRE AI Studio is the membership for commercial real estate professionals who want to save time, win more
                deals, execute work, and accomplish their goals with AI.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
              >
                <CtaButton />
                <div className="text-sm text-slate-400">
                  <p className="font-semibold text-slate-200">Join 200+ CRE professionals</p>
                  <p>7 days free, then $100/month. Cancel anytime.</p>
                </div>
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
                quote="The cohort completely changed how we run our acquisitions business among many other parts of our business. With Cohort's direction, we've built our own Claude skills for scoring sites, screening deals, sourcing off-market properties and drafting LOIs, so work that used to take me days of grinding now comes back in a fraction of the time and in our format."
                name="Mark Robinson, CCIM"
                role="Principal"
                company="PrimeSite"
                image={PEOPLE.mark}
                tag="Claude Cohort member"
              />
            </motion.div>
          </div>

          {/* Where you've seen the founders: text wordmarks only, all verified */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 border-t-2 border-white/10 pt-6"
          >
            <p className="text-center text-xs font-medium uppercase tracking-widest text-slate-400 sm:text-sm">
              Where you've seen the founders
            </p>
            <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-10 gap-y-3">
              {FEATURED.map((group) => (
                <span key={group.label} className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    {group.label}
                  </span>
                  {group.items.map((item, i) => (
                    <span key={item} className="text-base font-bold text-white sm:text-lg">
                      {item}
                      {i < group.items.length - 1 && <span className="ml-3 font-normal text-slate-600">/</span>}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </DarkCard>
    </section>
  );
}

// ---------- 2. Pain points ----------

const PAINS = [
  { icon: TrendingDown, text: "You know AI is changing how CRE work gets done, and you feel behind." },
  { icon: Search, text: "You use ChatGPT or Claude like a search engine and get generic answers back." },
  { icon: Clock, text: "New tools ship every week. You don't have time to test them all to find the ones worth using." },
  { icon: BookX, text: "Generic AI courses don't know what an OM, a rent roll or a BOV is." },
  { icon: UserX, text: "When you get stuck, there's no one in your corner who knows both AI and your business." },
];

function Pains() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <DotGrid />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Eyebrow>Sound familiar?</Eyebrow>
          <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            AI is moving fast.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Most CRE pros are figuring it out alone.
            </span>
          </h2>
        </motion.div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {PAINS.map(({ icon: Icon, text }, i) => (
            <motion.li
              key={text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`flex gap-4 rounded-2xl border-2 border-slate-100 bg-white p-6 shadow-sm transition-colors hover:border-blue-200 ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${i === PAINS.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-slate-100 text-blue-600">
                <Icon className="h-5 w-5" />
              </span>
              <p className="pt-1 text-base leading-snug text-slate-800 sm:text-lg">{text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------- 3. The membership as the answer ----------

function Answer() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Eyebrow>The fix</Eyebrow>
          <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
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
            className="mt-7 inline-flex items-center font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            See what you get <ArrowRight className="ml-1 h-4 w-4" />
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <TestimonialCard
            large
            quote="Since joining the platform, I'm reclaiming hours every single week. What once took me hours to compile and format now gets done in a fraction of the time using the step-by-step workflows and automation templates CREai is providing."
            name="Daniel Levison"
            role="CEO"
            company="CRE Holdings USA"
            image={PEOPLE.daniel}
            tag="Studio member"
          />
        </motion.div>
      </div>
    </section>
  );
}

// ---------- 4. Inside the Studio: the homepage tab explorer, reworked around Tom's outcomes ----------

const OUTCOMES = [
  {
    key: "confidence",
    icon: PlayCircle,
    label: "Get confident with the tools",
    tag: "Outcome 1",
    body: "Go from typing questions into a chat box to running AI across your work. Learn one real CRE task at a time, with the tool that does it best.",
    features: [
      "Use-Case Tutorials: step-by-step videos organized by workflow and by role",
      "The Claude for CRE six-part course, on replay, from beginner to running Claude across your work",
      "New lessons added every week",
      "A Foundations course for new members",
    ],
    draft: "The Foundations course is built in staging only (12/8). Confirm launch timing before this goes live, or cut the line.",
    image: SHOTS.tutorials,
    alt: "The Use-Case Tutorials space inside CRE AI Studio, with tabs by workflow",
    testimonial: {
      quote: "I came into the cohort using Claude like a search engine. I left building custom reports that show my clients where their portfolios are leaking performance. Just as valuable is the network of CRE professionals I've met who are leaning into AI the same way. I'm glad to have a seat at the table!",
      name: "Tricia Walthorn",
      role: "Founder",
      company: "OnwardCRE",
      tag: "Claude Cohort member",
    },
  },
  {
    key: "deals",
    icon: Wand2,
    label: "Put AI to work on your deals",
    tag: "Outcome 2",
    body: "Skip the blank page. Install a skill or paste a prompt that was built and tested on CRE work, then run it on your next deal.",
    features: [
      "The Resource Library: ready-to-run Claude skills for rent roll and T12 analysis, variance reviews, investor reports, due diligence checklists and more",
      "Tested prompts for underwriting, leasing, marketing, asset management and legal review that work in ChatGPT, Claude and Gemini",
      "Guides and short videos for the tools CRE teams actually use",
    ],
    image: SHOTS.skills,
    alt: "Claude skills in the CRE AI Studio Resource Library, with the Monthly Financial Variance Analysis skill",
    testimonial: {
      quote: "I ran your Prospecting Pipeline Claude skill against one I built myself. Yours was much better!",
      name: "Sam Harrell",
      role: "Industrial Broker",
      image: PEOPLE.sam,
      tag: "Studio member",
    },
  },
  {
    key: "current",
    icon: CalendarDays,
    label: "Stay current without doing it alone",
    tag: "Outcome 3",
    body: "We test the new tools so you don't have to, then show you what's worth your time. Bring your questions to a live session or post them any day.",
    features: [
      "Three live sessions every month: AI Basics Office Hours, the Claude Update Call and a Live Q&A",
      "Guest sessions with practitioners, like Blake Haggett on AI assistants for brokers, Tristen Palori on building your first CRE app and Mo Regalado on getting found in AI search",
      "Ask Questions, where the founders answer within 24 hours",
    ],
    image: SHOTS.live,
    alt: "The Live Events calendar inside CRE AI Studio",
    testimonial: {
      quote: "CRE AI Studio is great for people in the CRE space of all different levels. It has tutorials, skills, and even a community board. One of the biggest wins for me personally is that they are testing several different platforms for use cases, which saves me a lot of time when I am considering my tech stack. I would highly recommend.",
      name: "Milo Spector",
      role: "Studio member",
      draft: "Milo's quote is from Topher's 11/27 note to self and may be a summary of his video. Confirm the wording against the video, and add his headshot (graphics/mockup-assets/milo-spector.jpg).",
    },
  },
  {
    key: "business",
    icon: PhoneCall,
    label: "Map AI to your own business",
    tag: "Outcome 4",
    body: "General lessons only go so far. Get time with the founders to work out where AI fits your role, your team and your deals.",
    features: [
      "A complimentary 1:1 call with Jonathan and Topher when you join",
      "Then book a 1:1 call every quarter to keep building",
      "Bring the deal or workflow you're stuck on. You'll leave with a next step.",
    ],
    image: SHOTS.calls,
    alt: "The Book a 1:1 Call space inside CRE AI Studio",
    video: true,
    testimonial: {
      quote: "I've been building my own brokerage, and I owe them a ton of credit for the guidance they've provided.",
      name: "Matt Cooper, CCIM",
      role: "Principal Broker",
      company: "Stride Commercial",
      image: PEOPLE.matt,
      tag: "Studio member",
    },
  },
  {
    key: "cohort",
    icon: GraduationCap,
    label: "Go deeper with the Claude Cohort",
    tag: "Annual members",
    annual: true,
    body: "Annual members get a seat in the January 2027 Claude Cohort, a $599 value, included free.",
    features: [
      "Three live 90-minute sessions starting January 14, 2027",
      "From beginner to Claude for CRE teams",
      "Build your own skills for the work you do every week",
    ],
    image: SHOTS.cohort,
    alt: "The Claude Six-Part Course inside CRE AI Studio",
    testimonial: {
      quote: "CRE Studio is the best resource I have found for real estate professionals who want to bring AI into their business. Topher and Jonathan show you live what works, where it works, and when it doesn't. No slop about automating your business overnight. Real use cases, real examples, in real time. There's so much garbage out there, and it is a breath of fresh air to learn from CRE professionals about what actually works.",
      name: "Zev Nagel",
      role: "Qemach Capital; Former COO, Decron Properties",
      tag: "Claude Cohort member",
    },
  },
];

function OutcomePanel({ o, onNext, next }) {
  return (
    <motion.div
      key={o.key}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="overflow-hidden rounded-3xl shadow-2xl shadow-blue-900/20 ring-1 ring-slate-900/5">
        <img
          src={o.image}
          alt={o.alt}
          width="1600"
          height="1156"
          className="block aspect-[800/578] w-full bg-slate-900 object-cover"
          loading="lazy"
        />
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <p className={`text-sm font-bold uppercase tracking-widest ${o.annual ? "text-amber-600" : "text-blue-600"}`}>{o.tag}</p>
          <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{o.label}</h3>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{o.body}</p>
          <ul className="mt-5 space-y-3">
            {o.features.map((f) => (
              <li key={f} className="flex gap-3 text-slate-800">
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-green-100">
                  <Check className="h-3.5 w-3.5 text-green-700" />
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          {o.draft && (
            <div className="mt-4">
              <DraftNote>{o.draft}</DraftNote>
            </div>
          )}
        </div>
        <div className="space-y-4 xl:col-span-2">
          <TestimonialCard {...o.testimonial} />
          {o.testimonial.draft && <DraftNote>{o.testimonial.draft}</DraftNote>}
          {o.video && (
            <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-5 text-center text-amber-900">
              <Video className="h-6 w-6" />
              <p className="text-sm font-semibold">
                Draft note: Matt Cooper's member video embeds here (45 s, on-screen text, no voice; file
                matt-cooper-testimonial.mp4). The current cut says "three founders". Re-cut before it goes live.
              </p>
            </div>
          )}
        </div>
      </div>

      {next && (
        <button
          type="button"
          onClick={onNext}
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
        >
          Next: {next.label}
          <ArrowRight className="h-4 w-4" />
        </button>
      )}
    </motion.div>
  );
}

function InsideTheStudio() {
  const [activeKey, setActiveKey] = useState(OUTCOMES[0].key);
  const tabRefs = useRef({});
  const panelRef = useRef(null);
  const index = OUTCOMES.findIndex((t) => t.key === activeKey);
  const active = OUTCOMES[index];
  const next = OUTCOMES[index + 1];

  const select = (key, scroll = false) => {
    setActiveKey(key);
    if (scroll && panelRef.current && window.innerWidth < 1024) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleKeyDown = (e, i) => {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const n = OUTCOMES[(i + step + OUTCOMES.length) % OUTCOMES.length];
    setActiveKey(n.key);
    tabRefs.current[n.key]?.focus();
  };

  return (
    <section id="outcomes" className="relative scroll-mt-24 overflow-hidden bg-white py-20 lg:py-28">
      <DotGrid />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center lg:mb-14"
        >
          <Eyebrow>Inside the Studio</Eyebrow>
          <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Four outcomes. Everything inside is built to get you there.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Real screens from the private CRE AI Studio community. Pick an outcome to see what gets you there.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Tabs: a scrolling chip row on mobile, a vertical list on desktop (same as the homepage) */}
          <div className="min-w-0 lg:col-span-4">
            <div
              role="tablist"
              aria-label="What the membership gets you"
              aria-orientation="vertical"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:sticky lg:top-28 lg:mx-0 lg:flex-col lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {OUTCOMES.map((tab, i) => {
                const selected = tab.key === activeKey;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    ref={(el) => (tabRefs.current[tab.key] = el)}
                    role="tab"
                    id={`outcome-tab-${tab.key}`}
                    aria-selected={selected}
                    aria-controls="outcome-tabpanel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(tab.key)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className={`group flex flex-none items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-all lg:rounded-2xl lg:px-5 lg:py-4 ${
                      selected
                        ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20 lg:bg-white lg:text-slate-900 lg:ring-1 lg:ring-blue-600"
                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 flex-none items-center justify-center rounded-full lg:h-11 lg:w-11 lg:rounded-xl ${
                        selected
                          ? tab.annual
                            ? "bg-white/20 lg:bg-amber-500 lg:text-white"
                            : "bg-white/20 lg:bg-blue-600 lg:text-white"
                          : tab.annual
                            ? "bg-amber-50 text-amber-600"
                            : "bg-slate-100 text-blue-600 group-hover:bg-blue-100"
                      }`}
                    >
                      <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
                    </span>
                    <span className="flex flex-col">
                      <span className={`hidden text-xs font-bold uppercase tracking-widest lg:block ${
                        selected ? (tab.annual ? "text-amber-600" : "text-blue-600") : "text-slate-400"
                      }`}>
                        {tab.tag}
                      </span>
                      <span className="whitespace-nowrap text-sm font-semibold lg:whitespace-normal lg:text-lg lg:font-bold lg:leading-snug">
                        {tab.label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel */}
          <div
            ref={panelRef}
            id="outcome-tabpanel"
            role="tabpanel"
            aria-labelledby={`outcome-tab-${active.key}`}
            className="min-w-0 scroll-mt-28 lg:col-span-8"
          >
            <AnimatePresence mode="wait">
              <OutcomePanel o={active} next={next} onNext={() => select(next.key, true)} />
            </AnimatePresence>
          </div>
        </div>

        {/* Always-on benefits + CTA, as on the homepage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:mt-20"
        >
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { icon: Users, text: "A community of hundreds of CRE pros putting AI to work" },
              { icon: MessageCircle, text: "Questions answered by the founders within 24 hours" },
              { icon: ShieldCheck, text: "7-day free trial. Cancel anytime." },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="pt-2 font-medium leading-snug text-slate-800">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <CtaButton />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Case study slot (Tom: standalone stories spread down the page, no carousel) ----------

function CaseStudySlot() {
  return (
    <section className="bg-slate-50 py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <DraftNote>
          Case study slot. Sean's video testimonial was not found (mailboxes, Drive, local). When a case study is recorded
          in Tom's format (where they started, what they learned, the breakthrough, where they are now), it goes here as a
          full-width video plus a short written story.
        </DraftNote>
      </div>
    </section>
  );
}

// ---------- Proof band before pricing ----------

function ProofBand() {
  return (
    <section className="bg-slate-50 px-3 py-6 sm:px-4">
      <DarkCard className="mx-auto max-w-screen-2xl">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-5 lg:py-20">
          <div className="lg:col-span-2">
            <Eyebrow dark>Results</Eyebrow>
            <p className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              A smaller team,{" "}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-orange-300 bg-clip-text text-transparent">
                and more output
              </span>
            </p>
          </div>
          <div className="lg:col-span-3">
            <TestimonialCard
              dark
              large
              quote="The results speak for themselves. A junior team member left earlier this year, yet my team's output, including my own, has only increased."
              name="Jack Holuba"
              role="Private Family Office CRE Platform Executive"
              tag="Claude Cohort member"
            />
          </div>
        </div>
      </DarkCard>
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
    <section id="faq" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <DotGrid />
      <div className="relative mx-auto max-w-3xl px-6">
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl lg:text-5xl">Questions</h2>
        </div>
        <div className="mt-10 space-y-4">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border-2 border-slate-100 bg-white p-6 shadow-sm transition-colors open:border-blue-200 hover:border-blue-200"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 flex-shrink-0 text-slate-500 transition-transform group-open:rotate-180"
                />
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
    <section className="bg-slate-50 px-3 pb-6 sm:px-4">
      <DarkCard className="mx-auto max-w-screen-2xl">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center lg:py-28">
          <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
            Put AI to work in your CRE business{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-orange-300 bg-clip-text text-transparent">
              this week
            </span>
          </h2>
          <p className="mt-5 text-lg text-slate-300">7 days free. Then $100/month or $960/year. Cancel anytime.</p>
          <CtaButton size="lg" className="mt-9" />
        </div>
      </DarkCard>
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
    <div className="min-h-screen bg-slate-50">
      <div className="bg-amber-400 px-4 py-2 text-center text-sm font-bold text-black">
        DRAFT: community-first landing page for review. Not live. Yellow boxes mark items that still need a source or a decision.
      </div>
      <Hero />
      <Pains />
      <Answer />
      <InsideTheStudio />
      <CaseStudySlot />
      <ProofBand />
      <div className="bg-slate-50 py-16 lg:py-24">
        <MembershipPricing id="pricing" />
      </div>
      <Faqs />
      <FinalCta />
    </div>
  );
}
