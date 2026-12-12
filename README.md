<div align="center">

# ◈ ÁNGEL GABRIEL TRONCOSO LLONCÓN — PORTAFOLIO 2026
### `DATA ANALYTICS` · `BUSINESS INTELLIGENCE` · `MACHINE LEARNING` · `GEN-AI & 3D WEBGL`

[![Live on Google Cloud Run](https://img.shields.io/badge/LIVE_DEMO-Google_Cloud_Run-22D3EE?style=for-the-badge&logo=googlecloud&logoColor=050711)](https://angel-troncoso-portfolio-253925950091.us-central1.run.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-050711?style=for-the-badge&logo=nextdotjs&logoColor=22D3EE)](https://nextjs.org/)
[![Three.js & R3F](https://img.shields.io/badge/Three.js-WebGL_GLSL-8B5CF6?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![ElevenLabs Voice](https://img.shields.io/badge/ElevenLabs-Neural_Voice-10B981?style=for-the-badge)](https://elevenlabs.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**Portafolio digital inmersivo y currículum interactivo de nueva generación**, impulsado por un **asistente conversacional con rostro animado en WebGL (`GLSL`), sincronización labial en tiempo real con voz neuronal de ElevenLabs y motor RAG implícito** sobre todo el ecosistema profesional.

[🚀 **Abrir Portafolio en Vivo**](https://angel-troncoso-portfolio-253925950091.us-central1.run.app) · [💼 **LinkedIn**](https://www.linkedin.com/in/angeltroncoso/) · [🤗 **Hugging Face**](https://huggingface.co/AngelGabrielTroncoso) · [📊 **Kaggle**](https://www.kaggle.com/angeltroncoso) · [☁️ **Google Skills**](https://www.skills.google/public_profiles/348d88c5-668d-4181-bffb-bf46d28251ce)

</div>

---

## ✦ Capacidades Principales

| Módulo | Innovación Técnica | Impacto |
| :--- | :--- | :--- |
| **🎙️ Avatar Conversacional + Lip-Sync GLSL** | Shader WebGL custom (`TalkingPortraitCanvas`) con deformación elíptica continua de labios y mandíbula + parpadeo natural sincronizado vía `Web Audio API` (`AnalyserNode`). | Conversa por texto o micrófono con pausa/reanudación exacta en milisegundos. |
| **🧠 Guía RAG Implícita en la Web** | Motor de recuperación semántica (`portfolioRag.ts`) indexado sobre experiencia, stack, GitHub, Hugging Face, Kaggle, Google Skills y Power BI. | Responde con hechos verificados y guía con *scroll* directo a cada sección o demo. |
| **📊 Observatorio Power BI (37 Tableros)** | Carga inteligente bajo demanda en visor modal interactivo (`iframe loading="lazy"`). | Conserva un First Contentful Paint veloz sin penalizar el navegador. |
| **🤗 Laboratorio Hugging Face Hub** | Catálogo interactivo para **8 modelos fine-tuned** (`Unsloth`, `LoRA`, `SFT`, `DPO`), **6 datasets** y **9 Spaces** (`Gradio` / `Streamlit`). | Visibilidad inmediata de modelos en español y LATAM (`DeepSeek-R1`, `Qwen2.5`, `MedGemma`). |
| **📬 Contacto Directo Sin Fricción** | Modal conectado a **FormSubmit** (gratis, sin backend) + soporte opcional **Web3Forms** + accesos directos a Gmail/Outlook Web. | Permite escribir directo a `angeltroncoso2019@outlook.es` sin depender de cliente desktop. |
| **📄 CV Ejecutivo Imprimible** | Modal limpio optimizado con `@media print` para exportar el currículum a PDF en 1 clic desde cualquier navegador. | Experiencia dual: inmersiva para explorar, ejecutiva para reclutadores. |

---

## ✦ Arquitectura del Asistente Virtual (WebGL + RAG + ElevenLabs)

```mermaid
flowchart LR
    U["Visitante (Texto / Micrófono / Chips)"] --> RAG["Motor RAG Interno (portfolioRag.ts)"]
    RAG -->|"Respuesta acotada + Guía de sección"| HUB["TalkingAvatarHub.tsx"]
    HUB -->|"POST /api/avatar/speak"| API["Next.js Server Route (ELEVENLABS_API_KEY privada)"]
    API -->|"eleven_multilingual_v2"| EL["ElevenLabs API"]
    EL -->|"audio/mpeg"| HUB
    HUB -->|"FFT Frecuencias Vocales"| ANA["Web Audio AnalyserNode"]
    ANA -->|"uMouthOpen / uMouthWidth"| GLSL["Shader GLSL (TalkingPortraitCanvas.tsx)"]
    HUB -.->|"Respaldo automático"| WS["Web Speech API"]
```

---

## ✦ Sistema de Diseño: *Neural Quantum Finance & Spatial Intelligence*

| Token / Elemento | Especificación | Propósito Visual |
| :--- | :--- | :--- |
| **Fondo Base** | `#050711` / `#0B1020` (`cosmos-950` / `900`) | Profundidad espacial de alto contraste y glassmorphism limpio |
| **Acento Primario** | `#22D3EE` (`Quantum Cyan`) | Telemetría de datos, CTAs principales y portal del avatar |
| **Acento Secundario** | `#8B5CF6` (`Neural Violet`) | Arquitectura agéntica, RAG y Machine Learning |
| **Acentos Semánticos** | `#10B981` (`Emerald`) · `#F59E0B` (`Amber`) | Estado Cloud Run / Power BI · Modelos & Datasets Hugging Face |
| **Tipografía** | `Space Grotesk` · `DM Sans` · `JetBrains Mono` | Jerarquía editorial futurista con tracking `-0.03em` en títulos |
| **Fallback Móvil** | `useDeviceCapability` + `CSSPortraitFallback` | Degradación elegante sin WebGL en móviles (`< 768px`) o `prefers-reduced-motion` |

---

## ✦ Ecosistema Integrado en el Portafolio

- **Trayectoria Profesional (2015–2026):** Eureka SpA (*Analista de Datos*), Belltechnologies S.A. (*Analista de Compras Nacionales · SARO BCS*), SMB Factoring (*Riesgo Financiero*), Salvador Mineral S.A. y Grant Thornton (*Auditoría Externa IFRS*).
- **GitHub (`@AngelTroncoso` — 328 repositorios):** *PACE Clinical Triage Studio*, *Signa Mark Studio* (AI Tinkerers Hackathon), *HALO Spatial*, *gods-eye-view*, *Optimizador Fiscal Chile*, *Latam-Model-Index*, *VOYAGER*, *No-Country S&P 500 MVP*, *auditor* e *ISO-42001*.
- **Hugging Face (`@AngelGabrielTroncoso`):** `deepseek-reasoning-finetuned`, `qwen2-7b-aeroespacial-cultural-v2`, `medgemma-4b-it`, `Llama-3.2-3B_oss_lora`, `AutoMLStudio`, `Forecasting`, `EDA` y más.
- **Credenciales:** Universidad de Chile (FCFM), Platzi, Fundación Telefónica / Scrum, Cosmo Capacitación, **Kaggle** y **Google Skills**.

---

## ✦ Estructura del Proyecto

```text
├── Dockerfile                 # Multi-stage node:22-alpine (Cloud Run standalone)
├── cloudbuild.yaml            # Pipeline declarativo Cloud Build -> Cloud Run
├── deploy-gcp.ps1 / .sh       # Despliegue automatizado en Windows / Linux
├── .env.example               # Plantilla segura de variables de entorno
└── src/
    ├── app/
    │   ├── api/avatar/speak/  # Endpoint seguro de síntesis ElevenLabs en servidor
    │   ├── globals.css        # Tokens cósmicos, glassmorphism y estilos @media print
    │   ├── layout.tsx         # Fuentes next/font y metadatos OpenGraph
    │   └── page.tsx           # Composición principal del portafolio
    ├── components/
    │   ├── animations/        # ScrollReveal, StaggerContainer y contadores
    │   ├── layout/            # Navbar sticky y Footer
    │   ├── sections/          # Hero, Métricas, Experiencia, HF, GitHub, Power BI, CV y Contacto
    │   ├── three/             # Shader GLSL de labios, Audio Hub y Fallbacks
    │   └── ui/                # Button, Badge y GlassCard
    ├── data/                  # Perfil, proyectos, Hugging Face y 37 reportes Power BI
    ├── hooks/                 # Detección de capacidad WebGL/dispositivo
    └── lib/                   # Motor RAG del portafolio y utilidades
```

---

## ✦ Instalación y Desarrollo Local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno privadas (nunca se suben a Git)
cp .env.example .env.local
# Agrega tu clave ELEVENLABS_API_KEY=sk_... y ELEVENLABS_VOICE_ID=...

# 3. Iniciar servidor de desarrollo
npm run dev
```

Validaciones de calidad:

```bash
npm run typecheck   # npx tsc --noEmit
npm run lint        # ESLint flat config (Next.js + TypeScript)
npm run build       # Compilación de producción
```

---

## ✦ Despliegue en Google Cloud Free Tier

La aplicación corre en **Google Cloud Run (Always Free Tier)**: escala a cero (`--min-instances 0`) en región Tier 1 (`us-central1`), manteniendo la clave `ELEVENLABS_API_KEY` exclusivamente en tiempo de ejecución del servidor (nunca expuesta en el navegador ni en la imagen Docker).

```powershell
.\deploy-gcp.ps1 -ProjectId TU_PROJECT_ID -Target cloudrun -Region us-central1
```

---

<div align="center">

**Construido por Ángel Gabriel Troncoso Lloncón · Santiago, Chile**  
`angeltroncoso2019@outlook.es` · `+56 9 3139 3819`

</div>
