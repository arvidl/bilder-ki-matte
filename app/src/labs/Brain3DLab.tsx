import React, { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import type { ActiveImageContext, BrainWebData, Lang, Level } from "../types";

interface Brain3DLabProps {
  lang: Lang;
  level: Level;
  onImageContext: (ctx: ActiveImageContext) => void;
}

function drawSliceWithFilter(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  getVal: (r: number, c: number) => number,
  contrast: number,
  brightness: number,
  sobelMode: boolean,
  crossRow: number,
  crossCol: number
) {
  canvas.width = width * 2;
  canvas.height = height * 2;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const off = document.createElement("canvas");
  off.width = width;
  off.height = height;
  const octx = off.getContext("2d");
  if (!octx) return;

  const img = octx.createImageData(width, height);
  const px = img.data;

  const raw = new Float32Array(width * height);
  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      raw[r * width + c] = getVal(r, c);
    }
  }

  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      let v = 0;
      if (sobelMode && r > 0 && r < height - 1 && c > 0 && c < width - 1) {
        const tl = raw[(r - 1) * width + (c - 1)];
        const tc = raw[(r - 1) * width + c];
        const tr = raw[(r - 1) * width + (c + 1)];
        const ml = raw[r * width + (c - 1)];
        const mr = raw[r * width + (c + 1)];
        const bl = raw[(r + 1) * width + (c - 1)];
        const bc = raw[(r + 1) * width + c];
        const br = raw[(r + 1) * width + (c + 1)];
        const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
        const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
        v = Math.min(255, Math.round(Math.hypot(gx, gy) * 0.45 * contrast));
      } else {
        v = Math.max(0, Math.min(255, Math.round(raw[r * width + c] * contrast + brightness)));
      }
      const p = (r * width + c) * 4;
      if (sobelMode) {
        // Scientific teal-amber edge glow
        px[p] = Math.min(255, Math.round(v * 0.35));
        px[p + 1] = Math.min(255, Math.round(v * 0.95));
        px[p + 2] = Math.min(255, Math.round(v * 1.05));
      } else {
        px[p] = v;
        px[p + 1] = v;
        px[p + 2] = v;
      }
      px[p + 3] = 255;
    }
  }

  octx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(off, 0, 0, canvas.width, canvas.height);

  // Crosshair
  ctx.save();
  ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
  ctx.lineWidth = 1.25;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(crossCol * 2, 0);
  ctx.lineTo(crossCol * 2, canvas.height);
  ctx.moveTo(0, crossRow * 2);
  ctx.lineTo(canvas.width, crossRow * 2);
  ctx.stroke();
  ctx.restore();
}

export const Brain3DLab: React.FC<Brain3DLabProps> = ({
  lang,
  onImageContext,
}) => {
  const [meta, setMeta] = useState<BrainWebData | null>(null);
  const [vol, setVol] = useState<Uint8Array | null>(null);
  const [coords, setCoords] = useState<{ z: number; y: number; x: number }>({
    z: 48,
    y: 57,
    x: 48,
  });
  const [contrast, setContrast] = useState<number>(1.05);
  const [brightness, setBrightness] = useState<number>(0);
  const [sobelMode, setSobelMode] = useState<boolean>(false);

  const axialRef = useRef<HTMLCanvasElement | null>(null);
  const coronalRef = useRef<HTMLCanvasElement | null>(null);
  const sagittalRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch("data/brain_web.json")
      .then((r) => r.json())
      .then(async (json: BrainWebData) => {
        const buf = await fetch(json.binPath).then((r) => r.arrayBuffer());
        if (!active) return;
        setMeta(json);
        setVol(new Uint8Array(buf));
        setCoords({
          z: json.defaultSlice[0],
          y: json.defaultSlice[1],
          x: json.defaultSlice[2],
        });
      })
      .catch(console.error);
    return () => {
      active = false;
    };
  }, []);

  // Render all 3 orthogonal views
  useEffect(() => {
    if (!meta || !vol) return;
    const [Z, Y, X] = meta.shape;
    const at = (z: number, y: number, x: number) => vol[(z * Y + y) * X + x];

    if (axialRef.current) {
      drawSliceWithFilter(
        axialRef.current,
        X,
        Y,
        (r, c) => at(coords.z, r, c),
        contrast,
        brightness,
        sobelMode,
        coords.y,
        coords.x
      );
    }
    if (coronalRef.current) {
      drawSliceWithFilter(
        coronalRef.current,
        X,
        Z,
        (r, c) => at(r, coords.y, c),
        contrast,
        brightness,
        sobelMode,
        coords.z,
        coords.x
      );
    }
    if (sagittalRef.current) {
      // Sagittal: row=z (superior up), col=Y-1-y (nose pointing right!)
      drawSliceWithFilter(
        sagittalRef.current,
        Y,
        Z,
        (r, c) => at(r, Y - 1 - c, coords.x),
        contrast,
        brightness,
        sobelMode,
        coords.z,
        Y - 1 - coords.y
      );
    }
  }, [meta, vol, coords, contrast, brightness, sobelMode]);

  // Tissue histogram on active axial slice
  const histStats = useMemo(() => {
    if (!meta || !vol) return null;
    const [, Y, X] = meta.shape;
    const bins = new Array<number>(32).fill(0);
    let sum = 0;
    let count = 0;
    for (let y = 0; y < Y; y++) {
      for (let x = 0; x < X; x++) {
        const v = vol[(coords.z * Y + y) * X + x];
        if (v > 18) {
          bins[Math.min(31, Math.floor(v / 8))]++;
          sum += v;
          count++;
        }
      }
    }
    const curVal = vol[(coords.z * Y + coords.y) * X + coords.x];
    return {
      bins,
      maxBin: Math.max(1, ...bins),
      mean: count > 0 ? sum / count : 0,
      curVal,
    };
  }, [meta, vol, coords]);

  useEffect(() => {
    if (!meta || !histStats) return;
    const [Z, Y, X] = meta.shape;
    const mmX = ((coords.x - X / 2) * meta.voxelMm[2]).toFixed(0);
    const mmY = ((Y / 2 - coords.y) * meta.voxelMm[1]).toFixed(0);
    const mmZ = ((Z / 2 - coords.z) * meta.voxelMm[0]).toFixed(0);
    onImageContext({
      labId: "brain",
      captionNb: `3D Hjerne-MR (MNI152) · Koordinat (${mmX}, ${mmY}, ${mmZ}) mm · ${
        sobelMode ? "Sobel kantgradient ||∇I||" : "T1 gråtone"
      }`,
      captionEn: `3D Brain MRI (MNI152) · Coordinate (${mmX}, ${mmY}, ${mmZ}) mm · ${
        sobelMode ? "Sobel edge gradient ||∇I||" : "T1 grayscale"
      }`,
      statsSummary: `I(x,y,z) = ${histStats.curVal} / 255`,
      getSnapshotDataUrl: () => axialRef.current?.toDataURL("image/png") ?? null,
    });
  }, [meta, coords, sobelMode, histStats, onImageContext]);

  if (!meta || !vol || !histStats) {
    return (
      <div className="lab-loading">
        {lang === "nb" ? "Laster 3D Hjerne-MR (MNI152)..." : "Loading 3D Brain MRI (MNI152)..."}
      </div>
    );
  }

  const [Z, Y, X] = meta.shape;
  const mmX = Math.round((coords.x - X / 2) * meta.voxelMm[2]);
  const mmY = Math.round((Y / 2 - coords.y) * meta.voxelMm[1]);
  const mmZ = Math.round((Z / 2 - coords.z) * meta.voxelMm[0]);

  const onAxialClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(X - 1, Math.floor(((e.clientX - rect.left) / rect.width) * X)));
    const y = Math.max(0, Math.min(Y - 1, Math.floor(((e.clientY - rect.top) / rect.height) * Y)));
    setCoords((c) => ({ ...c, x, y }));
  };

  const onCoronalClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(X - 1, Math.floor(((e.clientX - rect.left) / rect.width) * X)));
    const z = Math.max(0, Math.min(Z - 1, Math.floor(((e.clientY - rect.top) / rect.height) * Z)));
    setCoords((c) => ({ ...c, x, z }));
  };

  const onSagittalClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const col = Math.max(0, Math.min(Y - 1, Math.floor(((e.clientX - rect.left) / rect.width) * Y)));
    const z = Math.max(0, Math.min(Z - 1, Math.floor(((e.clientY - rect.top) / rect.height) * Z)));
    setCoords((c) => ({ ...c, y: Y - 1 - col, z }));
  };

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <span className="lab-kicker">
            {lang === "nb" ? "LAB 3 · 3D HJERNE-MR (MNI ICBM152)" : "LAB 3 · 3D BRAIN MRI (MNI ICBM152)"}
          </span>
          <h2>
            {lang === "nb"
              ? "Tre ortogonale snittplan i 3D-rommet (x, y, z)"
              : "Three Orthogonal Slicing Planes in 3D Space (x, y, z)"}
          </h2>
          <p>
            {lang === "nb"
              ? "Klikk i hvilket som helst snitt for å flytte 3D-siktet samtidig i alle tre plan. Slå på Sobel-gradienten for å se partielle deriverte finne hjernebarkens kanter!"
              : "Click inside any plane to move the 3D crosshair across all three views simultaneously. Toggle the Sobel gradient to watch partial derivatives trace cortical edges!"}
          </p>
        </div>
      </div>

      <div className="controls-bar">
        <div className="slider-row">
          <label className="slider-control">
            <span>
              {lang === "nb" ? "Aksial" : "Axial"} <code>z = {coords.z}</code>
            </span>
            <input
              type="range"
              min={0}
              max={Z - 1}
              value={coords.z}
              onChange={(e) => setCoords((c) => ({ ...c, z: parseInt(e.target.value, 10) }))}
            />
          </label>
          <label className="slider-control">
            <span>
              {lang === "nb" ? "Koronal" : "Coronal"} <code>y = {coords.y}</code>
            </span>
            <input
              type="range"
              min={0}
              max={Y - 1}
              value={coords.y}
              onChange={(e) => setCoords((c) => ({ ...c, y: parseInt(e.target.value, 10) }))}
            />
          </label>
          <label className="slider-control">
            <span>
              {lang === "nb" ? "Sagittal" : "Sagittal"} <code>x = {coords.x}</code>
            </span>
            <input
              type="range"
              min={0}
              max={X - 1}
              value={coords.x}
              onChange={(e) => setCoords((c) => ({ ...c, x: parseInt(e.target.value, 10) }))}
            />
          </label>
        </div>

        <div className="slider-row">
          <label className="slider-control">
            <span>
              {lang === "nb" ? "Kontrast" : "Contrast"} <code>{contrast.toFixed(2)}</code>
            </span>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.05}
              value={contrast}
              onChange={(e) => setContrast(parseFloat(e.target.value))}
            />
          </label>
          <label className="toggle-pill toggle-pill-accent">
            <input
              type="checkbox"
              checked={sobelMode}
              onChange={(e) => setSobelMode(e.target.checked)}
            />
            <Sparkles size={14} />
            <span>
              {lang === "nb" ? "Kantfilter: Sobel-gradient ||∇I||" : "Edge Filter: Sobel Gradient ||∇I||"}
            </span>
          </label>
          <button
            className="ghost-btn"
            onClick={() => {
              setCoords({ z: meta.defaultSlice[0], y: meta.defaultSlice[1], x: meta.defaultSlice[2] });
              setContrast(1.05);
              setBrightness(0);
              setSobelMode(false);
            }}
          >
            <RotateCcw size={14} />
            <span>{lang === "nb" ? "Midtstill" : "Center"}</span>
          </button>
        </div>
      </div>

      {/* Live 3D Coordinate & Voxel Readout */}
      <div className="metrics-strip">
        <div className="stat-box">
          <div className="stat-label">{lang === "nb" ? "Voksel-indeks (x, y, z)" : "Voxel index (x, y, z)"}</div>
          <div className="stat-value">
            ({coords.x}, {coords.y}, {coords.z})
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-label">{lang === "nb" ? "Fysisk MNI-posisjon" : "Physical MNI position"}</div>
          <div className="stat-value">
            ({mmX}, {mmY}, {mmZ}) mm
          </div>
        </div>
        <div className="stat-box stat-highlight">
          <div className="stat-label">{lang === "nb" ? "Intensitet I(x, y, z)" : "Intensity I(x, y, z)"}</div>
          <div className="stat-value">
            {histStats.curVal} / 255
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-label">{lang === "nb" ? "Volumstørrelse" : "Volume size"}</div>
          <div className="stat-value">
            {X}×{Y}×{Z} ({((X * Y * Z) / 1e6).toFixed(2)}M)
          </div>
        </div>
      </div>

      {/* 3-Plane Orthogonal Viewer */}
      <div className="ortho-grid">
        <div className="viewport-frame ortho-card">
          <div className="ortho-label">
            <span>{lang === "nb" ? "Aksialt (ovenfra)" : "Axial (top-down)"}</span>
            <code>z = {coords.z}</code>
          </div>
          <canvas ref={axialRef} className="interactive-canvas" onClick={onAxialClick} />
        </div>
        <div className="viewport-frame ortho-card">
          <div className="ortho-label">
            <span>{lang === "nb" ? "Koronalt (forfra)" : "Coronal (front)"}</span>
            <code>y = {coords.y}</code>
          </div>
          <canvas ref={coronalRef} className="interactive-canvas" onClick={onCoronalClick} />
        </div>
        <div className="viewport-frame ortho-card">
          <div className="ortho-label">
            <span>{lang === "nb" ? "Sagittalt (fra siden)" : "Sagittal (side)"}</span>
            <code>x = {coords.x}</code>
          </div>
          <canvas ref={sagittalRef} className="interactive-canvas" onClick={onSagittalClick} />
        </div>
      </div>

      {/* Tissue Intensity Distribution */}
      <div className="inspector-card">
        <div className="matrix-label">
          {lang === "nb"
            ? "Intensitetshistogram i valgt aksialt snitt — merk toppene for væske (CSF), grå substans og hvit substans:"
            : "Intensity histogram on active axial slice — spot the tissue peaks for CSF, gray matter, and white matter:"}
        </div>
        <div className="hist-bars hist-tall">
          {histStats.bins.map((count, idx) => {
            const pct = (count / histStats.maxBin) * 100;
            const binStart = idx * 8;
            const isCur = histStats.curVal >= binStart && histStats.curVal < binStart + 8;
            return (
              <div
                key={idx}
                className={`hist-bar ${isCur ? "hist-bar-cyan" : ""}`}
                style={{ height: `${Math.max(2, pct)}%` }}
                title={`${binStart}–${binStart + 7}: ${count} voksler`}
              />
            );
          })}
        </div>
        <div className="hist-axis">
          <span>0 ({lang === "nb" ? "Bakgrunn / CSF" : "Background / CSF"})</span>
          <span>120–170 ({lang === "nb" ? "Grå substans" : "Gray matter"})</span>
          <span>185–240 ({lang === "nb" ? "Hvit substans" : "White matter"})</span>
        </div>
        <div className="source-footnote">{meta.source}</div>
      </div>
    </div>
  );
};
