import {
  Bot,
  Plug,
  Globe,
  Smartphone,
  Zap,
  Code2,
  Rocket,
  Handshake,
  Sparkles,
  DollarSign,
  Mail,
  User,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import { GitHubIcon } from "@/components/shared/SocialIcons";

/**
 * The site is a one-pager: every section lives on `/`, and the nav, footer and
 * card grid all scroll to it via `anchor`.
 *
 * `href` is kept because each section ALSO still exists as a standalone route
 * with its own title and description — those stay reachable for deep links and
 * search, they are just no longer what the navigation points at.
 */
export type NavLink = {
  href: string;
  /** In-page target on the home page, e.g. `/#about`. What the nav links to. */
  anchor: string;
  label: string;
  blurb: string;
  /** Any icon component taking size/className — lucide glyphs or our own
   *  brand SVGs, so real logos can sit alongside generic icons. */
  icon: ComponentType<{ size?: string | number; className?: string }>;
  /** Hex (no #) used to tint this card's icon tile, so the grid reads as nine
   *  distinct topics rather than nine identical blue squares. GitHub uses its
   *  real brand black, which the card renders as theme foreground. */
  tint: string;
};

export const NAV_LINKS: NavLink[] = [
  {
    href: "/about",
    anchor: "/#about",
    label: "About",
    blurb: "My journey, what I build, and the stack I reach for.",
    icon: User,
    tint: "6B5B95",
  },
  {
    href: "/services",
    anchor: "/#services",
    label: "Services",
    blurb: "What I offer and how a project runs start to finish.",
    icon: Zap,
    tint: "9A6B25",
  },
  {
    href: "/projects",
    anchor: "/#projects",
    label: "Projects",
    blurb: "Selected work — AI agents, web apps, and iOS builds.",
    icon: Rocket,
    tint: "9B4A4A",
  },
  {
    href: "/mcp",
    anchor: "/#mcp",
    label: "MCP",
    blurb: "Model Context Protocol servers, my specialty.",
    icon: Plug,
    tint: "3F6B70",
  },
  {
    href: "/clients",
    anchor: "/#client-work",
    label: "Clients",
    blurb: "Client engagements and what they had to say.",
    icon: Handshake,
    tint: "4A7355",
  },
  {
    href: "/github",
    anchor: "/#github",
    label: "GitHub",
    blurb: "Open-source repositories, pulled live from GitHub.",
    icon: GitHubIcon,
    tint: "181717",
  },
  {
    href: "/pricing",
    anchor: "/#pricing",
    label: "Pricing",
    blurb: "Transparent packages and engagement models.",
    icon: DollarSign,
    tint: "5A7346",
  },
  {
    href: "/contact",
    anchor: "/#contact",
    label: "Contact",
    blurb: "Tell me about your project — I reply within a day.",
    icon: Mail,
    tint: "456A82",
  },
];

/**
 * Header/footer menu. Home is prepended here rather than added to NAV_LINKS so
 * the homepage card grid doesn't render a card pointing at itself.
 *
 * `href` here carries the ANCHOR, not the route — the menu drives in-page
 * scrolling. `id` is the bare element id, which the nav uses for scroll-spy.
 */
export const HEADER_LINKS: { href: string; label: string; id: string }[] = [
  { href: "/#top", label: "Home", id: "top" },
  ...NAV_LINKS.map(({ anchor, label }) => ({
    href: anchor,
    label,
    id: anchor.replace("/#", ""),
  })),
];

export type HeroStat = { value: string; label: string };

export const HERO_STATS: HeroStat[] = [
  { value: "4+", label: "Years Experience" },
  { value: "12+", label: "Projects Shipped" },
  { value: "2", label: "iOS Apps on App Store" },
  { value: "100%", label: "On-Time Delivery" },
];

export type ValueCard = { icon: LucideIcon; title: string; description: string };

export const VALUE_CARDS: ValueCard[] = [
  {
    icon: Rocket,
    title: "I build what I sell",
    description: "I use AI in my own workflow every single day.",
  },
  {
    icon: Globe,
    title: "Global mindset, premium delivery",
    description: "Serving founders in US, UK, UAE, Australia, Germany, and Canada.",
  },
  {
    icon: Handshake,
    title: "Long-term partner",
    description: "Not just a transaction — I invest in your growth.",
  },
];

export type TechItem = { name: string; level: 1 | 2 | 3 | 4 | 5; brand?: string };
export type TechCategory = { label: string; items: TechItem[] };

export const TECH_STACK: TechCategory[] = [
  {
    label: "Frontend",
    items: [
      { name: "React", level: 5, brand: "react" },
      { name: "Next.js", level: 5, brand: "nextjs" },
      { name: "TypeScript", level: 5, brand: "typescript" },
      { name: "Tailwind CSS", level: 5, brand: "tailwind" },
      { name: "Framer Motion", level: 4, brand: "framer" },
      { name: "Three.js", level: 4, brand: "three" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", level: 5, brand: "node" },
      { name: "Python", level: 5, brand: "python" },
      { name: "FastAPI", level: 4, brand: "fastapi" },
      { name: "Express", level: 4, brand: "express" },
    ],
  },
  {
    label: "AI & ML",
    items: [
      { name: "Groq API", level: 5, brand: "groq" },
      { name: "Claude / OpenAI", level: 5, brand: "anthropic" },
      { name: "LangChain", level: 4, brand: "langchain" },
      { name: "Hugging Face", level: 4, brand: "huggingface" },
      { name: "Ollama (local LLMs)", level: 4 },
      { name: "MCP Protocol", level: 5, brand: "mcp" },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "PostgreSQL", level: 5, brand: "postgres" },
      { name: "MongoDB", level: 4, brand: "mongodb" },
      { name: "Firebase", level: 4, brand: "firebase" },
      { name: "Redis", level: 4, brand: "redis" },
      { name: "Supabase", level: 5, brand: "supabase" },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "AWS", level: 4, brand: "aws" },
      { name: "Vercel", level: 5, brand: "vercel" },
      { name: "Docker", level: 4, brand: "docker" },
      { name: "GitHub Actions", level: 4, brand: "githubactions" },
    ],
  },
  {
    label: "Mobile",
    items: [
      { name: "React Native", level: 4, brand: "react" },
      { name: "iOS (Swift)", level: 4, brand: "apple" },
      { name: "Flutter", level: 3, brand: "flutter" },
    ],
  },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
  /** Hex (no #) tint for this card's icon tile — same idea as NavLink.tint,
   *  so six services don't read as six identical blue squares. */
  tint: string;
  /** Optional artwork bled across the top of the card, behind the content.
   *  Wide crops work best — it is rendered as a band, not a full cover. */
  image?: string;
};

export const SERVICES: Service[] = [
  {
    icon: Bot,
    title: "AI Agents & Chatbots",
    description:
      "Custom AI assistants trained on your business — handle customer support, lead qualification, and FAQ automation 24/7.",
    tags: ["Chatbots", "Agents", "Support"],
    tint: "6B5B95",
    image: "/service-ai-agents.jpg",
  },
  {
    icon: Plug,
    title: "MCP Server Development",
    description:
      "Custom MCP (Model Context Protocol) servers that connect AI to LinkedIn, X/Twitter, CRMs, social media, and internal tools.",
    tags: ["MCP", "Protocol", "Integrations"],
    tint: "3F6B70",
    image: "/service-mcp.png",
  },
  {
    icon: Globe,
    title: "Modern Web Apps",
    description:
      "High-performance websites and web applications built with Next.js, React, and cutting-edge tech.",
    tags: ["Next.js", "React", "SaaS"],
    tint: "4A6285",
    image: "/service-web.png",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "iOS and cross-platform mobile apps. Two live on the App Store — Swipi and SpendWise. Fast, polished, approved.",
    tags: ["iOS", "React Native", "App Store"],
    tint: "9B4A4A",
    image: "/service-mobile.png",
  },
  {
    icon: Zap,
    title: "Business Automation",
    description:
      "Claude-powered MCP automation for Instagram, TikTok, Facebook and Reddit — comments, DMs and lead capture — plus email outreach and data processing.",
    tags: ["Instagram", "TikTok", "Facebook", "Reddit"],
    tint: "9A6B25",
    image: "/service-automation.jpg",
  },
  {
    icon: Code2,
    title: "API Integration",
    description:
      "Connect your tools — Stripe, Twilio, OpenAI, custom APIs. I make your systems talk to each other.",
    tags: ["APIs", "Stripe", "Webhooks"],
    tint: "4A7355",
    image: "/service-api.jpg",
  },
];

export type ProjectStatus = "shipped" | "in-progress" | "proposal";
export type ProjectCategory = "Product" | "Client" | "Open Source" | "iOS App";

export type Project = {
  id: string;
  title: string;
  summary: string;
  description: string;
  story: string;
  tech: string[];
  status: ProjectStatus;
  outcome: string;
  client?: string;
  role?: string;
  delivered?: string;
  category: ProjectCategory;
  demoUrl?: string;
  repoUrl?: string;
  thumb: string;
  /** Screenshot of the live site, served from /public. When set, the card
   *  renders it instead of the hand-built mock keyed off `thumb`. */
  image?: string;
  /** Short problem / solution / result write-up shown on the project page. Only
   *  facts already true of the project belong here: no invented figures. */
  caseStudy?: { problem: string; solution: string; result: string[] };
};

export const PROJECTS: Project[] = [
  {
    id: "linkedin-mcp",
    title: "LinkedIn MCP Server",
    summary:
      "Lets an AI assistant research LinkedIn prospects and draft personal first messages, so outreach takes minutes instead of hours.",
    description:
      "Production-grade MCP server that lets AI agents search profiles, draft outreach, and analyze connections with deep intelligence.",
    story:
      "Built from scratch to solve a real outreach bottleneck: manually researching prospects took hours per day. The server exposes LinkedIn actions as MCP tools, so any Claude-compatible client can drive profile research and personalized first messages in seconds. Used daily in live lead-generation workflows.",
    tech: ["Python", "FastAPI", "Groq API", "MCP Protocol"],
    status: "shipped",
    outcome: "Actively used in lead-generation workflows",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473",
    thumb: "linkedin-mcp",
    image: "/project-linkedin-mcp.png",
    caseStudy: {
      problem: "Researching LinkedIn prospects and writing personal first messages took hours every day.",
      solution: "A custom MCP server that gives an AI assistant LinkedIn actions as tools: profile search, message drafting and connection analysis.",
      result: ["Used daily in live lead-generation work", "Research and first drafts in seconds, not hours", "Works with any Claude-compatible client"],
    },
  },
  {
    id: "x-mcp-builder",
    title: "X MCP Builder",
    summary:
      "Lets an AI assistant post, schedule and monitor on X, so content and engagement run from one tool.",
    description:
      "Model Context Protocol server for the X/Twitter API. Gives AI agents tools to post threads, search tweets, follow accounts, and run analytics — all from a single MCP endpoint.",
    story:
      "After the LinkedIn MCP took off internally, the next bottleneck was X. Building an MCP for X required careful rate-limit handling, OAuth flows, and a tool surface broad enough for real engagement work. The result plugs straight into any MCP client and turns X into a programmable channel.",
    tech: ["TypeScript", "MCP Protocol", "X API v2", "Node.js"],
    status: "shipped",
    outcome: "Used internally for scheduled threads + trend monitoring",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473",
    thumb: "x-mcp-builder",
    image: "/project-x-mcp-builder.png",
  },
  {
    id: "lead-scraper",
    title: "Web Scraping & Social Lead Finder",
    summary:
      "Scrapes websites, Google Maps and social profiles to build a clean, scored list of leads, with contact details, ready to export.",
    description:
      "A scraping pipeline that collects business and people data from public websites, Google Maps and social platforms, removes duplicates, enriches each record with contact details and a 1–10 fit score, and exports a ready-to-use lead list.",
    story:
      "Finding leads by hand means opening hundreds of tabs and copying details into a sheet. This project does that work automatically: it searches a niche and location across public sources, pulls names, websites, emails and social profiles, removes duplicates, and scores each lead against the client's ideal customer. The output is a clean list the sales team can start calling the same day.",
    tech: ["Python", "Playwright", "Apify", "Claude"],
    status: "shipped",
    outcome: "Delivers clean, scored lead lists on demand",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Product",
    thumb: "lead-scraper",
    image: "/project-lead-scraper.png",
    caseStudy: {
      problem: "Building a lead list by hand meant hundreds of open tabs and copy-pasting into a spreadsheet.",
      solution: "A scraper that searches a niche and location across public websites, Google Maps and social profiles, removes duplicates, finds contact details and scores each lead against the ideal customer.",
      result: ["A clean, scored list ready to export", "Duplicates removed automatically", "Hours of manual research cut to minutes"],
    },
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot — Groq + LangChain",
    summary:
      "A chat app with memory and saved conversations, where you can switch between open AI models mid-chat.",
    description:
      "Full chat app built on Groq's low-latency inference. Remembers the conversation, saves and reopens past chats, and lets the user switch between Llama 3, Mixtral, and Gemma mid-session.",
    story:
      "Built to learn what makes a chatbot feel good rather than just work: replies that stream back almost instantly, memory that keeps context across turns, and a sidebar of titled past sessions you can jump back into. LangChain handles conversation memory; Groq keeps latency low enough that the bot feels conversational. The same patterns now power the assistants I build for clients.",
    tech: ["Python", "Streamlit", "Groq API", "LangChain"],
    status: "shipped",
    outcome: "Open source on GitHub",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473/Chatbot_AI",
    thumb: "ai-chatbot",
    image: "/project-ai-chatbot.png",
  },
  {
    id: "rag-chatbot",
    title: "RAG Document Chatbot",
    summary:
      "Upload a PDF or Word file and ask it questions. Answers come from your document, not from guesswork.",
    description:
      "Mobile RAG app: upload PDF, DOCX, or TXT files to a document library, get auto-generated summaries, topics, and study questions, then ask questions answered from the document's own content.",
    story:
      "General chatbots make things up when they don't know your data. This app grounds every answer in the uploaded document: the backend extracts the text, injects the relevant content into the prompt, and Llama 3 on Groq answers from that alone. The same retrieval pattern is what lets a business chatbot answer from its own policies, price lists, and FAQs instead of guessing.",
    tech: ["React Native", "Expo", "Node.js", "Groq API", "RAG"],
    status: "shipped",
    outcome: "Open source on GitHub",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473/AI-Document-Analysis-Chat-App",
    thumb: "rag-chatbot",
    image: "/project-rag-chatbot.png",
    caseStudy: {
      problem: "General chatbots make things up when they do not know your data.",
      solution: "The app reads an uploaded PDF, Word or text file, adds the relevant parts to the prompt, and has the model answer from that document alone. It also creates a summary, topics and study questions.",
      result: ["Answers grounded in your own document", "Works on PDF, DOCX and TXT files", "Open source on GitHub"],
    },
  },
  {
    id: "health-ai-chatbot",
    title: "Health AI Chatbot",
    summary:
      "An assistant for a healthcare client that answers patient questions from approved content and hands over to a person when needed.",
    description:
      "A chatbot built for a health client. It answers common questions from the client's own approved content, keeps the conversation in context, and hands over to a person when a question needs one.",
    story:
      "Health is a place where a made-up answer does real harm, so this bot is built to stay inside what the client has approved. It answers from their own content, says plainly when it doesn't know, and never presents itself as a doctor. Questions that need a person, such as booking or anything urgent, are passed on instead of guessed at. The client gets a bot that takes the repetitive questions off their team without taking risks with patients.",
    tech: ["Python", "FastAPI", "LangChain", "RAG"],
    status: "shipped",
    outcome: "Delivered for a healthcare client",
    client: "Healthcare client",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Client",
    thumb: "health-chatbot",
    caseStudy: {
      problem: "A healthcare team spent time answering the same patient questions, and a wrong answer in health can cause real harm.",
      solution: "A chatbot that answers only from the client's approved content, says plainly when it does not know, never acts as a doctor, and passes booking or urgent questions to a person.",
      result: ["Delivered for a healthcare client", "Answers come from approved content only", "Hands over to a person when needed"],
    },
  },
  {
    id: "langchain-app",
    title: "LangChain AI App",
    summary:
      "A chatbot pipeline that finds the right passages in your documents and answers only from them.",
    description:
      "LangChain used to connect a language model to documents, memory and tools, so answers come from real data and stay in context across a conversation.",
    story:
      "LangChain is the glue in most of the assistants I build. A retriever pulls the relevant passages, a prompt template keeps the model on task, and conversation memory carries context from one turn to the next. Keeping each piece separate makes the app easy to test, swap models in, and extend with new tools later.",
    tech: ["Python", "LangChain", "RAG", "Vector search"],
    status: "shipped",
    outcome: "Pattern used across my chatbot projects",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473",
    thumb: "langchain",
  },
  {
    id: "langgraph-agent",
    title: "LangGraph AI Agent",
    summary:
      "An AI agent that plans, uses tools, checks its own work and retries until the task is done.",
    description:
      "LangGraph models the agent as a graph of steps with shared state, so it can branch, retry and pause for a human instead of running as one long prompt.",
    story:
      "A single prompt breaks down once a task has several steps. LangGraph lets me lay the agent out as nodes and edges: decide, call a tool, check the result, then either finish or go round again. State is explicit, so I can see what the agent knew at each step, add a human approval point where it matters, and resume after a failure rather than start over.",
    tech: ["Python", "LangGraph", "LangChain", "Tool calling"],
    status: "shipped",
    outcome: "Agent workflow pattern for multi-step tasks",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473",
    thumb: "langgraph",
  },
  {
    id: "fastapi-backend",
    title: "FastAPI AI Backend",
    summary:
      "The server behind an AI feature: fast, secure endpoints that a website or mobile app can call.",
    description:
      "FastAPI service with validated requests, streaming responses, authentication and async calls to LLM providers, ready to sit behind a frontend.",
    story:
      "Most AI features need a proper backend behind them. I build these in FastAPI: Pydantic models check every request, endpoints stream tokens back as they are generated, and async handling keeps it responsive under load. The auto-generated docs let a frontend developer start using it straight away.",
    tech: ["Python", "FastAPI", "Pydantic", "Async", "Streaming"],
    status: "shipped",
    outcome: "Backend for my AI chatbots and MCP servers",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473",
    thumb: "fastapi",
  },
  {
    id: "huggingface-llm-app",
    title: "Hugging Face LLM App",
    summary:
      "A web app that runs an open-source language model from Hugging Face, so you can summarise or rewrite text without paying per request.",
    description:
      "An app built on open models from the Hugging Face Hub, with a simple interface anyone can use and an API behind it.",
    story:
      "Hosted AI is not always the right fit: costs add up, and some data should not leave your servers. This app uses an open-source model from the Hugging Face Hub through the Transformers library, with a clean Gradio interface on top. Switching to a different model is a one-line change, so it is easy to try what works best for the job.",
    tech: ["Python", "Hugging Face", "Transformers", "Gradio"],
    status: "shipped",
    outcome: "Personal project, built to test open models on real tasks",
    client: "Personal project",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473",
    thumb: "huggingface",
    caseStudy: {
      problem: "Paid AI APIs charge for every request, and some documents should never leave your own servers.",
      solution: "An app that runs an open-source model from the Hugging Face Hub behind a simple interface, with the model easy to swap for another.",
      result: ["Uses open models with no per-request fee", "Switch models with a one-line change", "Data can stay on your own machine"],
    },
  },
  {
    id: "ollama-local-llm",
    title: "Local LLM Chat with Ollama",
    summary:
      "A private AI assistant that runs open models like Llama 3 and Mistral on your own computer, so nothing is sent to the cloud.",
    description:
      "A chat tool built on Ollama that runs open-source models locally. It works offline and keeps every conversation on your own machine.",
    story:
      "Some work cannot be pasted into a cloud chatbot: contracts, client data, internal notes. This project uses Ollama to run open models such as Llama 3, Mistral and Gemma directly on a laptop or server, with a small Python and FastAPI layer so other apps can talk to them. You pick the model for the job, and your data stays where it is.",
    tech: ["Ollama", "Llama 3", "Python", "FastAPI"],
    status: "shipped",
    outcome: "Personal project, runs fully offline",
    client: "Personal project",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473",
    thumb: "ollama",
    caseStudy: {
      problem: "Contracts, client data and internal notes cannot safely be pasted into a cloud chatbot.",
      solution: "A chat tool built on Ollama that runs open models locally, with a small FastAPI layer so other apps can use them.",
      result: ["Runs offline on your own machine", "No data leaves your computer", "Choose Llama 3, Mistral, Gemma or others per task"],
    },
  },
  {
    id: "open-model-lab",
    title: "Open-Source Model Lab",
    summary:
      "Run one prompt through several open-source models side by side, so you can pick the best one for a job before you build on it.",
    description:
      "A comparison tool that sends the same prompt to Llama, Mistral and Gemma and shows the answers next to each other.",
    story:
      "Choosing a model by reading benchmarks only goes so far. This lab sends the same prompt, with the same settings, to several open models and puts the answers in columns. Quality and speed are easy to judge by eye, and the winner for your task is usually clear in a few minutes. I use it before starting any client project that needs an open model.",
    tech: ["Python", "Ollama", "Hugging Face", "FastAPI"],
    status: "shipped",
    outcome: "Personal tool used to pick models before client builds",
    client: "Personal project",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    repoUrl: "https://github.com/muhammadali1473",
    thumb: "model-lab",
    caseStudy: {
      problem: "Benchmarks do not tell you which model is best for your own task.",
      solution: "A lab that sends one prompt to several open models with the same settings and shows the answers side by side.",
      result: ["Compare Llama, Mistral and Gemma in one view", "Pick a model by testing it on your real task", "Used before client projects that need an open model"],
    },
  },
  {
    id: "lead-crm",
    title: "AI Lead CRM for Real Estate",
    summary:
      "A lead tracker for a Dubai real estate agency. AI finds likely buyers on Instagram and LinkedIn, scores them and matches each to a project.",
    description:
      "CRM behind the Instagram and LinkedIn MCP servers. Every buyer the AI finds is saved with their source, a 1–10 score and a pipeline status, matched to projects by budget, area and bedrooms, and rolled up into a daily report.",
    story:
      "A real-estate agency's outreach was producing conversations nobody tracked. The fix was a CRM the AI writes to directly: when Claude spots a buyer in reel comments, new followers or LinkedIn posts, it saves them as a lead, scores how likely they are to buy, and filters out agents and brokers. Each lead is matched against live project inventory so the first DM offers something that actually fits, and the status moves from new to contacted to replied as the conversation goes.",
    tech: ["Claude", "MCP Protocol", "Unipile", "Lead scoring"],
    status: "shipped",
    outcome: "Runs daily for a Dubai real-estate agency",
    client: "Real estate agency (Dubai, UAE)",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Client",
    thumb: "lead-crm",
    caseStudy: {
      problem: "A Dubai real estate agency was getting Instagram and LinkedIn conversations, but nobody tracked who was a real buyer, so good leads were lost.",
      solution: "A CRM the AI writes to directly. It spots buyers in reel comments, new followers and LinkedIn posts, filters out agents and brokers, scores each from 1 to 10, and matches them to a project by budget, area and bedrooms.",
      result: ["Runs daily for the agency", "Every lead saved with its source, score and status", "First messages offer a project that actually fits the buyer"],
    },
  },
  {
    id: "social-automation",
    title: "Social Media Automation — MCP",
    summary:
      "One AI assistant that handles comments, messages, posts and lead capture across six social platforms, with daily limits built in.",
    description:
      "A single Model Context Protocol automation layer that gives Claude the tools to operate every major social channel from one place: search and comment, send DMs, publish posts, and capture leads across LinkedIn, Instagram, Facebook, TikTok, X and Reddit.",
    story:
      "Running outreach across six platforms by hand doesn't scale. This MCP hub turns each network into a set of Claude-callable tools, so one agent can watch for buying signals, reply in the person's language, publish on a schedule and log every qualified lead — with daily caps and human-safe pacing baked in. The cloud sits at the centre; every channel plugs into it.",
    tech: ["Claude", "MCP Protocol", "Python", "Unipile"],
    status: "shipped",
    outcome: "Runs daily across six social platforms",
    client: "Personal / OSS",
    role: "Solo developer",
    delivered: "Shipped",
    category: "Open Source",
    thumb: "social-automation",
    caseStudy: {
      problem: "Following up on six social platforms by hand does not scale, and replies arrive late or not at all.",
      solution: "One AI assistant that works through a single MCP hub: it watches for buying signals, replies in the person's language, publishes on a schedule and logs qualified leads, with daily limits and human-safe pacing built in.",
      result: ["Runs daily across six platforms", "Comments, messages, posts and lead capture from one place", "Built-in limits keep the accounts safe"],
    },
  },
  {
    id: "swipi",
    title: "Swipi — Swipe Photo Cleaner",
    summary:
      "An iPhone app that clears your camera roll by swiping to keep or delete photos. Live on the App Store.",
    description:
      "Live on the App Store. Helps users clear gigabytes of junk photos in minutes with a beautiful swipe UX, monthly swipe summaries, and smart grouping.",
    story:
      "Built Swipi end-to-end — design, Swift/SwiftUI implementation, App Store submission, and ASO. The hardest parts: Photos framework permissions on iOS, batch-delete flows that feel safe, and an animation layer that stays buttery at 120 Hz on newer devices.",
    tech: ["Swift", "SwiftUI", "Photos Framework", "StoreKit"],
    status: "shipped",
    outcome: "Live on the App Store (AE, MENA)",
    client: "Personal product",
    role: "Solo developer",
    delivered: "Shipped to App Store",
    category: "iOS App",
    demoUrl:
      "https://apps.apple.com/ae/app/swipi-swipe-photo-cleaner/id6758861898",
    thumb: "swipi",
    image: "/project-swipi.jpg",
  },
  {
    id: "spendwise",
    title: "SpendWise — Budget Planner",
    summary:
      "An iPhone budget planner that shows where your money goes. Live on the App Store.",
    description:
      "Live on the App Store. Helps users understand where their money actually goes with auto-categorized transactions, weekly snapshots, and goal tracking.",
    story:
      "SpendWise started as a personal itch — existing budget apps were either over-engineered or hostile to use. Shipped a focused MVP with a clean setup flow, category-first view, and spend-vs-goal visuals. The backend is lightweight on-device storage with iCloud sync.",
    tech: ["Swift", "SwiftUI", "CloudKit", "Charts"],
    status: "shipped",
    outcome: "Live on the App Store (AE, MENA)",
    client: "Personal product",
    role: "Solo developer",
    delivered: "Shipped to App Store",
    category: "iOS App",
    demoUrl:
      "https://apps.apple.com/ae/app/budget-planner-app-spendwise/id6758571585",
    thumb: "spendwise",
    image: "/project-spendwise.jpg",
  },
  /*
   * Live client sites. Unlike the three concepts below these are shipped and
   * publicly reachable, so `demoUrl` points at the real domain and the card
   * shows a screenshot of the actual homepage rather than a mock.
   */
  {
    id: "msn-developments",
    title: "MSN Developments",
    summary:
      "Website for a Dubai property developer: projects, market news and careers, built to look premium and load fast.",
    description:
      "Next.js site for MSN Developments, a Dubai-based boutique developer. Cinematic hero, a browsable project portfolio, an industry-insights media centre, and careers and enquiry funnels.",
    story:
      "A property developer's site has to sell the address before it sells the apartment, so the build leans on full-bleed imagery and restrained typography under the brand's 'Purpose in Every Detail' line. Alongside the project portfolio sits a media centre that keeps publishing market insights, so the site stays worth returning to between launches.",
    tech: ["Next.js", "React", "TailwindCSS", "Framer Motion"],
    status: "shipped",
    outcome: "Live at msndevelopments.com",
    client: "MSN Developments (Dubai, UAE)",
    category: "Client",
    demoUrl: "https://www.msndevelopments.com/",
    thumb: "msn-developments",
    image: "/project-msn-developments.jpg",
    caseStudy: {
      problem: "A boutique Dubai developer needed a site that sells the address before the apartment, and gives people a reason to come back between launches.",
      solution: "A Next.js site with full-bleed imagery, restrained typography, a browsable project portfolio, an ongoing market-insights media centre, and careers and enquiry pages.",
      result: ["Live at msndevelopments.com", "Portfolio, news and careers in one site", "Easy to extend as new projects launch"],
    },
  },
  {
    id: "ere-group",
    title: "Earth Link Real Estate",
    summary:
      "Website for a licensed Dubai brokerage: property listings, developer directory and consultation booking.",
    description:
      "Next.js site for Earth Link Real Estate (ERE Group), a licensed Dubai brokerage. Featured property listings, a developer directory, market-insight articles, consultation booking, and a newsletter capture.",
    story:
      "Brokerage sites live or die on lead capture, so every path — featured listings, the developer directory, the market-insight posts — resolves to booking a consultation. The listing and developer sections are built to be extended as inventory turns over, and the site carries the agency's decade of trading history as the trust signal buyers actually respond to.",
    tech: ["Next.js", "React", "TailwindCSS"],
    status: "shipped",
    outcome: "Live at eregroup.ae",
    client: "Earth Link Real Estate / ERE Group (Dubai, UAE)",
    category: "Client",
    demoUrl: "https://www.eregroup.ae/",
    thumb: "ere-group",
    image: "/project-ere-group.jpg",
    caseStudy: {
      problem: "A licensed Dubai brokerage needed its site to turn visitors into consultation bookings.",
      solution: "A Next.js site where listings, the developer directory and market-insight posts all lead to booking a consultation, with newsletter capture and room to grow as inventory changes.",
      result: ["Live at eregroup.ae", "Every page leads to a booking", "Listings and developers can be added over time"],
    },
  },
  {
    id: "shario",
    title: "Shario",
    summary:
      "Website for a Dubai digital marketing agency in English, Arabic and Russian.",
    description:
      "Next.js site for Shario, a founder-led Dubai marketing agency. Editorial homepage, service breakdown, insights section, and FAQ — served in English, Arabic, and Russian.",
    story:
      "Shario sells performance marketing to a Gulf audience that reads in three languages, so EN/AR/RU is a first-class switch rather than an afterthought — and Arabic means the layout has to survive right-to-left. The design goes deliberately editorial: heavy serif display type and a muted palette, positioning the agency as a brand studio rather than another performance shop.",
    tech: ["Next.js", "React", "TailwindCSS", "i18n (EN/AR/RU)"],
    status: "shipped",
    outcome: "Live at shario.ae",
    client: "Shario (Dubai, UAE)",
    category: "Client",
    demoUrl: "https://www.shario.ae/",
    thumb: "shario",
    image: "/project-shario.jpg",
  },
  {
    id: "shahid-nawaz",
    title: "Shahid Nawaz — CEO Personal Brand",
    summary:
      "Personal brand website for a Dubai real estate CEO who advises family offices and investors.",
    description:
      "Next.js site for Shahid Nawaz, a Dubai CEO who structures developer capital across the Gulf. Editorial hero, the principal's profile, a services suite, an investment philosophy, a blog, and private-office and WhatsApp enquiry paths.",
    story:
      "His clients are family offices and high-net-worth investors, so the site had to read like a private bank, not a brokerage. That meant light editorial type with a single bronze accent, a dark studio portrait, and calm, understated copy. There are no listings or hard sells: every path leads to a private-office enquiry or a direct WhatsApp, the way this audience actually wants to make contact.",
    tech: ["Next.js", "React", "TailwindCSS"],
    status: "shipped",
    outcome: "Live at mshahidnawaz.com",
    client: "Shahid Nawaz (Dubai, UAE)",
    category: "Client",
    demoUrl: "https://www.mshahidnawaz.com/",
    thumb: "shahid-nawaz",
    image: "/project-shahid-nawaz.jpg",
  },
  {
    id: "claude-design-websites",
    title: "Websites Designed with Claude Design",
    summary:
      "Websites where the first design is drafted with AI, then built properly so they load fast and are easy to edit.",
    description:
      "I use Claude Design to get from a blank page to a real layout quickly, then rebuild it by hand in Next.js and Tailwind. The client reacts to something real in days, not weeks.",
    story:
      "Most clients can't picture a website from a written brief, and I don't blame them. So I start by designing the pages with Claude Design and show them something real in the first few days. We change it together until it feels right. Then I build it properly in Next.js, with real components, fast images and clean code that any developer can pick up later. The design stays quick and flexible, and the build stays solid.",
    tech: ["Claude Design", "Next.js", "Tailwind CSS", "Framer Motion"],
    status: "shipped",
    outcome: "Delivered for client websites",
    client: "Client websites",
    role: "Designer & developer",
    delivered: "Shipped",
    category: "Client",
    thumb: "claude-design",
  },
  {
    id: "website-seo",
    title: "Website SEO for Client Sites",
    summary:
      "Making a client's website easier to find on Google: page titles, speed, sitemap, structured data and Search Console set up.",
    description:
      "Fixing what keeps a site from being found: page titles, structure, speed, sitemaps, structured data and a properly set up Google Search Console.",
    story:
      "A good-looking site doesn't help if nobody finds it. For each client I set up Google Search Console, tidy the titles and descriptions, fix the site structure and speed, submit the sitemap and add structured data. After that I watch what Google really shows for the site and keep improving the pages that are getting impressions. It's slow, honest work, and it adds up over time.",
    tech: ["Google Search Console", "Technical SEO", "Structured data", "Core Web Vitals"],
    status: "shipped",
    outcome: "Delivered for client websites",
    client: "Client websites",
    role: "SEO & development",
    delivered: "Shipped",
    category: "Client",
    thumb: "seo",
  },
  {
    id: "website-aeo",
    title: "AEO: Getting Found in AI Answers",
    summary:
      "Making a website easy for ChatGPT, Gemini and Perplexity to understand and quote in their answers.",
    description:
      "Rewriting key pages to answer real questions directly, adding FAQ and schema markup, and making the site easy for AI crawlers to read.",
    story:
      "More and more people ask an AI instead of searching Google. AEO is about making sure those answers can draw on your website. I rewrite the key pages so they answer real customer questions in plain language, add FAQ and schema markup, and check that AI crawlers can read everything. It's the same website, written so both people and machines understand it.",
    tech: ["AEO", "Schema markup", "FAQ content", "AI crawlers"],
    status: "shipped",
    outcome: "Delivered for client websites",
    client: "Client websites",
    role: "Content & development",
    delivered: "Shipped",
    category: "Client",
    thumb: "aeo",
  },
  {
    id: "dubai-real-estate",
    title: "Dubai Real Estate AI Platform (Concept)",
    summary:
      "Design concept for a Dubai property platform with an AI assistant that matches buyers to homes and talks on WhatsApp.",
    description:
      "Proposal-stage concept: bilingual (English + Arabic) real estate concierge with AI-powered property matching, WhatsApp chat, and embedded virtual tours.",
    story:
      "A scoped concept designed for a UAE real estate client. Visitors describe their needs in plain English or Arabic; the AI matches listings, books viewings, and hands off hot leads to WhatsApp. The data pipeline refreshes inventory hourly and lazy-loads tour embeds for speed. Currently at proposal stage — not yet a signed engagement.",
    tech: ["Next.js", "Groq / Claude", "TailwindCSS", "MongoDB"],
    status: "proposal",
    outcome: "Proposal stage — awaiting client go-ahead",
    client: "Real Estate Client (UAE)",
    role: "Proposed full-stack lead",
    delivered: "Proposal",
    category: "Client",
    thumb: "dubai-real-estate",
  },
  {
    id: "therapy-portal",
    title: "Therapy Clinic Portal (Concept)",
    summary:
      "Design concept for a therapy clinic website with online booking, a parent portal and an AI FAQ.",
    description:
      "Proposal-stage concept: healthcare portal for a children's speech and behavior clinic. Parent portal, AI FAQ, bookings, and session notes.",
    story:
      "Healthcare means compliance. The concept meets NDIS record-keeping requirements while staying friendly for busy parents. The AI FAQ answers intake questions in plain language, and therapists manage sessions through a clean admin surface. Scoped and pitched — awaiting engagement.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Groq"],
    status: "proposal",
    outcome: "Proposal stage — awaiting client go-ahead",
    client: "Healthcare Client (AUS)",
    role: "Proposed full-stack lead",
    delivered: "Proposal",
    category: "Client",
    thumb: "therapy-portal",
  },
  {
    id: "spiritual-coaching",
    title: "Spiritual Coaching Platform (Concept)",
    summary:
      "Design concept for a coaching platform with an AI assistant, booking and online courses.",
    description:
      "Proposal-stage concept: premium spiritual coaching platform with an AI assistant, waitlist-aware booking, courses, and evergreen lead magnets.",
    story:
      "A scoped concept for a high-end spiritual brand that wanted a site reflecting their voice — mystical, cinematic, and personal. Stripe-powered courses, a booking flow with automated waitlists, and an on-tone AI assistant round out the experience. Currently at proposal stage.",
    tech: ["Next.js", "Stripe", "Groq", "TailwindCSS"],
    status: "proposal",
    outcome: "Proposal stage — awaiting client go-ahead",
    client: "Coaching Client (UK)",
    role: "Proposed full-stack lead",
    delivered: "Proposal",
    category: "Client",
    thumb: "spiritual-coaching",
  },
];

export type PricingPackage = {
  id: string;
  name: string;
  priceUSD: number;
  priceLabel?: string;
  deliveryWeeks: string;
  badge: string;
  popular?: boolean;
  cta: string;
  features: string[];
};

export const PRICING: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter",
    priceUSD: 500,
    deliveryWeeks: "2 weeks",
    badge: "Perfect for Solopreneurs",
    cta: "Get Started",
    features: [
      "Modern responsive website",
      "Basic AI chatbot",
      "Mobile-optimized design",
      "Contact form + basic SEO",
      "1 month support",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    priceUSD: 1200,
    deliveryWeeks: "4 weeks",
    badge: "Most Popular",
    popular: true,
    cta: "Get Started",
    features: [
      "Everything in Starter",
      "Custom AI assistant (trained on your business)",
      "Booking + calendar integration",
      "WhatsApp Business integration",
      "Email automation",
      "Lead capture + basic CRM",
      "3 months support",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    priceUSD: 2500,
    deliveryWeeks: "6–8 weeks",
    badge: "Best Value",
    cta: "Get Started",
    features: [
      "Everything in Professional",
      "Custom admin dashboard",
      "Social media automation (MCP tech)",
      "Multi-language support",
      "Advanced analytics",
      "Payment gateway integration",
      "E-commerce capabilities",
      "6 months support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceUSD: 5000,
    priceLabel: "From",
    deliveryWeeks: "10–12 weeks",
    badge: "Full Digital Transformation",
    cta: "Let's Talk",
    features: [
      "Everything in Premium",
      "Custom mobile app (iOS + Android)",
      "Advanced AI (predictive analytics)",
      "Multi-user admin system",
      "Third-party integrations",
      "Dedicated account manager",
      "12 months support + maintenance",
    ],
  },
];

export type CurrencyCode = "USD" | "GBP" | "AED" | "EUR";

export const CURRENCIES: { code: CurrencyCode; label: string; rate: number }[] = [
  { code: "USD", label: "USD", rate: 1 },
  { code: "GBP", label: "GBP", rate: 0.79 },
  { code: "AED", label: "AED", rate: 3.67 },
  { code: "EUR", label: "EUR", rate: 0.92 },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

import { PhoneCall, FileSignature, Hammer, Eye, PartyPopper } from "lucide-react";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery Call (Free)",
    description:
      "A 30-min call to understand your vision, goals, and challenges. No obligation.",
    icon: PhoneCall,
  },
  {
    number: "02",
    title: "Proposal & Agreement",
    description:
      "Detailed proposal with timeline, deliverables, and pricing. 50% upfront on approval.",
    icon: FileSignature,
  },
  {
    number: "03",
    title: "Design & Development",
    description:
      "I build with weekly progress updates. You preview everything in a staging environment.",
    icon: Hammer,
  },
  {
    number: "04",
    title: "Review & Refinement",
    description:
      "We review together and I make final tweaks based on your feedback. Final payment.",
    icon: Eye,
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "Your project goes live. I provide training and support so you're confident managing it.",
    icon: PartyPopper,
  },
];

export type Stat = { value: string; suffix?: string; label: string };

export const STATS: Stat[] = [
  { value: "12", suffix: "+", label: "Projects Shipped" },
  { value: "4", suffix: "+", label: "Years Experience" },
  { value: "2", suffix: "", label: "iOS Apps Live" },
  { value: "100", suffix: "%", label: "On-Time Delivery" },
];

// Parallel array used by the AnimatedCounter pipeline — targetValue is the
// final number (sans suffix) and `display` is what we render once the
// counter settles (preserves the "+" / "%" suffix from the design).
export type AnimatedStat = {
  targetValue: number;
  display: string;
  label: string;
};

export const ANIMATED_STATS: AnimatedStat[] = [
  { targetValue: 12, display: "12+", label: "Projects Shipped" },
  { targetValue: 4, display: "4+", label: "Years Experience" },
  { targetValue: 2, display: "2", label: "iOS Apps Live" },
  { targetValue: 100, display: "100%", label: "On-Time Delivery" },
];

export const TRUST_BADGES = [
  "Powered by Groq",
  "iOS App Store Approved",
  "Vercel Deployment Partner",
  "Stripe Integrated",
  "GitHub Open Source",
] as const;

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  country: string;
  rating: number;
  initials: string;
  accent: string;
};

// No public testimonials yet — first client cohort in progress.
// The Testimonials section renders an honest placeholder plus App Store CTAs
// instead of carousel rotation.
export const TESTIMONIALS: Testimonial[] = [];

export type AssistantQuickPrompt = { label: string; prompt: string };

export const ASSISTANT_QUICK_PROMPTS: AssistantQuickPrompt[] = [
  { label: "What do you build?", prompt: "What kinds of projects do you build?" },
  { label: "How much for a chatbot?", prompt: "How much does an AI chatbot cost?" },
  { label: "Timeline for an MCP?", prompt: "What's a realistic timeline for a custom MCP server?" },
  { label: "How do I reach you?", prompt: "How can I contact you directly — email, phone, or WhatsApp?" },
];

export const VALUES_ICON = Sparkles;

// Curated ordering helpers
/** Ordered by `map`, not `filter`, so the running order is this list — live
 *  client sites lead, since shipped work for a paying client is the strongest
 *  proof on the page. */
export const FEATURED_PROJECTS = [
  "msn-developments",
  "lead-scraper",
  "ere-group",
  "shario",
  "shahid-nawaz",
  "claude-design-websites",
  "website-seo",
  "website-aeo",
  "linkedin-mcp",
  "x-mcp-builder",
  "ai-chatbot",
  "rag-chatbot",
  "health-ai-chatbot",
  "langchain-app",
  "langgraph-agent",
  "fastapi-backend",
  "huggingface-llm-app",
  "ollama-local-llm",
  "open-model-lab",
  "lead-crm",
  "swipi",
  "spendwise",
]
  .map((id) => PROJECTS.find((p) => p.id === id))
  .filter((p): p is Project => Boolean(p));

/** Experience rows: real, shipped client work only. Proposal/concept pitches
 *  (status "proposal") are deliberately excluded so the block reads as proof of
 *  delivery, not a list of things "awaiting client go-ahead". */
export const CLIENT_DELIVERABLES = PROJECTS.filter(
  (p) => p.category === "Client" && p.status === "shipped",
);

/**
 * Capability tags shown in the /EXPERIENCE block — the breadth of work behind
 * the shipped client sites: what I build, how I grow it, and the stack beneath.
 */
export const EXPERIENCE_CAPABILITIES: string[] = [
  "Business Automation",
  "AI Agents & RAG",
  "Open-Source LLMs",
  "Local Models (Ollama)",
  "Hugging Face",
  "Websites",
  "Web & Mobile Apps",
  "SEO & AEO",
  "Google Optimization",
  "Frontend",
  "Backend",
  "Firebase",
  "MongoDB",
];
