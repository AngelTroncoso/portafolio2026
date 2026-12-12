import { PROFILE } from "@/data/profile";

export interface AvatarReply {
  answer: string;
  topic: "intro" | "experience" | "huggingface" | "github" | "powerbi" | "credentials" | "contact";
}

const SUGGESTED_QUESTIONS = [
  "Preséntate brevemente",
  "¿Cuál es tu experiencia en Data & BI?",
  "Cuéntame de tus modelos en Hugging Face",
  "¿Qué proyectos tienes en GitHub y Power BI?",
  "¿Cómo puedo contactarte?",
] as const;

export { SUGGESTED_QUESTIONS };

export function getGreetingReply(): AvatarReply {
  return {
    topic: "intro",
    answer:
      "Hola, soy Ángel Gabriel Troncoso, Analista de Datos, Business Intelligence e IA Aplicada en Santiago de Chile. Combino formación financiera y contable con Python, SQL, Machine Learning, modelos LLM en Hugging Face y más de treinta tableros en Power BI. ¿Sobre qué parte de mi portafolio te gustaría conversar?",
  };
}

export function generateAvatarReply(rawQuestion: string): AvatarReply {
  const q = rawQuestion
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  if (!q || /^(hola|buenas|saludos|presenta|quien eres|intro)/.test(q)) {
    return getGreetingReply();
  }

  if (/(contacto|correo|email|whatsapp|telefono|contratar|hibrido|disponib|santiago|huechuraba)/.test(q)) {
    return {
      topic: "contact",
      answer: `Estoy disponible en Santiago para modalidad híbrida y proyectos remotos. Puedes escribirme directamente usando el botón Enviar Correo hacia ${PROFILE.email}, por WhatsApp al +56 9 3139 3819 o conectar conmigo en LinkedIn.`,
    };
  }

  if (/(hugging|llm|fine|lora|deepseek|qwen|llama|medgemma|somosnlp|dataset|space|gradio)/.test(q)) {
    return {
      topic: "huggingface",
      answer:
        "En Hugging Face, bajo el perfil AngelGabrielTroncoso, publiqué ocho modelos fine-tuned con Unsloth, LoRA y DPO, incluyendo DeepSeek R1 Distill para razonamiento en español, Qwen2.5 aeroespacial cultural, MedGemma y Llama 3.2, además de seis datasets y nueve Spaces interactivos en Gradio y Streamlit.",
    };
  }

  if (/(power bi|powerbi|dax|dashboard|tablero|bi|kpi|business analytics)/.test(q)) {
    return {
      topic: "powerbi",
      answer:
        "He publicado treinta y siete tableros interactivos en Power BI usando DAX y Power Query, orientados a finanzas, operaciones, compras y seguimiento de KPIs gerenciales. En la sección Observatorio Power BI puedes abrir cualquiera de ellos en vivo bajo demanda.",
    };
  }

  if (/(github|proyecto|signa|signamark|halo|pace|fiscal|latam|no-country|sp500|agente|multiagente)/.test(q)) {
    return {
      topic: "github",
      answer:
        "En GitHub mantengo más de doscientos treinta proyectos propios. Entre los más destacados están Signa Mark Studio con soporte en Lengua de Señas Chilena para AI Tinkerers, la plataforma geoespacial Halo, Optimizador Fiscal Chile, Latam Model Index y modelos predictivos financieros y de riesgo crediticio.",
    };
  }

  if (/(experien|eureka|belltech|grant thornton|factoring|salvador|trabajo|trayectoria|cv|curriculum)/.test(q)) {
    return {
      topic: "experience",
      answer:
        "Cuento con más de diez años combinados desde auditoría externa bajo normas IFRS en Grant Thornton y riesgo crediticio en SMB Factoring, hasta compras en Belltechnologies y mi rol actual como Analista de Datos en Eureka SpA construyendo pipelines ETL en Python, modelos en Scikit-learn y automatización con IA generativa.",
    };
  }

  if (/(kaggle|google|skills|certific|estudio|chile|platzi|scrum|excel|educacion|ingenieria)/.test(q)) {
    return {
      topic: "credentials",
      answer:
        "Tengo formación en Contabilidad y Auditoría e Ingeniería Comercial cursada, especializaciones en Power BI, Machine Learning y Data Science en la Universidad de Chile y Platzi, certificaciones ágiles Scrum, además de notebooks en Kaggle e insignias digitales verificadas en Google Skills.",
    };
  }

  return {
    topic: "intro",
    answer:
      "Buena pregunta. Mi enfoque une criterio financiero-contable con ingeniería de datos, treinta y siete tableros en Power BI, modelos predictivos en Python y fine-tuning de modelos abiertos en Hugging Face. Puedes preguntarme específicamente por mi experiencia, proyectos de GitHub, modelos de IA o disponibilidad.",
  };
}
