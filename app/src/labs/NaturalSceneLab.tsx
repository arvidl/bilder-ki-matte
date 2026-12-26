import React, { useEffect, useRef, useState } from "react";
import { RotateCcw, Eye } from "lucide-react";
import type { ActiveImageContext, Lang, Level, NaturalWebData } from "../types";

interface NaturalSceneLabProps {
  lang: Lang;
  level: Level;
  onImageContext: (ctx: ActiveImageContext) => void;
}

type ChannelMode = "rgb" | "r" | "g" | "b" | "gray";

export const NaturalSceneLab: React.FC<NaturalSceneLabProps> = ({
  lang,
  onImageContext,
}) => {
  const [data, setData] = useState<NaturalWebData | null>(null);
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [channel, setChannel] = useState<ChannelMode>("rgb");
  const [contrastA, setContrastA] = useState<number>(1.0);
  const [brightB, setBrightB] = useState<number>(0);
  const [selectedCell, setSelectedCell] = useState<{ gx: number; gy: number }>({
    gx: 24,
    gy: 18,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    fetch("data/natural_web.json")
      .then((r) => r.json())
      .then((json: NaturalWebData) => {
        setData(json);
        const im = new Image();
        im.crossOrigin = "anonymous";
        im.onload = () => setImgEl(im);
        im.src = json.imagePath;
      })
      .catch(console.error);
  }, []);

  // Render processed image onto canvas
  useEffect(() => {
    if (!data || !imgEl || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = data.width;
    canvas.height = data.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.drawImage(imgEl, 0, 0, data.width, data.height);
    const imgData = ctx.getImageData(0, 0, data.width, data.height);
    const px = imgData.data;

    const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : Math.round(v));

    for (let i = 0; i < px.length; i += 4) {
      const r0 = px[i];
      const g0 = px[i + 1];
      const b0 = px[i + 2];
      const r = clamp(contrastA * r0 + brightB);
      const g = clamp(contrastA * g0 + brightB);
      const b = clamp(contrastA * b0 + brightB);

      if (channel === "rgb") {
        px[i] = r;
        px[i + 1] = g;
        px[i + 2] = b;
      } else if (channel === "r") {
        px[i] = r;
        px[i + 1] = 0;
        px[i + 2] = 0;
      } else if (channel === "g") {
        px[i] = 0;
        px[i + 1] = g;
        px[i + 2] = 0;
      } else if (channel === "b") {
        px[i] = 0;
        px[i + 1] = 0;
        px[i + 2] = b;
      } else {
        const y = clamp(0.299 * r + 0.587 * g + 0.114 * b);
        px[i] = y;
        px[i + 1] = y;
        px[i + 2] = y;
      }
    }
    ctx.putImageData(imgData, 0, 0);

    // Draw selection marker corresponding to grid cell
    const cellW = data.width / data.gridWidth;
    const cellH = data.height / data.gridHeight;
    const cx = (selectedCell.gx + 0.5) * cellW;
    const cy = (selectedCell.gy + 0.5) * cellH;
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - cellW * 2.5, cy - cellH * 2.5, cellW * 5, cellH * 5);
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#facc15";
    ctx.fill();
  }, [data, imgEl, channel, contrastA, brightB, selectedCell]);

  // Publish active context for Studio & AI chat
  useEffect(() => {
    if (!data) return;
    const idx = selectedCell.gy * data.gridWidth + selectedCell.gx;
    const r = data.gridR[idx];
    const g = data.gridG[idx];
    const b = data.gridB[idx];
    onImageContext({
      labId: "natural",
      captionNb: `Naturlig scene (Sebra, Ngorongoro) · Kanal: ${channel.toUpperCase()} · f(I) = ${contrastA.toFixed(1)}·I + ${brightB}`,
      captionEn: `Natural scene (Zebra, Ngorongoro) · Channel: ${channel.toUpperCase()} · f(I) = ${contrastA.toFixed(1)}·I + ${brightB}`,
      statsSummary: `RGB(${r}, ${g}, ${b}) @ (${selectedCell.gx}, ${selectedCell.gy})`,
      getSnapshotDataUrl: () => canvasRef.current?.toDataURL("image/png") ?? null,
    });
  }, [data, channel, contrastA, brightB, selectedCell, onImageContext]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!data || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    const gx = Math.max(2, Math.min(data.gridWidth - 3, Math.floor(rx * data.gridWidth)));
    const gy = Math.max(2, Math.min(data.gridHeight - 3, Math.floor(ry * data.gridHeight)));
    setSelectedCell({ gx, gy });
  };

  if (!data) {
    return (
      <div className="lab-loading">
        {lang === "nb" ? "Laster naturlig scene..." : "Loading natural scene..."}
      </div>
    );
  }

  const selIdx = selectedCell.gy * data.gridWidth + selectedCell.gx;
  const sr = data.gridR[selIdx];
  const sg = data.gridG[selIdx];
  const sb = data.gridB[selIdx];
  const sGray = Math.round(0.299 * sr + 0.587 * sg + 0.114 * sb);

  // Extract 5x5 numerical patch around selectedCell
  const patchRows: Array<Array<{ r: number; g: number; b: number; y: number; isCenter: boolean }>> = [];
  for (let dy = -2; dy <= 2; dy++) {
    const row = [];
    for (let dx = -2; dx <= 2; dx++) {
      const gx = Math.max(0, Math.min(data.gridWidth - 1, selectedCell.gx + dx));
      const gy = Math.max(0, Math.min(data.gridHeight - 1, selectedCell.gy + dy));
      const idx = gy * data.gridWidth + gx;
      const r = data.gridR[idx];
      const g = data.gridG[idx];
      const b = data.gridB[idx];
      row.push({
        r,
        g,
        b,
        y: Math.round(0.299 * r + 0.587 * g + 0.114 * b),
        isCenter: dx === 0 && dy === 0,
      });
    }
    patchRows.push(row);
  }

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <span className="lab-kicker">
            {lang === "nb" ? "LAB 1 · DIGITALE BILDER (2D RGB)" : "LAB 1 · DIGITAL IMAGES (2D RGB)"}
          </span>
          <h2>{lang === "nb" ? "Naturlig scene som tallmatriser" : "Natural Scene as Numerical Matrices"}</h2>
          <p>
            {lang === "nb"
              ? "Klikk hvor som helst i bildet for å lese av pikselens (R, G, B)-tall. Test lineær kontrast og negativbilde med f(I) = a·I + b."
              : "Click anywhere in the photo to inspect the pixel's (R, G, B) numbers. Experiment with linear contrast and inversion via f(I) = a·I + b."}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-bar">
        <div className="segmented-group">
          {(
            [
              ["rgb", "RGB"],
              ["r", lang === "nb" ? "Rød (R)" : "Red (R)"],
              ["g", lang === "nb" ? "Grønn (G)" : "Green (G)"],
              ["b", lang === "nb" ? "Blå (B)" : "Blue (B)"],
              ["gray", lang === "nb" ? "Gråtone (Y)" : "Gray (Y)"],
            ] as Array<[ChannelMode, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              className={`seg-btn ${channel === id ? "seg-btn-active" : ""}`}
              onClick={() => setChannel(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="slider-row">
          <label className="slider-control">
            <span>
              {lang === "nb" ? "Kontrast" : "Contrast"} <code>a = {contrastA.toFixed(2)}</code>
            </span>
            <input
              type="range"
              min={-1.5}
              max={2.2}
              step={0.05}
              value={contrastA}
              onChange={(e) => setContrastA(parseFloat(e.target.value))}
            />
          </label>
          <label className="slider-control">
            <span>
              {lang === "nb" ? "Lysstyrke" : "Brightness"} <code>b = {brightB}</code>
            </span>
            <input
              type="range"
              min={-120}
              max={255}
              step={5}
              value={brightB}
              onChange={(e) => setBrightB(parseInt(e.target.value, 10))}
            />
          </label>
          <button
            className="preset-btn"
            onClick={() => {
              setContrastA(-1.0);
              setBrightB(255);
            }}
          >
            {lang === "nb" ? "Negativ (a=-1, b=255)" : "Negative (a=-1, b=255)"}
          </button>
          <button
            className="ghost-btn"
            onClick={() => {
              setContrastA(1.0);
              setBrightB(0);
              setChannel("rgb");
            }}
          >
            <RotateCcw size={14} />
            <span>{lang === "nb" ? "Nullstill" : "Reset"}</span>
          </button>
        </div>
      </div>

      {/* Main viewport + 5x5 matrix zoom */}
      <div className="lab-two-col">
        <div className="viewport-frame">
          <canvas
            ref={canvasRef}
            className="interactive-canvas"
            onClick={handleCanvasClick}
          />
          <div className="viewport-caption">
            <span>
              {lang === "nb"
                ? `Klikk for å flytte 5×5-utsnittet · Totalt ${data.width}×${data.height}×3 = ${(
                    data.width *
                    data.height *
                    3
                  ).toLocaleString("nb-NO")} tall`
                : `Click to move the 5×5 probe · Total ${data.width}×${data.height}×3 = ${(
                    data.width *
                    data.height *
                    3
                  ).toLocaleString("en-US")} numbers`}
            </span>
          </div>
        </div>

        <div className="inspector-card">
          <div className="inspector-head">
            <Eye size={16} />
            <span>
              {lang === "nb"
                ? "Piksel-inspektor & 5×5 tallmatrise"
                : "Pixel Inspector & 5×5 Number Matrix"}
            </span>
          </div>

          <div className="swatch-row">
            <div
              className="color-swatch"
              style={{ background: `rgb(${sr}, ${sg}, ${sb})` }}
            />
            <div className="swatch-metrics">
              <div className="metric-line">
                <span className="dot dot-r" /> R = <strong>{sr}</strong>
              </div>
              <div className="metric-line">
                <span className="dot dot-g" /> G = <strong>{sg}</strong>
              </div>
              <div className="metric-line">
                <span className="dot dot-b" /> B = <strong>{sb}</strong>
              </div>
              <div className="metric-line">
                Y = 0.299R + 0.587G + 0.114B = <strong>{sGray}</strong>
              </div>
            </div>
          </div>

          <div className="matrix-label">
            {lang === "nb"
              ? `Tallverdier i 5×5-rutenettet (${channel.toUpperCase()}):`
              : `Numerical values in 5×5 patch (${channel.toUpperCase()}):`}
          </div>
          <div className="pixel-matrix-grid cols-5">
            {patchRows.flat().map((cell, idx) => {
              const displayVal =
                channel === "r"
                  ? cell.r
                  : channel === "g"
                  ? cell.g
                  : channel === "b"
                  ? cell.b
                  : cell.y;
              const bg =
                channel === "rgb"
                  ? `rgb(${cell.r},${cell.g},${cell.b})`
                  : channel === "r"
                  ? `rgb(${cell.r},0,0)`
                  : channel === "g"
                  ? `rgb(0,${cell.g},0)`
                  : channel === "b"
                  ? `rgb(0,0,${cell.b})`
                  : `rgb(${cell.y},${cell.y},${cell.y})`;
              const textColor = cell.y > 135 ? "#0f172a" : "#f8fafc";
              return (
                <div
                  key={idx}
                  className={`matrix-cell ${cell.isCenter ? "matrix-cell-center" : ""}`}
                  style={{ background: bg, color: textColor }}
                  title={`R=${cell.r}, G=${cell.g}, B=${cell.b}`}
                >
                  {channel === "rgb" ? (
                    <span className="rgb-mini">
                      {cell.r}
                      <br />
                      {cell.g}
                      <br />
                      {cell.b}
                    </span>
                  ) : (
                    displayVal
                  )}
                </div>
              );
            })}
          </div>
          <div className="source-footnote">{data.source}</div>
        </div>
      </div>
    </div>
  );
};
