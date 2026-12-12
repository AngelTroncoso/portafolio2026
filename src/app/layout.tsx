import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ángel Gabriel Troncoso Lloncón | Data Analyst, BI & AI Engineer",
  description:
    "Portafolio futurista 3D y currículum interactivo de Ángel Gabriel Troncoso Lloncón: Business Intelligence (37 tableros Power BI), Machine Learning, Fine-Tuning en Hugging Face y proyectos en GitHub.",
  keywords: [
    "Ángel Gabriel Troncoso",
    "Data Analyst",
    "Business Intelligence",
    "Power BI",
    "Machine Learning",
    "Hugging Face",
    "Fine-Tuning",
    "Santiago Chile",
    "Portafolio 3D",
  ],
  authors: [{ name: "Ángel Gabriel Troncoso Lloncón" }],
  openGraph: {
    title: "Ángel Gabriel Troncoso Lloncón — Data, BI & AI Portfolio",
    description:
      "Experiencia financiera-contable, Power BI (+30 dashboards), Python, Machine Learning y modelos LLM open-source.",
    type: "website",
    locale: "es_CL",
  },
};

export const viewport: Viewport = {
  themeColor: "#050711",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-cosmos-950 text-slate-50 antialiased selection:bg-cyan-400/25">
        {children}
      </body>
    </html>
  );
}
