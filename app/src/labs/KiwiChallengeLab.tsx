import React, { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, Grid3x3, Target } from "lucide-react";
import type { ActiveImageContext, KiwiWebData, Lang, Level } from "../types";

interface KiwiChallengeLabProps {
  lang: Lang;
  level: Level;
  onImageContext: (ctx: ActiveImageContext) => void;
}

export const KiwiChallengeLab: React.FC<KiwiChallengeLabProps> = ({
  lang,
  onImageContext,
}) => {
  const [meta, setMeta] = useState<KiwiWebData | null>(null);
  const [vol, setVol] = useState<Uint8Array | null>(null);
  const [sliceZ, setSliceZ] = useState<number>(32);
  const [playing, setPlaying] = useState<boolean>(false);

  // Interactive segmentation parameters
  const [showOverlay, setShowOverlay] = useState<boolean>(true);
  const [showGt, setShowGt] = useState<boolean>(true);
  const [useRingPrior, setUseRingPrior] = useState<boolean>(true);
  const [threshMin, setThreshMin] = useState<number>(20);
  const [threshMax, setThreshMax] = useState<number>(68);
  const [probe, setProbe] = useState<{ x: number; y: number }>({ x: 78, y: 48 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch("data/kiwi_web.json")
      .then((r) => r.json())
      .then(async (json: KiwiWebData) => {
        const buf = await fetch(json.binPath).then((r) => r.arrayBuffer());
        if (!active) return;
        setMeta(json);
        setVol(new Uint8Array(buf));
        setSliceZ(json.midSliceZ);
      })
      .catch(console.error);
    return () => {
      active = false;
    };
  }, []);

  // Flythrough animation
  useEffect(() => {
    if (!playing || !meta) return;
    const id = window.setInterval(() => {
      setSliceZ((prev) => (prev + 1) % meta.shape[0]);
    }, 110);
    return () => window.clearInterval(id);
  }, [playing, meta]);

  // Compute current slice stats, histogram, and GT ROI metrics
  const sliceStats = useMemo(() => {
    if (!meta || !vol) return null;
    const [, H, W] = meta.shape;
    const offset = sliceZ * H * W;
    const hist = new Array<number>(32).fill(0);
    let fruitPixels = 0;
    let segPixels = 0;
    let tp = 0;
    let fp = 0;
    let fn = 0;

    const cx = W / 2;
    const cy = H / 2;
    const isMid = sliceZ === meta.midSliceZ;
    const roi = meta.midSliceHighRes.roiBox;
    const gtMask = meta.midSliceHighRes.gtMask;

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = y * W + x;
        const v = vol[offset + idx];
        if (v > 18) {
          fruitPixels++;
          hist[Math.min(31, Math.floor(v / 8))]++;
        }
        const dist = Math.hypot(x - cx, y - cy);
        const insideFruit = dist < 50 && v > 10;
        const inSeedRing = !useRingPrior || (dist >= 16 && dist <= 39);
        const isSeedPred = insideFruit && inSeedRing && v >= threshMin && v <= threshMax;

        if (isSeedPred) segPixels++;

        if (
          isMid &&
          x >= roi.x0 &&
          x <= roi.x1 &&
          y >= roi.y0 &&
          y <= roi.y1
        ) {
          const isGt = gtMask[idx] > 0;
          if (isSeedPred && isGt) tp++;
          else if (isSeedPred && !isGt) fp++;
          else if (!isSeedPred && isGt) fn++;
        }
      }
    }

    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const dice = 2 * tp + fp + fn > 0 ? (2 * tp) / (2 * tp + fp + fn) : 0;
    const lesionLoadPct = fruitPixels > 0 ? (segPixels / fruitPixels) * 100 : 0;

    // Physical area per pixel in mm^2
    const pxAreaMm2 = meta.voxelMm[1] * meta.voxelMm[2];
    const seedAreaMm2 = segPixels * pxAreaMm2;
    const fruitAreaMm2 = fruitPixels * pxAreaMm2;

    return {
      hist,
      maxHist: Math.max(1, ...hist),
      fruitPixels,
      segPixels,
      seedAreaMm2,
      fruitAreaMm2,
      lesionLoadPct,
      isMid,
      tp,
      fp,
      fn,
      precision,
      recall,
      dice,
    };
  }, [meta, vol, sliceZ, threshMin, threshMax, useRingPrior]);

  // Draw axial MRI slice + overlays onto canvas
  useEffect(() => {
    if (!meta || !vol || !canvasRef.current) return;
    const [, H, W] = meta.shape;
    const canvas = canvasRef.current;
    canvas.width = W * 3;
    canvas.height = H * 3;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    offscreen.width = W;
    offscreen.height = H;
    const octx = offscreen.getContext("2d");
    if (!octx) return;
    const imgData = octx.createImageData(W, H);
    const px = imgData.data;

    const offset = sliceZ * H * W;
    const cx = W / 2;
    const cy = H / 2;
    const isMid = sliceZ === meta.midSliceZ;
    const gtMask = meta.midSliceHighRes.gtMask;

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = y * W + x;
        const v = vol[offset + idx];
        let r = v;
        let g = v;
        let b = v;

        const dist = Math.hypot(x - cx, y - cy);
        const insideFruit = dist < 50 && v > 10;
        const inSeedRing = !useRingPrior || (dist >= 16 && dist <= 39);
        const pred = showOverlay && insideFruit && inSeedRing && v >= threshMin && v <= threshMax;
        const gt = showGt && isMid && gtMask[idx] > 0;

        if (pred && gt) {
          // True positive: vivid emerald
          r = 16;
          g = 225;
          b = 140;
        } else if (gt) {
          // Ground truth missed: bright cyan
          r = 34;
          g = 211;
          b = 238;
        } else if (pred) {
          // Threshold candidate: warm amber-orange
          r = Math.min(255, Math.round(v * 0.4 + 215));
          g = Math.min(255, Math.round(v * 0.35 + 95));
          b = 25;
        }

        const p = idx * 4;
        px[p] = r;
        px[p + 1] = g;
        px[p + 2] = b;
        px[p + 3] = 255;
      }
    }
    octx.putImageData(imgData, 0, 0);

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(offscreen, 0, 0, canvas.width, canvas.height);

    // Draw spatial prior ring guides if enabled
    if (showOverlay && useRingPrior) {
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx * 3, cy * 3, 16 * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx * 3, cy * 3, 39 * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Draw GT ROI box on mid-slice
    if (showGt && isMid) {
      const roi = meta.midSliceHighRes.roiBox;
      ctx.save();
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 1.8;
      ctx.strokeRect(
        roi.x0 * 3,
        roi.y0 * 3,
        (roi.x1 - roi.x0) * 3,
        (roi.y1 - roi.y0) * 3
      );
      ctx.restore();
    }

    // Draw 7x7 probe box
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.strokeRect((probe.x - 3) * 3, (probe.y - 3) * 3, 7 * 3, 7 * 3);
  }, [meta, vol, sliceZ, showOverlay, showGt, useRingPrior, threshMin, threshMax, probe]);

  // Publish active context for Studio & AI chat
  useEffect(() => {
    if (!meta || !sliceStats) return;
    onImageContext({
      labId: "kiwi",
      captionNb: `7T 3D-MR Kiwifrukt · Snitt z=${sliceZ + 1}/${meta.shape[0]} · Terskel [${threshMin}, ${threshMax}]${
        useRingPrior ? " + ring-prior" : ""
      }`,
      captionEn: `7T 3D Kiwifruit MRI · Slice z=${sliceZ + 1}/${meta.shape[0]} · Threshold [${threshMin}, ${threshMax}]${
        useRingPrior ? " + ring prior" : ""
      }`,
      statsSummary: `Frøandel=${sliceStats.lesionLoadPct.toFixed(1)}%${
        sliceStats.isMid ? `, ROI Dice=${sliceStats.dice.toFixed(2)}` : ""
      }`,
      getSnapshotDataUrl: () => canvasRef.current?.toDataURL("image/png") ?? null,
    });
  }, [meta, sliceZ, threshMin, threshMax, useRingPrior, sliceStats, onImageContext]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!meta || !canvasRef.current) return;
    const [, H, W] = meta.shape;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(3, Math.min(W - 4, Math.floor(((e.clientX - rect.left) / rect.width) * W)));
    const y = Math.max(3, Math.min(H - 4, Math.floor(((e.clientY - rect.top) / rect.height) * H)));
    setProbe({ x, y });
  };

  if (!meta || !vol || !sliceStats) {
    return (
      <div className="lab-loading">
        {lang === "nb" ? "Laster 7T 3D Kiwi-MR..." : "Loading 7T 3D Kiwi MRI..."}
      </div>
    );
  }

  const [, H, W] = meta.shape;
  const offset = sliceZ * H * W;
  const patchVals: Array<{ v: number; isCenter: boolean; inThresh: boolean }> = [];
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      const px = probe.x + dx;
      const py = probe.y + dy;
      const v = vol[offset + py * W + px];
      patchVals.push({
        v,
        isCenter: dx === 0 && dy === 0,
        inThresh: v >= threshMin && v <= threshMax,
      });
    }
  }

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <span className="lab-kicker">
            {lang === "nb" ? "LAB 2 · KIWI-CHALLENGE (7T 3D-MR, UiB)" : "LAB 2 · KIWI CHALLENGE (7T 3D MRI, UiB)"}
          </span>
          <h2>
            {lang === "nb"
              ? "Telle frø inni en hel kiwi — uten å skjære den opp"
              : "Counting Seeds Inside an Intact Kiwifruit — Without Cutting It Open"}
          </h2>
          <p>
            {lang === "nb"
              ? "Ekte 7 Tesla T2-vektet MR-volum fra BMED365. Juster snitt, terskel og romlig ring-prior — og mål overlapp mot ekte manuell fasit (98 frø i 3D-ROI)!"
              : "Real 7 Tesla T2-weighted MRI volume from BMED365. Scrub slices, tune threshold & spatial ring prior, and evaluate live overlap against manual ground truth (98 seeds in 3D ROI)!"}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-bar">
        <div className="slider-row">
          <button
            className="primary-mini-btn"
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            <span>{playing ? (lang === "nb" ? "Pause" : "Pause") : (lang === "nb" ? "3D-flytur" : "3D Flythrough")}</span>
          </button>

          <label className="slider-control">
            <span>
              {lang === "nb" ? "Snitt" : "Slice"} <code>z = {sliceZ + 1}/{meta.shape[0]}</code>
            </span>
            <input
              type="range"
              min={0}
              max={meta.shape[0] - 1}
              value={sliceZ}
              onChange={(e) => {
                setPlaying(false);
                setSliceZ(parseInt(e.target.value, 10));
              }}
            />
          </label>

          <button
            className="preset-btn"
            onClick={() => {
              setPlaying(false);
              setSliceZ(meta.midSliceZ);
            }}
          >
            <Target size={14} />
            <span>{lang === "nb" ? "Hopp til fasit-snitt (z=33)" : "Jump to GT slice (z=33)"}</span>
          </button>
        </div>

        <div className="slider-row">
          <label className="slider-control">
            <span>
              {lang === "nb" ? "Frø-terskel min" : "Seed min"} <code>{threshMin}</code>
            </span>
            <input
              type="range"
              min={5}
              max={100}
              value={threshMin}
              onChange={(e) => setThreshMin(Math.min(parseInt(e.target.value, 10), threshMax - 5))}
            />
          </label>
          <label className="slider-control">
            <span>
              {lang === "nb" ? "Frø-terskel maks" : "Seed max"} <code>{threshMax}</code>
            </span>
            <input
              type="range"
              min={20}
              max={150}
              value={threshMax}
              onChange={(e) => setThreshMax(Math.max(parseInt(e.target.value, 10), threshMin + 5))}
            />
          </label>

          <label className="toggle-pill">
            <input
              type="checkbox"
              checked={showOverlay}
              onChange={(e) => setShowOverlay(e.target.checked)}
            />
            <span>{lang === "nb" ? "Vis terskel-segmentering" : "Show threshold mask"}</span>
          </label>
          <label className="toggle-pill">
            <input
              type="checkbox"
              checked={useRingPrior}
              onChange={(e) => setUseRingPrior(e.target.checked)}
            />
            <span>{lang === "nb" ? "Geometrisk ring-prior" : "Geometric ring prior"}</span>
          </label>
          <label className="toggle-pill">
            <input
              type="checkbox"
              checked={showGt}
              onChange={(e) => setShowGt(e.target.checked)}
            />
            <span>{lang === "nb" ? "Fasit-frø (GT ROI)" : "GT Seeds (ROI)"}</span>
          </label>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="metrics-strip">
        <div className="stat-box">
          <div className="stat-label">{lang === "nb" ? "Fruktareal (snitt)" : "Fruit area (slice)"}</div>
          <div className="stat-value">{sliceStats.fruitAreaMm2.toFixed(0)} mm²</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">{lang === "nb" ? "Estimert frøareal" : "Est. seed area"}</div>
          <div className="stat-value">{sliceStats.seedAreaMm2.toFixed(1)} mm²</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">{lang === "nb" ? "«Lesjonsbyrde» (andel)" : "'Lesion load' (ratio)"}</div>
          <div className="stat-value">{sliceStats.lesionLoadPct.toFixed(1)}%</div>
        </div>
        <div className="stat-box stat-highlight">
          <div className="stat-label">
            {sliceStats.isMid
              ? lang === "nb"
                ? "Fasit-ROI: Dice / Pres / Sens"
                : "GT ROI: Dice / Prec / Rec"
              : lang === "nb"
              ? "Fasit-ROI (gå til z=33)"
              : "GT ROI (go to z=33)"}
          </div>
          <div className="stat-value">
            {sliceStats.isMid
              ? `${sliceStats.dice.toFixed(2)} · ${(sliceStats.precision * 100).toFixed(0)}% · ${(
                  sliceStats.recall * 100
                ).toFixed(0)}%`
              : `${meta.midSliceHighRes.gtTotalSeedsInRoi} ${lang === "nb" ? "fasit-frø i 3D" : "GT seeds in 3D"}`}
          </div>
        </div>
      </div>

      {/* Main viewport + right inspector */}
      <div className="lab-two-col">
        <div className="viewport-frame">
          <canvas
            ref={canvasRef}
            className="interactive-canvas square-canvas"
            onClick={handleClick}
          />
          <div className="legend-row">
            <span><i className="leg-dot" style={{ background: "#10e18c" }} /> {lang === "nb" ? "Treff (TP)" : "Match (TP)"}</span>
            <span><i className="leg-dot" style={{ background: "#22d3ee" }} /> {lang === "nb" ? "Fasit-frø (FN)" : "GT seed (FN)"}</span>
            <span><i className="leg-dot" style={{ background: "#e5731a" }} /> {lang === "nb" ? "Terskel-kandidat" : "Threshold candidate"}</span>
            <span><i className="leg-dot" style={{ background: "#facc15" }} /> {lang === "nb" ? "7×7 tall-zoom" : "7×7 matrix zoom"}</span>
          </div>
        </div>

        <div className="inspector-card">
          <div className="inspector-head">
            <Grid3x3 size={16} />
            <span>
              {lang === "nb"
                ? `7×7 Tallmatrise @ (${probe.x}, ${probe.y})`
                : `7×7 Voxel Matrix @ (${probe.x}, ${probe.y})`}
            </span>
          </div>

          <div className="pixel-matrix-grid cols-7">
            {patchVals.map((c, i) => (
              <div
                key={i}
                className={`matrix-cell ${c.isCenter ? "matrix-cell-center" : ""} ${
                  c.inThresh ? "matrix-cell-hit" : ""
                }`}
                style={{
                  background: `rgb(${c.v},${c.v},${c.v})`,
                  color: c.v > 125 ? "#0f172a" : "#f8fafc",
                }}
              >
                {c.v}
              </div>
            ))}
          </div>

          {/* Intensity histogram */}
          <div className="hist-block">
            <div className="matrix-label">
              {lang === "nb"
                ? "Intensitetshistogram i kiwien (oransje = valgt terskel):"
                : "Fruit intensity histogram (amber = selected threshold):"}
            </div>
            <div className="hist-bars">
              {sliceStats.hist.map((count, b) => {
                const binCenter = b * 8 + 4;
                const active = binCenter >= threshMin && binCenter <= threshMax;
                const pct = (count / sliceStats.maxHist) * 100;
                return (
                  <div
                    key={b}
                    className={`hist-bar ${active ? "hist-bar-active" : ""}`}
                    style={{ height: `${Math.max(2, pct)}%` }}
                    title={`${b * 8}–${b * 8 + 7}: ${count} px`}
                  />
                );
              })}
            </div>
            <div className="hist-axis">
              <span>0 ({lang === "nb" ? "mørk: frø/kjerne" : "dark: seeds/core"})</span>
              <span>128</span>
              <span>255 ({lang === "nb" ? "lys: gel" : "bright: gel"})</span>
            </div>
          </div>

          {/* Real photo vs MRI card */}
          <div className="mini-photo-card">
            <img src={meta.photoPath} alt="Kiwifruit photo and MRI" />
            <div>
              <strong>{lang === "nb" ? "Foto vs. 7T MR (2005)" : "Photo vs. 7T MRI (2005)"}</strong>
              <p>{meta.acquisition}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
