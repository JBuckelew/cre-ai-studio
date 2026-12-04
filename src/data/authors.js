// Founder author profiles for articles credited to a person (newsletter-adapted use cases).
export const AUTHORS = {
  topher: {
    key: "topher",
    name: "Topher Stephenson",
    role: "Co-founder, CRE AI Studio",
    url: "https://creaistudio.com/about",
    image: "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3/91db4f179_instructor-topher-v2.jpg",
    bio: "Topher has 11+ years in commercial real estate technology and brokerage. He trains CRE professionals on AI tools, speaks at industry events and has trained CRE teams on AI since 2023.",
    sameAs: ["https://www.linkedin.com/in/tophernow/", "https://x.com/TopherNow"],
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/tophernow/" },
      { label: "X", url: "https://x.com/TopherNow" },
    ],
  },
  jonathan: {
    key: "jonathan",
    name: "Jonathan Buckelew",
    role: "Co-founder, CRE AI Studio",
    url: "https://creaistudio.com/about",
    image: "https://media.base44.com/images/public/68a7d83d574299e5af5ccbd3/8c4abcfa5_instructor-jonathan-v2.jpg",
    bio: "Jonathan has 10+ years in real estate private equity. He brings the investment, asset management and finance view from real deal work.",
    sameAs: ["https://www.linkedin.com/in/jonathan-buckelew/"],
    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/jonathan-buckelew/" }],
  },
};

export function getAuthor(key) {
  return key ? AUTHORS[key] || null : null;
}

// schema.org Person for Article.author
export function authorJsonLd(key) {
  const a = getAuthor(key);
  if (!a) return null;
  return {
    "@type": "Person",
    "@id": `https://creaistudio.com/about#${a.key}`,
    name: a.name,
    jobTitle: a.role,
    url: a.url,
    image: a.image,
    sameAs: a.sameAs,
    worksFor: { "@id": "https://creaistudio.com/#organization" },
  };
}
