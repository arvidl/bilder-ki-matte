import React, { useEffect, useMemo, useRef, useState } from "react";
import { Cpu, Sparkles, MessageSquare } from "lucide-react";
import type { ActiveImageContext, Lang, Level } from "../types";

interface MultimodalAiLabProps {
  lang: Lang;
  level: Level;
  onImageContext: (ctx: ActiveImageContext) => void;
  onOpenAiChat: (promptText: string) => void;
}

interface VecItem {
  id: string;
  kind: "image" | "text";
  labelNb: string;
  labelEn: string;
  x: number;
  y: number;
  color: string;
}

// Normalized 2D projection of a shared image-text embedding space (unit circle!)
const EMBEDDING_ITEMS: VecItem[] = [
  { id: "img-kiwi", kind: "image", labelNb: "Bilde: 7T Kiwi-MR", labelEn: "Image: 7T Kiwi MRI", x: 0.72, y: 0.69, color: "#16a34a" },
  { id: "img-brain", kind: "image", labelNb: "Bilde: 3D Hjerne-MR", labelEn: "Image: 3D Brain MRI", x: 0.96, y: 0.28, color: "#0d9488" },
  { id: "img-kidney", kind: "image", labelNb: "Bilde: DCE-MRI Nyre", labelEn: "Image: Renal DCE-MRI", x: 0.88, y: -0.47, color: "#ea580c" },
  { id: "img-zebra", kind: "image", labelNb: "Bilde: Sebra (RGB)", labelEn: "Image: Zebra (RGB)", x: -0.78, y: 0.63, color: "#0284c7" },
  { id: "txt-brain", kind: "text", labelNb: "Tekst: «T1-vektet hjerne-MR»", labelEn: "Text: 'T1-weighted brain MRI'", x: 0.98, y: 0.20, color: "#4f46e5" },
  { id: "txt-kiwi", kind: "text", labelNb: "Tekst: «Tverrsnitt av kiwifrukt med frø»", labelEn: "Text: 'Cross-section of kiwifruit seeds'", x: 0.65, y: 0.76, color: "#4f46e5" },
  { id: "txt-kidney", kind: "text", labelNb: "Tekst: «Kontrastopptak i nyrebark»", labelEn: "Text: 'Renal cortex contrast uptake'", x: 0.83, y: -0.56, color: "#4f46e5" },
  { id: "txt-zebra", kind: "text", labelNb: "Tekst: «Løpende sebra på savannen»", labelEn: "Text: 'Running zebra on savanna'", x: -0.84, y: 0.54, color: "#4f46e5" },
  { id: "txt-mri-gen", kind: "text", labelNb: "Tekst: «Medisinsk MR-skanning»", labelEn: "Text: 'Medical MRI scan'", x: 0.95, y: -0.05, color: "#6366f1" },
];

const NEXT_TOKEN_CANDIDATES = [
  { tokenNb: "kiwifrukt (7T MR)", tokenEn: "kiwifruit (7T MRI)", logit: 4.2, truthful: true },
  { tokenNb: "biologisk vev / frukt", tokenEn: "biological tissue / fruit", logit: 3.1, truthful: true },
  { tokenNb: "aksialt hjernesnitt", tokenEn: "axial brain slice", logit: 2.3, truthful: false },
  { tokenNb: "tverrsnitt av svulst", tokenEn: "cross-section of tumor", logit: 1.5, truthful: false },
  { tokenNb: "stjernehimmel / galakse", tokenEn: "galaxy / telescope image", logit: 0.4, truthful: false },
];

export const MultimodalAiLab: React.FC<MultimodalAiLabProps> = ({
  lang,
  onImageContext,
  onOpenAiChat,
}) => {
  const [selectedImgId, setSelectedImgId] = useState<string>("img-kiwi");
  const [selectedTxtId, setSelectedTxtId] = useState<string>("txt-kiwi");
  const [patchGrid, setPatchGrid] = useState<number>(8);
  const [temperature, setTemperature] = useState<number>(0.7);
  const [sampleImg, setSampleImg] = useState<HTMLImageElement | null>(null);
  const patchCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Load real Kiwi photo/MRI or Zebra image for patch visualization
  useEffect(() => {
    const src =
      selectedImgId === "img-zebra" ? "data/natural_scene.jpg" : "data/kiwi_photo.jpg";
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => setSampleImg(im);
    im.src = src;
  }, [selectedImgId]);

  useEffect(() => {
    if (!sampleImg || !patchCanvasRef.current) return;
    const canvas = patchCanvasRef.current;
    canvas.width = 256;
    canvas.height = 192;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(sampleImg, 0, 0, canvas.width, canvas.height);

    // Draw ViT patch grid + attention highlight
    const pw = canvas.width / patchGrid;
    const ph = canvas.height / patchGrid;
    for (let r = 0; r < patchGrid; r++) {
      for (let c = 0; c < patchGrid; c++) {
        // Synthetic attention focus toward informative center/seeds
        const cx = (c + 0.5) / patchGrid - 0.52;
        const cy = (r + 0.5) / patchGrid - 0.5;
        const attn = Math.exp(-(cx * cx + cy * cy) * 9);
        if (attn > 0.32) {
          ctx.fillStyle = `rgba(99, 102, 241, ${(attn - 0.25) * 0.45})`;
          ctx.fillRect(c * pw, r * ph, pw, ph);
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1;
        ctx.strokeRect(c * pw, r * ph, pw, ph);
      }
    }
  }, [sampleImg, patchGrid]);

  const imgVec = EMBEDDING_ITEMS.find((v) => v.id === selectedImgId)!;
  const txtVec = EMBEDDING_ITEMS.find((v) => v.id === selectedTxtId)!;

  const cosSim = useMemo(() => {
    const dot = imgVec.x * txtVec.x + imgVec.y * txtVec.y;
    const normU = Math.hypot(imgVec.x, imgVec.y);
    const normV = Math.hypot(txtVec.x, txtVec.y);
    return dot / (normU * normV);
  }, [imgVec, txtVec]);

  const angleDeg = (Math.acos(Math.max(-1, Math.min(1, cosSim))) * 180) / Math.PI;

  const softmaxProbs = useMemo(() => {
    const scaled = NEXT_TOKEN_CANDIDATES.map((c) => Math.exp(c.logit / temperature));
    const sum = scaled.reduce((a, b) => a + b, 0);
    return NEXT_TOKEN_CANDIDATES.map((c, idx) => ({
      ...c,
      prob: scaled[idx] / sum,
    }));
  }, [temperature]);

  const hallucinationRisk = softmaxProbs
    .filter((p) => !p.truthful)
    .reduce((a, b) => a + b.prob, 0);

  useEffect(() => {
    onImageContext({
      labId: "multimodal",
      captionNb: `Multimodal KI · ${imgVec.labelNb} ↔ ${txtVec.labelNb}`,
      captionEn: `Multimodal AI · ${imgVec.labelEn} ↔ ${txtVec.labelEn}`,
      statsSummary: `cos(θ) = ${cosSim.toFixed(2)} (θ = ${angleDeg.toFixed(0)}°), T = ${temperature.toFixed(2)}`,
      getSnapshotDataUrl: () => patchCanvasRef.current?.toDataURL("image/png") ?? null,
    });
  }, [imgVec, txtVec, cosSim, angleDeg, temperature, onImageContext]);

  // SVG vector map coordinates
  const cx = 140;
  const cy = 130;
  const rad = 104;

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <span className="lab-kicker">
            {lang === "nb" ? "LAB 5 · PILAR 2 — MULTIMODAL KI" : "LAB 5 · PILLAR 2 — MULTIMODAL AI"}
          </span>
          <h2>
            {lang === "nb"
              ? "Under panseret på multimodale språkmodeller (bilde ↔ tekst)"
              : "Under the Hood of Multimodal AI (Image ↔ Text)"}
          </h2>
          <p>
            {lang === "nb"
              ? "Se hvordan bildebiter (patches), vektorlikhet (cos θ) og sannsynlighetsfordeling (softmax) kobler bilder og tekst — og hvorfor temperatur styrer hallusinering."
              : "Explore how visual patches, vector similarity (cos θ), and probability sampling (softmax) connect images and language — and how temperature drives hallucination."}
          </p>
        </div>
      </div>

      {/* Top row: Shared Embedding Geometry + Visual Patch Tokenizer */}
      <div className="lab-two-col">
        {/* Panel 1: Shared Vector Space */}
        <div className="inspector-card">
          <div className="inspector-head">
            <Cpu size={16} />
            <span>
              {lang === "nb"
                ? "1. Felles vektorrom (kosinuslikhet cos θ)"
                : "1. Shared Vector Space (Cosine Similarity cos θ)"}
            </span>
          </div>

          <div className="embed-selectors">
            <label>
              <span>{lang === "nb" ? "Bildevektor u:" : "Image vector u:"}</span>
              <select
                value={selectedImgId}
                onChange={(e) => setSelectedImgId(e.target.value)}
              >
                {EMBEDDING_ITEMS.filter((i) => i.kind === "image").map((item) => (
                  <option key={item.id} value={item.id}>
                    {lang === "nb" ? item.labelNb : item.labelEn}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>{lang === "nb" ? "Tekstvektor v:" : "Text vector v:"}</span>
              <select
                value={selectedTxtId}
                onChange={(e) => setSelectedTxtId(e.target.value)}
              >
                {EMBEDDING_ITEMS.filter((i) => i.kind === "text").map((item) => (
                  <option key={item.id} value={item.id}>
                    {lang === "nb" ? item.labelNb : item.labelEn}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <svg viewBox="0 0 280 260" className="vector-svg">
            {/* Unit circle and axes */}
            <circle cx={cx} cy={cy} r={rad} fill="#f8fafc" stroke="#cbd5e1" strokeDasharray="4 4" />
            <line x1={cx - rad - 12} x2={cx + rad + 12} y1={cy} y2={cy} stroke="#e2e8f0" />
            <line x1={cx} x2={cx} y1={cy - rad - 12} y2={cy + rad + 12} stroke="#e2e8f0" />

            {/* All points faintly */}
            {EMBEDDING_ITEMS.map((item) => {
              const px = cx + item.x * rad;
              const py = cy - item.y * rad;
              const isSel = item.id === selectedImgId || item.id === selectedTxtId;
              return (
                <g
                  key={item.id}
                  className="vector-node"
                  onClick={() =>
                    item.kind === "image"
                      ? setSelectedImgId(item.id)
                      : setSelectedTxtId(item.id)
                  }
                >
                  <circle
                    cx={px}
                    cy={py}
                    r={isSel ? 7 : 4.5}
                    fill={item.kind === "image" ? item.color : "#4f46e5"}
                    opacity={isSel ? 1 : 0.45}
                    stroke="#fff"
                    strokeWidth={1.5}
                  />
                </g>
              );
            })}

            {/* Selected image vector u */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + imgVec.x * rad}
              y2={cy - imgVec.y * rad}
              stroke={imgVec.color}
              strokeWidth={3}
            />
            {/* Selected text vector v */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + txtVec.x * rad}
              y2={cy - txtVec.y * rad}
              stroke="#4f46e5"
              strokeWidth={3}
              strokeDasharray="6 3"
            />
            <circle cx={cx} cy={cy} r={3.5} fill="#0f172a" />
          </svg>

          <div className="cosine-readout">
            <div>
              <code>
                u = ({imgVec.x.toFixed(2)}, {imgVec.y.toFixed(2)}) · v = ({txtVec.x.toFixed(2)}, {txtVec.y.toFixed(2)})
              </code>
            </div>
            <div className="cosine-big">
              cos(θ) = <strong style={{ color: cosSim > 0.7 ? "#16a34a" : cosSim < 0 ? "#dc2626" : "#d97706" }}>{cosSim.toFixed(3)}</strong>
              <span className="cosine-angle">θ = {angleDeg.toFixed(1)}°</span>
            </div>
          </div>
        </div>

        {/* Panel 2: ViT Patches & Live VLM Launcher */}
        <div className="inspector-card">
          <div className="inspector-head">
            <Sparkles size={16} />
            <span>
              {lang === "nb"
                ? `2. Visuelle lapper (ViT Patches: ${patchGrid}×${patchGrid} = ${patchGrid * patchGrid} tokens)`
                : `2. Visual Patches (ViT: ${patchGrid}×${patchGrid} = ${patchGrid * patchGrid} tokens)`}
            </span>
          </div>

          <div className="viewport-frame compact-viewport">
            <canvas ref={patchCanvasRef} className="interactive-canvas" />
          </div>

          <div className="slider-row" style={{ marginTop: "0.75rem" }}>
            <div className="segmented-group">
              {[4, 8, 16].map((g) => (
                <button
                  key={g}
                  className={`seg-btn ${patchGrid === g ? "seg-btn-active" : ""}`}
                  onClick={() => setPatchGrid(g)}
                >
                  {g}×{g} ({g * g} tokens)
                </button>
              ))}
            </div>
          </div>

          <p className="mini-explain">
            {lang === "nb"
              ? "En Vision Transformer klipper bildet i lapper, lager én tallvektor per lapp, og bruker oppmerksomhetsvekter (lilla markering) for å fokusere på viktige bildeområder."
              : "A Vision Transformer cuts the image into patches, projects each patch into a vector, and uses attention weights (violet overlay) to focus on informative regions."}
          </p>

          <button
            className="primary-mini-btn full-width-btn"
            onClick={() =>
              onOpenAiChat(
                lang === "nb"
                  ? "Beskriv hva du ser på dette bildet, og forklar hvilke matematiske egenskaper (kontrast, geometri, usikkerhet) som er viktige."
                  : "Describe what you see in this image and explain which mathematical features (contrast, geometry, uncertainty) matter most."
              )
            }
          >
            <MessageSquare size={15} />
            <span>
              {lang === "nb"
                ? "Send dette bildet til KI-assistenten (live VLM / RAG) →"
                : "Send this image to the AI Assistant (live VLM / RAG) →"}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom panel: Softmax & Temperature Simulator */}
      <div className="inspector-card">
        <div className="panel-header-row">
          <div>
            <div className="inspector-head" style={{ marginBottom: "0.2rem" }}>
              <span>
                {lang === "nb"
                  ? "3. Sannsynlighet og hallusinering: Softmax med temperatur T"
                  : "3. Probability & Hallucination: Softmax with Temperature T"}
              </span>
            </div>
            <p className="mini-explain" style={{ margin: 0 }}>
              {lang === "nb"
                ? "Prompt til VLM: «Dette 7T MR-bildet viser et tverrsnitt av en ...» — dra i temperatur T og se hvordan fordelingen endrer seg!"
                : "Prompt to VLM: 'This 7T MRI scan shows a cross-section of a ...' — sweep temperature T to watch probabilities shift!"}
            </p>
          </div>
          <label className="slider-control" style={{ minWidth: 210 }}>
            <span>
              {lang === "nb" ? "Temperatur" : "Temperature"} <code>T = {temperature.toFixed(2)}</code>
            </span>
            <input
              type="range"
              min={0.15}
              max={2.2}
              step={0.05}
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
            />
          </label>
        </div>

        <div className="softmax-bars">
          {softmaxProbs.map((item) => {
            const pct = item.prob * 100;
            return (
              <div key={item.tokenEn} className="softmax-row">
                <div className="softmax-label">
                  <span>{lang === "nb" ? item.tokenNb : item.tokenEn}</span>
                  <span className={`truth-tag ${item.truthful ? "truth-ok" : "truth-warn"}`}>
                    {item.truthful
                      ? lang === "nb"
                        ? "Riktig"
                        : "Accurate"
                      : lang === "nb"
                      ? "Hallusinering"
                      : "Hallucination"}
                  </span>
                </div>
                <div className="softmax-track">
                  <div
                    className={`softmax-fill ${item.truthful ? "fill-ok" : "fill-warn"}`}
                    style={{ width: `${Math.max(1.5, pct)}%` }}
                  />
                </div>
                <div className="softmax-pct">{pct.toFixed(1)}%</div>
              </div>
            );
          })}
        </div>

        <div className="hallucination-banner">
          {lang === "nb"
            ? `Samlet sannsynlighet for feil/hallusinert neste ord ved T = ${temperature.toFixed(
                2
              )}: ${(hallucinationRisk * 100).toFixed(1)}%`
            : `Combined probability of an inaccurate / hallucinated next token at T = ${temperature.toFixed(
                2
              )}: ${(hallucinationRisk * 100).toFixed(1)}%`}
        </div>
      </div>
    </div>
  );
};
