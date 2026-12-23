/* Single source of truth for all site text. */

export const NAME = "Ommar Shaikh";

export const METRICS = [
  { value: "4+", label: "Years building production cloud infra" },
  { value: "112/121", label: "Disguised harmful commands caught by the Enforcer rule pack, in my own tests" },
  { value: "66 ms", label: "p99 server answer at 100 requests a second, on one test computer" },
  { value: "0", label: "Errors in 30,000 requests in the same load test" },
] as const;

export const SOCIALS = [
  {
    href: "mailto:ommarshaikh20@gmail.com",
    label: "Email",
  },
  {
    href: "https://www.linkedin.com/in/ommar-shaikh-02b3a1207/",
    label: "LinkedIn",
  },
  {
    href: "https://github.com/OmmarShaikh01",
    label: "GitHub",
  },
] as const;

export const ABOUT = {
  paragraphs: [
    "I'm the founder of Enforcer-CCA, based in Mumbai, India and working remotely. AI assistants now run commands, open files and call other systems with the rights of a person. Most companies cannot say what an assistant may do, or what it did.",
    "Enforcer answers both questions. It checks what an assistant is about to do, blocks what your rules forbid and keeps a record that shows tampering. It is self-hosted and works with Claude Code today. I'm a solo founder, pre-revenue and looking for design partners.",
  ],
  focus: [
    "AI Governance for Coding Assistants",
    "Rules That Run Before the Tool Call",
    "Tamper-Evident Audit Trails",
    "Agent Identity & Ownership",
  ],
} as const;

/* What the company makes. */
export const PRODUCT =
  "self-hosted AI governance and security software for coding assistants";

export type Role = {
  title: string;
  company: string;
  location: string;
  date: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

export const ROLES: Role[] = [
  {
    title: "Founder & CTO",
    company: "Enforcer-CCA",
    location: "Mumbai, India (Remote)",
    date: "Feb 2026 — Present",
    current: true,
    points: [
      `Founded and built Enforcer-CCA, ${PRODUCT}.`,
      "A client on each computer checks every Claude Code tool call and prompt against company rules and answers allow, ask or deny.",
      "A self-hosted server delivers the rules and keeps a hash-linked audit log that shows changed, removed or inserted records.",
      "Built a web console and a terminal UI, with an owner, an end date and an off switch for each agent.",
      "Solo founder, pre-revenue and looking for design partners.",
    ],
    stack: ["Kubernetes", "PostgreSQL", "Valkey"],
  },
  {
    title: "Senior Automation & AI Engineer",
    company: "BAARTechnology",
    location: "Mumbai, IN (Remote)",
    date: "May 2023 — Feb 2026",
    points: [
      "Architected an Enterprise User Lifecycle Management system, reducing manual ULM latency by 85% through automated AD and Exchange workflows.",
      "Engineered fault-tolerant MLOps and automation pipelines using Prefect and Docker, maintaining 99.9% uptime.",
      "Developed an Intermediate Domain Controller (IDC) validation layer enabling zero-downtime rollbacks and version-controlled infrastructure.",
      "Integrated RBAC and JIT provisioning to reach 100% alignment with security audit requirements.",
      "Streamlined ITSM workflows by integrating ServiceNow APIs with PowerShell, cutting ticket resolution from days to minutes.",
    ],
    stack: ["Python", "Prefect", "Docker", "Azure AD", "PowerShell", "ServiceNow"],
  },
  {
    title: "Backend Developer",
    company: "PortfolioBuddy",
    location: "Mumbai, IN",
    date: "Jan 2023 — May 2023",
    points: [
      "Developed a robust backend architecture in Django, enhancing platform flexibility and scalability.",
      "Optimized data storage and retrieval with MongoDB for high performance and reliability.",
      "Integrated Keycloak for secure authentication and authorization.",
      "Shipped with Docker and Docker Compose for seamless multi-environment deployment.",
      "Established real-time monitoring and alerting with Grafana and Prometheus.",
    ],
    stack: ["Django", "MongoDB", "Keycloak", "Docker", "Grafana"],
  },
  {
    title: "Backend Developer",
    company: "Freelance",
    location: "Mumbai, IN",
    date: "Oct 2021 — Dec 2022",
    points: [],
    stack: [],
  },
];

export type Project = {
  title: string;
  type: string;
  points: string[];
  stack: string[];
  link?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Enforcer-CCA",
    type: "Self-hosted AI governance for coding assistants",
    points: [
      "Allows or denies a Claude Code tool call before it runs, from rules for everyone, a role, a group or one person.",
      "Version 0.3.0 runs on one Kubernetes node. Its rule pack caught 112 of 121 disguised harmful commands in my own tests.",
    ],
    stack: ["Kubernetes", "PostgreSQL", "Valkey"],
    link: "https://www.enforcer-cca.com/",
  },
  {
    title: "Enterprise AI-Driven User Lifecycle Framework",
    type: "Confidential Financial Institution",
    points: [
      "Designed a modular, high-availability ULM architecture enabling multi-region scalability for 48,000+ AD objects and 5,000+ users.",
      "Integrated Prefect orchestration for real-time identity updates with robust error recovery, cutting manual intervention.",
      "Built a rule-driven framework with integrated audit logging, compliance enforcement, and role-based access management.",
      "Authored standardized SOPs for maintenance, disaster recovery, and weekly infrastructure rollouts.",
    ],
    stack: ["Python", "Prefect", "Azure AD", "Exchange", "RBAC"],
  },
];

export const SKILLS = [
  {
    title: "Programming Languages",
    tags: ["Python", "PowerShell"],
  },
  {
    title: "Backend Development",
    tags: ["FastAPI", "Django", "REST APIs", "OpenAPI", "SQLAlchemy", "MongoDB", "RDBMS"],
  },
  {
    title: "Cloud & Infrastructure",
    tags: ["AWS", "Azure AD", "Exchange Online", "Docker", "Kubernetes", "Helm", "Terraform"],
  },
  {
    title: "Automation & Orchestration",
    tags: ["Apache Airflow", "Prefect", "ServiceNow", "Event-Driven Systems"],
  },
  {
    title: "AI & Machine Learning",
    tags: ["LangChain", "Hugging Face", "CrewAI", "MLflow", "ChromaDB", "LLM Pipelines"],
  },
  {
    title: "Monitoring & Observability",
    tags: ["Grafana", "Prometheus"],
  },
  {
    title: "Developer Tools",
    tags: ["Git", "Docker Compose", "Playwright", "Keycloak", "LM Studio"],
  },
] as const;

export const CORE_STACK = [
  "Python",
  "AWS",
  "Kubernetes",
  "Terraform",
  "FastAPI",
  "Docker",
  "Prefect",
  "MLOps",
  "DevSecOps",
] as const;

export const EDUCATION = [
  {
    title: "Master of Science — Data Science",
    date: "June 2022 — June 2024",
  },
  {
    title: "Bachelor of Science",
    date: "May 2019 — June 2022",
  },
] as const;
