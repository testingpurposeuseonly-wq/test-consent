export const SKILLMINE_PRODUCTS = [
  {
    id: "auth",
    name: "Skillmine Auth",
    category: "Identity & Access",
    summary: "Centralized SSO and MFA platform across web, desktop, and legacy systems.",
    status: "Operational",
    latencyMs: 24,
    redirectRoute: "/login?from=skillmine-auth",
  },
  {
    id: "complyment",
    name: "COMPLYment",
    category: "Compliance Automation",
    summary: "Automated evidence collection and audit readiness for ISO 27001, DPDP, HIPAA, and GDPR.",
    status: "Operational",
    latencyMs: 38,
    redirectRoute: "/protected",
  },
  {
    id: "datav",
    name: "DataV",
    category: "Analytics & ETL",
    summary: "Data visualization, ETL mapping, and predictive BI dashboard engine.",
    status: "Operational",
    latencyMs: 42,
    redirectRoute: "/dashboard?from=datav",
  },
  {
    id: "skillzen",
    name: "SkillZen",
    category: "AI Learning (LXP)",
    summary: "AI-powered learning experience platform for onboarding and B2B capability building.",
    status: "Operational",
    latencyMs: 31,
    redirectRoute: "/go-dashboard",
  },
  {
    id: "docxiq",
    name: "DocxIQ",
    category: "Document AI",
    summary: "AI-driven enterprise document lifecycle automation and governance.",
    status: "Operational",
    latencyMs: 47,
    redirectRoute: "/old-home",
  },
  {
    id: "imperum",
    name: "Imperum",
    category: "ITOps & ITSM",
    summary: "Unified monitoring, observability, and ITSM command center to cut MTTR.",
    status: "Operational",
    latencyMs: 19,
    redirectRoute: "/hop-1",
  },
];

export const SKILLMINE_PILLARS = [
  {
    id: "digital",
    title: "Digital Transformation & Engineering",
    capabilities: ["Agile Engineering", "DevOps (Cloud & On-Prem)", "RPA", "GenAI & Custom ML"],
  },
  {
    id: "security",
    title: "Cyber Security & Governance",
    capabilities: ["Managed SOC", "VAPT", "Zero Trust (ZTNA)", "GRC & CISO-as-a-Service"],
  },
  {
    id: "cloud",
    title: "Cloud & IT Infrastructure",
    capabilities: ["Cloud Migration & FinOps", "VDI & HCI", "DRaaS / BaaS", "24x7 NOC & ITSM"],
  },
  {
    id: "skillops",
    title: "Managed Skill Operations",
    capabilities: ["Dedicated Delivery Centers", "Capability Augmentation", "Tech Training Pipelines"],
  },
];
