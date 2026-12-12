export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  focusTag: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  category: "Data & BI" | "AI & LLMs" | "Metodologías" | "Comunidad & Hackathons";
  details: string;
  url?: string;
  urlLabel?: string;
}

export interface SkillPillar {
  id: string;
  title: string;
  subtitle: string;
  accent: "cyan" | "violet" | "emerald" | "amber";
  items: string[];
}

export const PROFILE = {
  fullName: "Ángel Gabriel Troncoso Lloncón",
  shortName: "Ángel Troncoso",
  monogram: "AGT",
  headline: "Analista de Inteligencia de Negocios · Data Analyst & AI",
  tagline:
    "Transformo datos complejos, criterios financiero-contables y modelos de Machine Learning & LLMs en decisiones estratégicas accionables.",
  summary:
    "Analista de datos con más de 3 años de experiencia en análisis comercial, financiero y operacional, respaldado por una trayectoria previa en auditoría externa (IFRS), riesgo crediticio y abastecimiento. Construye pipelines ETL con Python y SQL, modelos predictivos con Scikit-learn, fine-tuning de modelos de lenguaje abierto y más de 30 tableros ejecutivos en Power BI.",
  location: "Huechuraba, Santiago, Chile",
  availability: "Disponible para modalidad híbrida en Santiago y proyectos remotos",
  email: "angeltroncoso2019@outlook.es",
  phone: "+56 9 3139 3819",
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=56931393819&text=Hola%20%C3%81ngel%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar",
  links: {
    linkedin: "https://www.linkedin.com/in/angeltroncoso/",
    github: "https://github.com/AngelTroncoso",
    huggingface: "https://huggingface.co/AngelGabrielTroncoso",
    kaggle: "https://www.kaggle.com/angeltroncoso",
    googleSkills:
      "https://www.skills.google/public_profiles/348d88c5-668d-4181-bffb-bf46d28251ce",
    businessAnalyticsPro: "https://angeltroncoso.github.io/business_analytics_pro/",
    twitter: "https://x.com/AngelTronc26452",
  },
} as const;

export const TELEMETRY_METRICS = [
  {
    id: "github-repos",
    value: 328,
    suffix: "",
    label: "Repositorios GitHub",
    sublabel: "238 proyectos propios + demos en vivo",
    accent: "cyan" as const,
  },
  {
    id: "powerbi-dashboards",
    value: 37,
    suffix: "",
    label: "Tableros Power BI",
    sublabel: "Publicados y listos para vista interactiva",
    accent: "violet" as const,
  },
  {
    id: "hf-artifacts",
    value: 23,
    suffix: "",
    label: "Artefactos Hugging Face",
    sublabel: "8 LLMs Fine-Tuned · 6 Datasets · 9 Spaces",
    accent: "amber" as const,
  },
  {
    id: "career-years",
    value: 10,
    suffix: "+",
    label: "Años de Trayectoria",
    sublabel: "Auditoría IFRS, Riesgo, BI, ML & GenAI (2015–2026)",
    accent: "emerald" as const,
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "eureka",
    role: "Analista de Datos",
    company: "Eureka SpA",
    period: "2023 – 2026",
    location: "Santiago, Chile",
    focusTag: "BI · ETL · ML · IA Generativa",
    highlights: [
      "Diseño y mantenimiento de dashboards interactivos en Power BI para finanzas y operaciones, con seguimiento continuo de KPIs.",
      "Construcción de pipelines ETL en Python (Pandas, NumPy) para integrar, limpiar y validar datos desde múltiples fuentes.",
      "Implementación de modelos predictivos de Machine Learning (clasificación, clustering y regresión) con Scikit-learn.",
      "Automatización de análisis y generación de reportes mediante IA generativa y prompt engineering.",
      "Capacitación interna de equipos en herramientas de análisis de datos y metodologías ágiles.",
    ],
    stack: ["Power BI", "DAX", "Python", "Pandas", "Scikit-learn", "SQL", "GenAI"],
  },
  {
    id: "belltechnologies",
    role: "Analista de Compras Nacionales",
    company: "Belltechnologies S.A.",
    period: "2020 – 2023",
    location: "Santiago, Chile",
    focusTag: "Abastecimiento · Automatización · Riesgo SARO",
    highlights: [
      "Análisis de datos de compras nacionales con Excel avanzado y Power BI, elaborando reportes gerenciales y KPIs de abastecimiento.",
      "Automatización del seguimiento de órdenes de compra, reduciendo significativamente los tiempos de gestión operativa.",
      "Control de pérdidas y gestión de riesgos operacionales bajo marco SARO BCS.",
      "Aplicación de Scrum y mejora continua sobre flujos administrativos y de procurement.",
    ],
    stack: ["Power BI", "Excel Avanzado", "SARO BCS", "Scrum", "KPIs"],
  },
  {
    id: "smb-factoring",
    role: "Asistente de Riesgo Financiero",
    company: "SMB Factoring",
    period: "2019",
    location: "Santiago, Chile",
    focusTag: "Riesgo Crediticio · Factoring",
    highlights: [
      "Análisis de riesgo crediticio de clientes corporativos y evaluación documental de facturas para operaciones de factoring.",
      "Elaboración de informes financieros estructurados para respaldar decisiones de aprobación crediticia.",
    ],
    stack: ["Riesgo Crediticio", "Factoring", "Análisis Financiero"],
  },
  {
    id: "salvador-mineral",
    role: "Administrativo Logístico",
    company: "Salvador Mineral S.A.",
    period: "2016 – 2019",
    location: "Chile",
    focusTag: "Inventarios · Operación Logística",
    highlights: [
      "Análisis de datos de inventario, emisión de reportes de control y seguimiento permanente de indicadores operacionales.",
    ],
    stack: ["Inventarios", "Control Operacional", "Excel", "KPIs"],
  },
  {
    id: "grant-thornton",
    role: "Contador Auditor Externo, Asistente A",
    company: "Grant Thornton",
    period: "2015 – 2016",
    location: "Santiago, Chile",
    focusTag: "Auditoría Externa · Normas IFRS",
    highlights: [
      "Auditoría de estados financieros, análisis detallado de cuentas contables y revisión de controles internos bajo normativa IFRS.",
    ],
    stack: ["IFRS", "Auditoría Externa", "Control Interno", "Contabilidad"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Ingeniería Comercial",
    institution: "Universidad Los Leones",
    period: "2015 – 2016",
    status: "Cursada · Base estratégica y económica",
  },
  {
    degree: "Técnico en Contabilidad y Auditoría",
    institution: "Instituto Profesional Los Leones",
    period: "2012 – 2015",
    status: "Titulado · Base contable, IFRS y control",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title:
      "Power BI & Business Analytics Essentials · Machine Learning con Python Essentials · Data Science & Design Thinking",
    issuer: "Universidad de Chile (FCFM)",
    year: "2022",
    category: "Data & BI",
    details:
      "Especialización ejecutiva en analítica de negocios, modelamiento predictivo en Python y diseño centrado en decisiones.",
  },
  {
    title:
      "Análisis de Datos con Power BI · Business Intelligence · Excel Avanzado · Prompt Engineering",
    issuer: "Platzi",
    year: "2023",
    category: "AI & LLMs",
    details:
      "Ruta de especialización técnica en modelado DAX, visualización de indicadores e ingeniería de prompts aplicada.",
  },
  {
    title: "Metodologías Ágiles y Scrum",
    issuer: "Belltechnologies / Fundación Telefónica",
    year: "2021",
    category: "Metodologías",
    details:
      "Implementación de ciclos iterativos, gestión de tableros y mejora continua en equipos operativos.",
  },
  {
    title: "Microsoft Excel (Básico, Intermedio, Avanzado)",
    issuer: "Cosmo Capacitación",
    year: "2021",
    category: "Data & BI",
    details:
      "Dominio avanzado de modelado financiero, tablas dinámicas, Power Query y automatización analítica.",
  },
  {
    title: "Generative UI Global Hackathon — Signa Mark Studio",
    issuer: "AI Tinkerers Santiago",
    year: "2025 – 2026",
    category: "Comunidad & Hackathons",
    details:
      "Liderazgo en el desarrollo de agente autónomo de marketing con interfaz 100% visual y soporte en Lengua de Señas Chilena (LSCh).",
  },
  {
    title: "SomosNLP Hackathon & Open-Source LLM Fine-Tuning",
    issuer: "SomosNLP / Hugging Face",
    year: "2026",
    category: "AI & LLMs",
    details:
      "Entrenamiento LoRA/SFT/DPO sobre DeepSeek-R1-Distill, Qwen2.5 y Llama 3.2 junto con publicación de datasets culturales en español.",
    url: "https://huggingface.co/AngelGabrielTroncoso",
    urlLabel: "Ver modelos en Hugging Face",
  },
  {
    title: "Google Skills & Cloud Digital Badges",
    issuer: "Google Cloud Skills Boost",
    year: "2024 – 2026",
    category: "AI & LLMs",
    details:
      "Perfil público con insignias digitales verificadas en fundamentos Cloud, AI Boost Bites y laboratorios prácticos de IA en Google Cloud.",
    url: "https://www.skills.google/public_profiles/348d88c5-668d-4181-bffb-bf46d28251ce",
    urlLabel: "Ver insignias en Google Skills",
  },
  {
    title: "Data Science Notebooks & IA Aplicada (MedGemma / ML)",
    issuer: "Kaggle (@angeltroncoso)",
    year: "2024 – 2026",
    category: "Data & BI",
    details:
      "Notebooks públicos y experimentación reproducida en Ciencia de Datos y modelos abiertos (incluyendo flujos offline con MedGemma).",
    url: "https://www.kaggle.com/angeltroncoso",
    urlLabel: "Ver perfil en Kaggle",
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: "bi",
    title: "Business Intelligence",
    subtitle: "Visualización ejecutiva y gobierno de KPIs",
    accent: "cyan",
    items: [
      "Power BI (DAX & Power Query)",
      "+30 Dashboards Publicados",
      "Diseño de KPIs Financieros y Operacionales",
      "Excel Avanzado & Modelamiento",
    ],
  },
  {
    id: "data-eng",
    title: "Programación & ETL",
    subtitle: "Integración y calidad de datos multipuente",
    accent: "violet",
    items: [
      "Python (Pandas, NumPy)",
      "SQL & PostgreSQL",
      "Pipelines ETL & Validación",
      "TypeScript / Next.js / Ruby on Rails",
    ],
  },
  {
    id: "ml",
    title: "Estadística & Machine Learning",
    subtitle: "Modelos predictivos y segmentación",
    accent: "emerald",
    items: [
      "Scikit-learn (Clasificación & Regresión)",
      "Random Forest & Gradient Boosting",
      "Clustering K-Means & Scoring",
      "Regresión Lineal, Polinómica, Ridge & Lasso",
    ],
  },
  {
    id: "genai",
    title: "IA Aplicada & Agentes",
    subtitle: "LLMs, Fine-Tuning y orquestación",
    accent: "amber",
    items: [
      "Fine-Tuning (Unsloth, LoRA, SFT, DPO)",
      "Arquitecturas Multiagente (LangGraph, CrewAI, ADK)",
      "Prompt Engineering & RAG",
      "Automatización de Reportería con IA",
    ],
  },
];
