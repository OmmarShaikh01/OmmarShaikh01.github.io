/* Single source of truth for all site text. */

export const NAME = "Ommar Shaikh";

export const METRICS = [
  { value: "4+", label: "Years building production cloud infra" },
  { value: "85%", label: "ULM latency reduction via automation" },
  { value: "99.9%", label: "Uptime on fault-tolerant pipelines" },
  { value: "48K+", label: "Identities automated (5K+ users)" },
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
    "I'm a founder-engineer based in Mumbai, working across remote teams on EST hours. I design automation frameworks, cloud governance platforms, and reliable infrastructure that holds up under enterprise-grade compliance requirements.",
    "Right now I'm building Enforcer-CCA, delivering continuous compliance and self-healing remediation across AWS and Kubernetes. I bring deep DevSecOps automation, backend architecture, and scalable system design to everything I ship.",
  ],
  focus: [
    "Cloud Governance & Compliance",
    "DevSecOps Automation",
    "MLOps & Data Pipelines",
    "Backend & API Architecture",
  ],
} as const;

/* What the company makes. */
export const PRODUCT =
  "autonomous cloud governance platform delivering continuous compliance and self-healing remediation across AWS and Kubernetes";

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
    title: "Founder & Principal Software Engineer",
    company: "Enforcer-CCA",
    location: "Mumbai, IN (Remote)",
    date: "Feb 2026 — Present",
    current: true,
    points: [
      `Founded and built Enforcer-CCA, an ${PRODUCT}.`,
      "Designed enterprise-grade APIs, RBAC, and audit logging supporting SOC 2 and ISO 27001 compliance frameworks.",
      "Built native integrations with Datadog, GitHub, Slack, PagerDuty, Terraform, Jira, Okta, and Splunk, driving early design-partner adoption during private beta.",
      "Owned the complete software lifecycle: architecture, cloud infrastructure, deployment automation, and production operations.",
    ],
    stack: ["Python", "Kubernetes", "AWS", "Terraform", "GitOps", "FastAPI"],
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
    type: "Founder-Led Cloud Governance Platform",
    points: [
      "Developed distributed Python services to evaluate infrastructure state, detect configuration drift, and orchestrate policy-driven remediation workflows.",
      "Implemented Kubernetes controllers, IaC validation, and GitOps-based automation pipelines enforcing SOC 2 and ISO 27001 compliance.",
    ],
    stack: ["Python", "Kubernetes", "GitOps", "AWS", "Terraform"],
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
