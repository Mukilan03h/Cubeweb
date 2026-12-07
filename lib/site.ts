// Content taken from www.cubeaisolutions.com (rendered December 2026).
// Keep this file the single source for copy that appears on more than one page.

export const contact = {
  email: "contact@cubeaisolutions.com",
  phone: "+91 94869 38781",
  phoneHref: "tel:+919486938781",
  address: ["KSR Kalvi Nagar", "Tiruchengode", "Tamil Nadu 637215"],
  hours: ["Mon – Sat: 9 AM – 6 PM", "Sunday: Closed"],
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3911.667766644267!2d77.82425297505046!3d11.358959588827455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba967f537594377%3A0x1b9478bc228b5b56!2sCubeAISolutions%20Tech%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1752467952866!5m2!1sen!2sin",
  mapLink: "https://maps.google.com/?q=CubeAISolutions+Tech+Pvt+Ltd+Tiruchengode",
  social: [
    ["LinkedIn", "https://www.linkedin.com/company/cubeaisolutions-tech-pvt-ltd/"],
    ["Instagram", "https://www.instagram.com/cubeaisolutions_tech"],
  ] as [string, string][],
};

export const nav: [string, string][] = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["ARIVU LLM", "/arivu-llm"],
  ["Opportunities", "/opportunities"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
];

// The phone menu has room for every section.
export const mobileNav: [string, string][] = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["ARIVU LLM", "/arivu-llm"],
  ["Foundation models", "/foundation-models"],
  ["Careers", "/careers"],
  ["Opportunities", "/opportunities"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
];

export type Service = {
  id: string;
  code: string;
  name: string;
  short: string;
  long: string;
  features: string[];
  image: string;
};

export const services: Service[] = [
  {
    id: "aima",
    code: "AIMA",
    name: "Artificial Intelligence, Machine Learning & Agent",
    short:
      "AIMA harnesses Agentic AI, machine learning, and autonomous multi-agent systems to revolutionize Industry 4.0/5.0 operations with intelligent automation.",
    long:
      "AIMA harnesses the power of Agentic AI, machine learning, and autonomous multi-agent systems to revolutionize Industry 4.0 and 5.0 operations. From intelligent process automation to future-ready modernization, AIMA enables enterprises to achieve self-optimizing, adaptive, and scalable operations that drive measurable business value.",
    features: [
      "Adaptive Industrial Intelligence",
      "Autonomous Production Optimization",
      "Cognitive Multi-Agent Collaboration",
      "Intelligent Legacy Revitalization",
      "Predictive & Prescriptive Analytics",
      "Scalable AI Infrastructure",
    ],
    image: "/img/svc-aima.webp",
  },
  {
    id: "aida",
    code: "AIDA",
    name: "Artificial Intelligence & Data Analysis",
    short:
      "Agentic AI–driven data analytics that turn raw information into actionable intelligence for medical, enterprise, and SaaS platforms.",
    long:
      "We empower organizations with Agentic AI–driven data analytics that transform raw information into actionable intelligence. From medical data analysis to enterprise SaaS platforms, our solutions leverage autonomous data agents, predictive modeling, and context-aware analytics to deliver insights that drive precision, speed, and profitability.",
    features: [
      "Context-Aware Data Agents",
      "Real-Time Data Processing",
      "Cognitive Pattern Recognition",
      "Adaptive Anomaly Intelligence",
      "Cross-Domain Data Integration",
      "Scalable Analytics Ecosystem",
    ],
    image: "/img/svc-aida.webp",
  },
  {
    id: "vision-ai",
    code: "VisionAI",
    name: "AI Solutions",
    short:
      "VisionAI pairs Agentic AI with multimodal understanding to deliver real-time visual automation that sees, interprets, and acts like a human operator.",
    long:
      "Our VisionAI solutions harness Agentic AI to deliver next-generation visual intelligence and interactive automation. From advanced multimodal understanding to real-time visual decision making, we design systems that see, interpret, and act with human-like perception, empowering enterprises with faster, smarter, and more reliable outcomes.",
    features: [
      "Autonomous Visual Agents",
      "Multimodal Interaction",
      "Edge-Based Image Analytics",
      "Behavioral Pattern Detection",
      "Adaptive Object & Scene Understanding",
      "Vision-Driven Process Automation",
    ],
    image: "/img/svc-vision.webp",
  },
  {
    id: "cyti",
    code: "CyTI",
    name: "Cyber Tech Innovation",
    short:
      "Agentic AI-driven cybersecurity and IoT defenses that adapt, predict, and neutralize threats in real time for resilient Industry 4.0/5.0 ecosystems.",
    long:
      "CyTI empowers enterprises with Agentic AI-driven cybersecurity that adapts, predicts, and neutralizes threats in real time. From smart IoT defense to self-optimizing security frameworks, our solutions ensure resilient, future-ready protection for the Industry 4.0 and 5.0 era.",
    features: [
      "Autonomous Threat Response",
      "AI-Enhanced IoT Security",
      "Predictive Vulnerability Analysis",
      "Self-Healing Security Systems",
      "Quantum-Resilient Encryption",
      "Continuous Adaptive Risk Management (CARM)",
    ],
    image: "/img/svc-cyti.webp",
  },
  {
    id: "cubebotics",
    code: "Cubebotics",
    name: "Embedded Systems & IoT",
    short:
      "Embedded systems, autonomous IoT ecosystems, and intelligent drones that self-optimize and orchestrate real-time operations.",
    long:
      "Cubebotics delivers next-generation embedded systems, autonomous IoT ecosystems, and intelligent drone solutions powered by Agentic AI. Our technology transforms devices from passive data collectors into self-optimizing, decision-making systems, enabling industries to achieve real-time automation, predictive operations, and seamless system orchestration.",
    features: [
      "Edge AI Processing",
      "Swarm-Enabled Drone Networks",
      "Context-Aware IoT Devices",
      "Autonomous Machine-to-Machine (M2M) Communication",
      "Ultra-Low Power Embedded Design",
      "Predictive Maintenance Intelligence",
    ],
    image: "/img/svc-cubebotics.webp",
  },
  {
    id: "dce",
    code: "DCE",
    name: "Data & Cloud Engineering",
    short:
      "Agentic AI data engineering and intelligent cloud transformation with autonomous pipelines, self-optimizing infrastructure, and predictive orchestration.",
    long:
      "Our DCE service delivers Agentic AI-powered data engineering and intelligent cloud transformation for enterprises seeking scalability, speed, and resilience. By integrating autonomous data pipelines, self-optimizing cloud infrastructures, and predictive workload orchestration, we help businesses achieve faster insights, cost efficiency, and future-proof digital ecosystems.",
    features: [
      "Autonomous Data Pipelines",
      "Agentic Cloud Orchestration",
      "Serverless & Event-Driven Architectures",
      "Intelligent Data Governance",
      "Predictive Infrastructure Scaling",
      "Cross-Platform Cloud Interoperability",
    ],
    image: "/img/svc-dce.webp",
  },
  {
    id: "tech-solution",
    code: "Tech Solution",
    name: "Future Technology & Services",
    short:
      "Self-optimizing applications, autonomous experiences, and data-driven strategies that accelerate growth for Industry 4.0/5.0 enterprises.",
    long:
      "Our Agentic AI-powered technology services go beyond traditional development by enabling self-optimizing applications, autonomous digital experiences, and data-driven business strategies. We deliver future-ready web, mobile, and enterprise solutions that accelerate growth, enhance customer engagement, and drive digital transformation for Industry 4.0 and 5.0 enterprises.",
    features: [
      "Intelligent Web Platforms",
      "AI-Augmented Mobile Apps",
      "Autonomous Business Process Consulting",
      "Next-Gen Digital Experience Design",
      "Voice & Conversational Interfaces",
      "Data-Driven Marketing Automation",
      "API-First & Microservices Architecture",
      "Cloud-Native Enterprise Solutions",
    ],
    image: "/img/svc-tech.webp",
  },
];

export const products: { name: string; tagline: string; description: string; href: string; image: string }[] = [
  {
    name: "iSpeak™ AI Voice Agent",
    tagline: "AI voice orchestration for CRM, ERP, and contact centers",
    description:
      "Real-time voice orchestration across ERP and CRM workflows, with SOC 2, HIPAA and PCI-ready security and a 16-language voice library.",
    href: "/products/ispeak-voice-agent",
    image: "/img/pages/ispeak-ai-voice-agent-enterprise-automation.webp",
  },
  {
    name: "Andromeda CRM",
    tagline: "Agentic AI customer relationship management",
    description:
      "Autonomously manages customer interactions with generative AI, predictive intelligence and automation for faster decisions.",
    href: "/products/andromeda-crm",
    image: "/img/pages/andromeda-crm-ai-customer-management.webp",
  },
  {
    name: "Orion ERP",
    tagline: "Self-optimizing ERP with enterprise AI",
    description:
      "Finance, operations, HR and supply chain in one AI-powered ecosystem where every workflow self-optimizes.",
    href: "/products/orion-erp",
    image: "/img/pages/orion-erp-enterprise-resource-planning.webp",
  },
  {
    name: "Nebula CDM",
    tagline: "Agentic AI customer data management",
    description:
      "Collects, cleans and analyzes customer data across channels into a single knowledge hub that drives compliance and productivity.",
    href: "/products/nebula-cdm",
    image: "/img/pages/nebula-cdm-centralized-data-management.webp",
  },
  {
    name: "Cosmos Orchestration",
    tagline: "Agentic orchestration for enterprise workflows",
    description:
      "Designs, optimizes and synchronizes end-to-end workflows so systems, applications and teams stay in sync.",
    href: "/products/cosmos-orchestration",
    image: "/img/pages/cosmos-orchestration-workflow-automation.webp",
  },
  {
    name: "HireFlow",
    tagline: "AI-powered employee management & HRMS",
    description:
      "Recruitment, attendance, payroll, performance and engagement — with AI resume parsing and predictive workforce analytics.",
    href: "/products/hireflow",
    image: "/img/pages/unified-business-operations-erp.webp",
  },
  {
    name: "GMS",
    tagline: "Grant lifecycle, allocation & compliance",
    description:
      "Multi-stage grant workflows, real-time fund tracking, automated compliance checks and an AI eligibility advisor.",
    href: "/products/grant-management-system",
    image: "/img/pages/smart-city-ai-network-digital-transformation.webp",
  },
  {
    name: "ESAA",
    tagline: "Enterprise search & knowledge graph",
    description:
      "Hybrid semantic search, automated knowledge-graph extraction and multi-turn RAG across secure multi-tenant workspaces.",
    href: "/products/esaa",
    image: "/img/pages/sesaa.webp",
  },
  {
    name: "ARIVU LLM",
    tagline: "Tamil-first foundation model",
    description:
      "Language understanding, text generation, voice experiences, knowledge RAG and domain adaptation — built for Tamil.",
    href: "/arivu-llm",
    image: "/img/ins-llm.webp",
  },
];

export const industries: { name: string; text: string; slug: string }[] = [
  { slug: "manufacturing", name: "Manufacturing", text: "AI-driven automation, predictive maintenance, and digital twins that maximize throughput and reliability." },
  { slug: "finance", name: "Finance", text: "Transparent risk insights, fraud detection, and compliance automation powered by responsible AI practices." },
  { slug: "healthcare", name: "Healthcare & Life Sciences", text: "Medical data analytics, AI diagnostics, and patient experience orchestration that respect privacy and ethics." },
  { slug: "telecom", name: "Logistics & Telecom", text: "Intelligent routing, performance monitoring, and IoT-enabled visibility for distributed operations." },
  { slug: "hr", name: "Human Resources", text: "AI assistants that streamline talent acquisition, onboarding, and HR operations across global teams." },
  { slug: "automation", name: "Industry Automation", text: "Integrated AI, cloud, and embedded systems orchestration that turns data into action in real time." },
];

export const process: { title: string; text: string }[] = [
  { title: "Discovery", text: "We analyze your business needs and identify opportunities for AI integration with comprehensive assessments." },
  { title: "Strategy", text: "We develop a comprehensive AI strategy tailored to your specific requirements and business objectives." },
  { title: "Development", text: "Our expert team builds and implements cutting-edge AI solutions using the latest technologies." },
  { title: "Optimization", text: "We continuously monitor and optimize performance for maximum impact and sustainable results." },
];

export const technologies = [
  "Python", "TensorFlow", "PyTorch", "OpenCV", "NLP", "Scikit-Learn", "AWS", "Azure", "Google Cloud", "Big Data",
  "Spark", "Power BI", "Tableau", "Docker", "Kubernetes", "React", "Node.js", "PostgreSQL", "MongoDB", "FastAPI",
];

export const internships: { title: string; text: string; skills: string[]; fee: string }[] = [
  {
    title: "Full Stack Intern",
    text: "Build scalable web applications from scratch using modern frontend frameworks and robust backend microservices.",
    skills: ["React", "Node.js", "System Design", "Databases"],
    fee: "₹ 1,000",
  },
  {
    title: "Data Analytics Intern",
    text: "Transform complex raw data into actionable business intelligence through advanced statistical analysis and visualization.",
    skills: ["Python", "SQL", "PowerBI", "Predictive Modeling"],
    fee: "₹ 1,000",
  },
  {
    title: "AI Agents Intern",
    text: "Engineer autonomous AI workers and multi-agent orchestration systems using LLMs and agentic frameworks.",
    skills: ["LangGraph", "AutoGPT", "CrewAI", "Agentic Workflows"],
    fee: "₹ 1,000",
  },
  {
    title: "Gen-AI Developer Intern",
    text: "Research and deploy state-of-the-art Generative AI models, RAG systems, and custom LLM interfaces for enterprise.",
    skills: ["Prompt Engineering", "LangChain", "Vector DBs", "OpenAI API"],
    fee: "₹ 1,500",
  },
  {
    title: "DevOps Intern",
    text: "Automate technical infrastructure with high-performance CI/CD pipelines, containerization, and cloud orchestration.",
    skills: ["Docker", "Kubernetes", "AWS/GCP", "Automation"],
    fee: "₹ 1,500",
  },
  {
    title: "AI Digital Marketing Intern",
    text: "Redefine growth strategies by implementing AI for SEO automation, hyper-personalized content, and predictive analytics.",
    skills: ["AI-SEO", "Copywriting AI", "Growth Hacks", "Analytics"],
    fee: "₹ 1,000",
  },
  {
    title: "IoT Developer Intern",
    text: "Bridge the physical and digital world by building smart hardware-software integrations and real-time monitoring ecosystems.",
    skills: ["Arduino/ESP32", "MQTT", "Embedded C", "Hardware Design"],
    fee: "₹ 1,000",
  },
];

export const webinars = [
  {
    title: "The Future of Enterprise AI",
    date: "June 15, 2025",
    time: "10:00 AM – 11:30 AM IST",
    speaker: "Dr. Jane Smith, Head of AI Research, CubeAI",
    text: "Dive deep into the advancements of Agentic AI and how it's reshaping the enterprise landscape.",
    topics: ["Scalable AI Architecture", "Enterprise Security in AI", "The role of LLMs"],
  },
  {
    title: "Building Real-time Voice Agents",
    date: "July 10, 2025",
    time: "4:00 PM – 5:30 PM IST",
    speaker: "Mark Wilson, Lead Developer, CubeAI",
    text: "Learn how to build high-performance voice agents using the latest speech-to-text and text-to-speech technologies.",
    topics: ["WebSockets", "Low Latency Processing", "Audio Analysis"],
  },
];

export const recordedWebinars = [
  {
    title: "AI in Manufacturing: Case Studies",
    date: "May 10, 2025",
    views: "1.2k views",
    speaker: "Santhiya P",
    text: "A summary of our 70+ successful AI manufacturing projects.",
  },
  {
    title: "The State of AI in Business",
    date: "April 20, 2025",
    views: "2.5k views",
    speaker: "Shyam Sundar",
    text: "Identifying the ROI of AI integration for modern businesses.",
  },
];

export const jobs: { title: string; location: string; type: string; experience?: string; pay: string }[] = [
  { title: "AI Research Scientist", location: "Coimbatore, India", type: "Full-time", pay: "Based on performance" },
  { title: "Backend Developer", location: "Bangalore, India", type: "Full-time", pay: "Based on performance" },
  { title: "Machine Learning Engineer", location: "London, UK", type: "Full-time", pay: "Based on performance" },
  { title: "Data Analyst", location: "Namakkal, India", type: "Part-time", pay: "Based on performance" },
  { title: "DevOps Engineer", location: "Kochi, India", type: "Full-time", pay: "Based on performance" },
  { title: "Digital Marketing Manager", location: "Hybrid", type: "Full-time", experience: "5–15 years", pay: "10–12 LPA" },
  { title: "Sales Manager", location: "Hybrid", type: "Full-time", experience: "8–16 years", pay: "15–20 LPA" },
  { title: "HR", location: "Hybrid", type: "Full-time", experience: "0–6 years", pay: "Based on performance" },
  { title: "Sales", location: "Hybrid", type: "Full-time", experience: "2–5 years", pay: "English communication a must" },
  { title: "AI Trainer / Faculty", location: "Kerala, Chennai", type: "Full-time", experience: "1–7 years", pay: "Based on performance" },
];
