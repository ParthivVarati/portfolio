/**
 * Central portfolio content — the resume is the source of truth.
 * Update metrics, project details, and POCs here; the terminal, the preview
 * pane, the plain-text fallback in index.html and the og.png all read from it.
 * Anything with `placeholder: true` is waiting for a real value — do not invent one.
 */

export const profile = {
  name: "Naga Parthiv",
  shortName: "Parthiv",
  fullName: "Naga Parthiv Varma Varati",
  handle: "parthiv",
  host: "portfolio",
  role: "Software Engineer",
  title: "Software Development Engineer (SDE-1)",
  // Renamed 1 Nov 2026. Use `companyFull` on first mention in a view, `company` after.
  company: "VectorSpur AI",
  companyFull: "VectorSpur AI (formerly Vriksha AI)",
  location: "Bengaluru, India",
  phone: "+91 7569582770",
  timezone: "Asia/Kolkata",
  focusLine: "Backend-first full-stack · DevOps · Product · Front end · Testing · Voice AI",
  focus: [
    "Backend & distributed systems",
    "Full-stack, end to end",
    "AWS DevOps",
    "Product & UI/UX design",
    "Front end",
    "Testing",
    "Voice AI",
    "Mentoring",
  ],
  leadership:
    "Reviews PRDs and backend designs; mentors junior engineers on Spring Boot and the team stack.",
  facts: [
    { label: "Engineer", value: "SDE-1 · VectorSpur AI" },
    { label: "Platform", value: "Quiks AI Enterprise" },
    { label: "Scale", value: "200k+ calls · 500+ campaigns" },
    { label: "Latency", value: "400 ms median voice response" },
    { label: "Cloud", value: "AWS · Terraform · Docker" },
  ],
  intro:
    "SDE-1 at VectorSpur AI (formerly Vriksha AI) — a full-stack engineer strongest at the backend, who takes products end to end: backend, AWS DevOps, product and UI/UX design, front end, testing, and mentoring.",
  summary: [
    "Backend-strong full-stack engineer. I own products end to end across the company's portfolio — backend design and development, AWS DevOps, product and UI/UX design, front end, and testing.",
    "One of those products is Quiks AI Enterprise (formerly Vriksha Voice), a multi-tenant Java/Spring Boot voice-agent platform I built core features of: 10+ business customers, 500+ campaigns and 200k+ calls at 400 ms median voice response latency.",
    "I also review PRDs and backend designs and mentor junior engineers. Before this I was an AI Engineer at Nimoy AI — RAG pipelines, LLM orchestration, and production AI applications.",
  ],
  story: [
    "I started with the usual computer science questions — programming, databases, algorithms, software development. I thought I was learning technologies. Mostly, I was learning how many layers a working product hides.",
    "Machine learning led me to NLP, RAG, agents, and voice. Every project answered one question and quietly created the next one.",
    "Production changed the questions again. APIs fail. Queues back up. Latency is felt. Reliability decides whether an intelligent idea becomes useful software. That is how an AI Engineer became an SDE-1 who owns systems end to end.",
  ],
};

export const links = {
  email: "parthivvarati@gmail.com",
  emailHref: "mailto:parthivvarati@gmail.com",
  github: "https://github.com/ParthivVarati",
  linkedin: "https://www.linkedin.com/in/naga-parthiv/",
  leetcode: "https://leetcode.com/u/parthiv_22/",
  website: "https://parthivvarati.com",
  resume:
    "https://drive.google.com/file/d/10q0jmwfQcPFII_a0kLAADey9u8H_Vlct/view?usp=sharing",
};

export const metrics = {
  clients: {
    id: "clients",
    value: "10+",
    label: "Business customers",
    placeholder: false,
  },
  campaigns: {
    id: "campaigns",
    value: "500+",
    label: "Campaigns",
    placeholder: false,
  },
  calls: {
    id: "calls",
    value: "200k+",
    label: "Calls processed",
    placeholder: false,
  },
  latency: {
    id: "latency",
    value: "400 ms",
    label: "Median voice latency",
    placeholder: false,
  },
  concurrent: {
    id: "concurrent",
    value: "100+",
    label: "Concurrent calls",
    placeholder: false,
  },
  integrations: {
    id: "integrations",
    value: "Multi-provider",
    label: "STT / TTS / telephony",
    placeholder: false,
  },
};

export const bootModules = [
  { id: "java", label: "JAVA" },
  { id: "spring", label: "SPRING BOOT" },
  { id: "python", label: "PYTHON" },
  { id: "aws", label: "AWS" },
  { id: "terraform", label: "TERRAFORM" },
  { id: "voice", label: "AI / VOICE" },
  { id: "rag", label: "RAG / LLM" },
];

/**
 * Current role, one bullet per resume label.
 *  - `text`  → the full resume bullet (preview pane, plain-text fallback)
 *  - `short` → one line for the terminal's `git log`, taken from the same bullet
 */
const vectorspurBullets = [
  {
    label: "Scope",
    short: "End-to-end across the company's products: backend, AWS DevOps, product & UI/UX, mentoring",
    text: "Own end-to-end engineering across the company's products: backend design and development, AWS DevOps, product and UI/UX design, and mentoring junior engineers.",
  },
  {
    label: "Voice AI Platform",
    short: "Quiks AI Enterprise — multi-tenant Java/Spring Boot voice agents · 10+ customers · 500+ campaigns · 200k+ calls · 400 ms median",
    text: "Built core features of Quiks AI Enterprise (formerly Vriksha Voice), a multi-tenant Java/Spring Boot voice-agent platform serving 10+ customers, 500+ campaigns, and 200k+ calls at 400 ms median latency; designed a provider-agnostic STT/TTS/telephony layer, RAG knowledge-base API, Thompson Sampling ROI engine, Razorpay billing, and SQS orchestration (100+ concurrent calls).",
  },
  {
    label: "Voice Engine (Signal Box)",
    short: "In-house engine behind all Quiks products — audio cache, VAD, custom-variable parsing; lower TTS/STT cost",
    text: "Major contributor to the in-house engine behind all Quiks products: a dynamic audio cache (LLM and TTS only on a miss), VAD so only speech reaches STT, and custom-variable parsing in the LLM-to-TTS flow, cutting TTS and STT costs.",
  },
  {
    label: "Consumer Apps",
    short: "Quiks AI (spam-blocking call assistant) · Streetofy · PlotMyFarm — live on App Store & Google Play",
    text: "Built Quiks AI (AI call assistant that blocks spam; owned UI/UX, backend optimizations, iOS/Android subscriptions); developed Streetofy (Google Maps shopping, three-tier role-based access) and PlotMyFarm (farm marketplace), both live on the App Store and Google Play.",
  },
  {
    label: "Sales Assistant",
    short: "AI outbound sales: website → ICP → decision-makers → Gmail outreach → voice calls → calendar booking",
    text: "Built an AI outbound sales automation that scrapes a website to generate an Ideal Customer Profile, finds decision-makers through Apollo and other multi-vendor providers, and runs Gmail outreach, follow-ups, voice AI calling, and calendar booking.",
  },
  {
    label: "CRM Automation",
    short: "Lead-lifecycle CRM across company products; extended into a customer-facing CRM with affiliate management",
    text: "Built a CRM that tracks every lead's lifecycle (payment, human or AI follow-up) across company products, later extended as a customer-facing CRM with affiliate management.",
  },
  {
    label: "DevOps",
    short: "AWS (ECS, EC2, DynamoDB, ElastiCache, PostgreSQL, SQS, VPC) · Docker · Terraform · GitHub Actions",
    text: "Designed and maintain AWS infrastructure using ECS, EC2, DynamoDB, ElastiCache, PostgreSQL, SQS, VPC, Load Balancing, Docker, and Terraform, with automated deployments through GitHub Actions.",
  },
  {
    label: "Backend and Leadership",
    short: "MyRush x District by Zomato (Python → Java/Spring Boot, app UI/UX) · reviews PRDs & backend designs · mentors juniors",
    text: "Built MyRush x District by Zomato, migrating Python to Java/Spring Boot and contributing app UI/UX designs; reviewed PRDs and backend designs and mentored junior engineers on Spring Boot and the team stack.",
  },
];

const nimoyText =
  "Built AI applications across machine learning, NLP, backend systems, and LLM workflows, implementing RAG pipelines, LLM orchestration, API integrations, and automation workflows for production.";

export const experience = [
  {
    id: "vectorspur",
    company: "VectorSpur AI",
    companyFull: "VectorSpur AI (formerly Vriksha AI)",
    role: "Software Development Engineer (SDE-1)",
    location: "Bengaluru, India",
    period: "Apr 2026 — Present",
    joined: "2026-04-01",
    current: true,
    summary:
      "Full-stack engineer on the company's AI voice and consumer products — Quiks AI Enterprise (formerly Vriksha Voice), Signal Box, Quiks AI and more.",
    bullets: vectorspurBullets,
    points: vectorspurBullets.map((b) => `${b.label}: ${b.text}`),
    domains: [
      "Full-stack",
      "AI voice platforms",
      "Multi-tenant backend",
      "AWS DevOps",
      "Product & UI/UX",
      "Mentoring",
    ],
    metricIds: ["clients", "campaigns", "calls", "latency", "concurrent"],
    skills: [
      "Java",
      "Spring Boot",
      "AWS",
      "Terraform",
      "Docker",
      "PostgreSQL",
      "DynamoDB",
      "SQS",
      "Razorpay",
      "RAG",
      "STT",
      "TTS",
      "VAD",
    ],
  },
  {
    id: "nimoy",
    company: "Nimoy AI",
    companyFull: "Nimoy AI",
    role: "AI Engineer",
    location: "Gurgaon, India",
    period: "Sep 2025 — Mar 2026",
    current: false,
    summary:
      "AI Engineer — machine learning, NLP, backend systems, and LLM workflows for production use.",
    bullets: [{ label: null, short: nimoyText, text: nimoyText }],
    points: [nimoyText],
    domains: ["RAG", "LLM orchestration", "NLP", "Backend"],
    metricIds: [],
    skills: [
      "Python",
      "RAG",
      "LLMs",
      "NLP",
      "LangChain",
      "LangGraph",
      "API integrations",
    ],
  },
];

const allProjects = [
  {
    id: "quiks-ai-enterprise",
    slug: "quiks-ai-enterprise",
    featured: true,
    title: "Quiks AI Enterprise",
    formerly: "Vriksha Voice",
    kind: "AI voice platform",
    period: "2026",
    company: "VectorSpur AI",
    status: "Production",
    role: "Core features · multi-tenant backend",
    href: "https://quiks.ai",
    cta: "Visit quiks.ai",
    summary:
      "Multi-tenant Java/Spring Boot voice-agent platform serving 10+ business customers across 500+ campaigns and 200k+ calls at 400 ms median voice response latency.",
    capabilities: [
      "Multi-tenant voice agents",
      "Campaigns",
      "RAG knowledge grounding",
      "Thompson Sampling ROI engine",
      "Razorpay billing",
      "SQS campaign orchestration",
      "100+ concurrent calls",
    ],
    highlights: [
      "Provider-agnostic STT / TTS / telephony layer",
      "RAG knowledge-base API for agent grounding",
      "Thompson Sampling ROI engine",
      "Razorpay billing and SQS orchestration for 100+ concurrent calls",
      "AWS ECS, DynamoDB, ElastiCache, PostgreSQL, SQS, Terraform, GitHub Actions",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "AWS",
      "Terraform",
      "Docker",
      "PostgreSQL",
      "SQS",
      "Razorpay",
      "RAG",
      "STT",
      "TTS",
      "LLM",
    ],
    metricIds: ["clients", "campaigns", "calls", "latency", "concurrent"],
    architectureId: "quiks-ai-enterprise",
  },
  {
    id: "signal-box",
    slug: "signal-box",
    featured: true,
    title: "Signal Box",
    kind: "Voice engine / platform layer",
    period: "2026",
    company: "VectorSpur AI",
    status: "Production",
    role: "Major contributor · voice engine",
    href: null,
    cta: null,
    summary:
      "The in-house voice engine behind all Quiks products. I added a dynamic audio cache, VAD, and custom-variable parsing, which cut TTS and STT costs.",
    capabilities: [
      "STT / LLM / TTS pipeline",
      "Dynamic audio cache",
      "Voice activity detection (VAD)",
      "Custom-variable parsing",
      "Provider abstraction",
    ],
    highlights: [
      "Dynamic audio cache — LLM and TTS run only on a cache miss",
      "VAD — only speech is sent to STT",
      "Custom-variable parsing in the LLM-to-TTS flow",
      "Together these cut TTS and STT costs",
    ],
    stack: ["STT", "LLM", "TTS", "VAD", "Java"],
    metricIds: [],
    architectureId: "signal-box",
  },
  {
    id: "quiks-ai",
    slug: "quiks-ai",
    featured: true,
    title: "Quiks AI",
    kind: "Consumer AI call assistant",
    period: "2026",
    company: "VectorSpur AI",
    status: "Live",
    role: "UI/UX · backend optimizations · subscriptions",
    href: "https://quiks.ai/quiks",
    cta: "Visit quiks.ai/quiks",
    summary:
      "A consumer AI call assistant that blocks spam and answers missed calls. A different product from Quiks AI Enterprise.",
    capabilities: [
      "Spam call blocking",
      "Answers missed calls",
      "iOS / Android subscriptions",
      "UI/UX design",
      "Backend optimizations",
    ],
    highlights: [
      "Owned the UI/UX design",
      "Backend optimizations",
      "iOS and Android subscriptions",
    ],
    stack: ["Signal Box", "Backend", "UI/UX Design", "iOS / Android"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "streetofy",
    slug: "streetofy",
    featured: true,
    title: "Streetofy",
    kind: "Maps-based shopping app",
    period: "2026",
    company: "VectorSpur AI",
    status: "Live",
    role: "Developer",
    href: "https://apps.apple.com/in/app/streetofy/id6836447398",
    cta: "View on the App Store",
    summary:
      "A live Google Maps-based shopping app with three-tier role-based access: super admin, vendor, and user.",
    capabilities: [
      "Google Maps shopping",
      "Role-based access (RBAC)",
      "Super admin / vendor / user",
    ],
    highlights: [
      "Live on the App Store and Google Play",
      "Three-tier role-based access",
    ],
    stack: ["Google Maps", "RBAC", "iOS / Android"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "plotmyfarm",
    slug: "plotmyfarm",
    featured: true,
    title: "PlotMyFarm",
    kind: "Farm marketplace",
    period: "2026",
    company: "VectorSpur AI",
    status: "Live",
    role: "Developer",
    href: "https://apps.apple.com/in/app/plotmyfarm/id6837994761",
    cta: "View on the App Store",
    summary:
      "A map-based farm marketplace where users preview farms and buy directly from farmers.",
    capabilities: ["Map-based farm preview", "Buy directly from farmers"],
    highlights: ["Live on the App Store and Google Play"],
    stack: ["Maps", "Marketplace", "iOS / Android"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "sales-assistant",
    slug: "sales-assistant",
    featured: true,
    title: "Sales Assistant",
    kind: "AI outbound sales automation",
    period: "2026",
    company: "VectorSpur AI",
    status: "Built",
    role: "Builder",
    href: null,
    cta: null,
    summary:
      "AI outbound sales automation: a website is scraped into an Ideal Customer Profile, decision-makers are found through Apollo and other providers, then Gmail outreach, voice AI calling, and calendar booking follow.",
    capabilities: [
      "Website → Ideal Customer Profile",
      "Decision-maker discovery",
      "Gmail outreach and follow-ups",
      "Voice AI calling",
      "Calendar booking",
    ],
    highlights: [
      "Decision-makers found through Apollo and other multi-vendor providers",
      "Outreach, follow-ups, voice calls and booking in one pipeline",
    ],
    stack: ["Apollo", "Gmail", "Voice AI", "Calendar"],
    metricIds: [],
    architectureId: "sales-assistant",
  },
  {
    id: "crm-automation",
    slug: "crm-automation",
    featured: true,
    title: "CRM Automation",
    kind: "Lead lifecycle CRM",
    period: "2026",
    company: "VectorSpur AI",
    status: "Built",
    role: "Builder",
    href: null,
    cta: null,
    summary:
      "A CRM that tracks every lead's lifecycle (payment, human or AI follow-up) across company products, later extended into a customer-facing CRM with affiliate management.",
    capabilities: [
      "Lead lifecycle tracking",
      "Payment and follow-up states",
      "Human or AI follow-up",
      "Customer-facing CRM",
      "Affiliate management",
    ],
    highlights: [
      "Works across the company's products",
      "Extended into a customer-facing CRM with affiliate management",
    ],
    stack: ["CRM", "Automation", "Affiliate management"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "myrush",
    slug: "myrush",
    featured: true,
    title: "MyRush x District by Zomato",
    kind: "Sports booking engine",
    period: "2026",
    company: "VectorSpur AI · District by Zomato",
    status: "Production",
    role: "Backend migration · app UI/UX",
    href: "https://www.myrush.in/",
    cta: "Visit myrush.in",
    summary:
      "Built MyRush x District by Zomato: migrated the backend from Python to Java/Spring Boot and contributed app UI/UX designs.",
    capabilities: [
      "Booking engine",
      "Python → Java/Spring Boot migration",
      "App UI/UX design",
    ],
    highlights: [
      "Shipped for the District by Zomato partnership",
      "Migrated Python services to Java/Spring Boot",
      "Contributed app UI/UX designs",
    ],
    stack: ["Java", "Spring Boot", "Python"],
    metricIds: [],
    architectureId: "myrush",
  },
  {
    id: "agentic-hiring",
    slug: "agentic-hiring",
    featured: true,
    title: "Agentic Hiring and Assessment Platform",
    kind: "AI agents · hiring",
    period: "2025",
    company: "Personal",
    status: "Built",
    role: "End-to-end",
    href: null,
    cta: null,
    summary:
      "End-to-end AI hiring platform that processes candidate emails and resumes, validates openings through knowledge bases, and automates candidate screening and scoring with AI agents.",
    capabilities: [
      "Email + resume intake",
      "Knowledge-base job validation",
      "AI candidate screening & scoring",
      "Email-driven approval workflow",
      "Time-limited online assessments",
      "AI-generated tests",
      "AI live proctoring",
      "Post-assessment hiring verdicts",
    ],
    highlights: [
      "Email-driven approval workflow triggers a time-limited online assessment",
      "AI-generated tests and AI-based live proctoring",
      "Post-assessment hiring verdicts",
    ],
    stack: ["Python", "FastAPI", "AI Agents"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "clipztr",
    slug: "clipztr",
    featured: true,
    title: "Clipztr — AI Video Repurposing Platform",
    kind: "AI video",
    period: "2025 — Present",
    company: "Personal",
    status: "In progress",
    role: "Builder",
    href: null,
    cta: null,
    summary:
      "Python AI video platform that finds short-form clips in long-form videos and automates hooks, captions, B-roll, and music through reusable dynamic and static templates.",
    capabilities: [
      "Short-form clip discovery from long-form video",
      "Hooks, captions, B-roll & music",
      "Dynamic / static templates",
      "User customization before publish",
    ],
    highlights: [
      "Configurable templates let AI choose B-roll, music, captions, and edits",
      "Users customize videos before publishing",
    ],
    stack: ["Python", "AI"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "companion",
    slug: "emotional-companion",
    featured: false,
    title: "Emotional Companion",
    kind: "Conversational AI",
    period: "2025",
    company: "Personal",
    status: "Live",
    role: "Product engineering",
    href: "https://myfeelingsbuddy.netlify.app/",
    cta: "Open live project",
    summary:
      "Two AI roles share one conversation: one makes room for the feeling, the other helps find a practical next step.",
    capabilities: [],
    highlights: [
      "Shared conversation context across two companion roles",
      "LangChain + Gemini wired into a usable React product",
    ],
    stack: ["Python", "LangChain", "Gemini", "React"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "forecast",
    slug: "electricity-forecast",
    featured: false,
    title: "Electricity Forecast",
    kind: "Machine learning",
    period: "2025",
    company: "Personal",
    status: "Repository",
    role: "ML and full-stack",
    href: "https://github.com/ParthivVarati/Electricity-Forecast",
    cta: "View repository",
    summary:
      "A forecasting workflow on Victoria energy data that compares four model families and serves the result through a usable API.",
    capabilities: [],
    highlights: [
      "Compared Random Forest, CatBoost, HistGradientBoosting, and MultiOutputRegressor with K-fold CV",
      "Flask API + React surface for the selected forecast",
    ],
    stack: ["Python", "CatBoost", "Flask", "React"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "snaptrip",
    slug: "snaptrip",
    featured: false,
    title: "SnapTrip",
    kind: "Computer vision",
    period: "2024",
    company: "Personal",
    status: "Repository",
    role: "Full-stack and vision",
    href: "https://github.com/ParthivVarati/SNAPTRIP",
    cta: "View repository",
    summary:
      "A visual travel search that turns an uploaded image into a location match through OpenCV-based image recognition.",
    capabilities: [],
    highlights: [
      "Secure uploads and real-time form validation",
      "NumPy + Chi-squared visual comparison to improve match quality",
    ],
    stack: ["Python", "OpenCV", "Flask", "JavaScript"],
    metricIds: [],
    architectureId: null,
  },
  {
    id: "freelancer",
    slug: "freelancer",
    featured: false,
    title: "Freelancer",
    kind: "Full-stack marketplace",
    period: "2024",
    company: "Personal",
    status: "Repository",
    role: "Full-stack",
    href: "https://github.com/ParthivVarati/FREELANCER",
    cta: "View repository",
    summary:
      "A responsive marketplace for posting work, finding professionals, and managing opportunities in one place.",
    capabilities: [],
    highlights: ["Job posting, applications, and opportunity management"],
    stack: ["Python", "SQL", "React", "Flask"],
    metricIds: [],
    architectureId: null,
  },
];

/**
 * Display order: lead with the flagship, then alternate backend / apps / automation /
 * voice so the list reads as a full-stack range instead of a run of voice products.
 * Anything not listed keeps its original order after these.
 */
const PROJECT_ORDER = [
  "quiks-ai-enterprise",
  "myrush",
  "streetofy",
  "plotmyfarm",
  "crm-automation",
  "sales-assistant",
  "signal-box",
  "quiks-ai",
];
const rank = (p) => {
  const i = PROJECT_ORDER.indexOf(p.id);
  return i === -1 ? PROJECT_ORDER.length : i;
};
export const projects = [...allProjects].sort((a, b) => rank(a) - rank(b));

/** "Quiks AI Enterprise (formerly Vriksha Voice)" — use on first mention in a view. */
export const displayTitle = (p) =>
  p.formerly ? `${p.title} (formerly ${p.formerly})` : p.title;

/** Production and Live projects get the green dot. */
export const isLive = (p) => p.status === "Production" || p.status === "Live";

/** Old names that must keep working as commands (`arch vriksha-voice`, `open vriksha-voice`). */
export const slugAliases = {
  "vriksha-voice": "quiks-ai-enterprise",
  vriksha: "quiks-ai-enterprise",
  voice: "quiks-ai-enterprise",
  enterprise: "quiks-ai-enterprise",
  quiks: "quiks-ai",
  signal: "signal-box",
  sales: "sales-assistant",
  crm: "crm-automation",
};

export const architectures = {
  "quiks-ai-enterprise": {
    id: "quiks-ai-enterprise",
    title: "Quiks AI Enterprise",
    kind: "flow",
    intro:
      "From a campaign in the product to a live call, then back to transcript and recording.",
    stages: [
      {
        id: "user",
        label: "User",
        note: "Creates agents, campaigns, knowledge, and contact lists.",
      },
      {
        id: "product",
        label: "Quiks AI Enterprise",
        note: "Product surface for agents, campaigns, billing, and performance.",
      },
      {
        id: "campaign",
        label: "Campaign Engine",
        note: "SQS orchestration for 100+ concurrent calls, with a Thompson Sampling ROI engine.",
      },
      {
        id: "agent",
        label: "Agent",
        note: "Voice agent grounded by a RAG knowledge-base API.",
      },
      {
        id: "providers",
        label: "Provider Abstraction",
        note: "One provider-agnostic layer over STT, TTS, and telephony.",
        branches: [
          { id: "provider-a", label: "Voice provider A" },
          { id: "provider-b", label: "Voice provider B" },
          { id: "signal", label: "Signal Box" },
        ],
      },
      {
        id: "telephony",
        label: "Telephony / Voice",
        note: "Call execution against the selected provider.",
      },
      {
        id: "pipeline",
        label: "Conversation pipeline",
        note: "Speech in, reasoning, speech out.",
        branches: [
          { id: "stt", label: "STT" },
          { id: "llm", label: "LLM" },
          { id: "tts", label: "TTS" },
        ],
      },
      {
        id: "outputs",
        label: "Post-call output",
        note: "What the system keeps after the call ends.",
        branches: [
          { id: "transcript", label: "Transcript" },
          { id: "recording", label: "Recording" },
        ],
      },
    ],
  },
  "signal-box": {
    id: "signal-box",
    title: "Signal Box",
    kind: "flow",
    intro:
      "The in-house voice engine behind all Quiks products. Three of my additions cut TTS and STT costs: VAD, a dynamic audio cache, and custom-variable parsing.",
    stages: [
      {
        id: "entry",
        label: "Agent / Campaign",
        note: "Upstream products ask Signal Box to run voice work.",
      },
      {
        id: "engine",
        label: "Signal Box",
        note: "Orchestrates agents, campaigns, and the voice pipeline.",
      },
      {
        id: "vad",
        label: "VAD",
        note: "Voice activity detection — only speech is sent to STT.",
      },
      {
        id: "stt",
        label: "STT",
        note: "Speech-to-text on the speech VAD lets through.",
      },
      {
        id: "cache",
        label: "Dynamic audio cache",
        note: "LLM and TTS run only on a cache miss.",
      },
      {
        id: "pipeline",
        label: "LLM → custom variables → TTS",
        note: "Custom-variable parsing sits in the LLM-to-TTS flow.",
        branches: [
          { id: "llm", label: "LLM" },
          { id: "vars", label: "Variable parsing" },
          { id: "tts", label: "TTS" },
        ],
      },
      {
        id: "providers",
        label: "Provider Abstraction",
        note: "Swap or add providers without rewriting agent logic.",
      },
      {
        id: "telephony",
        label: "Telephony",
        note: "Provider-backed call execution.",
      },
    ],
  },
  myrush: {
    id: "myrush",
    title: "MyRush x District by Zomato",
    kind: "hub",
    intro:
      "The MyRush booking engine, migrated from Python to Java/Spring Boot and shipped for the District by Zomato partnership.",
    center: {
      id: "engine",
      label: "MyRush Booking",
      note: "Core booking engine, with app UI/UX designs contributed.",
    },
    spokes: [
      {
        id: "district",
        label: "District by Zomato",
        note: "The partnership MyRush was built for.",
      },
      {
        id: "backend",
        label: "Java / Spring Boot",
        note: "Services migrated from Python.",
      },
      {
        id: "design",
        label: "App UI/UX",
        note: "App UI/UX designs contributed.",
      },
    ],
  },
  "sales-assistant": {
    id: "sales-assistant",
    title: "Sales Assistant",
    kind: "flow",
    intro: "From a website to a booked meeting — outbound sales automated end to end.",
    stages: [
      {
        id: "site",
        label: "Website scrape",
        note: "A website is scraped to understand the business.",
      },
      {
        id: "icp",
        label: "Ideal Customer Profile",
        note: "Generated from the scraped site.",
      },
      {
        id: "leads",
        label: "Decision-maker discovery",
        note: "Found through Apollo and other multi-vendor providers.",
        branches: [
          { id: "apollo", label: "Apollo" },
          { id: "others", label: "Other providers" },
        ],
      },
      {
        id: "outreach",
        label: "Gmail outreach",
        note: "Outreach and follow-ups over Gmail.",
      },
      {
        id: "calling",
        label: "Voice AI calling",
        note: "AI voice calls to the decision-makers.",
      },
      {
        id: "booking",
        label: "Calendar booking",
        note: "Meetings booked on the calendar.",
      },
    ],
  },
};

export const infrastructure = {
  summary:
    "Designed and maintain AWS infrastructure for Quiks AI Enterprise and related products — ECS, EC2, DynamoDB, ElastiCache, PostgreSQL, SQS, VPC, Load Balancing, Docker, and Terraform, with GitHub Actions deployments.",
  technologies: [
    { group: "Compute", items: ["AWS ECS", "EC2", "Docker"] },
    { group: "Data", items: ["PostgreSQL", "DynamoDB", "ElastiCache", "Redis", "MongoDB"] },
    { group: "Messaging", items: ["SQS"] },
    { group: "Network", items: ["VPC", "Load Balancing"] },
    { group: "Delivery", items: ["Terraform", "GitHub Actions", "CI/CD"] },
  ],
  products: ["Quiks AI Enterprise", "Signal Box", "MyRush x District"],
};

export const pocs = [
  {
    id: "poc-template",
    title: "POC case studies",
    status: "Awaiting detail",
    placeholder: true,
    problem: "Ambiguous technical questions that do not start as tickets.",
    investigation: "Read the system, constrain the unknown, pick a thin slice.",
    prototype: "A working path — enough to decide, not enough to overbuild.",
    solution: "A recommendation the product can ship, or a clear no.",
  },
];

export const productEngineering = {
  summary:
    "Not a formal product-designer role. Part of the engineering job is deciding what should exist, whether it is feasible, and how it should feel once it is real.",
  contributions: [
    {
      title: "Product architecture",
      note: "How a feature sits in the system before it is implemented.",
    },
    {
      title: "UX improvements",
      note: "Booking flows, layouts, and product surfaces that people actually use.",
    },
    {
      title: "Feature design",
      note: "Shaping the feature with the constraint of what the system can honestly do.",
    },
    {
      title: "Technical feasibility",
      note: "A yes, a no, or a narrower path — before a sprint is wasted.",
    },
    {
      title: "POCs",
      note: "Proving an approach on an ambiguous problem.",
    },
    {
      title: "System design",
      note: "The seams: providers, clients, campaigns, payments, infra.",
    },
    {
      title: "Cross-product problem solving",
      note: "The same infrastructure and judgement applied across company products.",
    },
  ],
};

/** Mirrors the resume's Technical Skills section, group for group. */
export const skillGroups = [
  {
    label: "Software Development",
    items: [
      "Java",
      "Python",
      "JavaScript",
      "SQL",
      "REST APIs",
      "Microservices",
      "UI/UX Design",
    ],
  },
  {
    label: "Computer Science",
    items: [
      "Data Structures and Algorithms",
      "OOP",
      "System Design",
      "Distributed Systems",
      "Multi-Tenant Architecture",
      "RBAC",
    ],
  },
  {
    label: "Backend and Data",
    items: [
      "Spring Boot",
      "FastAPI",
      "Flask",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "DynamoDB",
      "ElastiCache",
      "SQS",
    ],
  },
  {
    label: "AI / ML",
    items: [
      "LLMs",
      "RAG",
      "AI Agents",
      "LangChain",
      "LangGraph",
      "NLP",
      "Voice AI",
      "STT",
      "TTS",
      "VAD",
      "A/B Testing",
    ],
  },
  {
    label: "Cloud and DevOps",
    items: [
      "AWS (ECS, EC2, VPC, SQS, Load Balancing)",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "CI/CD",
    ],
  },
];

export const education = [
  {
    institute: "GITAM University",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    period: "2021 — 2025",
    score: "CGPA: 8.57",
  },
];

// Not on the current resume, so not shown. Kept as an empty export so older
// imports keep resolving.
export const certifications = [];

export const commands = [
  { id: "about", usage: "about", hint: "Engineering profile" },
  { id: "experience", usage: "experience", hint: "Roles and timeline" },
  { id: "projects", usage: "projects [slug]", hint: "Featured systems" },
  { id: "systems", usage: "systems", hint: "Infrastructure overview" },
  { id: "architecture", usage: "architecture [system]", hint: "System diagrams" },
  { id: "pocs", usage: "pocs", hint: "Problem → solution work" },
  { id: "product", usage: "product", hint: "Product engineering" },
  { id: "skills", usage: "skills", hint: "Stack listing" },
  { id: "contact", usage: "contact", hint: "Email, GitHub, LinkedIn" },
  { id: "resume", usage: "resume", hint: "Open résumé" },
  { id: "help", usage: "help", hint: "Available commands" },
  { id: "clear", usage: "clear", hint: "Clear terminal" },
  { id: "home", usage: "home", hint: "System overview" },
];

export const aliases = {
  infrastructure: "systems",
  infra: "systems",
  system: "systems",
  exp: "experience",
  work: "experience",
  project: "projects",
  open: "projects",
  stack: "skills",
  ls: "help",
  whoami: "about",
  mail: "contact",
  github: "contact",
  linkedin: "contact",
  arch: "architecture",
  poc: "pocs",
};

export const STORAGE_KEYS = {
  boot: "parthiv.system.boot.v1",
};
