import React from "react";
import {
  ArrowRight,
  Brain,
  Cpu,
  Image as ImageIcon,
  Layers,
  Activity,
  Sparkles,
  BookOpen,
  BookMarked,
  Wrench,
} from "lucide-react";
import { TAO_PILLARS } from "../content/knowledgeBase";
import { LEVEL_META } from "../content/i18n";
import { FormulaBox, MathText } from "./MathText";
import type { Lang, Level, TaoId, ViewId } from "../types";

interface VisualHubProps {
  lang: Lang;
  level: Level;
  selectedTao: TaoId;
  onSelectTao: (tao: TaoId) => void;
  onNavigate: (view: ViewId) => void;
}

const DATASET_CARDS: Array<{
  viewId: ViewId;
  badge: { nb: string; en: string };
  title: { nb: string; en: string };
  dim: { nb: string; en: string };
  desc: { nb: string; en: string };
  accent: string;
  icon: "image" | "kiwi" | "brain" | "kidney" | "ai";
}> = [
  {
    viewId: "natural",
    badge: { nb: "Start · 2D RGB", en: "Start · 2D RGB" },
    title: { nb: "Naturlig scene (Sebra)", en: "Natural Scene (Zebra)" },
    dim: { nb: "3 matriser (R, G, B)", en: "3 matrices (R, G, B)" },
    desc: {
      nb: "Se pikseltallene, fargekanalene og lineær kontrast a·I + b.",
      en: "Inspect pixel numbers, color channels, and linear contrast a·I + b.",
    },
    accent: "#0284c7",
    icon: "image",
  },
  {
    viewId: "kiwi",
    badge: { nb: "Case 1 · 7T 3D-MR", en: "Case 1 · 7T 3D MRI" },
    title: { nb: "Kiwi-challenge", en: "Kiwi Challenge" },
    dim: { nb: "3D (x, y, z) + fasit-frø", en: "3D (x, y, z) + GT seeds" },
    desc: {
      nb: "Tell frø i en hel kiwi uten kniv — analogi til hjernelesjoner.",
      en: "Count seeds inside an intact kiwifruit — analogy to brain lesions.",
    },
    accent: "#16a34a",
    icon: "kiwi",
  },
  {
    viewId: "brain",
    badge: { nb: "Case 2 · 3D Rom", en: "Case 2 · 3D Space" },
    title: { nb: "3D Hjerne-MR", en: "3D Brain MRI" },
    dim: { nb: "MNI ICBM152 (3 plan)", en: "MNI ICBM152 (3 planes)" },
    desc: {
      nb: "Aksialt, koronalt og sagittalt snitt, histogram og Sobel-kanter.",
      en: "Axial, coronal, and sagittal slicing, histograms, and Sobel edges.",
    },
    accent: "#0d9488",
    icon: "brain",
  },
  {
    viewId: "kidney",
    badge: { nb: "Case 3 · 4D Rom + Tid", en: "Case 3 · 4D Space + Time" },
    title: { nb: "DCE-MRI Nyre", en: "Renal DCE-MRI" },
    dim: { nb: "20 tidspunkter + K-means", en: "20 timepoints + K-means" },
    desc: {
      nb: "Følg kontrastopptak over tid: derivasjon, integral og Patlak-modell.",
      en: "Track contrast perfusion over time: calculus, AUC, and Patlak modeling.",
    },
    accent: "#ea580c",
    icon: "kidney",
  },
  {
    viewId: "multimodal",
    badge: { nb: "Pilar 2 · Generativ KI", en: "Pillar 2 · Generative AI" },
    title: { nb: "Multimodal KI", en: "Multimodal AI" },
    dim: { nb: "Bilde ↔ Tekst · cos θ", en: "Image ↔ Text · cos θ" },
    desc: {
      nb: "Patches, vektorrom, kosinuslikhet, softmax-temperatur og live VLM.",
      en: "Patches, vector space, cosine similarity, softmax temperature & live VLM.",
    },
    accent: "#4f46e5",
    icon: "ai",
  },
];

export const VisualHub: React.FC<VisualHubProps> = ({
  lang,
  level,
  selectedTao,
  onSelectTao,
  onNavigate,
}) => {
  const activeTao = TAO_PILLARS.find((t) => t.id === selectedTao) ?? TAO_PILLARS[0];
  const taoLevel = activeTao.levels[level];

  const renderIcon = (kind: string) => {
    switch (kind) {
      case "image":
        return <ImageIcon size={18} />;
      case "kiwi":
        return <Layers size={18} />;
      case "brain":
        return <Brain size={18} />;
      case "kidney":
        return <Activity size={18} />;
      default:
        return <Cpu size={18} />;
    }
  };

  return (
    <div className="hub-container">
      {/* Hero Banner */}
      <section className="hero-card">
        <div className="hero-eyebrow">
          <Sparkles size={14} />
          <span>
            {lang === "nb"
              ? "Interaktiv fagressurs · Lærernes dag 29. januar 2027 (UiB, Sesjon S10)"
              : "Interactive Resource · Teachers' Day 29 January 2027 (UiB, Session S10)"}
          </span>
        </div>
        <h1 className="hero-title">
          {lang === "nb"
            ? "Bruk av digitale bilder og KI i matematikkundervisningen"
            : "Using Digital Images and AI in Mathematics Education"}
        </h1>
        <p className="hero-lead">
          {lang === "nb"
            ? "Fra hverdagslige fotografier og 7T MR av en hel kiwifrukt til 3D hjerne-MR, 4D nyrefiltrasjon og multimodale språkmodeller: utforsk hvordan matematikk — i nær sagt all sin bredde og dybde — knytter medisin, bilder og kunstig intelligens sammen."
            : "From everyday photographs and 7T MRI of an intact kiwifruit to 3D brain MRI, 4D renal perfusion, and multimodal vision-language models: explore how mathematics — across its full breadth and depth — unites medicine, imaging, and AI."}
        </p>
        <div className="hero-level-pill">
          <span>{LEVEL_META[level].badge[lang]}</span>
          <span className="hero-level-sep">·</span>
          <span>{LEVEL_META[level].subtitle[lang]}</span>
          <span className="hero-level-sep">·</span>
          <a
            href={
              lang === "nb"
                ? "https://www.uib.no/finn-ansatte/Arvid.Lundervold"
                : "https://www.uib.no/en/find-employees/Arvid.Lundervold"
            }
            target="_blank"
            rel="noreferrer"
            style={{ color: "#5eead4", textDecoration: "underline" }}
          >
            Arvid Lundervold (UiB) ↗
          </a>
        </div>
      </section>

      {/* Interactive Three-Pillar Triad Map */}
      <section className="card-panel">
        <div className="panel-header-row">
          <div>
            <h2 className="section-title">
              {lang === "nb"
                ? "Grafisk inngang: Tre sammenvevde pilarer"
                : "Graphical Entry: Three Interwoven Pillars"}
            </h2>
            <p className="section-sub">
              {lang === "nb"
                ? "Klikk på en pilar eller et ekte bildedatasett for å hoppe rett inn i den interaktive laben."
                : "Click any pillar or real imaging dataset to jump straight into its interactive lab."}
            </p>
          </div>
          <button className="ghost-btn" onClick={() => onNavigate("docs")}>
            <BookOpen size={15} />
            <span>{lang === "nb" ? "30-min foredragsguide" : "30-min Talk Guide"}</span>
          </button>
        </div>

        <div className="triad-grid">
          <div className="pillar-card pillar-images" onClick={() => onNavigate("kiwi")}>
            <div className="pillar-kicker">
              <ImageIcon size={16} />
              <span>{lang === "nb" ? "PILAR 1" : "PILLAR 1"}</span>
            </div>
            <h3>
              {lang === "nb"
                ? "Digitale bilder i rom og tid"
                : "Digital Images in Space & Time"}
            </h3>
            <p>
              {lang === "nb"
                ? "Naturlige fargebilder (2D RGB), 7T Kiwi-MR (3D), hjerne-MR (3D) og kontrastforsterket nyre-MR (4D: rom + tid)."
                : "Natural color scenes (2D RGB), 7T Kiwi MRI (3D), Brain MRI (3D), and dynamic contrast-enhanced Renal MRI (4D: space + time)."}
            </p>
            <div className="pillar-cta">
              <span>{lang === "nb" ? "Start med Kiwi-challenge" : "Start with Kiwi Challenge"}</span>
              <ArrowRight size={14} />
            </div>
          </div>

          <div className="pillar-card pillar-ai" onClick={() => onNavigate("multimodal")}>
            <div className="pillar-kicker">
              <Cpu size={16} />
              <span>{lang === "nb" ? "PILAR 2" : "PILLAR 2"}</span>
            </div>
            <h3>
              {lang === "nb"
                ? "Multimodal KI (bilde + tekst)"
                : "Multimodal AI (Image + Text)"}
            </h3>
            <p>
              {lang === "nb"
                ? "Hvordan moderne språk- og bildemodeller kombinerer visuelle lapper (patches), felles vektorrom, kosinuslikhet og softmax — og hvorfor de kan hallusinere."
                : "How modern vision-language models combine visual patches, shared vector spaces, cosine similarity, and softmax — and why hallucinations occur."}
            </p>
            <div className="pillar-cta">
              <span>{lang === "nb" ? "Åpne Multimodal KI-lab" : "Open Multimodal AI Lab"}</span>
              <ArrowRight size={14} />
            </div>
          </div>

          <div
            className="pillar-card pillar-math"
            onClick={() => {
              const el = document.getElementById("tao-section");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <div className="pillar-kicker">
              <Sparkles size={16} />
              <span>{lang === "nb" ? "PILAR 3" : "PILLAR 3"}</span>
            </div>
            <h3>
              {lang === "nb"
                ? "Taos Six Math Essentials"
                : "Tao's Six Math Essentials"}
            </h3>
            <p>
              {lang === "nb"
                ? "Tall, Algebra, Geometri, Sannsynlighet, Analyse og Dynamikk — seks matematiske spesialiteter inspirert av Terence Taos bok (2026)."
                : "Numbers, Algebra, Geometry, Probability, Analysis, and Dynamics — six mathematical lenses inspired by Terence Tao's book (2026)."}
            </p>
            <div className="pillar-cta">
              <span>{lang === "nb" ? "Utforsk de 6 søylene under" : "Explore the 6 essentials below"}</span>
              <ArrowRight size={14} />
            </div>
          </div>
        </div>

        {/* Direct Lab Launcher Strip */}
        <div className="dataset-strip">
          {DATASET_CARDS.map((card) => (
            <button
              key={card.viewId}
              className="dataset-tile"
              onClick={() => onNavigate(card.viewId)}
              style={{ ["--tile-accent" as string]: card.accent }}
            >
              <div className="dataset-tile-top">
                <span className="dataset-icon" style={{ color: card.accent }}>
                  {renderIcon(card.icon)}
                </span>
                <span className="dataset-badge">{card.badge[lang]}</span>
              </div>
              <div className="dataset-title">{card.title[lang]}</div>
              <div className="dataset-dim">{card.dim[lang]}</div>
              <p className="dataset-desc">{card.desc[lang]}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Terence Tao's Six Math Essentials Interactive Explorer */}
      <section id="tao-section" className="card-panel">
        <div className="panel-header-row">
          <div>
            <h2 className="section-title">
              {lang === "nb"
                ? "Seks matematiske spesialiteter — inspirert av Terence Tao"
                : "Six Mathematical Specialties — Inspired by Terence Tao"}
            </h2>
            <p className="section-sub">
              {lang === "nb"
                ? "Velg én av de seks grunnpilarene fra «Six Math Essentials: How to Model the World» (2026). Innholdet tilpasses valgt nivå i toppmenyen."
                : "Select any pillar from 'Six Math Essentials: How to Model the World' (2026). Depth updates live with the level toggle above."}
            </p>
          </div>
          <a
            className="external-pill"
            href="https://teorth.github.io/tao-web/six-math-essentials.html"
            target="_blank"
            rel="noreferrer"
          >
            teorth.github.io ↗
          </a>
        </div>

        {/* 6 clickable specialty chips */}
        <div className="tao-grid">
          {TAO_PILLARS.map((tao) => {
            const active = tao.id === activeTao.id;
            return (
              <button
                key={tao.id}
                className={`tao-chip ${active ? "tao-chip-active" : ""}`}
                onClick={() => onSelectTao(tao.id)}
                style={{ ["--tao-color" as string]: tao.color }}
              >
                <span className="tao-num" style={{ background: tao.color }}>
                  {tao.number}
                </span>
                <div className="tao-chip-body">
                  <div className="tao-chip-name">{tao.name[lang]}</div>
                  <div className="tao-chip-sub">{tao.taoSubtitle[lang]}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded detail for active Tao pillar */}
        <div
          className="tao-detail-card"
          style={{ borderTopColor: activeTao.color }}
        >
          <div className="tao-detail-header">
            <div>
              <span className="tao-detail-badge" style={{ background: activeTao.color }}>
                {activeTao.number}. {activeTao.name[lang]}
              </span>
              <span className="tao-detail-curriculum">{taoLevel.curriculumTag[lang]}</span>
            </div>
            <div className="tao-jump-links">
              {activeTao.relatedViews.map((v) => {
                const match = DATASET_CARDS.find((c) => c.viewId === v);
                if (!match) return null;
                return (
                  <button
                    key={v}
                    className="mini-jump-btn"
                    onClick={() => onNavigate(v)}
                  >
                    <span>{match.title[lang]}</span>
                    <ArrowRight size={13} />
                  </button>
                );
              })}
            </div>
          </div>

          <p className="tao-summary-lead">
            <MathText text={taoLevel.summary[lang]} />
          </p>

          <div className="tao-bridges">
            <div className="bridge-box bridge-img">
              <div className="bridge-label">
                {lang === "nb" ? "I digitale bilder & MR" : "In Digital Images & MRI"}
              </div>
              <p>{activeTao.imageBridge[lang]}</p>
            </div>
            <div className="bridge-box bridge-ai">
              <div className="bridge-label">
                {lang === "nb" ? "I multimodal generativ KI" : "In Multimodal Generative AI"}
              </div>
              <p>{activeTao.aiBridge[lang]}</p>
            </div>
          </div>

          <p className="tao-math-prose">
            <MathText text={taoLevel.mathDetail[lang]} />
          </p>

          {taoLevel.formulaLatex && (
            <FormulaBox
              latex={taoLevel.formulaLatex}
              label={`${LEVEL_META[level].label[lang]} · ${
                lang === "nb" ? "Nøkkelformel" : "Core Formula"
              }`}
            />
          )}

          <div className="classroom-callout">
            <div className="classroom-callout-title">
              {lang === "nb"
                ? "Prøv i klasserommet"
                : "Try in the Classroom"}
            </div>
            <p>
              <MathText text={taoLevel.classroomTask[lang]} />
            </p>
          </div>
        </div>
      </section>

      {/* Bottom quick-links: Level-adapted Glossary + Build Your Own Tool with AI */}
      <section className="hub-companion-grid">
        <button className="companion-card" onClick={() => onNavigate("glossary")}>
          <div className="companion-icon companion-icon-math">
            <BookMarked size={18} />
          </div>
          <div className="companion-body">
            <h3>
              {lang === "nb"
                ? "Begreper & Definisjoner (3 nivåer)"
                : "Glossary & Definitions (3 Levels)"}
            </h3>
            <p>
              {lang === "nb"
                ? "20 nøkkelbegreper forklart på ungdomsskole-, VGS- og universitetsnivå — med side-om-side progresjonssammenligning."
                : "20 key concepts tailored to Lower Secondary, Upper Secondary, and University — with side-by-side progression view."}
            </p>
          </div>
          <ArrowRight size={16} className="companion-arrow" />
        </button>

        <button className="companion-card" onClick={() => onNavigate("docs")}>
          <div className="companion-icon companion-icon-ai">
            <Wrench size={18} />
          </div>
          <div className="companion-body">
            <h3>
              {lang === "nb"
                ? "Bygget med KI — lag ditt eget matte-verktøy"
                : "Built with AI — Create Your Own Math Tool"}
            </h3>
            <p>
              {lang === "nb"
                ? "Les hvordan denne GitHub Pages-ressursen ble laget i samspill med KI, og kopier ferdige start-prompter til din egen undervisning."
                : "See how this GitHub Pages resource was co-built with AI, and copy ready-to-use starter prompts for your own classroom."}
            </p>
          </div>
          <ArrowRight size={16} className="companion-arrow" />
        </button>
      </section>
    </div>
  );
};
