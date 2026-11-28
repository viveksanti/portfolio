/* Edit this file to update the portfolio. The page renders these details automatically. */
window.PORTFOLIO = {
  intro: "I build reliable products end to end — from production APIs and event-driven backends to thoughtful interfaces and autonomous AI agents.",
  about: "I studied Civil Engineering but found my calling in software — and spent the last five years building production systems across fintech, healthcare, real estate, hospitality, and education. I take ownership from schema and architecture through release, observability, and iteration — with measurable outcomes as the goal.",
  projects: [
    {
      number: "01",
      title: "AgentWatch AI",
      type: "AI Operations Platform · Independent",
      description: "A real-time observability platform for AI agents — monitor latency, cost, failures, and workflow behaviour across agent runs with a simulation mode for zero-cost exploration.",
      tags: ["AI Agents", "Observability", "Next.js", "TypeScript"],
      accent: "coral",
      link: { label: "agentwatch-ai.vercel.app", url: "https://agentwatch-ai.vercel.app/" }
    },
    {
      number: "02",
      title: "MoodLift",
      type: "AI Wellness Assistant · Independent",
      description: "A conversational AI app that uses an LLM-powered assistant to help users shift their mood and mindset through personalised, context-aware dialogue.",
      tags: ["LLM", "Conversational AI", "Next.js", "OpenAI"],
      accent: "blue",
      link: { label: "trymoodlift.vercel.app", url: "https://trymoodlift.vercel.app/" }
    },
    {
      number: "03",
      title: "Zaps Premium",
      type: "Booking Infrastructure · Zaps Group",
      description: "High-availability booking platform covering premium dine-in, airport-transfer, and Umrah services — built for scale with event-driven pipelines, caching, and query optimisation.",
      tags: ["TypeScript", "Node.js", "RabbitMQ", "Redis"],
      accent: "lime"
    },
    {
      number: "04",
      title: "eReddyCare",
      type: "Telehealth Platform · Sparity",
      description: "HIPAA-aligned telehealth platform enabling secure video consultations, prescription flows, and payment processing across a fully integrated patient-provider experience.",
      tags: ["React", "Node.js", "OpenTok", "HIPAA"],
      accent: "blue"
    },
    {
      number: "05",
      title: "Flipping American Network",
      type: "PropTech Marketplace · Sparity",
      description: "US real-estate marketplace for property professionals — real-time listings, live chat, digital agreements, and integrated payments across buyer and seller journeys.",
      tags: ["React", "Microservices", "AWS", "Payments"],
      accent: "yellow"
    },
    {
      number: "06",
      title: "Inner Joy",
      type: "EdTech SaaS · Sparity",
      description: "Behavioural-learning platform for educators with Stripe subscription billing, cloud media delivery, role-based access control, and automated test coverage.",
      tags: ["NestJS", "React", "PostgreSQL", "Stripe", "AWS S3"],
      accent: "coral"
    }
  ],
  experience: [
    {
      period: "Mar 2026 — Present",
      role: "Independent Developer",
      company: "Self-directed",
      summary: "Shipped AgentWatch AI — a full-stack AI-agent observability platform — and MoodLift, an LLM-powered wellness assistant, from product concept through production deployment."
    },
    {
      period: "Aug 2025 — Feb 2026",
      role: "Software Engineer",
      company: "Zaps Group",
      summary: "Built and owned the Zaps Premium booking APIs — a multi-service TypeScript/Node.js platform handling dine-in, transfer, and Umrah workflows at scale with Redis and RabbitMQ."
    },
    {
      period: "Sep 2022 — Aug 2025",
      role: "Software Developer",
      company: "Sparity Soft Technologies",
      summary: "Delivered eReddyCare (telehealth), Flipping American Network (PropTech), and Inner Joy (EdTech SaaS) — full-stack products spanning payments, video, AWS microservices, and compliance."
    },
    {
      period: "Jul 2021 — Aug 2022",
      role: "Node.js Developer",
      company: "Mauka Technologies (Sparity)",
      summary: "Built production backend services for healthcare, manufacturing, and livestock SaaS products, and modernised legacy systems to event-driven Node.js architectures."
    }
  ],
  skills: {
    "Full-Stack": ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "NestJS", "Express.js", "REST APIs", "WebSockets", "Component Architecture"],
    "Backend & Architecture": ["API Design", "HTTP Fundamentals", "Microservices", "Modular Architecture", "Event-Driven Architecture", "Async Processing", "Service Integration", "System Design"],
    "Data & Persistence": ["PostgreSQL", "MySQL", "MongoDB", "SQL", "Prisma", "TypeORM", "Sequelize", "Mongoose", "Redis", "Caching", "Query Optimisation", "Data Modelling"],
    "Cloud & Infrastructure": ["AWS", "Docker", "Kubernetes", "CI/CD", "Jenkins", "Git", "Cloud Deployment", "Build Automation"],
    "Quality & Reliability": ["Jest", "Automated Testing", "Integration Testing", "API Testing", "Debugging", "Refactoring", "Performance Optimisation", "Postman", "Swagger"],
    "Security & Platform": ["JWT", "OAuth", "Authentication", "Authorization", "RBAC", "Multi-Tenant Systems", "Configuration-Driven Systems"],
    "AI & LLM Integration": ["Claude Code", "GitHub Copilot", "AI-Assisted Development", "OpenAI API", "AI Agents", "Agent Workflows", "AI Automation", "Prompt Engineering"],
    "Product & Leadership": ["Requirements Analysis", "Solution Design", "Technical Decisions", "End-to-End Ownership", "Technical Documentation", "Mentoring", "Agile/Scrum"]
  },
  meta: {
    education: {
      degree: "Bachelor's in Engineering",
      field: "Civil Engineering",
      years: "2015 – 2019",
      note: "Software skills built through self-directed learning and 5+ years of professional practice."
    },
    languages: [
      { name: "English", level: "Fluent" },
      { name: "German", level: "B1 — actively learning" }
    ],
    interests: ["Freestyle dancing", "Rubik's cube", "Basketball"]
  }
};
