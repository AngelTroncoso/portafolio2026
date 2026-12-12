import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_PILLARS,
  TELEMETRY_METRICS,
} from "@/data/profile";
import { GITHUB_PROJECTS } from "@/data/projects";
import { HF_DATASETS, HF_MODELS, HF_SPACES } from "@/data/huggingface";
import { POWERBI_REPORTS } from "@/data/powerbi";

export const WELCOME_SCRIPT =
  "Hola, bienvenido al portafolio digital de Ángel Troncoso. Soy su asistente virtual. Aquí podrás explorar cómo combina el análisis de datos, el aprendizaje automático y el desarrollo web full-stack para crear soluciones interactivas de alto impacto. Te invito a revisar proyectos abiertos como PACE Clinical Triage Studio, enfocado en medicina clínica, o el explorador 3D de exoplanetas con datos de la NASA. Si buscas colaborar en un proyecto, automatizar procesos con inteligencia artificial o conocer más sobre su stack tecnológico... dime qué te interesa y te guío para comenzar.";

export const SUGGESTED_QUESTIONS = [
  "Muéstrame PACE Clinical Triage Studio",
  "¿Qué experiencia tiene en Data, BI y automatización?",
  "¿Cuál es su stack tecnológico e IA?",
  "Muéstrame modelos en Hugging Face y proyectos 3D",
  "Quiero colaborar o contactarlo",
] as const;

export interface RagChunk {
  id: string;
  sectionId: string;
  sectionLabel: string;
  title: string;
  summary: string;
  searchText: string;
  externalUrl?: string;
  externalLabel?: string;
  priority: number;
}

export interface RagResponse {
  answer: string;
  matches: RagChunk[];
  primarySectionId: string;
}

const STOPWORDS = new Set([
  "el",
  "la",
  "los",
  "las",
  "un",
  "una",
  "unos",
  "unas",
  "de",
  "del",
  "al",
  "en",
  "con",
  "por",
  "para",
  "sobre",
  "que",
  "cual",
  "cuales",
  "como",
  "donde",
  "quien",
  "su",
  "sus",
  "tu",
  "tus",
  "mi",
  "mis",
  "y",
  "o",
  "a",
  "es",
  "son",
  "esta",
  "este",
  "esto",
  "tiene",
  "tienes",
  "puedo",
  "puedes",
  "mas",
  "me",
  "te",
  "se",
  "ver",
  "quiero",
  "gustaria",
  "dime",
  "cuentame",
  "muestrame",
]);

const SYNONYM_MAP: Record<string, string[]> = {
  medicina: ["clinica", "clinical", "triage", "pace", "medgemma", "salud", "pharma"],
  clinica: ["medicina", "clinical", "triage", "pace", "medgemma"],
  exoplanetas: ["nasa", "espacial", "3d", "astronomia", "aeroespacial", "voyager", "gods-eye-view", "halo"],
  nasa: ["exoplanetas", "espacial", "3d", "aeroespacial", "satelites", "voyager"],
  espacio: ["exoplanetas", "nasa", "aeroespacial", "espacial", "3d", "satelites"],
  colaborar: ["contacto", "contratar", "correo", "whatsapp", "linkedin", "hibrido", "proyecto"],
  contratar: ["contacto", "colaborar", "disponible", "hibrido", "cv"],
  automatizar: ["etl", "python", "agentes", "multiagente", "genai", "ia", "compras", "belltechnologies"],
  stack: ["tecnologico", "herramientas", "competencias", "python", "sql", "power", "typescript", "scikit"],
  ia: ["inteligencia", "artificial", "llm", "hugging", "agentes", "ml", "machine", "learning"],
  bi: ["power", "dashboards", "tableros", "dax", "kpi", "finanzas"],
  powerbi: ["power", "bi", "dashboards", "tableros", "dax"],
  curriculum: ["cv", "experiencia", "trayectoria", "estudios", "certificaciones"],
};

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeQuery(query: string): string[] {
  const baseTokens = normalizeText(query)
    .split(" ")
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  const expanded = new Set<string>(baseTokens);
  for (const tok of baseTokens) {
    const syns = SYNONYM_MAP[tok];
    if (syns) {
      for (const s of syns) expanded.add(s);
    }
  }
  return Array.from(expanded);
}

function buildPortfolioCorpus(): RagChunk[] {
  const chunks: RagChunk[] = [];

  // 1. Profile & Contact chunk
  chunks.push({
    id: "profile-overview",
    sectionId: "#perfil",
    sectionLabel: "Perfil & Métricas",
    title: "Perfil Profesional de Ángel Troncoso",
    summary: `${PROFILE.headline}. ${PROFILE.summary}`,
    searchText: normalizeText(
      `${PROFILE.fullName} ${PROFILE.headline} ${PROFILE.summary} ${TELEMETRY_METRICS.map(
        (m) => `${m.value}${m.suffix} ${m.label} ${m.sublabel}`
      ).join(" ")}`
    ),
    priority: 1.1,
  });

  chunks.push({
    id: "contact-collab",
    sectionId: "#contacto",
    sectionLabel: "Contacto & Colaboración",
    title: "Colaboración, Contratación y Contacto Directo",
    summary: `Ángel está ubicado en ${PROFILE.location} (${PROFILE.availability}). Puedes escribirle directamente mediante el formulario hacia ${PROFILE.email}, por WhatsApp al ${PROFILE.phone} o conectar vía LinkedIn.`,
    searchText: normalizeText(
      `contacto colaborar contratar proyecto empleo correo email whatsapp telefono santiago hibrido remoto linkedin github huggingface kaggle google skills ${PROFILE.email}`
    ),
    externalUrl: PROFILE.whatsappUrl,
    externalLabel: "WhatsApp Directo",
    priority: 1.15,
  });

  // 2. Skill Pillars (Stack Tecnológico)
  chunks.push({
    id: "stack-tecnologico",
    sectionId: "#experiencia",
    sectionLabel: "Stack Tecnológico",
    title: "Stack Tecnológico & Competencias",
    summary: `Su stack integra ${SKILL_PILLARS.map(
      (p) => `${p.title}: ${p.items.slice(0, 3).join(", ")}`
    ).join("; ")}.`,
    searchText: normalizeText(
      `stack tecnologico herramientas habilidades competencias full stack full-stack ${SKILL_PILLARS.map(
        (p) => `${p.title} ${p.subtitle} ${p.items.join(" ")}`
      ).join(" ")}`
    ),
    priority: 1.2,
  });

  // 3. Experience roles
  for (const exp of EXPERIENCES) {
    chunks.push({
      id: `exp-${exp.id}`,
      sectionId: "#experiencia",
      sectionLabel: "Experiencia",
      title: `${exp.role} en ${exp.company} (${exp.period})`,
      summary: `En ${exp.company} (${exp.period}) trabajó como ${exp.role}: ${exp.highlights
        .slice(0, 2)
        .join(" ")}`,
      searchText: normalizeText(
        `experiencia trabajo trayectoria ${exp.role} ${exp.company} ${exp.period} ${exp.focusTag} ${exp.highlights.join(
          " "
        )} ${exp.stack.join(" ")}`
      ),
      priority: exp.id === "eureka" ? 1.25 : 1.0,
    });
  }

  // 4. GitHub Projects (including PACE Clinical Triage Studio, Signa Mark, Spatial/NASA/3D)
  for (const proj of GITHUB_PROJECTS) {
    chunks.push({
      id: `gh-${proj.id}`,
      sectionId: "#github",
      sectionLabel: "Proyectos GitHub",
      title: proj.name,
      summary: `${proj.name} (${proj.subtitle}): ${proj.description}`,
      searchText: normalizeText(
        `github proyecto ${proj.name} ${proj.subtitle} ${proj.description} ${proj.category} ${proj.language} ${proj.tags.join(
          " "
        )}`
      ),
      externalUrl: proj.liveUrl ?? proj.githubUrl,
      externalLabel: proj.liveUrl ? "Abrir Demo en Vivo" : "Ver en GitHub",
      priority: proj.featured ? 1.25 : 1.0,
    });
  }

  // Special explicit chunk aligning the NASA 3D exoplanets / space portfolio theme cleanly to the site
  chunks.push({
    id: "space-nasa-3d-guide",
    sectionId: "#github",
    sectionLabel: "Proyectos Espaciales & 3D",
    title: "Exploración Espacial, NASA & 3D Interactivo",
    summary:
      "En su ecosistema espacial y 3D destacan proyectos como el explorador 3D de exoplanetas con datos de la NASA, gods-eye-view (globo satelital 3D en tiempo real), VOYAGER, HALO geoespacial y sus modelos y datasets aeroespaciales en Hugging Face.",
    searchText: normalizeText(
      "explorador 3d exoplanetas datos nasa espacio astronomia satelites globo espaciales voyager gods eye view halo aeroespacial"
    ),
    externalUrl: "https://maptheworld.ai/",
    externalLabel: "Ver Globo 3D",
    priority: 1.22,
  });

  // 5. Hugging Face Models, Datasets & Spaces
  for (const model of HF_MODELS) {
    chunks.push({
      id: `hf-m-${model.shortName}`,
      sectionId: "#huggingface",
      sectionLabel: "Hugging Face Hub",
      title: model.shortName,
      summary: `Modelo ${model.shortName} en Hugging Face (${model.baseModel}, técnica ${model.technique}): ${model.domain}.`,
      searchText: normalizeText(
        `hugging face huggingface modelo llm fine tuning finetuned ${model.shortName} ${model.baseModel} ${model.technique} ${model.domain} ${model.tags.join(
          " "
        )}`
      ),
      externalUrl: model.url,
      externalLabel: "Abrir en Hugging Face",
      priority: 1.1,
    });
  }

  chunks.push({
    id: "hf-spaces-datasets",
    sectionId: "#huggingface",
    sectionLabel: "Hugging Face Spaces & Datasets",
    title: "9 Spaces Interactivos y 6 Datasets en Hugging Face",
    summary: `Además de 8 modelos fine-tuned, mantiene 9 Spaces en Gradio y Streamlit (${HF_SPACES.slice(
      0,
      5
    )
      .map((s) => s.shortName)
      .join(", ")}) y 6 datasets públicos como ${HF_DATASETS[0].shortName}.`,
    searchText: normalizeText(
      `hugging face spaces datasets gradio streamlit automl studio eda forecasting agentes ${HF_SPACES.map(
        (s) => `${s.shortName} ${s.description}`
      ).join(" ")} ${HF_DATASETS.map((d) => `${d.shortName} ${d.description}`).join(" ")}`
    ),
    externalUrl: PROFILE.links.huggingface,
    externalLabel: "Perfil Hugging Face",
    priority: 1.05,
  });

  // 6. Power BI Observatory
  chunks.push({
    id: "powerbi-observatory",
    sectionId: "#powerbi",
    sectionLabel: "Observatorio Power BI",
    title: `${POWERBI_REPORTS.length} Tableros Publicados en Power BI`,
    summary: `En la sección Observatorio Power BI puedes explorar en vivo ${POWERBI_REPORTS.length} tableros interactivos creados con DAX y Power Query para finanzas, operaciones, compras y analítica comercial.`,
    searchText: normalizeText(
      "power bi powerbi dax power query tableros dashboards kpi reportes finanzas operaciones comercial business analytics pro"
    ),
    externalUrl: `${PROFILE.links.businessAnalyticsPro}portafolio.html`,
    externalLabel: "Galería Power BI",
    priority: 1.2,
  });

  // 7. Education, Certifications, Kaggle & Google Skills
  chunks.push({
    id: "credentials-kaggle-google",
    sectionId: "#credenciales",
    sectionLabel: "Credenciales, Kaggle & Google Skills",
    title: "Formación, Certificaciones, Kaggle y Google Skills",
    summary: `Cuenta con estudios en ${EDUCATION.map((e) => e.degree).join(
      " y "
    )}, certificaciones de la Universidad de Chile (FCFM), Platzi y Scrum, además de notebooks en Kaggle (incluyendo MedGemma offline) e insignias verificadas en Google Skills.`,
    searchText: normalizeText(
      `estudios formacion educacion certificaciones cursos kaggle google skills cloud badges universidad de chile platzi scrum excel ${CERTIFICATIONS.map(
        (c) => `${c.title} ${c.issuer} ${c.details}`
      ).join(" ")}`
    ),
    externalUrl: PROFILE.links.googleSkills,
    externalLabel: "Ver Google Skills",
    priority: 1.15,
  });

  return chunks;
}

const PORTFOLIO_CORPUS = buildPortfolioCorpus();

export function queryPortfolioRag(rawQuery: string): RagResponse {
  const normQuery = normalizeText(rawQuery);

  if (
    !normQuery ||
    /^(hola|buenas|saludos|bienvenida|inicio|empezar|comenzar)$/.test(normQuery)
  ) {
    const welcomeIds = new Set([
      "gh-pace",
      "space-nasa-3d-guide",
      "stack-tecnologico",
    ]);
    return {
      answer: WELCOME_SCRIPT,
      matches: PORTFOLIO_CORPUS.filter((c) => welcomeIds.has(c.id)),
      primarySectionId: "#github",
    };
  }

  const tokens = tokenizeQuery(rawQuery);

  const scored = PORTFOLIO_CORPUS.map((chunk) => {
    let score = 0;
    const normTitle = normalizeText(chunk.title);

    if (normTitle.includes(normQuery)) score += 14;

    for (const token of tokens) {
      if (normTitle.includes(token)) score += 5.5;
      if (chunk.searchText.includes(token)) {
        score += 2.4;
      }
    }

    score *= chunk.priority;
    return { chunk, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      answer:
        "En este portafolio puedo guiarte por la experiencia de Ángel en Eureka SpA y finanzas, su stack en Python, SQL, Power BI y Next.js, proyectos como PACE Clinical Triage Studio o sus modelos en Hugging Face, Kaggle y Google Skills. ¿Qué sección te gustaría explorar?",
      matches: [
        PORTFOLIO_CORPUS.find((c) => c.id === "stack-tecnologico")!,
        PORTFOLIO_CORPUS.find((c) => c.id === "gh-pace")!,
        PORTFOLIO_CORPUS.find((c) => c.id === "contact-collab")!,
      ].filter(Boolean),
      primarySectionId: "#github",
    };
  }

  // Deduplicate by section while keeping top 3 diverse relevant chunks
  const topMatches: RagChunk[] = [];
  for (const item of scored) {
    if (topMatches.length >= 3) break;
    topMatches.push(item.chunk);
  }

  const primary = topMatches[0];
  const secondary = topMatches[1];

  let answer = primary.summary;
  if (
    secondary &&
    secondary.sectionId !== primary.sectionId &&
    answer.length + secondary.summary.length < 520
  ) {
    answer = `${answer} Además, en ${secondary.sectionLabel}: ${secondary.summary}`;
  } else {
    answer = `${answer} Puedes revisarlo directamente en la sección ${primary.sectionLabel} más abajo.`;
  }

  return {
    answer: answer.slice(0, 620),
    matches: topMatches,
    primarySectionId: primary.sectionId,
  };
}
