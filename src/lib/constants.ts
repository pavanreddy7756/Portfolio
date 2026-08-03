export const PERSONAL_INFO = {
  name: "Suggu Pavan Reddy",
  title: "Software Engineer",
  company: "Deloitte USI",
  location: "Hyderabad, India",
  email: "suggupavanreddy@gmail.com",
  github: "https://github.com/pavanreddy7756",
  linkedin: "https://www.linkedin.com/in/pavan-reddy-suggu-651788259/",
  product: "https://speakcv.live",
} as const

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const

export const ROLES = [
  "Software Engineer",
  "AI Systems Builder",
  "Full-Stack Engineer",
  "SaaS Builder",
] as const

export const BIO = `Full-stack engineer who builds end-to-end — from multi-agent AI systems to production SaaS apps. ~2+ years shipping Python, .NET, React, and Next.js at Deloitte USI. I own entire features solo, integrate LLMs into real enterprise workflows, and optimize systems serving 20,000+ users. On the side, I ship my own products — SpeakCV is a live SaaS with paying users. 3x Spot Award winner at Deloitte for high-impact AI delivery.`

export const STATS = [
  { value: 2, suffix: "min", label: "AI replacing 90min process" },
  { value: 233, suffix: "%", label: "Performance improvement" },
  { value: 20000, suffix: "+", label: "Users impacted" },
  { value: 3, suffix: "x", label: "Spot Award winner" },
  { value: 5, suffix: "", label: "AI agents in production" },
  { value: 60, suffix: "%", label: "Load time reduced" },
] as const

export const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "Deloitte USI",
    location: "Hyderabad",
    period: "Jun 2024 – Present",
    domains: [
      {
        title: "Agentic AI & Multi-Agent Systems",
        bullets: [
          "Designed and deployed a production-grade multi-agent AI system for Resume–BIQ verification",
          "Architecture: 5 specialized agents — OCR, Extraction, Comparison, Formatting, Validation — coordinated by a hybrid orchestrator (deterministic pipeline + non-deterministic LLM decisions)",
          "Integrated Azure OpenAI and Google Gemini Vision for OCR + LLM-based document comparison",
          "Implemented confidence scoring with human-in-the-loop fallback for edge cases",
          "Built retry logic, guardrails, and quality-control checks across the pipeline",
          "Impact: Replaced a 60–90 minute manual process with <2 minute automated system",
        ],
      },
      {
        title: "LLM-Driven Platforms & AI Workflows",
        bullets: [
          "Built an AI skill auto-tagging engine using LLM inference to generate skill tags from course content, replacing manual tagging and improving discoverability",
          "Shipped user story dependency detection using vector embeddings + ChromaDB — surfaces cross-sprint blockers before they cause delays",
        ],
      },
      {
        title: "Skills Management System",
        bullets: [
          "Working on Deloitte's enterprise Skills Management System for tracking and developing employee skills organization-wide",
          "Built AI-driven semantic search — vectorized the skills database using OpenAI text embeddings stored in ChromaDB on Azure, enabling meaning-based skill discovery instead of keyword matching (e.g., searching \"cloud infrastructure\" surfaces AWS, Azure, Terraform)",
          "Led database migration from SQL Server to PostgreSQL — migrated schemas, stored procedures, and optimized for Postgres-native features",
          "Integrated Adobe Analytics for comprehensive user behavior tracking and platform usage insights",
        ],
      },
      {
        title: "Application Processing Tool 2.0 (APT 2.0)",
        bullets: [
          "Core contributor to greenfield enterprise app built with ASP.NET Core, Blazor, SQL Server, and CQRS architecture — replacing an underperforming legacy system",
          "Designed Saved Views — custom grid configurations with role-based filtering + session persistence, adopted across admin workflows",
          "Implemented secure export pipelines for 112+ user roles; built role-aware global employee search querying external MDM systems",
          "Improved homepage performance by 233% by deferring API/DB calls; reduced page load time by 60%",
        ],
      },
      {
        title: "Learning & Coaching Platforms",
        bullets: [
          "Resolved a critical timezone defect affecting 20,000+ users globally — architected UTC-based storage with user-timezone conversion at UI layer",
          "Automated meeting scheduling via Microsoft Teams (Graph API), Zoom API, and SMTP integration",
          "Solely owned and delivered feature integrations across 3 applications simultaneously with backward-compatible data migrations on live systems",
        ],
      },
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Deloitte USI",
    location: "Hyderabad",
    period: "Jan 2024 – May 2024",
    domains: [
      {
        title: "Full-Stack Enterprise Development",
        bullets: [
          "Built full-stack features for enterprise applications using ASP.NET Core, SQL Server, and React",
          "Developed an HR Leave Management system — end-to-end CRUD with approval workflows, role-based access, and clean REST API design",
          "Built a CRM application with contact management, lead tracking, and activity logging using .NET backend and React frontend",
          "Implemented responsive React UIs with component-based architecture and API integration",
        ],
      },
    ],
  },
  {
    role: "Backend Developer Intern",
    company: "Flyerssoft",
    location: "Remote",
    period: "May 2023 – Jul 2023",
    domains: [
      {
        title: "API Development & Backend Services",
        bullets: [
          "Designed and built RESTful APIs using Node.js and Express with proper routing, middleware, and error handling",
          "Implemented CRUD operations, authentication endpoints, and data validation layers",
          "Worked with MongoDB for data persistence and wrote clean, testable service layers",
        ],
      },
    ],
  },
] as const

export const PROJECTS = [
  {
    title: "SpeakCV",
    tagline: "AI-powered voice-to-resume builder",
    status: "Live Production SaaS",
    url: "https://speakcv.live",
    github: "#",
    description:
      "Users speak their experience or upload existing resumes, and get professionally formatted, ATS-optimized resumes compiled from LaTeX to PDF — in under 60 seconds.",
    features: [
      "Voice-to-Resume with custom speech recognition",
      "AI generation via Google Gemini with structured prompts",
      "Multi-template support (Harvard + Deedy layouts)",
      "5-Dimension ATS Scoring Engine",
      "LaTeX compilation with circuit breaker pattern",
      "Job Match Analysis (AI-powered comparison)",
      "Razorpay payment with HMAC-SHA256 webhook verification",
      "Resume Vault with versioning + soft delete",
      "Freemium model with PDF watermarking",
      "PWA support — installable progressive web app",
    ],
    patterns: [
      "Circuit Breaker",
      "LRU Cache + TTL",
      "HMAC Webhook Verification",
      "Rate Limiting",
      "Row Level Security",
      "Graceful Degradation",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Google Gemini",
      "LaTeX",
      "pdf-lib",
      "Razorpay",
      "Framer Motion",
      "Vercel",
    ],
  },
  {
    title: "OutfitAI",
    tagline: "AI-powered wardrobe & outfit recommendations",
    status: "Personal Project",
    url: "#",
    github: "#",
    description:
      "Full-stack AI wardrobe app that digitizes clothing from photos and generates context-aware outfit recommendations using multimodal LLMs.",
    features: [
      "Gemini Vision extracts clothing attributes from photos",
      "FastAPI backend for processing and serving data",
      "React Native frontend for mobile-first UX",
      "Structured prompts returning strict JSON for deterministic rendering",
      "Clean AI-to-UI pipeline — no post-processing hacks",
    ],
    patterns: [
      "Structured LLM Output",
      "Multimodal AI Pipeline",
      "Mobile-First Architecture",
    ],
    tech: [
      "React Native",
      "FastAPI",
      "Python",
      "Google Gemini Vision",
      "MongoDB",
    ],
  },
  {
    title: "DragCSS",
    tagline: "Visual CSS editor Chrome extension for AI workflows",
    status: "Published on Chrome Web Store",
    url: "https://chromewebstore.google.com/detail/dragcss-%E2%80%94-copy-visual-css/ckhcfpfcfojacfkkpcpbnpeeegolebnj",
    github: "https://github.com/pavanreddy7756/DragCSS_AI",
    description:
      "A Chrome DevTool that turns any webpage into a visual CSS editor. Drag elements to reposition them, then export the CSS diff — formatted for GitHub Copilot, ChatGPT, Claude, or Cursor.",
    features: [
      "Drag-to-reposition any element with live visual feedback",
      "Exports CSS diff (before → after) with smart selector generation",
      "AI-optimized prompt format for Copilot, ChatGPT, Claude, Cursor",
      "Works on any site — Bootstrap, Tailwind, MUI, enterprise UIs",
      "Tracks 30+ CSS properties: position, margin, flexbox, grid, transform",
      "One-click reset, badge counter for modified elements",
      "Zero data collection — fully client-side, no external requests",
    ],
    patterns: [
      "MutationObserver",
      "Computed Style Diffing",
      "Smart Selector Generation",
      "Chrome Extension APIs",
    ],
    tech: [
      "JavaScript",
      "Chrome Extensions API",
      "CSS",
      "DOM APIs",
    ],
  },
] as const

export const SKILLS = {
  "AI & LLMs": [
    "Multi-Agent Architectures",
    "Agent Orchestration",
    "LangChain",
    "LangGraph",
    "Prompt Engineering",
    "Azure OpenAI",
    "Google Gemini",
    "RAG Pipelines",
    "Vector Embeddings",
    "ChromaDB",
    "Semantic Search",
  ],
  Languages: ["Python", "C#", "JavaScript", "TypeScript"],
  Backend: ["FastAPI", "ASP.NET Core", "Node.js", "REST APIs", "CQRS"],
  Frontend: [
    "React",
    "Next.js",
    "React Native",
    "Blazor",
    "Tailwind CSS",
    "Framer Motion",
  ],
  Databases: [
    "PostgreSQL",
    "SQL Server",
    "MongoDB",
    "ChromaDB",
    "SQLite",
    "Supabase",
  ],
  "Infrastructure & Tools": [
    "Azure",
    "Vercel",
    "Git",
    "Linux",
    "LaTeX Systems",
    "Docker",
  ],
  "Core Engineering": [
    "System Design",
    "API Design",
    "DB Migration",
    "Performance Optimization",
    "Circuit Breaker",
    "Caching Strategies",
    "Webhook Security",
    "Rate Limiting",
  ],
} as const

export const CERTIFICATIONS = [
  {
    title: "GitHub Copilot",
    code: "GH-300",
    url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-300",
    description: "AI-assisted development, prompt engineering for code generation, and Copilot integration workflows",
  },
  {
    title: "Developing in Agentic AI Systems",
    code: "GH-600",
    url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-600",
    description: "Agentic AI development, multi-agent system design, and AI-powered automation workflows",
  },
] as const

export const TERMINAL_COMMANDS: Record<string, string> = {
  whoami: "Suggu Pavan Reddy — Software Engineer & AI Builder",
  "skills --top":
    "1. Multi-Agent AI Systems\n2. Full-Stack Engineering\n3. Next.js / React\n4. Python / FastAPI\n5. System Design",
  projects:
    '1. SpeakCV (speakcv.live) — AI voice-to-resume SaaS\n2. OutfitAI — AI wardrobe & outfit recommendations',
  contact: "suggupavanreddy@gmail.com",
  "sudo hire me":
    "Permission granted ✓ — Let's build something extraordinary together.",
  help: "Available commands: whoami, skills --top, projects, contact, sudo hire me, clear",
  clear: "__CLEAR__",
}
