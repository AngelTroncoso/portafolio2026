export type ProjectCategory =
  | "Todos"
  | "IA & Agentes"
  | "Data Science & ML"
  | "BI & Finanzas"
  | "Espacial & 3D";

export interface GitHubProject {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: Exclude<ProjectCategory, "Todos">;
  language: string;
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  tags: string[];
}

export const GITHUB_PROJECTS: GitHubProject[] = [
  {
    id: "signa-mark",
    name: "Signa Mark Studio & LSCh",
    subtitle: "AI Tinkerers Generative UI Hackathon",
    description:
      "Agente autónomo de marketing con interfaz 100% visual y soporte en Lengua de Señas Chilena para emprendedores sordos, complementado con modelos de reconocimiento.",
    category: "IA & Agentes",
    language: "TypeScript · Python",
    githubUrl: "https://github.com/AngelTroncoso/hackathon",
    liveUrl: "https://recognition-one.vercel.app",
    featured: true,
    tags: ["Generative UI", "Hackathon", "Inclusión LSCh", "Agentes"],
  },
  {
    id: "gods-eye-view",
    name: "gods-eye-view",
    subtitle: "Inteligencia Espacial en Globo 3D",
    description:
      "Simulador satelital en navegador con datos reales de inteligencia espacial abierta proyectados sobre un globo 3D fotorrealista.",
    category: "Espacial & 3D",
    language: "JavaScript · WebGL",
    githubUrl: "https://github.com/AngelTroncoso/gods-eye-view",
    liveUrl: "https://maptheworld.ai/",
    featured: true,
    tags: ["3D Globe", "OSINT", "Spatial Data"],
  },
  {
    id: "halo",
    name: "HALO — Eureka Spatial",
    subtitle: "Análisis Espacial en Terreno",
    description:
      "Plataforma de análisis geoespacial para evaluación de datos en terreno integrando APIs públicas y capas de decisión territorial.",
    category: "Espacial & 3D",
    language: "TypeScript",
    githubUrl: "https://github.com/AngelTroncoso/halo",
    liveUrl: "https://halo-eurekaspa.vercel.app",
    featured: true,
    tags: ["Geoespacial", "APIs Públicas", "Eureka SpA"],
  },
  {
    id: "optimizador-fiscal",
    name: "Optimizador Fiscal Chile",
    subtitle: "Inteligencia Tributaria Corporativa",
    description:
      "Aplicación web orientada a la evaluación y optimización fiscal para empresas en Chile, uniendo criterio contable-tributario con analítica moderna.",
    category: "BI & Finanzas",
    language: "TypeScript",
    githubUrl: "https://github.com/AngelTroncoso/optimizador-fiscal",
    liveUrl: "https://optimizador-fiscal.vercel.app",
    featured: true,
    tags: ["Finanzas", "Tributario Chile", "TypeScript"],
  },
  {
    id: "latam-model-index",
    name: "Latam-Model-Index",
    subtitle: "Benchmarks de IA para Latinoamérica",
    description:
      "Aplicación interactiva para comparar rendimiento y benchmarks de modelos de lenguaje en contextos y tareas de Latinoamérica.",
    category: "IA & Agentes",
    language: "TypeScript",
    githubUrl: "https://github.com/AngelTroncoso/Latam-Model-Index",
    liveUrl: "https://latam-model-index.vercel.app",
    featured: true,
    tags: ["Benchmarks", "LLMs LATAM", "Eval"],
  },
  {
    id: "pace",
    name: "PACE Clinical Triage Studio",
    subtitle: "Medicina Clínica & Framework PACE de Google",
    description:
      "Estudio interactivo de triaje clínico con Machine Learning supervisado implementando el framework PACE (Plan, Analyze, Construct, Execute), ingesta CSV/Excel, simulación de umbrales en vivo y reportes ejecutivos.",
    category: "Data Science & ML",
    language: "TypeScript · ML",
    githubUrl: "https://github.com/AngelTroncoso/PACE",
    liveUrl: "https://pace-nine-beta.vercel.app",
    featured: true,
    tags: ["Medicina Clínica", "Triaje ML", "PACE", "Vercel"],
  },
  {
    id: "voyager",
    name: "VOYAGER — Conecta las Constelaciones",
    subtitle: "Exploración Espacial & Visualización Interactiva",
    description:
      "Experiencia web interactiva inspirada en astronomía y exploración espacial, conectando constelaciones y visualización estelar en navegador.",
    category: "Espacial & 3D",
    language: "HTML · Web Interactive",
    githubUrl: "https://github.com/AngelTroncoso/voyager",
    tags: ["Astronomía", "Espacio", "Visualización"],
  },
  {
    id: "no-country-sp500",
    name: "S&P 500 (SPY) & Fondo de Retiro",
    subtitle: "Colaboración No-Country · MVP Data & BI",
    description:
      "Análisis histórico del ETF SPY (1995–2023), redes neuronales predictivas para largo plazo y bot de recomendación desplegado en Streamlit.",
    category: "Data Science & ML",
    language: "Python · Streamlit",
    githubUrl: "https://github.com/No-Country-simulation/s17-18-m-data-bi",
    featured: true,
    tags: ["S&P 500", "Scikit-learn", "No-Country", "Finanzas"],
  },
  {
    id: "auditor",
    name: "Auditor Financiero Multiagente",
    subtitle: "Automatización Contable Chilena",
    description:
      "Sistema multiagente en Python diseñado para asistir procesos de revisión financiera y auditoría bajo contexto normativo chileno.",
    category: "BI & Finanzas",
    language: "Python",
    githubUrl: "https://github.com/AngelTroncoso/auditor",
    tags: ["Multiagente", "Auditoría", "Finanzas Chile"],
  },
  {
    id: "iso-42001",
    name: "ISO-42001 AI Governance",
    subtitle: "Compliance Tracker con RAG",
    description:
      "Asesor y tracker de cumplimiento para sistemas de gestión de inteligencia artificial (ISO/IEC 42001) basado en arquitectura RAG.",
    category: "IA & Agentes",
    language: "Python · RAG",
    githubUrl: "https://github.com/AngelTroncoso/ISO-42001",
    tags: ["ISO 42001", "RAG", "Gobernanza IA"],
  },
  {
    id: "stop-carabineros",
    name: "API STOP Santiago",
    subtitle: "Consultas Estadísticas Territoriales",
    description:
      "API desarrollada en Python para consultar y estructurar indicadores estadísticos policiales de seguridad urbana en Santiago de Chile.",
    category: "Data Science & ML",
    language: "Python · API",
    githubUrl: "https://github.com/AngelTroncoso/STOP_CARABINEROS",
    liveUrl: "https://api-eurekaspa.vercel.app",
    tags: ["Open Data", "API", "Santiago"],
  },
  {
    id: "resilience-mesh",
    name: "ResilienceMesh",
    subtitle: "Respuesta ante Desastres Naturales",
    description:
      "Sistema interactivo orientado a coordinación y respuesta frente a emergencias y catástrofes naturales.",
    category: "Espacial & 3D",
    language: "TypeScript",
    githubUrl: "https://github.com/AngelTroncoso/ResilienceMesh",
    liveUrl: "https://resilience-mesh-one.vercel.app",
    tags: ["Resiliencia", "Emergencias", "Impacto Social"],
  },
  {
    id: "holograma",
    name: "Holograma 3D WebGL",
    subtitle: "Visualización Volumétrica Experimental",
    description:
      "Experimento interactivo de proyección y estética holográfica en 3D directamente en navegador.",
    category: "Espacial & 3D",
    language: "JavaScript",
    githubUrl: "https://github.com/AngelTroncoso/holograma",
    liveUrl: "https://holograma-orcin.vercel.app",
    tags: ["Holograma", "3D", "Frontend"],
  },
  {
    id: "lead-scoring",
    name: "Scoring de Clientes para Reinversión",
    subtitle: "Segmentación K-Means en Python",
    description:
      "Modelo de clustering con K-Means para rankear y segmentar clientes con mayor propensión a reinvertir en depósitos a plazo.",
    category: "Data Science & ML",
    language: "Jupyter Notebook · Python",
    githubUrl: "https://github.com/AngelTroncoso/Depocitos_lead_scoring",
    tags: ["K-Means", "Lead Scoring", "Banca"],
  },
  {
    id: "hotel-facilito",
    name: "Predicción Cancelación Hotelera",
    subtitle: "Clasificación ML en Hospitalidad",
    description:
      "Modelos supervisados de clasificación para anticipar cancelaciones de reservas hoteleras y proteger la ocupación e ingresos.",
    category: "Data Science & ML",
    language: "Jupyter Notebook · Python",
    githubUrl: "https://github.com/AngelTroncoso/Hotel_Facilito",
    tags: ["Clasificación", "Hospitalidad", "Revenue"],
  },
  {
    id: "pricing-ml",
    name: "Sistema de Fijación de Precios",
    subtitle: "Regresión Lineal Aplicada",
    description:
      "Modelo de regresión lineal para estimar precios óptimos y elasticidad comercial a partir de variables históricas.",
    category: "Data Science & ML",
    language: "Jupyter Notebook · Python",
    githubUrl: "https://github.com/AngelTroncoso/FijacionDePrecios",
    tags: ["Regresión Lineal", "Pricing", "Scikit-learn"],
  },
  {
    id: "ridge-lasso",
    name: "Optimización de Marketing (Ridge & Lasso)",
    subtitle: "Atribución y Regularización",
    description:
      "Modelos regularizados Ridge y Lasso para medir atribución de canales y optimizar la inversión de campañas comerciales.",
    category: "Data Science & ML",
    language: "Jupyter Notebook · Python",
    githubUrl: "https://github.com/AngelTroncoso/Ridge_y_Laso",
    tags: ["Ridge", "Lasso", "Marketing Mix"],
  },
  {
    id: "telecom-churn",
    name: "Predicción de Abandono (TelecomX2)",
    subtitle: "Churn & Retención de Clientes",
    description:
      "Pipeline predictivo para detectar tempranamente clientes con alta probabilidad de cancelar servicios de telecomunicaciones.",
    category: "Data Science & ML",
    language: "Jupyter Notebook · Python",
    githubUrl: "https://github.com/AngelTroncoso/Proyecto_telecomx2",
    tags: ["Churn", "Scikit-learn", "Retención"],
  },
  {
    id: "business-analytics-pro",
    name: "Business Analytics Pro",
    subtitle: "Portafolio BI & Data Analytics Original",
    description:
      "Sitio central histórico que consolida casos de analítica descriptiva, ciencia de datos aplicada y la galería de 37 reportes en Power BI.",
    category: "BI & Finanzas",
    language: "HTML · Bootstrap · Power BI",
    githubUrl: "https://github.com/AngelTroncoso/business_analytics_pro",
    liveUrl: "https://angeltroncoso.github.io/business_analytics_pro/",
    tags: ["Power BI", "Data Analytics", "Portafolio"],
  },
];
