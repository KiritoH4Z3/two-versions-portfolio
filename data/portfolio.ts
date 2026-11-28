// All copy and facts for the site. Began as the prototype's renderVals, then
// grew the founder content. tests/voice.test.ts reads every string in this
// file; tests/zeqlar-facts.test.ts checks the ZEQLAR block against the
// company site's own words (tests/fixtures/zeqlar-facts.txt).

export type World = "landing" | "human" | "professional";

export interface Project {
  num: number;
  title: string;
  desc: string;
  tags: string[];
  metric: string;
  link: string;
  linkLabel: string;
}

export interface Stat {
  n: number;
  suf: string;
  l: string;
}

export interface Experience {
  role: string;
  org: string;
  detail: string;
}

export interface Hobby {
  name: string;
  tag: string;
  blurb: string;
  slot: string;
  img: string;
}

export interface FlagshipStep {
  label: string;
  title: string;
  body: string;
  link?: string;
  linkLabel?: string;
}

// Shape-identical to Stat on purpose — StatCell/useCountUp render these directly.
export interface FlagshipMetric {
  n: number;
  suf: string;
  l: string;
}

export interface Flagship {
  id: "quickquote" | "wajib";
  name: string;
  kicker: string;
  oneLiner: string;
  steps: FlagshipStep[];
  metrics: FlagshipMetric[];
  stack: string[];
  link?: string;
  linkLabel?: string;
  badge?: string;
  // "quote" draws the CSS mock beside the story; "video" plays a recorded demo across the full width above it.
  mock: "quote" | "video";
  mockImg?: string; // set to a /assets path later to swap the CSS mock for a real screenshot
  video?: { src: string; poster: string; label: string; caption: string };
}

export interface ServiceItem {
  title: string;
  body: string;
}

/** The deployed origin. Canonical URLs, Open Graph and the sitemap build on it. */
export const SITE = {
  url: "https://ahazeq.vercel.app",
  name: "Abdullah Mohammed Hazeq",
  title: "Abdullah Mohammed Hazeq, founder of ZEQLAR",
  description:
    "Founder of ZEQLAR Solutions FZE - LLC in the UAE and open to new roles in tech. I design and build software and AI systems, and ship my own products: QuickQuote and Wajib.",
  routes: {
    landing: "/",
    professional: "/professional/",
    human: "/human/",
  },
  titles: {
    landing: "Abdullah Mohammed Hazeq, founder of ZEQLAR",
    professional: "Abdullah Hazeq, founder and AI builder | ZEQLAR",
    human: "Abdullah Hazeq, the human side",
  },
  descriptions: {
    landing:
      "Founder of ZEQLAR Solutions FZE - LLC in the UAE and open to new roles in tech. I design and build software and AI systems, and ship my own products: QuickQuote and Wajib.",
    professional:
      "Founder of ZEQLAR and open to new roles. I design and build software and AI systems for UAE companies. Flagship builds, client work, experience and how to reach me.",
    human:
      "The person behind the work: what my name means, why I build, competitive gaming, sim racing, photography and the people I build with.",
  },
} as const;

export const CONTACT = {
  email: "ahazeq.mena@gmail.com",
  linkedin: "https://linkedin.com/in/abdullahmhazeq",
  github: "https://github.com/KiritoH4Z3",
  whatsapp: "https://wa.me/971564006697",
  resume: "/assets/Abdullah-Hazeq-Resume.pdf",
  footer: "ahazeq.mena@gmail.com · +971 56 400 6697 (WhatsApp) · United Arab Emirates",
} as const;

export const skills: string[] = [
  "AI Engineering",
  "Multi-Agent Systems · RAG",
  "Local AI · Ollama",
  "React · Next.js · TypeScript",
  "UI/UX Design",
  "Python · FastAPI",
  "Supabase · SQL",
  "Automation (n8n · Make)",
  "Deep Learning",
  "Client Scoping",
];

export const marquee: string[] = [
  "ZEQLAR",
  "AI Systems",
  "QuickQuote",
  "Leadership",
  "Sim Racing",
  "Wajib",
  "Published Research",
  "Photography",
  "Agentic Workflows",
  "Founder Mode",
  "Badminton",
  "Travel",
  "eSports Ops",
  "Go Karting",
  "Solutions",
];

// Counted 2026-11-18: test definitions across the 16 repositories with 2026
// work (4,148), sites live in production (zeqlar.com, eventimesports.ae,
// msytca.ae, QuickQuote, this portfolio). The rest are the CV's own figures.
export const stats: Stat[] = [
  { n: 4000, suf: "+", l: "Automated tests written in 2026" },
  { n: 5, suf: "", l: "Sites and apps live" },
  { n: 3, suf: "x", l: "Client throughput from one AI pipeline" },
  { n: 95, suf: "%", l: "IT incidents fixed on first contact" },
  { n: 70, suf: "%", l: "Fewer on-site event failures" },
  { n: 1, suf: "", l: "Peer-reviewed paper" },
];

export const projects: Project[] = [
  {
    num: 1,
    title: "Eventime Sports",
    desc: "The website for a cricket sourcing and distribution company in Ajman Free Zone. Built to the client's approved design down to the pixel, with every departure from it written down.",
    tags: ["Client work", "Next.js", "Design fidelity"],
    metric: "Live · eventimesports.ae",
    link: "https://eventimesports.ae",
    linkLabel: "Visit site",
  },
  {
    num: 2,
    title: "MS Young Talents Cricket Academy",
    desc: "The website for a youth cricket, swimming and gym academy in Sharjah. Parents can enquire online, and every enquiry lands in a database the academy owns.",
    tags: ["Client work", "Next.js", "Supabase"],
    metric: "Live · msytca.ae",
    link: "https://msytca.ae",
    linkLabel: "Visit site",
  },
  {
    num: 3,
    title: "Ask Hana",
    desc: "A RAG chatbot that answers from a small document set with citations, and declines when the documents are silent. Runs on Claude or a local model.",
    tags: ["RAG", "ChromaDB", "Ollama"],
    metric: "38 of 38 golden questions",
    link: "https://github.com/KiritoH4Z3/ask-hana",
    linkLabel: "GitHub",
  },
  {
    num: 4,
    title: "Signal",
    desc: "An AI market-intelligence parser that turns noisy financial chatter into structured, actionable signal. Open source: bring your own API key.",
    tags: ["LLM", "Parsing", "Markets"],
    metric: "171 tests · open source",
    link: "https://github.com/KiritoH4Z3/signal-ai-parser",
    linkLabel: "GitHub",
  },
  {
    num: 5,
    title: "Deepfake Detection Framework",
    desc: "A hybrid EfficientNet + LSTM model that flags synthetic video. Grad-CAM showed me it was reading JPEG artifacts instead of faces, so I fixed the data and validated it again.",
    tags: ["EfficientNet", "LSTM", "Grad-CAM"],
    metric: "80% accuracy · Distinction",
    link: "https://github.com/KiritoH4Z3/Deepfake-Detection-Framework",
    linkLabel: "GitHub",
  },
  {
    num: 6,
    title: "Food Recommendation System",
    desc: "Peer-reviewed research as sole first author: a hybrid recommender (TF-IDF + collaborative filtering) that beat every single-method baseline. Published in JATI Journal, Vol. 8 No. 2.",
    tags: ["NLP", "Hybrid Filtering", "Published"],
    metric: "JATI Journal · 2024",
    link: "https://www.researchgate.net/publication/399692994_Food_Recommendation_System_Using_Hybrid_Filtering",
    linkLabel: "Read paper",
  },
];

export const FLAGSHIPS_HEADER = {
  label: "// FLAGSHIP_SYSTEMS",
  title: "Two pieces of work I'm proud of.",
  sub: "Both solve expensive problems for UAE businesses: quotes that take too long, and compliance that is easy to get wrong. I designed, built and tested each one myself.",
} as const;

export const flagships: Flagship[] = [
  {
    id: "quickquote",
    name: "QuickQuote",
    kicker: "// FLAGSHIP_01 · LIVE",
    oneLiner:
      "Messy request in. Branded, VAT-compliant quote out. About two minutes.",
    steps: [
      {
        label: "// PROBLEM",
        title: "Speed kills deals. The lack of it, anyway.",
        body: "Businesses rarely lose a deal on price. They lose it because their quote took twenty minutes and the other guy's took two. QuickQuote takes the email, the WhatsApp voice-of-chaos, the blurry forwarded PDF, and turns it into a quote before the client's coffee cools.",
      },
      {
        label: "// HOW_IT_WORKS",
        title: "AI reads. The engine does the math.",
        body: "The AI's only job is reading: it matches the mess against your own price catalog. Then a deterministic pricing engine (plain, tested server code) looks up the real prices, computes every total, applies VAT and renders one of six branded PDF templates.",
      },
      {
        label: "// TRUST_PRINCIPLE",
        title: "The AI is never trusted with money.",
        body: "It never even sees a price. Every dirham on that PDF comes from code I can test, not a model I have to hope about. 72 automated tests across 9 suites agree with me, including one suite whose entire job is trying to trick it. Default-deny row-level security, encrypted API keys, zero secrets in the browser.",
      },
    ],
    metrics: [
      { n: 72, suf: "", l: "Automated tests" },
      { n: 9, suf: "", l: "Test suites" },
      { n: 6, suf: "", l: "PDF templates" },
      { n: 2, suf: " min", l: "Down from a 20-minute process" },
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase", "Gemini + Ollama"],
    link: "https://quickquote-qq.vercel.app",
    linkLabel: "See it live",
    mock: "quote",
  },
  {
    id: "wajib",
    name: "The Wajib line",
    kicker: "// FLAGSHIP_02 · OPEN SOURCE",
    oneLiner:
      "Wajib (واجب) is Arabic for obligation. A small UAE business answers to several authorities at once, and from 2027 its invoices must follow a new electronic format. These three projects take that load off the owner's desk, each one built on what the last taught me.",
    steps: [
      {
        label: "// 01 · WAJIB",
        title: "What does my business owe, and when?",
        body: "A working prototype of a compliance dashboard. Type in a company's basic facts and its rules engine works out every deadline: Corporate Tax, VAT, trade licence, payroll and visas. 7 versioned rules, each citing its source, covered by 23 tests.",
        link: "https://github.com/KiritoH4Z3/wajib",
        linkLabel: "Wajib on GitHub",
      },
      {
        label: "// 02 · WAJIB_DOCBENCH",
        title: "Which AI model should read the documents?",
        body: "Two UAE-built open models on a laptop GPU against Gemini, across 60 synthetic documents in Arabic and English. On English the local model scored 0.98 to Gemini's 1.00. On Arabic no model reached my 0.85 target, and for the two stronger models most of the misses traced back to OCR.",
        link: "https://github.com/KiritoH4Z3/wajib-docbench",
        linkLabel: "DocBench on GitHub",
      },
      {
        label: "// 03 · WAJIB_PREFLIGHT",
        title: "Will my invoices pass the 2027 e-invoicing format?",
        body: "LangGraph agents read each invoice and suggest values, tested code decides what gets written, and a person confirms what the page can't settle. Across 97 evaluation cases it wrote no invalid file and no value without a source. The AWS stack is written in CDK and tested on emulators so far.",
        link: "https://github.com/KiritoH4Z3/wajib-preflight",
        linkLabel: "Preflight on GitHub",
      },
      {
        label: "// TRUST_PRINCIPLE",
        title: "The AI reads. Tested code decides.",
        body: "One rule runs through all three: the AI reads and suggests, tested code makes the decision, and a person confirms what code can't check. The DocBench and Preflight numbers can be reproduced from their repositories with one command and no API key.",
      },
    ],
    metrics: [
      { n: 7, suf: "", l: "Versioned compliance rules" },
      { n: 23, suf: "", l: "Tests on the rules engine" },
      { n: 60, suf: "", l: "Documents in the model benchmark" },
      { n: 97, suf: "", l: "Invoice cases in the agent evaluation" },
    ],
    stack: ["Next.js 14", "LangGraph", "Local open models", "Gemini", "AWS CDK"],
    link: "https://github.com/KiritoH4Z3#for-employers",
    linkLabel: "The whole line on GitHub",
    mock: "video",
    video: {
      src: "/assets/wajib-line.mp4",
      poster: "/assets/wajib-line-poster.webp",
      caption: "46 seconds, captioned, no sound. The player opens it full screen.",
      label:
        "The Wajib line in 46 seconds, captioned and silent: a company's facts are typed into Wajib and corrected, five deadlines are worked out, the DocBench results appear as a chart, and a Preflight run ends with three valid invoices.",
    },
  },
];

/**
 * The company. Every checkable claim here (legal name, free zone, the counts,
 * the three name parts, the two sentences in the founder's own voice) is
 * asserted against tests/fixtures/zeqlar-facts.txt, which is extracted from
 * the company site's content modules. When the company site changes a count,
 * refresh the fixture and that test says which line here went stale.
 */
export const ZEQLAR = {
  label: "// FOUNDER · ZEQLAR SOLUTIONS FZE - LLC",
  wordmark: "ZEQLAR",
  legalName: "ZEQLAR Solutions FZE - LLC",
  url: "https://zeqlar.com",
  contactUrl: "https://zeqlar.com/contact",
  parts: [
    { glyph: "Z", label: "Zenith", meaning: "Peak operations." },
    { glyph: "EQ", label: "Equilibrium", meaning: "Balanced spend." },
    { glyph: "LAR", label: "Scalar", meaning: "Room to scale." },
  ],
  title: "The side practice is now a company.",
  para1:
    "ZEQLAR Solutions FZE - LLC is the B2B technology company I founded, licensed in Ajman NuVentures Centre Free Zone. We build software, AI and data systems for companies in the UAE and the wider GCC.",
  para2:
    "When you hire ZEQLAR you get me. I answer, I build, I stand behind it. You bring the problem. I scope it honestly, build it properly and work to your budget. Yes, an engineer who asks about your budget first. I know. And if times are hard, we can spread the cost into instalments.",
  facts: [
    { value: "03", note: "Client engagements" },
    { value: "02", note: "Still ongoing" },
    { value: "08", note: "Lines of work" },
    { value: "01", note: "Own product, licensed out" },
  ],
  linesLabel: "What I build there",
  ctaProject: "Start a project",
  ctaSite: "Visit zeqlar.com",
} as const;

export const services: ServiceItem[] = [
  {
    title: "AI features & automations",
    body: "The unglamorous kind that actually save hours every week.",
  },
  {
    title: "Quoting & ops tooling",
    body: "QuickQuote-style: your messy process, turned into a two-minute one.",
  },
  {
    title: "Compliance & back-office systems",
    body: "Wajib-style: deadlines, documents and rules engines that don't miss.",
  },
  {
    title: "MVPs that ship",
    body: "Scoped to what proves the idea, not to what pads the invoice.",
  },
];

export const experience: Experience[] = [
  {
    role: "Founder",
    org: "ZEQLAR Solutions FZE - LLC · Ajman, UAE",
    detail:
      "Founded a licensed B2B technology company in Ajman NuVentures Centre Free Zone. Three client engagements so far, two still ongoing, plus QuickQuote, our own product.",
  },
  {
    role: "AI Automation Analyst (Freelance)",
    org: "Self-Employed · Remote · GCC clients",
    detail:
      "Built a four-stage agentic Python pipeline that tripled a Saudi events client's outreach throughput and sent 1,500+ personalised emails in 30 days, with a local-model fallback when API limits ran out. Then sold it to more GCC clients.",
  },
  {
    role: "AI/LLM Engineer and Ambassador",
    org: "Virtuals Protocol · Kuala Lumpur",
    detail:
      "Built Python pipelines that fed live news and Wikipedia context to AI characters, shaped their personas, and taught 100+ community members how to build their own.",
  },
  {
    role: "IT Intern",
    org: "Majid Al Futtaim · Riyadh",
    detail:
      "Resolved 95% of incidents on first contact across 100+ cases for the Saudi region, and wrote the troubleshooting guide that cut repeat escalations by about 30%.",
  },
  {
    role: "Head of Operations",
    org: "APU eSports · Kuala Lumpur",
    detail:
      "Directed a 100+ member organisation and a 12-person committee for 2 years, cutting on-site operational failures 70%.",
  },
];

export const hobbies: Hobby[] = [
  {
    name: "Competitive Gaming",
    tag: "Strategy under pressure",
    blurb:
      "Where my strategic brain meets high-pressure performance. It is also where I first learned to lead a team.",
    slot: "hobby-gaming",
    img: "/assets/hobby-gaming.jpg",
  },
  {
    name: "Sim Racing",
    tag: "Telemetry and instinct",
    blurb:
      "Braking points, racing lines, consistency. The analytical itch, scratched at speed.",
    slot: "hobby-sim",
    img: "/assets/hobby-sim.jpg",
  },
  {
    name: "Go Karting",
    tag: "The real thing",
    blurb:
      "The raw, real-world version of the perfect lap. Data meets adrenaline.",
    slot: "hobby-kart",
    img: "/assets/hobby-kart.jpg",
  },
  {
    name: "Photography",
    tag: "Seeing in frames",
    blurb:
      "My quiet, creative counterpart. Composition, light and the patience to wait for the moment.",
    slot: "hobby-photo",
    img: "/assets/hobby-photo.jpg",
  },
  {
    name: "Travelling",
    tag: "Curious and humble",
    blurb:
      "New places, new people, new perspectives. Every trip rewires how I think about a problem.",
    slot: "hobby-travel",
    img: "/assets/hobby-travel.jpg",
  },
  {
    name: "Badminton",
    tag: "Fast and tactical",
    blurb:
      "Relentless, tactical, quick. If there's a rally to be won, I want in.",
    slot: "hobby-badminton",
    img: "/assets/hobby-badminton.jpg",
  },
  {
    name: "Team Sports",
    tag: "Shared wins",
    blurb:
      "An athlete at heart. Team sport feeds my love of coordination and shared victory.",
    slot: "hobby-football",
    img: "/assets/hobby-football.jpg",
  },
];

/** Professional hero. The decode line is also the route's first sentence. */
export const PRO_HERO = {
  status: "// FOUNDER, ZEQLAR · OPEN TO NEW ROLES · UNITED ARAB EMIRATES",
  titleTop: "FOUNDER",
  titleAccent: "& AI BUILDER.",
  decode:
    "Founder of ZEQLAR and open to new roles. I design and build software and AI systems, and I learn fast.",
  ctaResume: "Download résumé",
} as const;

export const LANDING = {
  eyebrow: "United Arab Emirates · Founder, ZEQLAR Solutions FZE - LLC",
  subline: "FOUNDER, ZEQLAR · COMPUTER SCIENCE (AI)",
  taglineLead: "I founded ZEQLAR, I build AI products, and I'm still a",
  taglineAccent: "people person.",
  tease: "FEATURED BUILDS: QUICKQUOTE · WAJIB",
  intro:
    "Computer Science (AI) graduate, 21, back in the Gulf. I founded ZEQLAR Solutions, design and build AI products for UAE companies, and I'm looking for a team to grow with.",
  doorPro:
    "Founder of ZEQLAR and AI builder. Two flagship products, client work, published research and deepfake detection. The technical story.",
} as const;

export const CONTACT_PANEL = {
  label: "// OPEN_TO_CONNECT",
  title: "Let's build something.",
  para: "Two ways to work with me: bring me onto your team, or bring ZEQLAR a project. I hold my own UAE visa and can start right away. Small budgets are welcome, and if times are tough we can work out instalments.",
  projectLabel: "A project for your company",
  roleLabel: "A role on your team",
} as const;
