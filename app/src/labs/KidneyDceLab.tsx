import React, { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, Activity } from "lucide-react";
import type { ActiveImageContext, KidneyWebData, Lang, Level } from "../types";

interface KidneyDceLabProps {
  lang: Lang;
  level: Level;
  onImageContext: (ctx: ActiveImageContext) => void;
}

type DisplayMode = "gray" | "perfusion" | "kmeans";
type ChartMode = "delta" | "derivative" | "patlak";

const CLUSTER_COLORS: Array<[number, number, number]> = [
  [15, 23, 42], // 0: air/background
  [71, 85, 105], // 1: low-enhancement tissue
  [14, 165, 233], // 2: slow/moderate (medulla/liver)
  [245, 158, 11], // 3: high enhancement (renal parenchyma)
  [239, 68, 68], // 4: peak cortical / vascular perfusion
];

function infernoColor(norm: number): [number, number, number] {
  const x = Math.max(0, Math.min(1, norm));
  const r = Math.round(Math.min(255, Math.max(0, 255 * Math.pow(x, 0.72))));
  const g = Math.round(Math.min(255, Math.max(0, 255 * Math.pow(x, 1.85))));
  const b = Math.round(Math.min(255, Math.max(0, 220 * Math.sin(Math.PI * Math.pow(x, 0.85)) * (1 - 0.55 * x))));
  return [r, g, b];
}

export const KidneyDceLab: React.FC<KidneyDceLabProps> = ({
  lang,
  onImageContext,
}) => {
  const [meta, setMeta] = useState<KidneyWebData | null>(null);
  const [frames, setFrames] = useState<Uint8Array | null>(null);
  const [timeIdx, setTimeIdx] = useState<number>(5);
  const [playing, setPlaying] = useState<boolean>(false);
  const [displayMode, setDisplayMode] = useState<DisplayMode>("gray");
  const [chartMode, setChartMode] = useState<ChartMode>("delta");
  const [customPoint, setCustomPoint] = useState<{ x: number; y: number } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch("data/kidney_dce_web.json")
      .then((r) => r.json())
      .then(async (json: KidneyWebData) => {
        const buf = await fetch(json.binPath).then((r) => r.arrayBuffer());
        if (!active) return;
        setMeta(json);
        setFrames(new Uint8Array(buf));
      })
      .catch(console.error);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!playing || !meta) return;
    const id = window.setInterval(() => {
      setTimeIdx((t) => (t + 1) % meta.shape[0]);
    }, 340);
    return () => window.clearInterval(id);
  }, [playing, meta]);

  // Compute real ROI time courses, derivatives, AUCs, and Patlak regression
  const curves = useMemo(() => {
    if (!meta || !frames) return null;
    const [T, H, W] = meta.shape;
    const dt = meta.dtSeconds;

    const sampleDisk = (cx: number, cy: number, radius: number): number[] => {
      const vals: number[] = [];
      for (let t = 0; t < T; t++) {
        let sum = 0;
        let cnt = 0;
        const base = t * H * W;
        for (let dy = -radius; dy <= radius; dy++) {
          for (let dx = -radius; dx <= radius; dx++) {
            if (dx * dx + dy * dy <= radius * radius) {
              const x = Math.max(0, Math.min(W - 1, cx + dx));
              const y = Math.max(0, Math.min(H - 1, cy + dy));
              sum += frames[base + y * W + x];
              cnt++;
            }
          }
        }
        vals.push(cnt > 0 ? sum / cnt : 0);
      }
      return vals;
    };

    const series = meta.rois.map((roi) => {
      const raw = sampleDisk(roi.x, roi.y, roi.radius);
      const baseline = (raw[0] + raw[1]) / 2;
      const delta = raw.map((v) => Math.max(0, v - baseline));
      // Central numerical derivative dS/dt
      const deriv = raw.map((_, i) => {
        if (i === 0) return (raw[1] - raw[0]) / dt;
        if (i === T - 1) return (raw[T - 1] - raw[T - 2]) / dt;
        return (raw[i + 1] - raw[i - 1]) / (2 * dt);
      });
      // Trapezoidal AUC integral ∫ΔS(t)dt
      let auc = 0;
      for (let i = 0; i < T - 1; i++) {
        auc += ((delta[i] + delta[i + 1]) / 2) * dt;
      }
      const peakVal = Math.max(...delta);
      const peakIdx = delta.indexOf(peakVal);
      return {
        ...roi,
        raw,
        delta,
        deriv,
        auc,
        peakVal,
        peakTimeSec: meta.timePointsSec[peakIdx],
      };
    });

    let customSeries: {
      id: string;
      nameNb: string;
      nameEn: string;
      color: string;
      delta: number[];
      deriv: number[];
      auc: number;
    } | null = null;
    if (customPoint) {
      const raw = sampleDisk(customPoint.x, customPoint.y, 1);
      const baseline = (raw[0] + raw[1]) / 2;
      const delta = raw.map((v) => Math.max(0, v - baseline));
      const deriv = raw.map((_, i) => {
        if (i === 0) return (raw[1] - raw[0]) / dt;
        if (i === T - 1) return (raw[T - 1] - raw[T - 2]) / dt;
        return (raw[i + 1] - raw[i - 1]) / (2 * dt);
      });
      let auc = 0;
      for (let i = 0; i < T - 1; i++) auc += ((delta[i] + delta[i + 1]) / 2) * dt;
      customSeries = {
        id: "custom",
        nameNb: `Eget punkt (${customPoint.x}, ${customPoint.y})`,
        nameEn: `Custom probe (${customPoint.x}, ${customPoint.y})`,
        color: "#e879f9",
        delta,
        deriv,
        auc,
      };
    }

    // Patlak graphical analysis: C_cortex(t)/C_aorta(t) vs (∫_0^t C_aorta dτ) / C_aorta(t)
    const aorta = series.find((s) => s.id === "aorta")!;
    const cortex = series.find((s) => s.id === "cortex")!;
    const cumAif: number[] = [0];
    for (let i = 1; i < T; i++) {
      cumAif.push(cumAif[i - 1] + ((aorta.delta[i - 1] + aorta.delta[i]) / 2) * dt);
    }
    const patlakPts: Array<{ tIdx: number; theta: number; ratio: number }> = [];
    for (let i = 3; i < Math.min(13, T); i++) {
      const ca = aorta.delta[i];
      if (ca > 10) {
        patlakPts.push({
          tIdx: i,
          theta: cumAif[i] / ca,
          ratio: cortex.delta[i] / ca,
        });
      }
    }
    // Simple OLS linear fit y = vp + Ki * theta
    let slopeKi = 0;
    let interceptVp = 0;
    if (patlakPts.length >= 2) {
      const meanX = patlakPts.reduce((s, p) => s + p.theta, 0) / patlakPts.length;
      const meanY = patlakPts.reduce((s, p) => s + p.ratio, 0) / patlakPts.length;
      const num = patlakPts.reduce((s, p) => s + (p.theta - meanX) * (p.ratio - meanY), 0);
      const den = patlakPts.reduce((s, p) => s + (p.theta - meanX) ** 2, 0);
      slopeKi = den > 1e-6 ? num / den : 0;
      interceptVp = meanY - slopeKi * meanX;
    }

    return { series, customSeries, patlakPts, slopeKi, interceptVp };
  }, [meta, frames, customPoint]);

  // Draw current DCE-MRI frame + ROI overlays
  useEffect(() => {
    if (!meta || !frames || !canvasRef.current) return;
    const [, H, W] = meta.shape;
    const canvas = canvasRef.current;
    canvas.width = W * 3;
    canvas.height = H * 3;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d");
    if (!octx) return;
    const img = octx.createImageData(W, H);
    const px = img.data;

    const tOffset = timeIdx * H * W;
    for (let i = 0; i < H * W; i++) {
      const v = frames[tOffset + i];
      const baseV = frames[i];
      let r = v;
      let g = v;
      let b = v;

      if (displayMode === "perfusion") {
        const enh = Math.max(0, v - baseV);
        const [cr, cg, cb] = infernoColor(enh / 110);
        const alpha = Math.min(0.75, enh / 85);
        r = Math.round(v * (1 - alpha) + cr * alpha);
        g = Math.round(v * (1 - alpha) + cg * alpha);
        b = Math.round(v * (1 - alpha) + cb * alpha);
      } else if (displayMode === "kmeans") {
        const cl = meta.clusterMap[i] ?? 0;
        const [cr, cg, cb] = CLUSTER_COLORS[cl] ?? [100, 100, 100];
        const alpha = cl === 0 ? 0.35 : 0.62;
        r = Math.round(v * (1 - alpha) + cr * alpha);
        g = Math.round(v * (1 - alpha) + cg * alpha);
        b = Math.round(v * (1 - alpha) + cb * alpha);
      }

      const p = i * 4;
      px[p] = r;
      px[p + 1] = g;
      px[p + 2] = b;
      px[p + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, canvas.width, canvas.height);

    // Draw ROI circles
    for (const roi of meta.rois) {
      ctx.save();
      ctx.strokeStyle = roi.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(roi.x * 3, roi.y * 3, Math.max(5, roi.radius * 3.5), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = roi.color;
      ctx.font = "bold 11px ui-sans-serif, system-ui";
      ctx.fillText(roi.id.toUpperCase(), roi.x * 3 + 8, roi.y * 3 + 4);
      ctx.restore();
    }

    if (customPoint) {
      ctx.save();
      ctx.strokeStyle = "#e879f9";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(customPoint.x * 3, customPoint.y * 3, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }, [meta, frames, timeIdx, displayMode, customPoint]);

  useEffect(() => {
    if (!meta || !curves) return;
    const cortex = curves.series.find((s) => s.id === "cortex")!;
    onImageContext({
      labId: "kidney",
      captionNb: `4D DCE-MRI Nyre · t = ${meta.timePointsSec[timeIdx].toFixed(1)} s (${timeIdx + 1}/${
        meta.shape[0]
      }) · Visning: ${displayMode}`,
      captionEn: `4D Renal DCE-MRI · t = ${meta.timePointsSec[timeIdx].toFixed(1)} s (${timeIdx + 1}/${
        meta.shape[0]
      }) · View: ${displayMode}`,
      statsSummary: `Cortex AUC=${cortex.auc.toFixed(0)}, Patlak Ki=${curves.slopeKi.toFixed(3)} s⁻¹`,
      getSnapshotDataUrl: () => canvasRef.current?.toDataURL("image/png") ?? null,
    });
  }, [meta, curves, timeIdx, displayMode, onImageContext]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!meta || !canvasRef.current) return;
    const [, H, W] = meta.shape;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(1, Math.min(W - 2, Math.floor(((e.clientX - rect.left) / rect.width) * W)));
    const y = Math.max(1, Math.min(H - 2, Math.floor(((e.clientY - rect.top) / rect.height) * H)));
    setCustomPoint({ x, y });
  };

  if (!meta || !frames || !curves) {
    return (
      <div className="lab-loading">
        {lang === "nb" ? "Laster 4D DCE-MRI Nyre..." : "Loading 4D Renal DCE-MRI..."}
      </div>
    );
  }

  // Render SVG mathematical chart
  const svgW = 460;
  const svgH = 235;
  const padL = 42;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const allSeries = curves.customSeries
    ? [...curves.series, curves.customSeries]
    : curves.series;

  const tMax = meta.timePointsSec[meta.timePointsSec.length - 1];
  const curT = meta.timePointsSec[timeIdx];

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <span className="lab-kicker">
            {lang === "nb" ? "LAB 4 · 4D DCE-MRI NYRE (BMED360, UiB)" : "LAB 4 · 4D RENAL DCE-MRI (BMED360, UiB)"}
          </span>
          <h2>
            {lang === "nb"
              ? "Bilder i rom og tid: Blodstrøm, derivasjon, integral & Patlak"
              : "Imaging in Space & Time: Perfusion, Calculus & Patlak Modeling"}
          </h2>
          <p>
            {lang === "nb"
              ? "Trykk «Spill av» for å følge kontrastbølgen gjennom aorta, nyrebark og nyremarg — eller klikk et eget punkt i bildet for å lese av tidskurven i sanntid!"
              : "Press 'Play' to follow the contrast bolus through aorta, renal cortex, and medulla — or click anywhere on the MRI to probe a custom pixel time curve!"}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-bar">
        <div className="slider-row">
          <button className="primary-mini-btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={14} /> : <Play size={14} />}
            <span>{playing ? (lang === "nb" ? "Pause" : "Pause") : (lang === "nb" ? "Spill av bolus" : "Play bolus")}</span>
          </button>

          <label className="slider-control">
            <span>
              {lang === "nb" ? "Tid" : "Time"} <code>t = {curT.toFixed(1)} s</code> ({timeIdx + 1}/{meta.shape[0]})
            </span>
            <input
              type="range"
              min={0}
              max={meta.shape[0] - 1}
              value={timeIdx}
              onChange={(e) => {
                setPlaying(false);
                setTimeIdx(parseInt(e.target.value, 10));
              }}
            />
          </label>
        </div>

        <div className="slider-row">
          <div className="segmented-group">
            {(
              [
                ["gray", lang === "nb" ? "MR Gråtone" : "MRI Grayscale"],
                ["perfusion", lang === "nb" ? "Kontrast-kart (ΔS)" : "Enhancement (ΔS)"],
                ["kmeans", lang === "nb" ? "K-means i ℝ²⁰" : "K-means in ℝ²⁰"],
              ] as Array<[DisplayMode, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                className={`seg-btn ${displayMode === id ? "seg-btn-active" : ""}`}
                onClick={() => setDisplayMode(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="segmented-group">
            {(
              [
                ["delta", lang === "nb" ? "Opptak ΔS(t) & AUC" : "Uptake ΔS(t) & AUC"],
                ["derivative", lang === "nb" ? "Derivert dS/dt" : "Derivative dS/dt"],
                ["patlak", lang === "nb" ? "Patlak-modell" : "Patlak Model"],
              ] as Array<[ChartMode, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                className={`seg-btn ${chartMode === id ? "seg-btn-active" : ""}`}
                onClick={() => setChartMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main viewport + live mathematical curve panel */}
      <div className="lab-two-col">
        <div className="viewport-frame">
          <canvas
            ref={canvasRef}
            className="interactive-canvas square-canvas"
            onClick={handleCanvasClick}
          />
          <div className="viewport-caption">
            <span>
              {lang === "nb"
                ? "Klikk hvor som helst på bildet for å måle et nytt punkt (lilla kurve)"
                : "Click anywhere on the scan to probe a custom pixel (magenta curve)"}
            </span>
          </div>
        </div>

        <div className="inspector-card">
          <div className="inspector-head">
            <Activity size={16} />
            <span>
              {chartMode === "delta"
                ? lang === "nb"
                  ? "Kontrastopptak ΔS(t) over tid"
                  : "Contrast Enhancement ΔS(t) Over Time"
                : chartMode === "derivative"
                ? lang === "nb"
                  ? "Numerisk derivert dS/dt (opptakshastighet)"
                  : "Numerical Derivative dS/dt (Uptake Rate)"
                : lang === "nb"
                ? "Patlak-linearisering: Nyrebark vs. Aorta (GFR-indikator)"
                : "Patlak Linearization: Cortex vs. Aorta (GFR Indicator)"}
            </span>
          </div>

          {chartMode !== "patlak" ? (
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="chart-svg">
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                const y = padT + plotH * (1 - f);
                return (
                  <line
                    key={f}
                    x1={padL}
                    x2={svgW - padR}
                    y1={y}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray="3 3"
                  />
                );
              })}

              {(() => {
                const values = allSeries.flatMap((s) =>
                  chartMode === "delta" ? s.delta : s.deriv
                );
                const minY = chartMode === "delta" ? 0 : Math.min(-5, ...values);
                const maxY = Math.max(10, ...values);
                const toX = (t: number) => padL + (t / tMax) * plotW;
                const toY = (v: number) =>
                  padT + plotH - ((v - minY) / (maxY - minY)) * plotH;

                const zeroY = toY(0);

                return (
                  <>
                    {/* Zero axis */}
                    <line
                      x1={padL}
                      x2={svgW - padR}
                      y1={zeroY}
                      y2={zeroY}
                      stroke="#94a3b8"
                      strokeWidth={1.2}
                    />
                    {/* Active time marker */}
                    <line
                      x1={toX(curT)}
                      x2={toX(curT)}
                      y1={padT}
                      y2={svgH - padB}
                      stroke="#0f172a"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                    />
                    {/* Shaded AUC under cortex curve in delta mode */}
                    {chartMode === "delta" && (() => {
                      const cortex = curves.series.find((s) => s.id === "cortex")!;
                      const pts = cortex.delta
                        .map((v, i) => `${toX(meta.timePointsSec[i])},${toY(v)}`)
                        .join(" ");
                      return (
                        <polygon
                          points={`${toX(0)},${zeroY} ${pts} ${toX(tMax)},${zeroY}`}
                          fill="rgba(245, 158, 11, 0.14)"
                        />
                      );
                    })()}

                    {/* Curves */}
                    {allSeries.map((s) => {
                      const arr = chartMode === "delta" ? s.delta : s.deriv;
                      const d = arr
                        .map(
                          (v, i) =>
                            `${i === 0 ? "M" : "L"}${toX(meta.timePointsSec[i]).toFixed(1)},${toY(
                              v
                            ).toFixed(1)}`
                        )
                        .join(" ");
                      return (
                        <g key={s.id}>
                          <path d={d} fill="none" stroke={s.color} strokeWidth={2.3} />
                          <circle
                            cx={toX(curT)}
                            cy={toY(arr[timeIdx])}
                            r={4}
                            fill={s.color}
                            stroke="#fff"
                            strokeWidth={1.5}
                          />
                        </g>
                      );
                    })}

                    {/* Axis ticks */}
                    <text x={padL - 6} y={padT + 8} textAnchor="end" className="svg-tick">
                      {maxY.toFixed(0)}
                    </text>
                    <text x={padL - 6} y={zeroY + 4} textAnchor="end" className="svg-tick">
                      0
                    </text>
                    <text x={padL} y={svgH - 8} className="svg-tick">
                      0 s
                    </text>
                    <text x={padL + plotW / 2} y={svgH - 8} textAnchor="middle" className="svg-tick">
                      {(tMax / 2).toFixed(0)} s
                    </text>
                    <text x={svgW - padR} y={svgH - 8} textAnchor="end" className="svg-tick">
                      {tMax.toFixed(0)} s
                    </text>
                  </>
                );
              })()}
            </svg>
          ) : (
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="chart-svg">
              {(() => {
                const pts = curves.patlakPts;
                const maxX = Math.max(10, ...pts.map((p) => p.theta)) * 1.08;
                const maxY = Math.max(1, ...pts.map((p) => p.ratio)) * 1.12;
                const toX = (x: number) => padL + (x / maxX) * plotW;
                const toY = (y: number) => padT + plotH - (y / maxY) * plotH;
                const y0 = curves.interceptVp;
                const y1 = curves.interceptVp + curves.slopeKi * maxX;
                return (
                  <>
                    <line x1={padL} x2={svgW - padR} y1={svgH - padB} y2={svgH - padB} stroke="#94a3b8" />
                    <line x1={padL} x2={padL} y1={padT} y2={svgH - padB} stroke="#94a3b8" />
                    {/* Fitted Patlak line */}
                    <line
                      x1={toX(0)}
                      y1={toY(Math.max(0, y0))}
                      x2={toX(maxX)}
                      y2={toY(Math.min(maxY, y1))}
                      stroke="#ea580c"
                      strokeWidth={2}
                      strokeDasharray="6 4"
                    />
                    {pts.map((p) => (
                      <circle
                        key={p.tIdx}
                        cx={toX(p.theta)}
                        cy={toY(p.ratio)}
                        r={p.tIdx === timeIdx ? 6 : 4}
                        fill={p.tIdx === timeIdx ? "#0f172a" : "#f59e0b"}
                        stroke="#fff"
                        strokeWidth={1.5}
                      />
                    ))}
                    <text x={padL + 8} y={padT + 14} className="svg-tick-bold">
                      {`y ≈ ${curves.interceptVp.toFixed(2)} + ${curves.slopeKi.toFixed(3)} · Θ(t)`}
                    </text>
                    <text x={svgW - padR} y={svgH - 8} textAnchor="end" className="svg-tick">
                      Θ(t) = ∫C_a / C_a [s]
                    </text>
                    <text x={padL - 5} y={padT + 8} textAnchor="end" className="svg-tick">
                      {maxY.toFixed(1)}
                    </text>
                  </>
                );
              })()}
            </svg>
          )}

          {/* Quantitative ROI Table */}
          <div className="roi-table">
            {allSeries.map((s) => (
              <div key={s.id} className="roi-row">
                <span className="roi-name">
                  <i className="leg-dot" style={{ background: s.color }} />
                  {lang === "nb" ? s.nameNb : s.nameEn}
                </span>
                <span className="roi-metric">
                  ΔS(t) = <strong>{s.delta[timeIdx].toFixed(0)}</strong>
                </span>
                <span className="roi-metric">
                  AUC = <strong>{s.auc.toFixed(0)}</strong>
                </span>
              </div>
            ))}
          </div>
          <div className="source-footnote">{meta.source}</div>
        </div>
      </div>
    </div>
  );
};
