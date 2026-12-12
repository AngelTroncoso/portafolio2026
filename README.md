# Portafolio Futurista 3D — Ángel Gabriel Troncoso Lloncón

Sitio web ejecutivo de currículum y portafolio interactivo diseñado bajo estándares inmersivos 3D (`Next.js App Router`, `TypeScript`, `Tailwind CSS v4`, `Three.js`, `React Three Fiber`, `GSAP` y `Framer Motion`), consolidando LinkedIn/CV, GitHub (`@AngelTroncoso`), Hugging Face (`@AngelGabrielTroncoso`) y los **37 tableros publicados en Power BI**.

---

## Sistema de Diseño

- **Paleta ("Neural Quantum Finance & Spatial Intelligence"):**
  - Base cósmica: `#050711` / superficies elevadas `#0B1020` con glassmorphism (`backdrop-blur`).
  - Acento primario: Quantum Cyan (`#22D3EE`) para acciones principales y telemetría BI/Datos.
  - Acento secundario: Neural Violet (`#8B5CF6`) para arquitectura de agentes y ML.
  - Acentos semánticos: Emerald (`#10B981`) para estado en vivo / GCP Free Tier, Amber (`#F59E0B`) para modelos y datasets en Hugging Face.
- **Tipografía:** `Space Grotesk` (títulos con tracking `-0.03em`), `DM Sans` (lectura fluida) y `JetBrains Mono` (etiquetas técnicas y métricas).
- **Experiencia 3D con Propósito (`NeuralDataCore`):**
  - Núcleo icosaédrico holográfico + malla geodésica + anillos orbitales + nube de 1.200 partículas con paralaje al cursor y selector de modo (*IA & LLMs*, *Power BI & Finanzas*, *Agentes & Espacial*).
  - **Fallback optimizado:** En móviles (`< 768px`), dispositivos de bajos recursos o preferencia `prefers-reduced-motion`, cambia automáticamente a un núcleo SVG/CSS ligero (`CSSNeuralFallback`) sin consumo WebGL.

---

## Desarrollo Local

```bash
npm install
npm run dev
```

Validaciones obligatorias de calidad:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Despliegue en Google Cloud Free Tier

El proyecto soporta **dos opciones** dentro de los niveles gratuitos de Google Cloud:

### Opción A — Google Cloud Run (Always Free Tier, recomendada)
Cloud Run incluye **2 millones de solicitudes/mes**, **360.000 GB-s de memoria** y **180.000 vCPU-s/mes** en regiones Tier 1 (`us-central1`, `us-east1`, `us-west1`). El `Dockerfile` compila con `BUILD_MODE=standalone` (`npm run build:cloudrun`) y escala a cero (`--min-instances 0`).

```powershell
.\deploy-gcp.ps1 -ProjectId TU_PROJECT_ID -Target cloudrun -Region us-central1
```

### Opción B — Firebase Hosting (Spark Plan — Gratis sin contenedor)
Exporta el sitio 100% estático a `out/` y lo sirve por CDN global con SSL automático (hasta 10 GB almacenamiento y 10 GB/mes transferencia).

```powershell
.\deploy-gcp.ps1 -ProjectId TU_PROJECT_ID -Target firebase
```
