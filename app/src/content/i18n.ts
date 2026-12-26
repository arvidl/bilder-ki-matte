import type { Bilingual, Lang, Level, ViewId } from "../types";

export const LEVEL_META: Record<
  Level,
  { label: Bilingual; short: Bilingual; subtitle: Bilingual; badge: Bilingual }
> = {
  ungdomsskole: {
    label: { nb: "Ungdomsskole", en: "Lower Secondary" },
    short: { nb: "8.–10. trinn", en: "Grades 8–10" },
    subtitle: {
      nb: "Konkret, visuelt og tallnært (LK20 8.–10. trinn)",
      en: "Concrete, visual, and intuitive (ages 13–16)",
    },
    badge: { nb: "Nivå 1 · Ungdomsskole", en: "Level 1 · Lower Secondary" },
  },
  vgs: {
    label: { nb: "Videregående", en: "Upper Secondary" },
    short: { nb: "VGS (1T/R1/R2/S)", en: "High School" },
    subtitle: {
      nb: "Funksjoner, vektorer, derivasjon, integrasjon og sannsynlighet",
      en: "Functions, vectors, calculus, and probability",
    },
    badge: { nb: "Nivå 2 · Videregående", en: "Level 2 · Upper Secondary" },
  },
  universitet: {
    label: { nb: "Universitet / Høyskole", en: "University" },
    short: { nb: "UH-nivå", en: "University" },
    subtitle: {
      nb: "Lineær algebra, Fourier/k-rom, kompartmentmodeller og transformere",
      en: "Linear algebra, Fourier/k-space, compartment models, and transformers",
    },
    badge: { nb: "Nivå 3 · Universitet", en: "Level 3 · University" },
  },
};

export const NAV_ITEMS: Array<{
  id: ViewId;
  label: Bilingual;
  tag: Bilingual;
  pillar: "hub" | "images" | "ai" | "math";
}> = [
  {
    id: "hub",
    label: { nb: "Grafisk inngang", en: "Visual Hub" },
    tag: { nb: "3 pilarer · Tao × 6", en: "3 Pillars · Tao × 6" },
    pillar: "hub",
  },
  {
    id: "natural",
    label: { nb: "Naturlig scene (RGB)", en: "Natural Scene (RGB)" },
    tag: { nb: "2D · 3 kanaler", en: "2D · 3 channels" },
    pillar: "images",
  },
  {
    id: "kiwi",
    label: { nb: "Kiwi-challenge (7T MR)", en: "Kiwi Challenge (7T MRI)" },
    tag: { nb: "3D · Frøtelling", en: "3D · Seed Counting" },
    pillar: "images",
  },
  {
    id: "brain",
    label: { nb: "3D Hjerne-MR", en: "3D Brain MRI" },
    tag: { nb: "Rom (x, y, z)", en: "Space (x, y, z)" },
    pillar: "images",
  },
  {
    id: "kidney",
    label: { nb: "DCE-MRI Nyre (4D)", en: "Renal DCE-MRI (4D)" },
    tag: { nb: "Rom + tid (x, y, t)", en: "Space + Time" },
    pillar: "images",
  },
  {
    id: "multimodal",
    label: { nb: "Multimodal KI & Vektorrom", en: "Multimodal AI & Vectors" },
    tag: { nb: "Bilde ↔ Tekst", en: "Image ↔ Text" },
    pillar: "ai",
  },
  {
    id: "glossary",
    label: { nb: "Begreper & Definisjoner", en: "Glossary & Definitions" },
    tag: { nb: "20 begreper × 3 nivåer", en: "20 terms × 3 levels" },
    pillar: "math",
  },
  {
    id: "docs",
    label: { nb: "Dokumentasjon & Bygg med KI", en: "Docs & Build with AI" },
    tag: { nb: "S10 · Lærerguide", en: "S10 · Educator Guide" },
    pillar: "math",
  },
];

export const UI = {
  appTitle: {
    nb: "Bilder, KI & Matematikk",
    en: "Images, AI & Mathematics",
  },
  appSubtitle: {
    nb: "Lærernes dag 29. jan 2027 · UiB · Sesjon S10",
    en: "Teachers' Day 29 Jan 2027 · UiB · Session S10",
  },
  sourcesTitle: {
    nb: "Kilder & Moduler",
    en: "Sources & Modules",
  },
  curatedSourcesHeader: {
    nb: "Kuraterte kilder (NotebookLM-grunnlag)",
    en: "Curated Sources (NotebookLM Grounding)",
  },
  exportNotebookLm: {
    nb: "Eksporter kilder til NotebookLM (.md)",
    en: "Export sources for NotebookLM (.md)",
  },
  studioTabStudy: { nb: "Studieguide", en: "Study Guide" },
  studioTabQuiz: { nb: "Quiz", en: "Quiz" },
  studioTabChat: { nb: "KI-assistent", en: "AI Assistant" },
  classroomActivity: { nb: "Klasseromsaktivitet", en: "Classroom Activity" },
  curriculumConnection: { nb: "Faglig forankring", en: "Curriculum Link" },
  keyTakeaway: { nb: "Kjernepoeng", en: "Key Takeaway" },
  mathFormula: { nb: "Matematisk kjerne", en: "Mathematical Core" },
  aiModeRag: { nb: "Kilde-RAG (innebygd)", en: "Source RAG (built-in)" },
  aiModeLocal: { nb: "Lokal VLM (Mac / Ollama)", en: "Local VLM (Mac / Ollama)" },
  aiModeGemini: { nb: "Gemini API (egen nøkkel)", en: "Gemini API (BYOK)" },
  attachImage: {
    nb: "Legg ved aktivt bilde (multimodal)",
    en: "Attach active image (multimodal)",
  },
  askPlaceholder: {
    nb: "Still et spørsmål om bildene, KI eller matematikken...",
    en: "Ask about the images, AI, or mathematics...",
  },
  send: { nb: "Send", en: "Send" },
  activeSourcesCount: (n: number, total: number, lang: Lang) =>
    lang === "nb" ? `${n} av ${total} kilder aktive` : `${n} of ${total} sources active`,
};
