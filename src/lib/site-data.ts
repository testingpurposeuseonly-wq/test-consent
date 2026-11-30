export type IconName =
  | "transform"
  | "shield"
  | "ai"
  | "cloud"
  | "server"
  | "people"
  | "bank"
  | "factory"
  | "landmark"
  | "cart"
  | "health"
  | "leaf"
  | "key"
  | "check"
  | "chart"
  | "learn"
  | "doc"
  | "spark"
  | "target"
  | "eye"
  | "star"
  | "bolt";

export type Service = {
  slug: string;
  title: string;
  short: string;
  tagline: string;
  description: string;
  icon: IconName;
  offerings: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    short: "Modernize processes, products and platforms.",
    tagline: "Infuse intelligence into every process.",
    description:
      "End-to-end solutions for modernizing enterprise processes, products, and platforms. Focus on agility, automation, and measurable technology outcomes.",
    icon: "transform",
    offerings: [
      "Agile Engineering",
      "App Development",
      "Application Maintenance & Support",
      "DevOps (OnPrem & Cloud)",
      "Robotic Process & Automation",
      "Data Analytics & Data Science",
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    short: "Monitor, comply and defend proactively.",
    tagline: "Protect your enterprise with robust security.",
    description:
      "Integrated security services combining monitoring, compliance, and proactive defense. Designed to strengthen resilience and protect digital ecosystems.",
    icon: "shield",
    offerings: [
      "Managed Security Services",
      "IT Governance, Risk & Compliance",
      "SOC Solutions & Operations",
      "Cloud & Data Security",
      "CISO as a Service",
      "VAPT & Testing Services",
    ],
  },
  {
    slug: "ai-and-data",
    title: "AI & Data",
    short: "Predictive insight and intelligent decisions.",
    tagline: "Turn data into decisions you can trust.",
    description:
      "AI and data capabilities for predictive insights, automation, and intelligent decision making. From generative models to governance, enabling value driven outcomes.",
    icon: "ai",
    offerings: [
      "Generative & Agentic AI",
      "Custom AI/ML Models",
      "AI Product Engineering",
      "Digital Twins",
      "Predictive Analytics",
      "Data Strategy, Implementation & Governance",
    ],
  },
  {
    slug: "cloud-engineering",
    title: "Cloud Engineering",
    short: "Adopt, secure and optimize the cloud.",
    tagline: "Scale and secure your business on the cloud.",
    description:
      "Accelerate cloud adoption through cloud engineering solutions — from migration and platform engineering to governance, operations and FinOps.",
    icon: "cloud",
    offerings: [
      "Cloud Transformation",
      "Cloud Platform Engineering",
      "Cloud Security & Governance",
      "Cloud Operations",
      "FinOps",
      "Cloud Managed Services",
    ],
  },
  {
    slug: "it-infrastructure",
    title: "IT Infrastructure",
    short: "Resilient networks, compute and workplaces.",
    tagline: "Infrastructure that keeps the business running.",
    description:
      "IT infrastructure consulting and managed services that keep networks, data centers and end-user workplaces available, secure and efficient.",
    icon: "server",
    offerings: [
      "Managed Infrastructure",
      "Enterprise Network & Computing",
      "Virtualization & Hyper Converged Infra",
      "NOC & IT Service Management",
      "End-User & Workplace Infrastructure",
    ],
  },
  {
    slug: "managed-skill-operations",
    title: "Managed Skill Operations",
    short: "Specialized skills and teams, on demand.",
    tagline: "Capability where and when you need it.",
    description:
      "A managed model for delivering specialized skills, project-focused teams, and workforce expansion. Structured to enhance capabilities while maintaining efficiency.",
    icon: "people",
    offerings: [
      "Dedicated Delivery Centers",
      "Contingent Staffing (On-shore / Off-shore)",
      "Freshmen Finishing Programs",
    ],
  },
];

export type Product = {
  id: string;
  name: string;
  category: string;
  summary: string;
  icon: IconName;
  url: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "auth",
    name: "Skillmine Auth",
    category: "Identity & Access",
    summary:
      "An enterprise identity and access platform delivering SSO, MFA and deep provisioning across web, desktop and legacy applications.",
    icon: "key",
    url: "https://auth-mine.com",
  },
  {
    id: "complyment",
    name: "COMPLYment",
    category: "Governance, Risk & Compliance",
    summary:
      "Applies policies and security frameworks to keep organizations continuously compliant — from ISO 27001 to DPDP.",
    icon: "check",
    url: "https://complyment.com",
  },
  {
    id: "datav",
    name: "DataV",
    category: "Data & Analytics",
    summary: "Data analysis and trend visualization that turns raw data into confident decisions.",
    icon: "chart",
    url: "https://datav.in",
  },
  {
    id: "skillzen",
    name: "SkillZen",
    category: "Learning Intelligence",
    summary: "An AI-powered learning intelligence system for onboarding and B2B orientation.",
    icon: "learn",
    url: "https://skill-zen.com",
  },
  {
    id: "docxiq",
    name: "DocxIQ",
    category: "Document AI",
    summary: "AI-driven document understanding and automation for enterprise document workflows.",
    icon: "doc",
    url: "https://scifi-sys.com/docxiq/",
  },
];

export const PILLARS: { title: string; text: string; icon: IconName }[] = [
  { title: "Empower", text: "Technology that works for you", icon: "bolt" },
  { title: "Value", text: "Solutions that make a real impact", icon: "spark" },
  { title: "Optimize", text: "Smooth, smart and effective", icon: "target" },
  { title: "Lead", text: "Innovation and expertise", icon: "star" },
  { title: "Vision", text: "Future-ready tech", icon: "eye" },
  { title: "Excellence", text: "Quality you can count on", icon: "check" },
];

export const INDUSTRIES: { name: string; tagline: string; icon: IconName; text: string }[] = [
  {
    name: "Banking",
    tagline: "Secure Financial Growth",
    icon: "bank",
    text: "Regulatory-grade security, compliance automation and digital channels for banks, NBFCs and fintechs.",
  },
  {
    name: "Manufacturing",
    tagline: "Smarter Industrial Operations",
    icon: "factory",
    text: "Connected plants, predictive maintenance and resilient OT/IT infrastructure.",
  },
  {
    name: "Public Sector",
    tagline: "Transforming Public Services",
    icon: "landmark",
    text: "Citizen-centric platforms built with sovereignty, scale and security in mind.",
  },
  {
    name: "Retail",
    tagline: "Connected Customer Experiences",
    icon: "cart",
    text: "Omnichannel commerce, customer data and analytics that convert.",
  },
  {
    name: "Healthcare & Pharma",
    tagline: "Better Patient Outcomes",
    icon: "health",
    text: "Secure clinical data, compliant cloud and intelligent operations.",
  },
  {
    name: "Agriculture",
    tagline: "Smarter Agricultural Growth",
    icon: "leaf",
    text: "Data-driven farming, supply chain visibility and rural digital services.",
  },
];

export const STATS = [
  { value: "1,800+", label: "Skilled professionals" },
  { value: "8", label: "Global offices" },
  { value: "6", label: "Service lines" },
  { value: "5", label: "Proprietary platforms" },
];

export const CLIENTS = ["ICICI Bank", "Mobily", "MSCI", "SabPaisa", "Light Microfinance"];

export const WHY_US = [
  {
    title: "Customer-First Approach",
    text: "Every engagement starts with your outcomes, not our catalogue.",
  },
  {
    title: "Proven Expertise",
    text: "Deep, certified talent across cloud, security, AI and infrastructure.",
  },
  {
    title: "Innovative DNA",
    text: "We build our own platforms — and bring that product thinking to yours.",
  },
  {
    title: "Global Perspective",
    text: "Think global, build local: delivery across India, the Middle East, Europe, the US and APAC.",
  },
];

export const VALUES = ["Transparency", "Flexibility", "Integrity", "Ownership", "Excellence"];

export const OFFICES = [
  {
    city: "Mumbai",
    country: "India · Head Office",
    address: "Level 2, Imperium Building, Vijaynagar, Marol, Andheri East, Mumbai – 400059",
  },
  {
    city: "Bengaluru",
    country: "India",
    address: "Brigade Tech Park, Block B, 7th Floor, Whitefield, Bangalore – 560066",
  },
  {
    city: "Delhi / NCR",
    country: "India",
    address: "C/806, Tower C, I-Thum Building, Block A, Sector 62, Noida, Uttar Pradesh 201301",
  },
  {
    city: "Hyderabad",
    country: "India",
    address: "4th Floor, Sarvotham, Plot No.12, Deloitte Drive, Phase 2, HITEC City, Hyderabad 500081",
  },
  {
    city: "Riyadh",
    country: "Kingdom of Saudi Arabia",
    address: "#507, Al Akaria 3, 6847 Al Olaya, Riyadh 12244",
  },
  {
    city: "London",
    country: "United Kingdom",
    address: "11th Floor, City Point, 1 Ropemaker Street, London EC2Y 9HT",
  },
  {
    city: "New York",
    country: "United States",
    address: "3811 Ditmars Blvd, Astoria, NY 11105",
  },
  {
    city: "Sivakasi",
    country: "India",
    address: "Thiruthangal Village, Sivakasi, Virudhunagar District, Tamil Nadu 626124",
  },
];

export const CONTACT_TOPICS = [
  "Digital Transformation & Engineering",
  "AI & Data Solutions",
  "Cybersecurity Solutions",
  "Cloud & IT Infrastructure",
  "Staff Augmentation",
  "Governance, Risk & Compliance",
  "Identity & Access Management",
  "AI Automation & Agents",
  "Enterprise Products & Platforms",
  "Others",
];

export const SOCIAL = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/skillminetech/" },
  { name: "YouTube", url: "https://www.youtube.com/@SkillmineTechnologyConsulting" },
  { name: "Instagram", url: "https://www.instagram.com/skillminetechnology" },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
