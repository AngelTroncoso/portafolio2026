export interface HFModel {
  id: string;
  shortName: string;
  baseModel: string;
  technique: string;
  domain: string;
  url: string;
  likes: number;
  tags: string[];
}

export interface HFDataset {
  id: string;
  shortName: string;
  downloads: number;
  format: string;
  description: string;
  url: string;
  tags: string[];
}

export interface HFSpace {
  id: string;
  shortName: string;
  sdk: "gradio" | "streamlit";
  description: string;
  url: string;
  likes: number;
}

export const HF_PROFILE_URL = "https://huggingface.co/AngelGabrielTroncoso";

export const HF_MODELS: HFModel[] = [
  {
    id: "AngelGabrielTroncoso/deepseek-reasoning-finetuned",
    shortName: "deepseek-reasoning-finetuned",
    baseModel: "DeepSeek-R1-Distill-Llama-8B (4-bit)",
    technique: "Unsloth · LoRA · TRL SFT",
    domain: "Razonamiento lógico en español (SomosNLP 2026)",
    url: "https://huggingface.co/AngelGabrielTroncoso/deepseek-reasoning-finetuned",
    likes: 0,
    tags: ["DeepSeek-R1", "Reasoning", "ES", "Unsloth"],
  },
  {
    id: "AngelGabrielTroncoso/qwen2-7b-aeroespacial-cultural-v2",
    shortName: "qwen2-7b-aeroespacial-cultural-v2",
    baseModel: "Qwen2.5-7B-Instruct (4-bit)",
    technique: "Instruction Tuning · RAG · Synthetic QA",
    domain: "Historia aeroespacial y alineación cultural LATAM",
    url: "https://huggingface.co/AngelGabrielTroncoso/qwen2-7b-aeroespacial-cultural-v2",
    likes: 0,
    tags: ["Qwen2.5-7B", "LATAM", "Aerospace", "Spanish LLM"],
  },
  {
    id: "AngelGabrielTroncoso/Qwen3-0.6B-aeroespacial-cultural-somosnlp",
    shortName: "Qwen3-0.6B-aeroespacial-cultural-somosnlp",
    baseModel: "Qwen2.5-0.5B-Instruct",
    technique: "DPO Alignment · ChatML",
    domain: "Alineación cultural y respuestas aeroespaciales ligeras",
    url: "https://huggingface.co/AngelGabrielTroncoso/Qwen3-0.6B-aeroespacial-cultural-somosnlp",
    likes: 0,
    tags: ["DPO", "SomosNLP", "ChatML"],
  },
  {
    id: "AngelGabrielTroncoso/medgemma-4b-it",
    shortName: "medgemma-4b-it",
    baseModel: "MedGemma-4B-IT (Gemma 3)",
    technique: "Unsloth · LoRA 4-bit · TRL",
    domain: "Experimentación en IA clínica y razonamiento biomédico",
    url: "https://huggingface.co/AngelGabrielTroncoso/medgemma-4b-it",
    likes: 1,
    tags: ["Gemma3", "MedGemma", "Apache 2.0"],
  },
  {
    id: "AngelGabrielTroncoso/finetuned_model",
    shortName: "finetuned_model (GPT-OSS 20B)",
    baseModel: "gpt-oss-20b-unsloth-bnb-4bit",
    technique: "Unsloth · TRL · 4-bit LoRA",
    domain: "Fine-tuning de modelo abierto de 20B parámetros",
    url: "https://huggingface.co/AngelGabrielTroncoso/finetuned_model",
    likes: 1,
    tags: ["gpt-oss-20b", "Unsloth", "TGI"],
  },
  {
    id: "AngelGabrielTroncoso/Llama-3.2-3B_oss_lora",
    shortName: "Llama-3.2-3B_oss_lora",
    baseModel: "Llama-3.2-3B-Instruct (4-bit)",
    technique: "LoRA Adapter · TRL · ES/EN",
    domain: "Adaptador ligero bilingüe aeroespacial y cultural",
    url: "https://huggingface.co/AngelGabrielTroncoso/Llama-3.2-3B_oss_lora",
    likes: 0,
    tags: ["Llama-3.2", "LoRA", "Bilingüe"],
  },
  {
    id: "AngelGabrielTroncoso/Kawesqal-Finetuned",
    shortName: "Kawesqal-Finetuned",
    baseModel: "Llama-3-8B (4-bit)",
    technique: "Unsloth · LoRA · TRL",
    domain: "Ajuste fino de modelo abierto con identidad regional",
    url: "https://huggingface.co/AngelGabrielTroncoso/Kawesqal-Finetuned",
    likes: 0,
    tags: ["Llama-3-8B", "Unsloth", "TRL"],
  },
  {
    id: "AngelGabrielTroncoso/results",
    shortName: "Qwen3-0.6B SFT Checkpoint",
    baseModel: "Qwen/Qwen3-0.6B",
    technique: "TRL SFT Trainer",
    domain: "Experimentos de entrenamiento supervisado compacto",
    url: "https://huggingface.co/AngelGabrielTroncoso/results",
    likes: 0,
    tags: ["Qwen3", "SFT", "TRL"],
  },
];

export const HF_DATASETS: HFDataset[] = [
  {
    id: "AngelGabrielTroncoso/dataset-aeroespacial-cultural-somosnlp",
    shortName: "dataset-aeroespacial-cultural-somosnlp",
    downloads: 53,
    format: "QA · Instrucciones Sintéticas & RAG",
    description:
      "Corpus multilingüe (ES/PT) de historia aeroespacial, satélites, geopolítica e Iberoamérica para instruction tuning y alineación cultural.",
    url: "https://huggingface.co/datasets/AngelGabrielTroncoso/dataset-aeroespacial-cultural-somosnlp",
    tags: ["SomosNLP", "ES/PT", "Apache 2.0", "1K–10K"],
  },
  {
    id: "AngelGabrielTroncoso/dataset_aeroespacial_cultural_completo.csv",
    shortName: "dataset_aeroespacial_cultural_completo.csv",
    downloads: 24,
    format: "CSV · Pandas / Polars / Croissant",
    description:
      "Versión consolidada en CSV lista para pipelines de ciencia de datos, RAG y evaluación de LLMs en español y portugués.",
    url: "https://huggingface.co/datasets/AngelGabrielTroncoso/dataset_aeroespacial_cultural_completo.csv",
    tags: ["CSV", "Polars", "Text Generation"],
  },
  {
    id: "AngelGabrielTroncoso/cuarto_dataset",
    shortName: "cuarto_dataset",
    downloads: 19,
    format: "Parquet · Tabular",
    description:
      "Dataset tabular en formato Parquet orientado a pruebas analíticas y flujos de ML reproducibles.",
    url: "https://huggingface.co/datasets/AngelGabrielTroncoso/cuarto_dataset",
    tags: ["Parquet", "Tabular", "Pandas"],
  },
  {
    id: "AngelGabrielTroncoso/mi_dataset",
    shortName: "mi_dataset",
    downloads: 16,
    format: "Parquet · Texto",
    description:
      "Conjunto experimental de texto estructurado para carga y validación automática con Hugging Face Datasets.",
    url: "https://huggingface.co/datasets/AngelGabrielTroncoso/mi_dataset",
    tags: ["Parquet", "Text"],
  },
  {
    id: "AngelGabrielTroncoso/mi_segundo_dataset",
    shortName: "mi_segundo_dataset",
    downloads: 14,
    format: "Parquet · 1K–10K filas",
    description:
      "Corpus de texto de mediana escala preparado para experimentación con Polars y Hugging Face Hub.",
    url: "https://huggingface.co/datasets/AngelGabrielTroncoso/mi_segundo_dataset",
    tags: ["Parquet", "1K–10K"],
  },
  {
    id: "AngelGabrielTroncoso/tercer_dataset",
    shortName: "tercer_dataset",
    downloads: 3,
    format: "Dataset Hub",
    description:
      "Repositorio de pruebas de versionamiento y publicación de datos en la nube de Hugging Face.",
    url: "https://huggingface.co/datasets/AngelGabrielTroncoso/tercer_dataset",
    tags: ["Hub", "Data Engineering"],
  },
];

export const HF_SPACES: HFSpace[] = [
  {
    id: "AngelGabrielTroncoso/AutoMLStudio",
    shortName: "AutoMLStudio",
    sdk: "gradio",
    description: "Estudio interactivo para entrenamiento automatizado y comparación de modelos ML.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/AutoMLStudio",
    likes: 1,
  },
  {
    id: "AngelGabrielTroncoso/EDA",
    shortName: "EDA",
    sdk: "gradio",
    description: "Exploración estadística y perfilamiento visual de datasets en segundos.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/EDA",
    likes: 1,
  },
  {
    id: "AngelGabrielTroncoso/Futuros_posibles",
    shortName: "Futuros_posibles",
    sdk: "gradio",
    description: "Simulación de escenarios estratégicos y análisis prospectivo impulsado por IA.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/Futuros_posibles",
    likes: 1,
  },
  {
    id: "AngelGabrielTroncoso/Forecasting",
    shortName: "Forecasting",
    sdk: "gradio",
    description: "Pronóstico interactivo de series temporales para planificación comercial y financiera.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/Forecasting",
    likes: 0,
  },
  {
    id: "AngelGabrielTroncoso/multiagent_space",
    shortName: "multiagent_space",
    sdk: "gradio",
    description: "Entorno experimental de colaboración entre múltiples agentes especializados.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/multiagent_space",
    likes: 0,
  },
  {
    id: "AngelGabrielTroncoso/Agentes",
    shortName: "Agentes",
    sdk: "gradio",
    description: "Laboratorio de orquestación agéntica y flujos autónomos con herramientas.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/Agentes",
    likes: 0,
  },
  {
    id: "AngelGabrielTroncoso/tutor",
    shortName: "tutor",
    sdk: "streamlit",
    description: "Asistente educativo interactivo construido en Streamlit.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/tutor",
    likes: 0,
  },
  {
    id: "AngelGabrielTroncoso/my-argilla",
    shortName: "my-argilla",
    sdk: "gradio",
    description: "Flujo de curación, etiquetado y feedback humano para datasets de LLMs.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/my-argilla",
    likes: 0,
  },
  {
    id: "AngelGabrielTroncoso/platzi",
    shortName: "platzi",
    sdk: "gradio",
    description: "Demo interactiva de despliegue rápido de aplicaciones de IA con Gradio.",
    url: "https://huggingface.co/spaces/AngelGabrielTroncoso/platzi",
    likes: 0,
  },
];
