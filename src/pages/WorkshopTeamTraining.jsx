import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  X,
  Star,
  Plus,
  Minus,
  CalendarDays,
  Clock,
  Video,
  Ticket,
  Loader2,
  CheckCircle2,
  BookOpen,
  PhoneCall,
  PlayCircle,
  Presentation,
} from "lucide-react";
import { usePageMeta, setMeta } from "@/hooks/usePageMeta";
import { base44 } from "@/api/base44Client";
import { trackLeadSubmit, getLeadAttribution } from "@/lib/leadTracking";

// Free workshop landing page: "How to Build AI Training for Your CRE Team". DRAFT 2026-12-12, link-only + noindex.
// Built on the /membership design system (Membership.jsx): dark hero, scribble underline, flowing quote carousel,
// story-style pain section, fit check, founders, one big quote, FAQ, dark final CTA.
// Copy sources: beehiiv announcement draft post_59c40790, Projects/CRE AI Studio General/testimonials.md,
// TrainingQuoteKit.jsx, Astro /training reference build. Every date lives in EVENT.
// Form: native, saves a WorkshopApplication record, emails Topher + Jonathan (notifyWorkshopApplication),
// fires GA4 generate_lead and the Meta pixel Lead event.

const EVENT = {
  slug: "team-training-2027-01-26",
  dateLong: "Tuesday, January 26, 2027",
  dateShort: "Tue, Jan 26",
  time: "12:00 to 12:45 PM ET",
  timeShort: "12:00 PM ET",
  where: "Live on Zoom",
  closesLong: "Friday, January 22 at 5 PM ET",
  closesAt: new Date("2027-01-22T17:00:00-05:00"),
};

const P = (n) => `/people/${n}.jpg`;
// Firms and groups we've trained or run workshops for. Text wordmarks until logo files are collected.
// Spitzer Enterprises stays off until they approve.
const TRAINED = [
  "CBRE",
  "KLNB",
  "The Dermot Company",
  "RE/MAX Commercial",
  "SVN",
  "CORFAC International",
  "CREDA",
  "Coldwell Banker Commercial",
  "Sitings Realty",
  "NewMark Merrill",
  "The Stubblebine Company",
];

function goTo(id) {
  return (e) => {
    if (e) e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

function CtaButton({ children = "Apply for a free seat", size = "md", className = "" }) {
  const sizes = { md: "px-8 py-4 text-base sm:text-lg", lg: "px-10 py-5 text-lg sm:text-xl" };
  return (
    <a
      href="#apply"
      onClick={goTo("apply")}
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

function Initials({ name, className = "" }) {
  const ini = name.replace(/,.*$/, "").split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("");
  return (
    <div
      aria-hidden="true"
      className={`flex flex-none items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 font-black text-white ${className}`}
    >
      {ini}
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

function useDaysLeft() {
  const [days, setDays] = useState(null);
  useEffect(() => {
    const ms = EVENT.closesAt.getTime() - Date.now();
    setDays(ms <= 0 ? 0 : Math.ceil(ms / 86400000));
  }, []);
  return days;
}

// ---------- Team-training testimonials only (verbatim trims; `pull` is the bold line) ----------

const CAROUSEL = [
  {
    pull: "Whether someone on our team was opening Copilot for the first time or already using it regularly, they walked away with practical ideas to save time, improve workflows, and work more efficiently.",
    rest: "That's exactly what we wanted out of the training. They nailed it.",
    name: "Josh Weiner",
    role: "Principal, KLNB",
  },
  {
    pull: "The CRE AI Studio team came in and trained over 50 of our brokers on Microsoft Co-Pilot in a single session.",
    rest: "The content was practical, immediately applicable, and tailored specifically to how we work in commercial real estate.",
    name: "Angelo Pavanello",
    role: "Vice President, CBRE Canada",
    image: P("angelo"),
  },
  {
    pull: "Instead of vague 'use AI for everything' advice, we got concrete guidance on what to focus on.",
    rest: "We left the sessions with a detailed outline of what we're doing now, and an executive summary on what to do next.",
    name: "David Murphy",
    role: "Vice Chairman, CBRE Central Florida",
  },

  {
    pull: "He taught the entire team how to build customized versions of AI tools for their specific use-cases.",
    rest: "His experience in the industry enables him to break down complex topics in a way that resonated with our audience.",
    name: "Jenna Hille, M.S.",
    role: "National Director of Strategy & Operations, Coldwell Banker Commercial",
  },
  {
    pull: "He does not just explain what is possible.",
    rest: "He shows how to take these tools from idea to implementation across our diverse departments like leasing, acquisitions, marketing, property management, accounting, construction, and development.",
    name: "Tim Murphy",
    role: "Senior Director, Marketing & Technology, NewMark Merrill Companies",
  },
  {
    pull: "He showed us how to use AI to move faster on marketing, and explored in detail how to build custom AI bots that can handle repetitive tasks in our business.",
    rest: "We brought Topher in to help our team get a better handle on how to use AI in commercial real estate.",
    name: "David Knight",
    role: "Partner, Sitings Realty Ltd",
  },
];

function CarouselCard({ t }) {
  return (
    <figure className="flex h-full w-[84vw] flex-none flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-5 sm:w-[460px] sm:p-6">
      <Stars />
      <blockquote className="mt-3 flex-1">
        <p className="text-base font-bold leading-snug text-white sm:text-lg">"{t.pull}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.rest}"</p>
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        {t.image ? (
          <img src={t.image} alt={t.name} loading="lazy" className="h-11 w-11 flex-none rounded-xl object-cover" />
        ) : (
          <Initials name={t.name} className="h-11 w-11 rounded-xl text-sm" />
        )}
        <span className="min-w-0 text-xs">
          <span className="block font-bold uppercase tracking-wider text-white">{t.name}</span>
          <span className="block text-slate-400">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function FlowingCarousel() {
  const group = (hidden) => (
    <div className="flex flex-none items-stretch gap-5 pr-5" aria-hidden={hidden || undefined}>
      {CAROUSEL.map((t) => (
        <CarouselCard key={t.name} t={t} />
      ))}
    </div>
  );
  return (
    <div className="relative mt-14 overflow-hidden motion-reduce:overflow-x-auto">
      <style>{`
        @keyframes wk-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .wk-track { animation: wk-marquee 90s linear infinite; }
        .wk-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .wk-track { animation: none; } .wk-track > div:last-child { display: none; } }
      `}</style>
      <div className="wk-track flex w-max">
        {group(false)}
        {group(true)}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-950 sm:w-24" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-950 sm:w-24" />
    </div>
  );
}

// ---------- 1. Hero ----------

function EventCard() {
  const items = [
    { icon: CalendarDays, label: EVENT.dateLong },
    { icon: Clock, label: EVENT.time },
    { icon: Video, label: EVENT.where },
    { icon: Ticket, label: "Free, by application" },
  ];
  return (
    <div className="mx-auto mt-9 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-4">
      {items.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center justify-center gap-2 bg-slate-950/70 px-3 py-3.5 text-sm font-semibold text-white">
          <Icon className="h-4 w-4 flex-none text-amber-400" />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const days = useDaysLeft();
  return (
    <section className="relative overflow-hidden rounded-b-[2.5rem] bg-slate-950 pb-20 text-white lg:rounded-b-[4rem] lg:pb-24">
      <GlowBackdrop reduceMotion={reduceMotion} />
      <div className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 pt-12 text-center sm:pt-14 lg:pt-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300 sm:text-sm"
          >
            Free live workshop for people who run CRE teams
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-4 max-w-5xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            How to build AI training your CRE team will <Scribble>actually use</Scribble>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl"
          >
            Your firm rolled out Copilot, ChatGPT, Claude or Gemini. A few people use it every day. Most opened it twice. In 45
            minutes, we'll show you the exact process we use to train CRE teams, so you can run it at your firm.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <EventCard />
            <div className="mt-8 flex flex-col items-center gap-3">
              <CtaButton size="lg" />
              <p className="text-sm text-slate-400">
                {days === 0
                  ? "Applications are closed."
                  : `75 seats maximum. Applications close ${EVENT.closesLong}${days ? ` (${days} day${days === 1 ? "" : "s"} left)` : ""}.`}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mx-auto mt-12"
          >
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-slate-500">
              We've trained teams and led workshops for
            </p>
            <div className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-10">
              {TRAINED.map((n) => (
                <span key={n} className="text-base font-black tracking-tight text-white/70 sm:text-lg">
                  {n}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <FlowingCarousel />
      </div>
    </section>
  );
}

// ---------- 2. The problem, as a story ----------

function Pain() {
  return (
    <section className="bg-slate-50 py-16 lg:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <motion.h2 {...fade} className="text-center text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Your firm bought the licenses, and most of the team <Scribble>opened them twice</Scribble>
        </motion.h2>
        <motion.div {...fade} className="mt-12 space-y-6 text-lg leading-relaxed text-slate-700 sm:text-xl">
          <p>
            A few people on your team use AI every day. <strong className="text-slate-900">Everyone else tried it once</strong>, got a
            generic answer, and went back to doing it the old way.
          </p>
          <p>
            The usual fix is a vendor demo or a generic course. It <strong className="text-slate-900">doesn't know what an OM, a rent
            roll or a BOV is</strong>, so people leave impressed and change nothing.
          </p>
          <p>
            And nobody checked the basics first: <strong className="text-slate-900">what your AI policy allows</strong>, which features
            your plan has turned on, and which parts of the job your people actually want help with.
          </p>
          <p className="text-xl font-bold text-slate-900 sm:text-2xl">
            That gap is a training problem. Training CRE teams is the work we do every week.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- 3. What you'll leave with ----------

const STEPS = [
  { title: "Start from your AI policy", body: "Use it to decide what you train, and what you don't." },
  { title: "Audit your plan and features", body: "Find out which plan and features your team has, and what each one unlocks." },
  { title: "Pick the workflows worth training", body: "Find them with a few stakeholder calls or a short team survey." },
  { title: "Run the session", body: "Our structure: the lay of the land, a prompting framework, demos on real work, then Q&A." },
  { title: "Split the firm into cohorts", body: "Group people by team and skill level, so nobody is lost and nobody is bored." },
  { title: "Keep it going after", body: "What to do after the training so people keep using it." },
];

function Steps() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fade} className="mx-auto max-w-3xl text-center">
          <Eyebrow>The workshop</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            The process we use, <Scribble>step by step</Scribble>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            No tool demos. We walk through how we run trainings for CRE teams, and what we've learned rolling AI out across
            a firm, so you can run each step at yours.
          </p>
        </motion.div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              {...fade}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-black text-white shadow-md shadow-blue-500/30">
                {i + 1}
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{s.body}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <CtaButton />
        </div>
      </div>
    </section>
  );
}

// ---------- 3b. What you get (offer stack). Playbook and 1:1 call are proposals pending Topher's OK. ----------

const GET = [
  {
    icon: Presentation,
    title: "The live workshop",
    body: "45 minutes with Topher, including Q&A. Bring the questions your rollout is stuck on.",
  },
  {
    icon: BookOpen,
    title: "The training playbook",
    tag: "Live attendees only",
    body: "The templates we use to plan a team training: policy checklist, feature audit, team survey, cohort planner and session outline. Firms pay us $6,850 to build their training roadmap. These are the 5 templates we build it with.",
  },
  {
    icon: PhoneCall,
    title: "A free 1:1 training plan call",
    body: "30 minutes with Topher after the workshop to map out your firm's training plan.",
  },
  {
    icon: PlayCircle,
    title: "The replay",
    body: "Can't make it live? Apply anyway. Approved applicants get the recording for a limited time.",
  },
];

function WhatYouGet() {
  return (
    <section className="bg-white pb-16 lg:pb-24">
      <div className="mx-3 rounded-[2rem] bg-slate-950 px-5 py-14 text-white sm:mx-4 sm:px-10 lg:rounded-[3rem] lg:px-16 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fade} className="mx-auto max-w-3xl text-center">
            <Eyebrow dark>Free, by application</Eyebrow>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              What you <Scribble>get</Scribble>
            </h2>
          </motion.div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {GET.map(({ icon: Icon, title, body, tag }, i) => (
              <motion.div
                key={title}
                {...fade}
                transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
                className="flex items-start gap-5 rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-7"
              >
                <div className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-md shadow-blue-500/30">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  {tag && (
                    <span className="mb-2 inline-block rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                      {tag}
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-slate-300">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <CtaButton size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- 4. One big quote ----------

function BigQuote() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <motion.figure {...fade} className="mx-auto max-w-4xl px-6 text-center">
        <Stars className="justify-center" />
        <blockquote className="mt-6 text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
          "We chose CRE AI Studio because we didn't want another AI training where everyone walks away impressed by the
          technology, but then goes right back to working the same way. That's exactly what we wanted out of the training. They
          nailed it."
        </blockquote>
        <figcaption className="mt-8 flex items-center justify-center gap-4 text-left">
          <Initials name="Josh Weiner" className="h-16 w-16 rounded-2xl text-lg" />
          <div>
            <p className="font-bold text-slate-900">Josh Weiner</p>
            <p className="text-sm text-slate-500">Principal, KLNB</p>
          </div>
        </figcaption>
      </motion.figure>
    </section>
  );
}

// ---------- 5. Is this for you? ----------

const FIT_YES = [
  "You run a team at a brokerage, an investment or asset management firm, an owner-operator, a developer, a property manager or a lender.",
  "Your firm has rolled out Copilot, ChatGPT, Claude or Gemini, or is choosing one now.",
  "A couple of people use it and you want the whole team using it.",
  "You want a process you can run yourself.",
];

function FitCheck() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2 {...fade} className="text-center text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Is this <Scribble>for you?</Scribble>
        </motion.h2>
        <motion.p {...fade} className="mx-auto mt-5 max-w-2xl text-center text-lg font-semibold text-slate-700">
          This workshop is only for people who lead a team or a company. No vendors.
        </motion.p>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <motion.div {...fade} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-9">
            <h3 className="text-2xl font-black text-slate-900">Yes, if:</h3>
            <ul className="mt-6 space-y-4">
              {FIT_YES.map((t) => (
                <li key={t} className="flex gap-3 text-lg leading-relaxed text-slate-700">
                  <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-blue-600 text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div {...fade} className="rounded-3xl bg-slate-50 p-7 ring-1 ring-slate-200 sm:p-9">
            <h3 className="text-2xl font-black text-slate-900">Not this time, if:</h3>
            <ul className="mt-6 space-y-4 text-lg leading-relaxed text-slate-700">
              <li className="flex gap-3">
                <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-slate-300 text-slate-700">
                  <X className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span>
                  You sell software, data, AI or other services to CRE firms. This room is for the people running CRE teams.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-slate-300 text-slate-700">
                  <X className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span>
                  You want to learn AI for yourself, not train a team.{" "}
                  <a href="/membership" className="font-semibold text-blue-600 underline underline-offset-2">
                    The CRE AI Studio membership
                  </a>{" "}
                  is built for that.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-slate-300 text-slate-700">
                  <X className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span>
                  You'd rather we train your team for you.{" "}
                  <a href="/training" className="font-semibold text-blue-600 underline underline-offset-2">
                    Request a training
                  </a>{" "}
                  instead.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---------- 6. Hosts ----------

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
      "11+ years in real estate private equity and asset management",
      "VP of Asset Management at PEAK; previously Carbon Real Estate Investments and DRA Advisors",
      "CPA",
      "Co-author of NAIOP's course on AI in Commercial Real Estate",
      "Industry leader in AI applications for asset management",
      "AI contributor for CRE Daily and founder of The IndustrAI newsletter",
    ],
  },
];

function Hosts() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fade} className="mx-auto max-w-3xl text-center">
          <Eyebrow>The team behind it</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Who you'll <Scribble>learn from</Scribble>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            We've trained teams at <strong className="text-slate-900">CBRE, KLNB, The Dermot Company and The Stubblebine Company</strong>,
            and led workshops for RE/MAX Commercial, SVN, CORFAC and CREDA. This workshop walks through that process.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FOUNDERS.map((f) => (
            <motion.div key={f.name} {...fade} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-5">
                <img src={f.image} alt={f.name} loading="lazy" className="h-24 w-24 flex-none rounded-2xl object-cover sm:h-28 sm:w-28" />
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{f.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Co-founder, CRE AI Studio</p>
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
      </div>
    </section>
  );
}

// ---------- 7. Application (native form) ----------

const ROLES = [
  "Owner, principal or managing partner",
  "Managing director or broker of record",
  "Operations, training or technology lead",
  "Team lead or broker",
  "Other role at a CRE firm",
  "Vendor, consultant or proptech",
];
const FIRM_TYPES = [
  "Brokerage",
  "Investment or asset management",
  "Owner-operator or developer",
  "Property management",
  "Lender or capital markets",
  "Other",
];
const TEAM_SIZES = ["1 to 10", "11 to 50", "51 to 200", "More than 200"];
const PLATFORMS = ["Microsoft Copilot", "ChatGPT", "Claude", "Gemini", "More than one", "None yet"];

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-800">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 transition-all focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100";

function Choice({ options, value, onChange }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={on}
            className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
              on ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/20" : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

// Two steps, as on Acquisition.com's workshop application: contact info first (saved right away, so a
// half-finished application still reaches us), then four one-click questions. No long-text box.
function ApplyForm() {
  const [step, setStep] = useState(1);
  const [recordId, setRecordId] = useState(null);
  const [f, setF] = useState({ name: "", email: "", company: "", role: "", firm_type: "", team_size: "", platform: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const pick = (k) => (v) => setF((p) => ({ ...p, [k]: v }));
  const isVendor = f.role === ROLES[ROLES.length - 1];

  const stepOne = async (e) => {
    e.preventDefault();
    setError("");
    if (!f.name.trim() || !f.email.trim() || !f.company.trim()) {
      setError("Please fill in all three fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      const rec = await base44.entities.WorkshopApplication.create({
        workshop: EVENT.slug,
        name: f.name.trim(),
        email: f.email.trim(),
        company: f.company.trim(),
        completed: false,
        ...getLeadAttribution(),
      });
      setRecordId(rec?.id || null);
    } catch (err) {
      console.error("Workshop step 1 save error:", err);
    }
    setSubmitting(false);
    setStep(2);
  };

  const stepTwo = async (e) => {
    e.preventDefault();
    setError("");
    if (!f.role || !f.firm_type || !f.team_size || !f.platform) {
      setError("Please answer all four questions.");
      return;
    }
    setSubmitting(true);
    const application = { workshop: EVENT.slug, ...f, completed: true };
    try {
      if (recordId) {
        await base44.entities.WorkshopApplication.update(recordId, application);
      } else {
        await base44.entities.WorkshopApplication.create({ ...application, ...getLeadAttribution() });
      }
      trackLeadSubmit("workshop_application", { workshop: EVENT.slug });
      try {
        if (typeof window !== "undefined" && typeof window.fbq === "function") {
          window.fbq("track", "Lead", { content_name: "workshop_application" });
        }
      } catch (pixelErr) {
        console.error("Pixel error:", pixelErr);
      }
      try {
        await base44.functions.invoke("notifyWorkshopApplication", { application });
      } catch (notifyErr) {
        console.error("Workshop notify error:", notifyErr);
      }
      setDone(true);
    } catch (err) {
      console.error("Workshop application error:", err);
      setError("Something went wrong. Please try again or email topher@creaistudio.com.");
    }
    setSubmitting(false);
  };

  const card = "rounded-3xl bg-white p-6 shadow-xl shadow-blue-900/10 ring-1 ring-slate-200 sm:p-8";
  const submitBtn = (label) => (
    <button
      type="submit"
      disabled={submitting}
      className="group mt-6 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-amber-500 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:opacity-90 disabled:opacity-60"
    >
      {submitting ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <>
          {label}
          <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </>
      )}
    </button>
  );
  const progress = (
    <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-500">
      <span>Step {step} of 2</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-amber-500 transition-all duration-500" style={{ width: step === 1 ? "50%" : "100%" }} />
      </div>
    </div>
  );

  if (done) {
    return (
      <div className={`${card} text-center sm:p-10`}>
        <CheckCircle2 className="mx-auto h-14 w-14 text-blue-600" />
        <h3 className="mt-5 text-2xl font-black text-slate-900">Application received</h3>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">
          We'll review it and email you within one business day. If you're in, you'll get the calendar invite and the Zoom link for{" "}
          {EVENT.dateShort} at {EVENT.timeShort}.
        </p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <form onSubmit={stepOne} noValidate className={card}>
        {progress}
        <div className="grid gap-5">
          <Field label="Full name">
            <input className={inputClass} value={f.name} onChange={set("name")} autoComplete="name" />
          </Field>
          <Field label="Work email">
            <input className={inputClass} type="email" value={f.email} onChange={set("email")} autoComplete="email" />
          </Field>
          <Field label="Company">
            <input className={inputClass} value={f.company} onChange={set("company")} autoComplete="organization" />
          </Field>
        </div>
        {error && <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>}
        {submitBtn("Continue")}
        <p className="mt-3 text-center text-sm text-slate-500">Two steps. Takes about a minute.</p>
      </form>
    );
  }

  return (
    <form onSubmit={stepTwo} noValidate className={card}>
      {progress}
      <div className="space-y-6">
        <Field label="Your role">
          <Choice options={ROLES} value={f.role} onChange={pick("role")} />
        </Field>
        {isVendor && (
          <p className="-mt-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Thanks for being upfront. This round is for people running CRE teams, so we may not have a seat for you. We'll let you
            know either way.
          </p>
        )}
        <Field label="What kind of firm?">
          <Choice options={FIRM_TYPES} value={f.firm_type} onChange={pick("firm_type")} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="How many people would use AI at your firm?">
            <select className={inputClass} value={f.team_size} onChange={set("team_size")}>
              <option value="" disabled>Choose one</option>
              {TEAM_SIZES.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="Which AI tool has your firm rolled out?">
            <select className={inputClass} value={f.platform} onChange={set("platform")}>
              <option value="" disabled>Choose one</option>
              {PLATFORMS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>
      </div>
      {error && <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>}
      {submitBtn("Apply for a free seat")}
      <button type="button" onClick={() => setStep(1)} className="mt-3 w-full text-center text-sm text-slate-500 hover:text-slate-700">
        Back
      </button>
    </form>
  );
}

function Apply() {
  const details = [
    { icon: CalendarDays, label: EVENT.dateLong },
    { icon: Clock, label: EVENT.time },
    { icon: Video, label: EVENT.where },
    { icon: Ticket, label: "Free. Applications close " + EVENT.closesLong },
  ];
  const next = [
    "Apply below. Two steps, about a minute.",
    "We read every application and reply within one business day.",
    "If you're in, you get the calendar invite and the Zoom link.",
  ];
  return (
    <section id="apply" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="mx-3 rounded-[2rem] bg-gradient-to-b from-blue-50 to-indigo-50/60 px-5 py-14 sm:mx-4 sm:px-10 lg:rounded-[3rem] lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div {...fade} className="lg:col-span-5">
            <Eyebrow>Apply</Eyebrow>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Apply for a <Scribble>free seat</Scribble>
            </h2>
            <ul className="mt-8 space-y-3">
              {details.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-lg font-semibold text-slate-800">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm ring-1 ring-blue-100">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm font-bold uppercase tracking-widest text-slate-500">What happens next</p>
            <ol className="mt-4 space-y-4">
              {next.map((t, i) => (
                <li key={t} className="flex gap-4 text-slate-700">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex flex-none -space-x-3">
                <img src={P("topher")} alt="Topher Stephenson" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
                <img src={P("jonathan")} alt="Jonathan Buckelew" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
              </div>
              <p className="text-slate-600">
                <span className="font-bold text-slate-900">Questions?</span> Email{" "}
                <a href="mailto:topher@creaistudio.com" className="font-semibold text-blue-600">topher@creaistudio.com</a>
              </p>
            </div>
          </motion.div>
          <motion.div {...fade} className="lg:col-span-7">
            <ApplyForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---------- 8. FAQ ----------

const FAQS = [
  { q: "What does it cost?", a: "Nothing. The workshop is free." },
  {
    q: "Why is there an application?",
    a: "75 seats maximum. It's part of our training protocol: the room has to be small enough for everyone to ask their questions. So this one is only for people who lead a team or a company. No vendors.",
  },
  {
    q: "Which AI tools does this cover?",
    a: "The process works whether your firm runs Microsoft Copilot, ChatGPT, Claude or Gemini. Tell us which one on the application.",
  },
  { q: "How do I join?", a: "Approved applicants get a calendar invite with the Zoom link." },
  {
    q: "Will it be recorded?",
    a: "Yes. Approved applicants get the replay for a limited time. The training playbook goes to people who attend live.",
  },
  {
    q: "Can you just train my team for us?",
    a: (
      <>
        Yes, that's most of what we do.{" "}
        <a href="/training" className="font-semibold text-blue-600 underline underline-offset-2">
          Request a training
        </a>{" "}
        and we'll reply within one business day.
      </>
    ),
  },
];

function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-white pb-16 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          You might be <Scribble>wondering</Scribble>
        </h2>
        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-bold text-slate-900">{item.q}</span>
                  <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition-colors ${isOpen ? "bg-blue-600 text-white" : "bg-white text-slate-700"}`}>
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && <div className="px-6 pb-6 text-base leading-relaxed text-slate-600">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- 9. Final CTA ----------

function FinalCta() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative overflow-hidden rounded-t-[2.5rem] bg-slate-950 text-white lg:rounded-t-[4rem]">
      <GlowBackdrop reduceMotion={reduceMotion} />
      <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 text-center lg:py-28">
        <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
          Get your team using the AI <Scribble>you already pay for</Scribble>
        </h2>
        <p className="mt-6 text-lg text-slate-300">
          Free. {EVENT.dateLong}, {EVENT.timeShort}. Applications close {EVENT.closesLong}.
        </p>
        <CtaButton size="lg" className="mt-9" />
        <p className="mt-4 text-sm text-slate-400">75 seats maximum.</p>
      </div>
    </section>
  );
}

export default function WorkshopTeamTraining() {
  usePageMeta({
    title: "Free Workshop: How to Build AI Training for Your CRE Team | CRE AI Studio",
    description:
      "A free live workshop for people who run commercial real estate teams. See the exact process CRE AI Studio uses to train CRE teams on Copilot, ChatGPT, Claude and Gemini. Seats by application.",
    path: "/workshops/team-training",
    appendSiteName: false,
  });

  // Draft: keep out of search until launch.
  useEffect(() => {
    setMeta("robots", "noindex, nofollow");
    return () => document.head.querySelector('meta[name="robots"]')?.remove();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Pain />
      <Steps />
      <WhatYouGet />
      <BigQuote />
      <FitCheck />
      <Hosts />
      <Apply />
      <Faqs />
      <FinalCta />
    </div>
  );
}
