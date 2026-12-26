import React, { useState } from "react";
import {
  Download,
  ExternalLink,
  Terminal,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Copy,
  Check,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { Lang, Level } from "../types";

interface DocsViewProps {
  lang: Lang;
  level: Level;
  onExportNotebookLm: () => void;
}

const TEACHER_PROMPTS: Array<{
  id: string;
  levelLabel: { nb: string; en: string };
  title: { nb: string; en: string };
  prompt: { nb: string; en: string };
}> = [
  {
    id: "p-ungdom",
    levelLabel: { nb: "Ungdomsskole (8.–10. trinn)", en: "Lower Secondary (Grades 8–10)" },
    title: {
      nb: "Pikselverksted & lineær funksjon f(I) = a·I + b",
      en: "Pixel Workshop & Linear Rule f(I) = a·I + b",
    },
    prompt: {
      nb: "Lag én frittstående HTML-fil (uten behov for server) for 9.-klasse i matematikk (LK20) der elevene kan tegne på et 10×10 piksler gråtonebilde med tall fra 0 til 255, se tallmatrisen ved siden av bildet, og justere kontrast (a) og lysstyrke (b) i formelen I_ny = a·I + b. Inkluder tre små utfordringer (bl.a. å lage negativbilde) og skriv alt på klart norsk (bokmål).",
      en: "Create a single self-contained HTML file (no backend needed) for 9th-grade math where students paint on a 10×10 grayscale pixel grid (0–255), see the live number matrix side-by-side, and adjust contrast (a) and brightness (b) in I_new = a·I + b. Include three mini challenges (such as creating an image negative).",
    },
  },
  {
    id: "p-vgs",
    levelLabel: { nb: "Videregående (1T / R1 / R2 / S1)", en: "Upper Secondary (High School)" },
    title: {
      nb: "Interaktiv derivasjon, areal under graf & skalarprodukt",
      en: "Interactive Calculus, Area Under Curve & Dot Product",
    },
    prompt: {
      nb: "Bygg en enkel statisk webside for GitHub Pages (HTML/CSS/JS + KaTeX) rettet mot R1/R2-elever. La elevene laste opp en CSV-fil fra et forsøk (eller bruke et innebygd eksempel på puls/kontrastkurve), og beregn automatisk både numerisk derivert f'(t), trapesintegralet (AUC) med fargelagt areal under grafen, og en interaktiv skyveknapp for tid t. Legg inn 3 korte kontrollspørsmål med fasit.",
      en: "Build a static GitHub Pages web app (HTML/CSS/JS + KaTeX) for high-school calculus. Let students upload a CSV from a lab (or choose a built-in physiological curve), displaying the live numerical derivative f'(t), trapezoidal AUC integral with shaded area, a time scrubber, and 3 self-check quiz questions.",
    },
  },
  {
    id: "p-uh",
    levelLabel: { nb: "Høyskole / Universitet", en: "University / Higher Education" },
    title: {
      nb: "Fourier-filtrering eller kompartment-ODE i nettleseren",
      en: "Browser-Based Fourier Filtering or Compartment ODE Lab",
    },
    prompt: {
      nb: "Lag en interaktiv Vite + TypeScript-modul (klar for GitHub Pages) som visualiserer en to-kompartment farmakokinetisk modell (dC_t/dt = K_trans·C_a(t) - k_ep·C_t(t)) løst med RK4 i nettleseren, sammen med skyveknapper for K_trans og k_ep, et live Patlak-plott og en reproduserbar Python/uv-notebook som verifiserer samme ligninger.",
      en: "Build an interactive Vite + TypeScript module (ready for GitHub Pages) solving a two-compartment pharmacokinetic ODE (dC_t/dt = K_trans·C_a(t) - k_ep·C_t(t)) live via RK4, with sliders for K_trans and k_ep, a Patlak plot, and a companion Python/uv notebook verifying the exact equations.",
    },
  },
];

export const DocsView: React.FC<DocsViewProps> = ({ lang, onExportNotebookLm }) => {
  const isNb = lang === "nb";
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  return (
    <div className="docs-shell">
      <section className="card-panel">
        <div className="panel-header-row">
          <div>
            <span className="lab-kicker">
              {isNb
                ? "DOKUMENTASJON · LÆRERNES DAG 29. JANUAR 2027 (UiB, SESJON S10)"
                : "DOCUMENTATION · TEACHERS' DAY 29 JANUARY 2027 (UiB, SESSION S10)"}
            </span>
            <h2 className="section-title" style={{ marginTop: "0.3rem" }}>
              {isNb
                ? "Bruk av digitale bilder og KI i matematikkundervisningen"
                : "Using Digital Images and AI in Mathematics Education"}
            </h2>
          </div>
          <button className="primary-mini-btn" onClick={onExportNotebookLm}>
            <Download size={14} />
            <span>
              {isNb ? "Last ned kildepakke til NotebookLM (.md)" : "Download NotebookLM Packet (.md)"}
            </span>
          </button>
        </div>

        <p className="docs-lead">
          {isNb
            ? "Denne nettressursen følger foredraget i sesjon S10 på Lærernes dag ved Universitetet i Bergen (30 minutter), og er bygget for å gi lærere i ungdomsskole, videregående skole og høyere utdanning en varig, åpen verktøykasse for inspirasjon, begrepsforståelse og egen utvikling av undervisningsmidler."
            : "This open web resource accompanies Session S10 at Teachers' Day, University of Bergen (30 minutes), designed to give lower secondary, upper secondary, and university mathematics educators an enduring toolkit for exploration, conceptual clarity, and building their own teaching artifacts."}
        </p>

        <div className="docs-link-grid">
          <a
            href={
              isNb
                ? "https://www.uib.no/finn-ansatte/Arvid.Lundervold"
                : "https://www.uib.no/en/find-employees/Arvid.Lundervold"
            }
            target="_blank"
            rel="noreferrer"
            className="docs-link-card"
          >
            <BookOpen size={16} />
            <div>
              <strong>
                {isNb
                  ? "Arvid Lundervold · Universitetet i Bergen"
                  : "Arvid Lundervold · University of Bergen"}
              </strong>
              <span>
                {isNb
                  ? "uib.no/finn-ansatte/Arvid.Lundervold"
                  : "uib.no/en/find-employees/Arvid.Lundervold"}
              </span>
            </div>
            <ExternalLink size={14} />
          </a>
          <a
            href="https://github.com/arvidl/bilder-ki-matte"
            target="_blank"
            rel="noreferrer"
            className="docs-link-card"
          >
            <BookOpen size={16} />
            <div>
              <strong>
                {isNb ? "Åpent GitHub-repo (kode, notebooks, LaTeX)" : "Open GitHub Repo (code, notebooks, LaTeX)"}
              </strong>
              <span>github.com/arvidl/bilder-ki-matte</span>
            </div>
            <ExternalLink size={14} />
          </a>
          <a
            href="https://laerernesdag.kulturoperatorene.no/sesjon/s10"
            target="_blank"
            rel="noreferrer"
            className="docs-link-card"
          >
            <BookOpen size={16} />
            <div>
              <strong>{isNb ? "Lærernes dag · Sesjon S10" : "Teachers' Day · Session S10"}</strong>
              <span>laerernesdag.kulturoperatorene.no/sesjon/s10</span>
            </div>
            <ExternalLink size={14} />
          </a>
          <a
            href="https://teorth.github.io/tao-web/six-math-essentials.html"
            target="_blank"
            rel="noreferrer"
            className="docs-link-card"
          >
            <BookOpen size={16} />
            <div>
              <strong>Terence Tao · Six Math Essentials (2026)</strong>
              <span>teorth.github.io/tao-web/six-math-essentials.html</span>
            </div>
            <ExternalLink size={14} />
          </a>
          <a
            href="https://github.com/arvidl/BMED365-2027/tree/main/Lab4-Comp-Imag"
            target="_blank"
            rel="noreferrer"
            className="docs-link-card"
          >
            <BookOpen size={16} />
            <div>
              <strong>BMED365-2027 · Kiwi-challenge & 3D Hjerne-MR</strong>
              <span>github.com/arvidl/BMED365-2027</span>
            </div>
            <ExternalLink size={14} />
          </a>
          <a
            href="https://github.com/computational-medicine/BMED360-2021/tree/main/Lab5-DCE-MRI"
            target="_blank"
            rel="noreferrer"
            className="docs-link-card"
          >
            <BookOpen size={16} />
            <div>
              <strong>BMED360-2021 · 4D DCE-MRI Nyre</strong>
              <span>github.com/computational-medicine/BMED360-2021</span>
            </div>
            <ExternalLink size={14} />
          </a>
        </div>
      </section>

      {/* NEW SECTION: Transparency on AI creation + Teachers building their own tools */}
      <section className="card-panel ai-builder-panel">
        <div className="panel-header-row">
          <div>
            <span className="lab-kicker" style={{ color: "#4f46e5" }}>
              <Sparkles size={12} style={{ verticalAlign: -1, marginRight: 4 }} />
              {isNb
                ? "ÅPENHET & SKAPERKRAFT · KI SOM LÆRERVERKTØY"
                : "TRANSPARENCY & EMPOWERMENT · AI FOR EDUCATORS"}
            </span>
            <h3 className="section-title" style={{ marginTop: "0.25rem" }}>
              {isNb
                ? "Hvordan denne GitHub Pages-ressursen ble laget med KI — og hvordan du kan lage din egen"
                : "How This GitHub Pages Resource Was Built with AI — And How You Can Build Your Own"}
            </h3>
          </div>
        </div>

        <p className="docs-lead">
          {isNb
            ? "Denne interaktive nettressursen er i seg selv et konkret eksempel på det foredraget handler om: hvordan en fagperson i matematikk eller naturfag kan samarbeide med moderne KI-verktøy (her bl.a. Google Antigravity / Gemini) for å skape skreddersydde, interaktive undervisningshjelpemidler på svært kort tid — helt åpent og gratis publisert via GitHub Pages."
            : "This interactive web resource is itself a live proof of concept: showing how a mathematics teacher or lecturer can partner with modern AI coding assistants (here including Google Antigravity / Gemini) to craft bespoke, interactive learning tools in a fraction of traditional development time — published freely via GitHub Pages."}
        </p>

        {/* Division of labor: Human vs AI */}
        <div className="tao-bridges">
          <div className="bridge-box bridge-img">
            <div className="bridge-label">
              {isNb ? "Faglærerens rolle (menneskelig eierskap)" : "The Educator's Role (Human Ownership)"}
            </div>
            <p>
              {isNb
                ? "Didaktisk idé, målgruppeforståelse (LK20), valg av ekte og meningsfulle datasett (Kiwi 7T MR, MNI152, DCE-MRI nyre), kobling til Terence Taos seks søyler — samt faglig kontroll av alle formler, grafer, ROI-er og tolkninger."
                : "Pedagogical vision, curriculum alignment (LK20), selection of authentic datasets (Kiwi 7T MRI, MNI152, renal DCE-MRI), framing via Terence Tao's six essentials — plus rigorous verification of every equation, curve, and claim."}
            </p>
          </div>
          <div className="bridge-box bridge-ai">
            <div className="bridge-label">
              {isNb ? "KI-verktøyets rolle (kode- og produksjonspartner)" : "The AI Assistant's Role (Engineering Partner)"}
            </div>
            <p>
              {isNb
                ? "Oppsett av Python-pipeline (uv + nibabel + scikit-learn), koding av interaktive HTML5 Canvas- og SVG-visualiseringer, KaTeX-formler, tospråklig grensesnitt (NB/EN), nivåvelger og automatisk GitHub Actions-publisering."
                : "Scaffolding the Python pipeline (uv + nibabel + scikit-learn), coding interactive HTML5 Canvas and SVG visualizations, KaTeX formulas, bilingual UI (NB/EN), adaptive levels, and automated GitHub Pages deployment."}
            </p>
          </div>
        </div>

        {/* 5-step teacher workflow */}
        <div className="builder-steps-title">
          <Wrench size={15} />
          <span>
            {isNb
              ? "5 steg: Slik bygger du et eget interaktivt matte-hjelpemiddel med KI"
              : "5 Steps: Building Your Own Interactive Math Teaching Tool with AI"}
          </span>
        </div>
        <ol className="builder-steps">
          <li>
            <strong>{isNb ? "Start med ett konkret læringsmål:" : "Start from one clear learning goal:"}</strong>{" "}
            {isNb
              ? "Velg et tema der elevene ofte sliter med abstraksjonen (f.eks. stigningstall, skalarprodukt, normalfordeling eller derivasjon) og bestem målgruppe/nivå."
              : "Pick one concept where students struggle with abstraction (e.g., slope, dot product, normal distribution, or derivatives) and specify the target grade."}
          </li>
          <li>
            <strong>{isNb ? "Skriv en tydelig spesifikasjon (prompt):" : "Write a focused specification (prompt):"}</strong>{" "}
            {isNb
              ? "Beskriv hvilke skyveknapper, grafer, talltabeller og kontrollspørsmål du vil ha — og be eksplisitt om «én statisk HTML-fil» eller «enkel webside for GitHub Pages» uten backend."
              : "Specify the exact sliders, charts, tables, and self-check questions — and ask explicitly for 'a single static HTML file' or 'static GitHub Pages app' with no backend."}
          </li>
          <li>
            <strong>{isNb ? "Test og kvalitetssikre matematikken selv:" : "Test and verify the math yourself:"}</strong>{" "}
            {isNb
              ? "Prøv randtilfeller (f.eks. a = 0, negative tall, deling på 0) og sjekk at formler, enheter og akser stemmer. Be KI-en rette konkrete feil i korte runder."
              : "Probe edge cases (e.g., a = 0, negative inputs, division by zero) and verify formulas, units, and axes. Iterate in short feedback loops."}
          </li>
          <li>
            <strong>{isNb ? "Del uten installasjon (null friksjon i klasserommet):" : "Share with zero installation friction:"}</strong>{" "}
            {isNb
              ? "Én lokal HTML-fil kan deles i Teams/Canvas/Itslearning, eller legges gratis ut på GitHub Pages slik at elevene åpner den rett på Chromebook, iPad eller mobil via QR-kode."
              : "Share a single HTML file via your LMS, or publish free on GitHub Pages so students open it instantly on Chromebooks, tablets, or phones via QR code."}
          </li>
          <li>
            <strong>{isNb ? "Tilpass og gjenbruk over tid:" : "Iterate and reuse over time:"}</strong>{" "}
            {isNb
              ? "Justér vanskelighetsgrad, legg til flere oppgaver eller oversett til nynorsk/engelsk på minutter etter første undervisningsøkt."
              : "Adjust difficulty, add new exercises, or translate to another language in minutes after testing with your class."}
          </li>
        </ol>

        {/* 3 Ready-to-copy starter prompts */}
        <div className="builder-steps-title" style={{ marginTop: "0.9rem" }}>
          <Sparkles size={15} />
          <span>
            {isNb
              ? "Ferdige start-prompter du kan kopiere og prøve selv"
              : "Ready-to-Copy Starter Prompts You Can Try Today"}
          </span>
        </div>
        <div className="prompt-card-grid">
          {TEACHER_PROMPTS.map((item) => {
            const txt = item.prompt[lang];
            const isCopied = copiedId === item.id;
            return (
              <div key={item.id} className="starter-prompt-card">
                <div className="starter-prompt-head">
                  <div>
                    <span className="starter-level-tag">{item.levelLabel[lang]}</span>
                    <h4>{item.title[lang]}</h4>
                  </div>
                  <button
                    className="copy-mini-btn"
                    onClick={() => handleCopy(item.id, txt)}
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>
                      {isCopied
                        ? isNb
                          ? "Kopiert!"
                          : "Copied!"
                        : isNb
                        ? "Kopier"
                        : "Copy"}
                    </span>
                  </button>
                </div>
                <p className="starter-prompt-body">«{txt}»</p>
              </div>
            );
          })}
        </div>

        {/* Ethics & Verification callout */}
        <div className="ethics-callout">
          <ShieldCheck size={17} />
          <div>
            <strong>
              {isNb
                ? "Kvalitetssikring, personvern og åpenhet:"
                : "Quality Assurance, Privacy, and Transparency:"}
            </strong>{" "}
            {isNb
              ? "Last aldri opp personopplysninger om elever eller ikke-anonymiserte pasientdata i eksterne KI-verktøy. Verifiser alltid matematiske utregninger og formler manuelt, og vær åpen med elever og kolleger om hvordan KI har bidratt i utformingen av ressursen."
              : "Never upload student personal data or non-anonymized medical records to external AI tools. Always verify mathematical calculations and formulas manually, and be transparent with students and colleagues about how AI assisted in creating the resource."}
          </div>
        </div>
      </section>

      {/* 30-minute Talk Outline */}
      <section className="card-panel">
        <h3 className="section-title">
          {isNb ? "Foredragsstruktur (30 minutter)" : "30-Minute Talk Structure"}
        </h3>
        <div className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th>{isNb ? "Tid" : "Time"}</th>
                <th>{isNb ? "Tema" : "Topic"}</th>
                <th>{isNb ? "Live-lab & Tao-søyler" : "Live Lab & Tao Pillars"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>00–03 min</td>
                <td>{isNb ? "KI som anvendt matematikk (ikke magi)" : "AI as applied mathematics (not magic)"}</td>
                <td>{isNb ? "Grafisk inngang · 3 pilarer & Taos 6 søyler" : "Visual Hub · 3 pillars & Tao's 6 essentials"}</td>
              </tr>
              <tr>
                <td>03–08 min</td>
                <td>{isNb ? "Kiwi-challenge: se inni frukten uten kniv" : "Kiwi Challenge: inside a fruit without a knife"}</td>
                <td>{isNb ? "Lab 2 (7T Kiwi-MR) · Tall, Algebra, Geometri" : "Lab 2 (7T Kiwi MRI) · Numbers, Algebra, Geometry"}</td>
              </tr>
              <tr>
                <td>08–13 min</td>
                <td>{isNb ? "3D Hjerne-MR: rom, snittplan & kanter" : "3D Brain MRI: space, slicing & edges"}</td>
                <td>{isNb ? "Lab 3 (MNI152) · Geometri, Sannsynlighet, Analyse" : "Lab 3 (MNI152) · Geometry, Probability, Analysis"}</td>
              </tr>
              <tr>
                <td>13–19 min</td>
                <td>{isNb ? "4D DCE-MRI Nyre: blodstrøm i rom og tid" : "4D Renal DCE-MRI: perfusion in space & time"}</td>
                <td>{isNb ? "Lab 4 (Nyre-DCE) · Analyse (dS/dt, AUC) & Dynamikk (Patlak)" : "Lab 4 (Kidney DCE) · Analysis & Dynamics (Patlak)"}</td>
              </tr>
              <tr>
                <td>19–24 min</td>
                <td>{isNb ? "Multimodal KI + live VLM-demo fra Mac" : "Multimodal AI + live local VLM demo"}</td>
                <td>{isNb ? "Lab 5 (Patches, cos θ, Softmax) + lokal VLM" : "Lab 5 (Patches, cos θ, Softmax) + local VLM"}</td>
              </tr>
              <tr>
                <td>24–30 min</td>
                <td>
                  {isNb
                    ? "GitHub Pages-artifaktet, bygg egne verktøy med KI + spørsmål"
                    : "GitHub Pages artifact, building your own tools with AI + Q&A"}
                </td>
                <td>{isNb ? "QR-kode, begrepsbank & start-prompter" : "QR code, glossary & starter prompts"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Curriculum Mapping (LK20) */}
      <section className="card-panel">
        <h3 className="section-title">
          {isNb
            ? "Forankring i læreplanen (LK20) og tre utdanningsnivåer"
            : "Curriculum Alignment (Norwegian LK20 & International Levels)"}
        </h3>
        <div className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th>{isNb ? "Nivå" : "Level"}</th>
                <th>{isNb ? "Fag / Trinn" : "Courses / Grades"}</th>
                <th>{isNb ? "Sentrale temaer i denne ressursen" : "Core Topics Covered Here"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>{isNb ? "Ungdomsskole" : "Lower Secondary"}</strong></td>
                <td>{isNb ? "8.–10. trinn" : "Grades 8–10"}</td>
                <td>
                  {isNb
                    ? "Piksler som tall (0–255), binære tall og potenser (2⁸), koordinatsystem i 2D/3D, areal/volum, prosentandeler, histogram, lese grafer over tid."
                    : "Pixels as numbers (0–255), powers of 2, 2D/3D coordinates, area/volume, percentages, histograms, reading time-series graphs."}
                </td>
              </tr>
              <tr>
                <td><strong>{isNb ? "Videregående" : "Upper Secondary"}</strong></td>
                <td>{isNb ? "1P/1T, R1/R2, S1/S2" : "High School (Calc & Stats)"}</td>
                <td>
                  {isNb
                    ? "Lineære funksjoner (a·I + b), vektorer og skalarprodukt (cos θ i multimodal KI), derivasjon (kantfilter & dS/dt), integrasjon (AUC), differensialligninger (Patlak), betinget sannsynlighet og softmax."
                    : "Linear maps (a·I + b), vectors and dot product (cos θ in multimodal AI), derivatives (edge gradients & dS/dt), integrals (AUC), ODEs (Patlak), conditional probability & softmax."}
                </td>
              </tr>
              <tr>
                <td><strong>{isNb ? "Universitet / Høyskole" : "University"}</strong></td>
                <td>{isNb ? "Matematikk, Data Science, BMED360/365" : "Math, Data Science, Biomedical Imaging"}</td>
                <td>
                  {isNb
                    ? "Affin 3D-geometri, Fourier/k-rom, farmakokinetiske ODE-systemer, K-means i ℝ²⁰, kontrastiv læring (InfoNCE), Vision Transformers, Attention og semi-verifiability."
                    : "Affine 3D geometry, Fourier k-space, pharmacokinetic ODEs, K-means in ℝ²⁰, contrastive learning (InfoNCE), Vision Transformers, Attention, and semi-verifiability."}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Reproducibility & Local VLM Setup */}
      <section className="card-panel">
        <div className="inspector-head">
          <Terminal size={16} />
          <span>
            {isNb
              ? "Reproduserbarhet (Python / uv) & Live lokal VLM-demo (Mac / Ollama)"
              : "Reproducibility (Python / uv) & Live Local VLM Demo (Mac / Ollama)"}
          </span>
        </div>
        <div className="code-grid">
          <div className="code-card">
            <div className="code-title">
              <CheckCircle2 size={14} />{" "}
              {isNb ? "1. Kjøre Python-pipeline og Jupyter lokalt" : "1. Run Python pipeline & Jupyter locally"}
            </div>
            <pre>{`uv sync
uv run python scripts/fetch_data.py
uv run python scripts/prepare_web_data.py
uv run jupyter lab notebooks/`}</pre>
          </div>
          <div className="code-card">
            <div className="code-title">
              <CheckCircle2 size={14} />{" "}
              {isNb ? "2. Lokal multimodal VLM-demo (offline, f.eks. M4 Max)" : "2. Local multimodal VLM demo (offline, e.g., Apple Silicon)"}
            </div>
            <pre>{`OLLAMA_ORIGINS="*" ollama serve
ollama pull gemma3:27b   # eller qwen2.5vl
# Velg "Lokal VLM (Mac / Ollama)" i KI-assistenten →`}</pre>
          </div>
        </div>
      </section>
    </div>
  );
};
