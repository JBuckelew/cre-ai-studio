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
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Play,
} from "lucide-react";
import { usePageMeta, setMeta } from "@/hooks/usePageMeta";
import MembershipPricing from "@/components/pricing/MembershipPricing";

// DRAFT community-first landing page (branch "membership-landing-draft").
// Round 2 (12/8): rebuilt section by section on the pattern of Tom Ross's learn.community page:
// logo row + photo testimonial carousel under the hero, member video, 6 icon feature cards,
// illustrated pain story, stacked "everything you get inside" panel, founder story, FAQ accordion.
// Every CTA scrolls to the one pricing box. Checkout links live in src/lib/membershipPricing.js.
// Member video source: Projects/Tom Coaching/community-revamp-2026-11/graphics/member-video/
// Pain illustration: graphics/landing-illustrations/pain.png (Gemini, Studio palette)

const MEDIA = "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3";
const SHOTS = {
  tutorials: `${MEDIA}/47e7094e3bbfa8e89612129cb1eaf020_studio-landing-outcome-1-tutorials.webp`,
  skills: `${MEDIA}/ea2e8ffe80211d53f0af504100accbf6_studio-landing-outcome-2-skills.webp`,
  live: `${MEDIA}/f4837d49cde9ac11f8b1a3b05ce2ac7e_studio-landing-outcome-3-live.webp`,
  calls: `${MEDIA}/9998b778f7a991e4f95c56d61702c797_studio-landing-outcome-4-calls.webp`,
  cohort: `${MEDIA}/c1f527fb51d5d6519a2059b4f8ac12fa_studio-landing-cohort-claude-course.webp`,
  pain: `${MEDIA}/35282f81325ba7293531422628c32cf7_studio-landing-pain.webp`,
};
const VIDEO = {
  src: "https://media.base44.com/videos/public/68a7d83d574299e5af5ccbd3/0f140a262c482fc90d677f7ccf994e66_studio-member-testimonials-v6.mp4",
  poster: `${MEDIA}/aa3db1f153e472e750ea5f147c018412_studio-member-testimonials-v6-poster.jpg`,
};
const PEOPLE = {
  daniel: `${MEDIA}/63884ca7619f498f80f7b2331b4385ff_daniel-levison-creda.jpg`,
  matt: `${MEDIA}/b428412eb_1776045540808.png`,
  sam: `${MEDIA}/1a0d11481d4c44510dfe311abde11817_sam-harrell.png`,
  mark: `${MEDIA}/e425a26c95c8a05bf20a95504a3997e0_mark-robinson.jpg`,
  zev: `${MEDIA}/1226b1e77cc7a79918e36224fdd1fde6_zev-nagel.jpg`,
  jack: `${MEDIA}/4138deafe1d12c5602bef4cd5c39d8d5_jack-holuba.jpg`,
  milo: `${MEDIA}/ae79b88ee2f04426bee88d96c8cc14c5_milo-spector.jpg`,
  shawn: `${MEDIA}/607cd60ceddc1433aa6569a762b613bf_shawn-johanson.jpg`,
  topher: `${MEDIA}/322d838439ba3ed8783d0a7047f8b9f8_topher-stephenson-headshot.jpg`,
  jonathan: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/fc8bc390b_Jonathan-Copy.jpg",
};
const LOGOS = [
  { name: "CREDA", src: `${MEDIA}/5ea5b3647062ae796297d4cc6598bce2_logo-creda-white.png`, h: "h-9 sm:h-11" },
  { name: "RE/MAX Commercial", src: `${MEDIA}/c150c8953acf95b2d398114cdd48b7ca_logo-remax-white.png`, h: "h-9 sm:h-11" },
  { name: "CORFAC International", src: `${MEDIA}/438ea72c65ac5922521f8ababab233b3_logo-corfac-white.png`, h: "h-10 sm:h-12" },
  { name: "SVN International", src: "/logos/svn-white.svg", h: "h-10 sm:h-12" },
];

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

function CtaButton({ children = "Start your 7-day free trial", size = "md", className = "" }) {
  const sizes = { md: "px-8 py-4 text-base sm:text-lg", lg: "px-10 py-5 text-lg sm:text-xl" };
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

function Eyebrow({ children, dark = false, className = "" }) {
  return (
    <p className={`text-sm font-bold uppercase tracking-widest ${dark ? "text-blue-300" : "text-blue-600"} ${className}`}>
      {children}
    </p>
  );
}

// Hand-drawn underline under one word of a headline, as on Tom's page.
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

function Initials({ name, className = "" }) {
  const initials = name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div
      className={`flex flex-none items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-2xl font-black text-white ${className}`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

// Tom's testimonial card: large rounded-square photo on the left, quote, bold name, small role.
function StoryCard({ quote, name, role, image, dark = false, className = "" }) {
  const photo = "h-24 w-24 rounded-2xl sm:h-32 sm:w-32";
  return (
    <figure
      className={`flex h-full flex-col gap-5 rounded-3xl p-5 sm:flex-row sm:p-6 ${
        dark ? "border border-white/10 bg-white/[0.07] backdrop-blur" : "border border-blue-100 bg-blue-50/70"
      } ${className}`}
    >
      {image ? (
        <img src={image} alt={name} loading="lazy" className={`${photo} flex-none object-cover`} />
      ) : (
        <Initials name={name} className={photo} />
      )}
      <div className="flex flex-col">
        <Stars />
        <blockquote className={`mt-3 text-base leading-relaxed sm:text-[1.05rem] ${dark ? "text-slate-100" : "text-slate-800"}`}>
          "{quote}"
        </blockquote>
        <figcaption className="mt-auto pt-4">
          <p className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>{name}</p>
          <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>{role}</p>
        </figcaption>
      </div>
    </figure>
  );
}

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

const fade = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

// ---------- 1. Hero: who it's for, outcome, CTA, broad community testimonial, featured-at logos ----------

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="bg-slate-50 px-3 pt-3 pb-6 sm:px-4 sm:pt-4">
      <DarkCard className="mx-auto max-w-screen-2xl">
        <style>{`@keyframes hero-sheen { 0% { background-position: 0% center; } 100% { background-position: 100% center; } }`}</style>
        <div className="px-6 pt-10 pb-10 sm:px-10 sm:pt-14 lg:px-16 lg:pt-16">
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
                  <svg aria-hidden="true" viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full sm:-bottom-2 sm:h-3">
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
                  style={{ backgroundImage: "linear-gradient(90deg, #a855f7, #ec4899, #f97316, #ec4899, #a855f7)", backgroundSize: "300% auto" }}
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
                CRE AI Studio is the community for commercial real estate professionals who want to save time, win more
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
                  <p className="font-semibold text-slate-200">Join hundreds of CRE professionals</p>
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
              <StoryCard
                dark
                quote="CRE Studio is the best resource I have found for real estate professionals who want to bring AI into their business. Topher and Jonathan show you live what works, where it works, and when it doesn't. No slop about automating your business overnight. Real use cases, real examples, in real time."
                name="Zev Nagel"
                role="Qemach Capital; Former COO, Decron Properties"
                image={PEOPLE.zev}
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-14 border-t border-white/10 pt-8"
          >
            <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-400">Featured at</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:gap-x-16">
              {LOGOS.map((l) => (
                <img key={l.name} src={l.src} alt={l.name} className={`${l.h} w-auto opacity-70 transition-opacity hover:opacity-100`} />
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-slate-400">
              Also on Multifamily Media, Social Surge with Mo Regalado and CRE Daily
            </p>
          </motion.div>
        </div>
      </DarkCard>
    </section>
  );
}

// ---------- 2. Photo testimonial carousel, straight under the hero ----------

const CAROUSEL = [
  {
    quote:
      "Since joining the platform, I'm reclaiming hours every single week. What once took me hours to compile and format now gets done in a fraction of the time using the step-by-step workflows and automation templates CREai is providing.",
    name: "Daniel Levison",
    role: "CEO, CRE Holdings USA",
    image: PEOPLE.daniel,
  },
  {
    quote: "I ran your Prospecting Pipeline Claude skill against one I built myself. Yours was much better!",
    name: "Sam Harrell",
    role: "Industrial Broker",
    image: PEOPLE.sam,
  },
  {
    quote:
      "The results speak for themselves. A junior team member left earlier this year, yet my team's output, including my own, has only increased.",
    name: "Jack Holuba",
    role: "Private Family Office CRE Platform Executive",
    image: PEOPLE.jack,
  },
  {
    quote:
      "CRE AI Studio is great for people in the CRE space of all different levels. It has tutorials, skills, and even a community board. One of the biggest wins for me personally is that they are testing several different platforms for use cases, which saves me a lot of time when I am considering my tech stack. I would highly recommend.",
    name: "Milo Spector",
    role: "Pathway Capital Group",
    image: PEOPLE.milo,
  },
  {
    quote:
      "I came into the cohort using Claude like a search engine. I left building custom reports that show my clients where their portfolios are leaking performance. Just as valuable is the network of CRE professionals I've met who are leaning into AI the same way.",
    name: "Tricia Walthorn",
    role: "Founder, OnwardCRE",
  },
];

function Carousel() {
  const track = useRef(null);
  const scroll = (dir) => track.current?.scrollBy({ left: dir * Math.min(track.current.clientWidth * 0.85, 620), behavior: "smooth" });
  return (
    <section className="bg-slate-50 pt-10 pb-16 lg:pt-14 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow>From the community</Eyebrow>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Kind words from members</h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => scroll(d)}
                aria-label={d < 0 ? "Previous testimonials" : "Next testimonials"}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600"
              >
                {d < 0 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div
        ref={track}
        className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CAROUSEL.map((t) => (
          <div key={t.name} className="w-[86vw] flex-none snap-start sm:w-[540px]">
            <StoryCard {...t} className="bg-white" />
          </div>
        ))}
      </div>
      <div className="mx-auto mt-4 max-w-7xl space-y-2 px-4 sm:px-6 lg:px-8">
        <DraftNote>
          Milo's written quote is from Topher's 11/27 note to self and is not in his video; confirm where it came from.
          No photo for Tricia Walthorn yet (initials shown).
        </DraftNote>
      </div>
    </section>
  );
}

// ---------- 3. Member video ----------

const STRIP = [PEOPLE.daniel, PEOPLE.sam, PEOPLE.matt, PEOPLE.mark, PEOPLE.zev, PEOPLE.jack, PEOPLE.milo];

// Each line is quoted word for word from the video; t = second it starts in the cut (from the build cutlog).

const SPEAKERS = [
  {
    key: "shawn",
    name: "Shawn Johanson",
    role: "Owner, Sona Investments",
    image: PEOPLE.shawn,
    lines: [
      { t: 0, text: "It has really enhanced my business." },
      { t: 16.37, text: "Incredible mastermind group." },
      { t: 33.32, text: "This is the place to come." },
    ],
  },
  {
    key: "matt",
    name: "Matt Cooper, CCIM",
    role: "Principal Broker, Stride Commercial",
    image: PEOPLE.matt,
    lines: [
      { t: 2.62, text: "They've helped us build something that I think is pretty unique." },
      { t: 7.82, text: "I talked to Topher and Jonathan on a few different occasions and give them a lot of credit in terms of where we are now, eight months into the business." },
      { t: 29.77, text: "If you are considering joining the Studio, you're welcome to give me a shout." },
    ],
  },
  {
    key: "milo",
    name: "Milo Spector",
    role: "Pathway Capital Group",
    image: PEOPLE.milo,
    lines: [
      { t: 6.56, text: "There's a big community in there." },
      { t: 19.1, text: "Whenever we have questions about something that may be a little bit more niche, or want to get an actual broker's opinion on something, and that's also another really good resource for it." },
    ],
  },
];
const BEATS = SPEAKERS.flatMap((s) => s.lines.map((l) => ({ ...l, speaker: s.key }))).sort((a, b) => a.t - b.t);
const END_CARD = 36.22;

function MemberVideo() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [now, setNow] = useState(0);
  const active = !started || now >= END_CARD ? null : [...BEATS].reverse().find((b) => now >= b.t - 0.05);

  const play = (t) => {
    const v = ref.current;
    if (!v) return;
    if (typeof t === "number") v.currentTime = t > 0 ? t + 0.1 : 0; // +0.1 s so the first frame is the speaker, not the previous cut
    setStarted(true);
    v.play();
  };

  return (
    <section className="bg-white px-3 py-16 sm:px-4 lg:py-24">
      <div className="mx-auto max-w-7xl px-1 sm:px-4 lg:px-6">
        <motion.div {...fade} className="mx-auto max-w-3xl text-center">
          <Eyebrow>Hear it from members</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Three members, <Scribble>40 seconds</Scribble>
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            Matt, Shawn and Milo on what the Studio and its community have done for their business.
          </p>
        </motion.div>

        <motion.div {...fade} className="mt-12">
          <DarkCard>
            <div className="p-4 sm:p-6 lg:p-10">
              <div className="mx-auto max-w-5xl">
                <div className="relative overflow-hidden rounded-2xl bg-black shadow-2xl shadow-black/40 ring-1 ring-white/10">
                  <video
                    ref={ref}
                    src={VIDEO.src}
                    poster={VIDEO.poster}
                    controls={started}
                    playsInline
                    preload="metadata"
                    onPlay={() => setStarted(true)}
                    onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
                    className="aspect-video w-full"
                  >
                    Your browser does not play this video.
                  </video>
                  {!started && (
                    <button
                      type="button"
                      onClick={() => play(0)}
                      aria-label="Play the member video"
                      className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                    >
                      <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-2xl transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
                        <span className="absolute inset-0 animate-ping rounded-full bg-white/30 motion-reduce:animate-none" aria-hidden="true" />
                        <Play className="ml-1 h-8 w-8 fill-blue-600 text-blue-600 sm:h-10 sm:w-10" />
                      </span>
                      <span className="absolute bottom-4 left-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur sm:bottom-6 sm:left-6 sm:text-sm">
                        0:40 &middot; sound on
                      </span>
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-8 lg:mt-10">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">In their words</p>
                  <p className="text-sm text-slate-400">Tap a line to jump to it.</p>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {SPEAKERS.map((s) => {
                    const speaking = active?.speaker === s.key;
                    return (
                      <div
                        key={s.key}
                        className={`rounded-2xl border p-4 transition-colors duration-300 ${
                          speaking ? "border-amber-400/60 bg-white/10" : "border-white/10 bg-white/[0.04]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img src={s.image} alt={s.name} loading="lazy" className="h-12 w-12 flex-none rounded-full object-cover ring-2 ring-white/20" />
                          <div className="min-w-0">
                            <p className="font-bold text-white">{s.name}</p>
                            <p className="truncate text-sm text-slate-400">{s.role}</p>
                          </div>
                        </div>
                        <ul className="mt-3 space-y-1">
                          {s.lines.map((l) => {
                            const on = active?.t === l.t;
                            return (
                              <li key={l.t}>
                                <button
                                  type="button"
                                  onClick={() => play(l.t)}
                                  className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-sm leading-snug transition-colors ${
                                    on ? "bg-amber-400/15 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                                  }`}
                                >
                                  <span className={`mt-0.5 flex-none font-mono text-xs ${on ? "text-amber-300" : "text-blue-300"}`}>
                                    {`0:${String(Math.floor(l.t)).padStart(2, "0")}`}
                                  </span>
                                  <span>"{l.text}"</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </DarkCard>
        </motion.div>

        <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
            <div className="flex -space-x-3">
              {STRIP.map((src) => (
                <img key={src} src={src} alt="" className="h-11 w-11 rounded-full border-2 border-white object-cover shadow" />
              ))}
            </div>
            <p className="text-slate-600">
              <span className="font-bold text-slate-900">Join hundreds of CRE professionals</span>
              <br className="hidden sm:block" /> putting AI to work
            </p>
          </div>
          <CtaButton />
        </div>
        <div className="mt-8">
          <DraftNote>
            v6 (40 s): eight beats from Matt Cooper, Milo Spector and Shawn Johanson, recut from a Fable review. Matt says
            "give me a shout"; confirm he is fine with that running on a public page. Shawn identified from his Circle
            photo; confirm.
          </DraftNote>
        </div>
      </div>
    </section>
  );
}

// ---------- 4. Feature cards (what you get) ----------

const FEATURES = [
  { icon: GraduationCap, title: "Use-Case Tutorials", body: "Step-by-step video lessons built around real CRE tasks. New lessons every week." },
  { icon: Wand2, title: "Ready-to-use AI skills", body: "Skills for rent roll and T12 analysis, variance reviews, investor reports and due diligence checklists." },
  { icon: CalendarDays, title: "Three live sessions a month", body: "AI Basics Office Hours, the Claude Update Call and a Live Q&A." },
  { icon: PhoneCall, title: "1:1 calls with the founders", body: "A complimentary 1:1 with Jonathan and Topher when you join, then one every quarter." },
  { icon: MessageCircle, title: "Answers within 24 hours", body: "Post a question in Ask Questions and the founders answer within 24 hours." },
  { icon: Users, title: "A community of CRE pros", body: "Hundreds of CRE pros putting AI to work and sharing what works." },
];

function Features() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fade} className="mx-auto max-w-3xl text-center">
          <Eyebrow>What's included</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Everything you need to <Scribble>put AI to work</Scribble>
          </h2>
        </motion.div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              {...fade}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className="flex items-start gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg sm:p-7"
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
        <div className="mt-12 text-center">
          <CtaButton />
        </div>
      </div>
    </section>
  );
}

// ---------- 5. The problem, told as a story ----------

function Pain() {
  return (
    <section className="bg-white py-16 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2 {...fade} className="mx-auto max-w-4xl text-center text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Figuring out AI on your own is <Scribble>harder</Scribble> than it looks
        </motion.h2>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div {...fade} className="overflow-hidden rounded-[2rem] bg-[#EEF0F8] ring-1 ring-blue-100">
            <img src={SHOTS.pain} alt="A CRE professional overwhelmed by chat windows, documents and new tools" className="w-full" loading="lazy" />
          </motion.div>
          <motion.div {...fade} className="space-y-5 text-lg leading-relaxed text-slate-700">
            <p>
              You know <strong className="text-slate-900">AI is changing how CRE work gets done</strong>, and you feel behind.
            </p>
            <p>
              You use ChatGPT or Claude like a search engine and <strong className="text-slate-900">get generic answers back</strong>.
              New tools ship every week, and you don't have time to test them all to find the ones worth using.
            </p>
            <p>
              Generic AI courses <strong className="text-slate-900">don't know what an OM, a rent roll or a BOV is</strong>. And when
              you get stuck, <strong className="text-slate-900">there's no one in your corner</strong> who knows both AI and your
              business.
            </p>
            <p className="text-xl font-bold text-slate-900">That's why we built CRE AI Studio.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---------- 6. Everything you get inside (stacked, full width) ----------

const INSIDE = [
  {
    title: "Get confident with the tools",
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
      image: PEOPLE.matt,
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
    testimonial: {
      quote:
        "With the Cohort's direction, we've built our own Claude skills for scoring sites, screening deals, sourcing off-market properties and drafting LOIs, so work that used to take me days of grinding now comes back in a fraction of the time and in our format.",
      name: "Mark Robinson, CCIM",
      role: "Principal, PrimeSite",
      image: PEOPLE.mark,
    },
  },
];

function InsideRow({ item, flip }) {
  return (
    <motion.div {...fade} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={`relative ${flip ? "lg:order-2" : ""}`}>
        <div className="rounded-[2rem] bg-white p-3 shadow-xl shadow-blue-900/10 ring-1 ring-blue-100 sm:p-4">
          <img src={item.image} alt={item.alt} loading="lazy" className="w-full rounded-2xl" />
        </div>
        {item.founders && (
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-slate-100">
            <div className="flex flex-none -space-x-3">
              <img src={PEOPLE.topher} alt="Topher Stephenson" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
              <img src={PEOPLE.jonathan} alt="Jonathan Buckelew" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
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
          <StoryCard {...item.testimonial} className="bg-white" />
        </div>
      )}
    </motion.div>
  );
}

function Inside() {
  return (
    <section id="inside" className="bg-white px-3 pb-16 sm:px-4 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 pt-4 text-center">
        <motion.div {...fade}>
          <Eyebrow>The fix</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            A community built only for <Scribble>commercial real estate</Scribble>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            CRE AI Studio is run by commercial real estate professionals who use these tools on real work. We teach what
            works, show you what doesn't, and help you apply it to your own deals.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Every lesson, skill and live session starts from a CRE task: screening OMs, cleaning rent rolls, underwriting,
            prospecting, reporting to owners and investors.
          </p>
        </motion.div>
      </div>
      <div className="mx-auto mt-14 max-w-screen-2xl rounded-[2rem] bg-gradient-to-b from-blue-50 to-indigo-50/60 px-5 py-14 sm:px-10 lg:rounded-[3rem] lg:px-16 lg:py-20">
        <p className="text-center text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Everything you get inside:</p>
        <div className="mx-auto mt-14 max-w-6xl space-y-20 lg:space-y-28">
          {INSIDE.map((item, i) => (
            <InsideRow key={item.title} item={item} flip={i % 2 === 1} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <CtaButton size="lg" />
        </div>
      </div>
    </section>
  );
}

// ---------- 7. Founders ----------

const FOUNDERS = [
  {
    name: "Topher Stephenson",
    image: PEOPLE.topher,
    bio: "11+ years applying tech in CRE across marketing, leasing and brokerage management. Former Managing Director of The Boulos Company. Keynote speaker at the CREDA Annual Conference, RE/MAX Commercial Global Symposium, CORFAC International Summit and SVN International.",
  },
  {
    name: "Jonathan Buckelew",
    image: PEOPLE.jonathan,
    bio: "10+ years in real estate private equity and multifamily asset management.",
  },
];

function Founders() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fade} className="mx-auto max-w-3xl text-center">
          <Eyebrow>Who you'll learn from</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Hey, we're <Scribble>Topher and Jonathan</Scribble>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            We live in your world, marketing properties, pushing deals across the finish line, managing portfolios. We'll
            teach you to streamline your CRE workflows using the same tools we're using in the field every single day.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FOUNDERS.map((f) => (
            <motion.div key={f.name} {...fade} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                <img src={f.image} alt={f.name} loading="lazy" className="h-full w-full object-cover object-top" />
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-2xl font-black text-slate-900">{f.name}</h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Co-founder</p>
                <p className="mt-3 leading-relaxed text-slate-600">{f.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6">
          <DraftNote>
            Jonathan's bio is from the homepage founder card and the consulting reference. Jonathan to confirm or extend.
          </DraftNote>
        </div>
      </div>
    </section>
  );
}

// ---------- 8. FAQ (heading left, accordion cards right) ----------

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
  { q: "How does the free trial work?", a: "The first 7 days are free, then $100 a month or $960 a year. Cancel anytime." },
  {
    q: "Monthly or annual?",
    a: "Annual is $960 a year, 20% less than monthly, and includes a seat in the January 2027 Claude Cohort.",
  },
  {
    q: "How do the 1:1 calls work?",
    a: "A complimentary 1:1 with Jonathan and Topher when you join, then one call per quarter, booked from inside the community.",
  },
];

function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-slate-100 py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
              You might be <Scribble>wondering</Scribble>
            </h2>
            <div className="mt-8 flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm">
              <div className="flex flex-none -space-x-3">
                <img src={PEOPLE.topher} alt="Topher Stephenson" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
                <img src={PEOPLE.jonathan} alt="Jonathan Buckelew" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
              </div>
              <p className="text-slate-600">
                <span className="font-bold text-slate-900">Still have a question?</span> Members get answers from the founders
                within 24 hours.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-3 lg:col-span-7">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-bold text-slate-900">{f.q}</span>
                  <span
                    className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition-colors ${
                      isOpen ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && <div className="px-6 pb-6 text-base leading-relaxed text-slate-600">{f.a}</div>}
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
  return (
    <section className="bg-slate-100 px-3 pb-6 sm:px-4">
      <DarkCard className="mx-auto max-w-screen-2xl">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center lg:py-28">
          <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
            Put AI to work in your CRE business{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-orange-300 bg-clip-text text-transparent">this week</span>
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
      "The community for commercial real estate professionals who want to save time, win more deals, execute work, and accomplish their goals with AI. Start a 7-day free trial.",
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
      <Carousel />
      <MemberVideo />
      <Features />
      <Pain />
      <Inside />
      <Founders />
      <div className="bg-slate-50 py-16 lg:py-24">
        <MembershipPricing id="pricing" />
      </div>
      <Faqs />
      <FinalCta />
    </div>
  );
}
