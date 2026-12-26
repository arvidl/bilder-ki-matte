"""Generate high-resolution, projector-ready PNG figures for the 30-min Google Slides deck.

Usage:
    MPLCONFIGDIR=/tmp/mpl uv run python scripts/generate_slide_figures.py
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np
from PIL import Image
from scipy.ndimage import sobel

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "app" / "public" / "data"
FIG_DIR = ROOT / "slides" / "figures"

DARK_BG = "#0F172A"
LIGHT_BG = "#F8FAFC"


def make_hero_triptych() -> None:
    kiwi_meta = json.loads((DATA / "kiwi_web.json").read_text())
    brain_meta = json.loads((DATA / "brain_web.json").read_text())
    kid_meta = json.loads((DATA / "kidney_dce_web.json").read_text())

    kiwi = np.fromfile(DATA / "kiwi_vol.bin", dtype=np.uint8).reshape(kiwi_meta["shape"])
    brain = np.fromfile(DATA / "brain_vol.bin", dtype=np.uint8).reshape(brain_meta["shape"])
    kid = np.fromfile(DATA / "kidney_dce.bin", dtype=np.uint8).reshape(kid_meta["shape"])

    gt_mask = np.array(kiwi_meta["midSliceHighRes"]["gtMask"]).reshape(128, 128)
    k_slice = kiwi[kiwi_meta["midSliceZ"]]
    b_slice = brain[brain_meta["defaultSlice"][0]]
    kid_t5 = kid[5].astype(float)
    kid_enh = np.clip(kid_t5 - kid[0].astype(float), 0, None)

    fig, axes = plt.subplots(1, 3, figsize=(10.5, 3.6), facecolor=DARK_BG)
    titles = [
        "1. Kiwi 7T 3D-MR (Biologi)",
        "2. Hjerne 3D-MR (Rom: x,y,z)",
        "3. Nyre 4D DCE-MRI (Rom + tid)",
    ]
    colors = ["#22C55E", "#2DD4BF", "#F59E0B"]

    axes[0].imshow(k_slice, cmap="gray")
    axes[0].imshow(np.ma.masked_where(gt_mask == 0, gt_mask), cmap="spring", alpha=0.85)
    axes[1].imshow(b_slice, cmap="gray")
    axes[2].imshow(kid_t5, cmap="gray", vmin=0, vmax=230)
    axes[2].imshow(np.ma.masked_where(kid_enh < 15, kid_enh), cmap="inferno", alpha=0.55)

    for ax, title, col in zip(axes, titles, colors):
        ax.set_facecolor(DARK_BG)
        ax.set_title(title, color=col, fontsize=11.5, fontweight="bold", pad=8)
        ax.set_xticks([])
        ax.set_yticks([])
        for spine in ax.spines.values():
            spine.set_edgecolor("#334155")
            spine.set_linewidth(1.5)

    plt.tight_layout(pad=1.0)
    fig.savefig(FIG_DIR / "fig0_hero_triptych.png", dpi=220, facecolor=DARK_BG)
    plt.close(fig)
    print("[ok] fig0_hero_triptych.png")


def make_natural_rgb() -> None:
    meta = json.loads((DATA / "natural_web.json").read_text())
    img = np.asarray(Image.open(DATA / "natural_scene.jpg").convert("RGB"))
    gw, gh = meta["gridWidth"], meta["gridHeight"]
    r_grid = np.array(meta["gridR"]).reshape(gh, gw)
    g_grid = np.array(meta["gridG"]).reshape(gh, gw)
    b_grid = np.array(meta["gridB"]).reshape(gh, gw)
    y_grid = np.round(0.299 * r_grid + 0.587 * g_grid + 0.114 * b_grid).astype(int)

    # Pick a nice zebra-stripe 6x6 patch
    cx, cy = 22, 16
    patch = y_grid[cy - 3 : cy + 3, cx - 3 : cx + 3]

    fig = plt.figure(figsize=(8.6, 5.2), facecolor=LIGHT_BG)
    gs = fig.add_gridspec(2, 3, height_ratios=[1.35, 1.0], hspace=0.35, wspace=0.18)

    ax_main = fig.add_subplot(gs[0, :2])
    ax_main.imshow(img)
    # Draw zoom box on photo
    cell_w = img.shape[1] / gw
    cell_h = img.shape[0] / gh
    rect = patches.Rectangle(
        ((cx - 3) * cell_w, (cy - 3) * cell_h),
        6 * cell_w,
        6 * cell_h,
        linewidth=2.5,
        edgecolor="#FACC15",
        facecolor="none",
    )
    ax_main.add_patch(rect)
    ax_main.set_title("Naturlig scene (480 × 320 × 3 = 460 800 tall)", fontsize=11, fontweight="bold", color="#0F172A")
    ax_main.axis("off")

    ax_mat = fig.add_subplot(gs[0, 2])
    ax_mat.imshow(patch, cmap="gray", vmin=0, vmax=255)
    for r in range(6):
        for c in range(6):
            v = patch[r, c]
            ax_mat.text(
                c, r, f"{v}", ha="center", va="center",
                color="#0F172A" if v > 130 else "#F8FAFC",
                fontsize=8.5, fontweight="bold", family="monospace",
            )
    ax_mat.set_title("6×6 utsnitt (gråtone Y)", fontsize=10.5, fontweight="bold", color="#0F172A")
    ax_mat.set_xticks([])
    ax_mat.set_yticks([])

    # Bottom row: R, G, B channel views
    ch_specs = [
        (0, "Rød kanal (R)", "#DC2626"),
        (1, "Grønn kanal (G)", "#16A34A"),
        (2, "Blå kanal (B)", "#2563EB"),
    ]
    for idx, (ch, label, col) in enumerate(ch_specs):
        ax = fig.add_subplot(gs[1, idx])
        tinted = np.zeros_like(img)
        tinted[:, :, ch] = img[:, :, ch]
        ax.imshow(tinted)
        ax.set_title(label, fontsize=10, fontweight="bold", color=col)
        ax.axis("off")

    fig.savefig(FIG_DIR / "fig1_natural_rgb.png", dpi=220, facecolor=LIGHT_BG, bbox_inches="tight")
    plt.close(fig)
    print("[ok] fig1_natural_rgb.png")


def make_kiwi_figure() -> None:
    meta = json.loads((DATA / "kiwi_web.json").read_text())
    vol = np.fromfile(DATA / "kiwi_vol.bin", dtype=np.uint8).reshape(meta["shape"])
    sl = vol[meta["midSliceZ"]]
    gt = np.array(meta["midSliceHighRes"]["gtMask"]).reshape(128, 128)
    roi = meta["midSliceHighRes"]["roiBox"]
    photo = np.asarray(Image.open(DATA / "kiwi_photo.jpg").convert("RGB"))

    fig = plt.figure(figsize=(8.6, 5.4), facecolor=DARK_BG)
    gs = fig.add_gridspec(2, 2, height_ratios=[1.5, 1.0], hspace=0.32, wspace=0.16)

    ax1 = fig.add_subplot(gs[0, 0])
    ax1.imshow(photo)
    ax1.set_title("Foto vs. 7T MR (UiB, 2005)", color="#E2E8F0", fontsize=11, fontweight="bold")
    ax1.axis("off")

    ax2 = fig.add_subplot(gs[0, 1])
    ax2.imshow(sl, cmap="gray")
    ax2.imshow(np.ma.masked_where(gt == 0, gt), cmap="cool", alpha=0.95)
    rect = patches.Rectangle(
        (roi["x0"], roi["y0"]),
        roi["x1"] - roi["x0"],
        roi["y1"] - roi["y0"],
        linewidth=2.0, edgecolor="#22D3EE", facecolor="none",
    )
    ax2.add_patch(rect)
    ax2.set_title("7T MR snitt z=64 + fasit-frø (ROI)", color="#5EEAD4", fontsize=11, fontweight="bold")
    ax2.axis("off")

    ax3 = fig.add_subplot(gs[1, :])
    ax3.set_facecolor("#1E293B")
    vals = sl[sl > 18]
    counts, bins, bar_patches = ax3.hist(vals, bins=36, range=(0, 255), color="#64748B", edgecolor="#0F172A")
    for b_left, patch in zip(bins[:-1], bar_patches):
        if 20 <= b_left <= 68:
            patch.set_facecolor("#F59E0B")
    ax3.set_title("Intensitetshistogram i kiwien (oransje = mørke frø · men kjerne/skall overlapper!)", color="#FDE68A", fontsize=10, fontweight="bold")
    ax3.set_xlabel("Pikselverdi I (0 = mørk, 255 = lys vannrik gel)", color="#CBD5E1", fontsize=9)
    ax3.set_ylabel("Antall piksler", color="#CBD5E1", fontsize=9)
    ax3.tick_params(colors="#94A3B8", labelsize=8.5)
    for sp in ax3.spines.values():
        sp.set_edgecolor("#334155")

    fig.savefig(FIG_DIR / "fig2_kiwi_7t.png", dpi=220, facecolor=DARK_BG, bbox_inches="tight")
    plt.close(fig)
    print("[ok] fig2_kiwi_7t.png")


def make_brain_figure() -> None:
    meta = json.loads((DATA / "brain_web.json").read_text())
    vol = np.fromfile(DATA / "brain_vol.bin", dtype=np.uint8).reshape(meta["shape"])
    z0, y0, x0 = meta["defaultSlice"]
    Z, Y, X = meta["shape"]

    axial = vol[z0, :, :]
    coronal = vol[:, y0, :]
    sagittal = vol[:, ::-1, x0]  # nose right!

    gx = sobel(axial.astype(float), axis=1)
    gy = sobel(axial.astype(float), axis=0)
    grad = np.hypot(gx, gy)

    fig, axes = plt.subplots(2, 2, figsize=(7.6, 6.2), facecolor=LIGHT_BG)
    panels = [
        (axes[0, 0], axial, f"Aksialt (z = {z0})", (x0, y0), "gray"),
        (axes[0, 1], coronal, f"Koronalt (y = {y0})", (x0, z0), "gray"),
        (axes[1, 0], sagittal, f"Sagittalt (x = {x0})", (Y - 1 - y0, z0), "gray"),
        (axes[1, 1], grad, "Sobel-gradient  ||∇I|| = √(Gx² + Gy²)", None, "viridis"),
    ]
    for ax, im, title, cross, cmap in panels:
        ax.imshow(im, cmap=cmap)
        if cross:
            ax.axvline(cross[0], color="#38BDF8", ls="--", lw=1.2, alpha=0.85)
            ax.axhline(cross[1], color="#38BDF8", ls="--", lw=1.2, alpha=0.85)
        ax.set_title(title, fontsize=10.5, fontweight="bold", color="#0F172A", pad=6)
        ax.set_xticks([])
        ax.set_yticks([])

    plt.tight_layout(pad=0.9)
    fig.savefig(FIG_DIR / "fig3_brain_3d_sobel.png", dpi=220, facecolor=LIGHT_BG, bbox_inches="tight")
    plt.close(fig)
    print("[ok] fig3_brain_3d_sobel.png")


def make_kidney_dce_figure() -> None:
    meta = json.loads((DATA / "kidney_dce_web.json").read_text())
    frames = np.fromfile(DATA / "kidney_dce.bin", dtype=np.uint8).reshape(meta["shape"])
    t = np.array(meta["timePointsSec"])
    T, H, W = meta["shape"]

    # Compute real ROI curves
    roi_curves = {}
    for roi in meta["rois"]:
        yy, xx = np.ogrid[:H, :W]
        mask = (xx - roi["x"]) ** 2 + (yy - roi["y"]) ** 2 <= roi["radius"] ** 2
        raw = np.array([frames[k][mask].mean() for k in range(T)])
        base = raw[:2].mean()
        delta = np.maximum(0, raw - base)
        roi_curves[roi["id"]] = (roi, delta)

    fig = plt.figure(figsize=(9.2, 5.4), facecolor=DARK_BG)
    gs = fig.add_gridspec(2, 3, height_ratios=[1.15, 1.05], hspace=0.35, wspace=0.22)

    # Top row: 3 real time frames
    for idx, t_idx in enumerate([0, 4, 10]):
        ax = fig.add_subplot(gs[0, idx])
        ax.imshow(frames[t_idx], cmap="gray", vmin=0, vmax=230)
        for rid, (roi, _) in roi_curves.items():
            if rid == "background":
                continue
            circ = patches.Circle((roi["x"], roi["y"]), radius=4.2, fill=False, edgecolor=roi["color"], lw=2.0)
            ax.add_patch(circ)
        ax.set_title(f"t = {t[t_idx]:.1f} s", color="#F8FAFC", fontsize=11, fontweight="bold")
        ax.axis("off")

    # Bottom left (2 cols): real delta curves + shaded AUC
    ax_c = fig.add_subplot(gs[1, :2])
    ax_c.set_facecolor("#1E293B")
    for rid in ["aorta", "cortex", "medulla", "background"]:
        roi, delta = roi_curves[rid]
        ax_c.plot(t, delta, "-o", ms=3.5, lw=2.2, color=roi["color"], label=roi["nameNb"])
    _, cortex_d = roi_curves["cortex"]
    ax_c.fill_between(t, 0, cortex_d, color="#F59E0B", alpha=0.16)
    ax_c.set_title("Kontrastopptak ΔS(t) over tid  (skygge = AUC integral ∫ΔS dt)", color="#FDE68A", fontsize=10, fontweight="bold")
    ax_c.set_xlabel("Tid t [sekunder]", color="#CBD5E1", fontsize=9)
    ax_c.set_ylabel("Signalendring ΔS(t)", color="#CBD5E1", fontsize=9)
    ax_c.legend(fontsize=7.8, facecolor="#0F172A", edgecolor="#334155", labelcolor="#F8FAFC", loc="upper right")
    ax_c.tick_params(colors="#94A3B8", labelsize=8)
    ax_c.grid(alpha=0.2, color="#94A3B8")

    # Bottom right: Patlak linearized plot
    ax_p = fig.add_subplot(gs[1, 2])
    ax_p.set_facecolor("#1E293B")
    _, ca = roi_curves["aorta"]
    dt = meta["dtSeconds"]
    cum_a = np.zeros_like(ca)
    for i in range(1, T):
        cum_a[i] = cum_a[i - 1] + 0.5 * (ca[i - 1] + ca[i]) * dt
    thetas, ratios = [], []
    for i in range(3, 13):
        if ca[i] > 10:
            thetas.append(cum_a[i] / ca[i])
            ratios.append(cortex_d[i] / ca[i])
    thetas = np.array(thetas)
    ratios = np.array(ratios)
    m, b = np.polyfit(thetas, ratios, 1)
    xs = np.linspace(0, thetas.max() * 1.08, 50)
    ax_p.scatter(thetas, ratios, color="#F59E0B", s=34, zorder=3)
    ax_p.plot(xs, b + m * xs, "--", color="#22D3EE", lw=2.0)
    ax_p.set_title(f"Patlak-linje (Ki ≈ {m:.3f} s⁻¹)", color="#5EEAD4", fontsize=10, fontweight="bold")
    ax_p.set_xlabel("Θ(t) = ∫Ca / Ca [s]", color="#CBD5E1", fontsize=8.5)
    ax_p.set_ylabel("Ct(t) / Ca(t)", color="#CBD5E1", fontsize=8.5)
    ax_p.tick_params(colors="#94A3B8", labelsize=8)
    ax_p.grid(alpha=0.2, color="#94A3B8")

    fig.savefig(FIG_DIR / "fig4_kidney_dce.png", dpi=220, facecolor=DARK_BG, bbox_inches="tight")
    plt.close(fig)
    print("[ok] fig4_kidney_dce.png")


def make_multimodal_figure() -> None:
    photo = np.asarray(Image.open(DATA / "kiwi_photo.jpg").convert("RGB"))

    fig, axes = plt.subplots(1, 3, figsize=(11.0, 3.8), facecolor=LIGHT_BG)

    # Panel 1: ViT patches
    ax0 = axes[0]
    ax0.imshow(photo)
    h, w = photo.shape[:2]
    for r in range(1, 8):
        ax0.axhline(r * h / 8, color="white", lw=0.9, alpha=0.8)
        ax0.axvline(r * w / 8, color="white", lw=0.9, alpha=0.8)
    ax0.set_title("1. Bilde → 64 lapper (patches)", fontsize=10.5, fontweight="bold", color="#0F172A")
    ax0.axis("off")

    # Panel 2: Shared embedding unit circle
    ax1 = axes[1]
    ax1.set_facecolor("#FFFFFF")
    ang = np.linspace(0, 2 * np.pi, 200)
    ax1.plot(np.cos(ang), np.sin(ang), "--", color="#CBD5E1", lw=1.2)
    ax1.axhline(0, color="#E2E8F0", lw=1)
    ax1.axvline(0, color="#E2E8F0", lw=1)
    u = np.array([0.72, 0.69])
    v = np.array([0.65, 0.76])
    z = np.array([-0.78, 0.63])
    ax1.annotate("", xy=u, xytext=(0, 0), arrowprops=dict(arrowstyle="->", color="#16A34A", lw=2.6))
    ax1.annotate("", xy=v, xytext=(0, 0), arrowprops=dict(arrowstyle="->", color="#4F46E5", lw=2.6, ls="--"))
    ax1.annotate("", xy=z, xytext=(0, 0), arrowprops=dict(arrowstyle="->", color="#94A3B8", lw=1.8))
    ax1.text(0.45, 0.35, "Bilde:\nKiwi-MR", color="#16A34A", fontsize=8.5, fontweight="bold")
    ax1.text(-0.10, 0.90, "Tekst: «kiwifrø»", color="#4F46E5", fontsize=8.5, fontweight="bold")
    ax1.text(-1.08, 0.78, "Bilde: Sebra", color="#64748B", fontsize=8)
    ax1.text(0.0, -0.92, "cos(θ) = u·v / (||u|| ||v||) = 0,995", ha="center", fontsize=8.5, fontweight="bold", color="#0F172A",
             bbox=dict(boxstyle="round,pad=0.3", facecolor="#EEF2FF", edgecolor="#C7D2FE"))
    ax1.set_xlim(-1.22, 1.22)
    ax1.set_ylim(-1.22, 1.22)
    ax1.set_aspect("equal")
    ax1.set_xticks([])
    ax1.set_yticks([])
    ax1.set_title("2. Felles vektorrom (cos θ)", fontsize=10.5, fontweight="bold", color="#0F172A")

    # Panel 3: Softmax at T=0.4 vs T=1.8
    ax2 = axes[2]
    ax2.set_facecolor("#FFFFFF")
    labels = ["Kiwifrukt ✓", "Biol. vev ✓", "Hjernesnitt ✗", "Svulst ✗"]
    logits = np.array([4.2, 3.1, 2.3, 1.5])
    def sm(T_val: float) -> np.ndarray:
        e = np.exp(logits / T_val)
        return e / e.sum() * 100
    p_low = sm(0.45)
    p_high = sm(1.8)
    y_pos = np.arange(len(labels))
    ax2.barh(y_pos - 0.18, p_low, height=0.34, color="#0D9488", label="Lav T = 0,45 (presis)")
    ax2.barh(y_pos + 0.18, p_high, height=0.34, color="#F97316", label="Høy T = 1,80 (hallusinering)")
    ax2.set_yticks(y_pos)
    ax2.set_yticklabels(labels, fontsize=8.5, fontweight="bold", color="#0F172A")
    ax2.invert_yaxis()
    ax2.set_xlabel("Sannsynlighet (%)", fontsize=8.5, color="#475569")
    ax2.set_xlim(0, 100)
    ax2.legend(fontsize=7.5, loc="lower right")
    ax2.set_title("3. Softmax & temperatur T", fontsize=10.5, fontweight="bold", color="#0F172A")

    plt.tight_layout(pad=0.9)
    fig.savefig(FIG_DIR / "fig5_multimodal_math.png", dpi=220, facecolor=LIGHT_BG, bbox_inches="tight")
    plt.close(fig)
    print("[ok] fig5_multimodal_math.png")


def copy_webapp_preview() -> None:
    # Copy the crisp verified screenshot of our live 3-pane web app
    shot = Path(
        "/Users/arvid/.gemini/antigravity/brain/eeda8a0f-d6d6-4165-b258-79cf6944d34b/"
        "browser_evidence/9616f3c3-c9b1-4fc1-8de9-a46bab6e4094/final_step_42.png"
    )
    if shot.exists():
        shutil.copy2(shot, FIG_DIR / "fig6_webapp_preview.png")
        print("[ok] fig6_webapp_preview.png")


def main() -> None:
    FIG_DIR.mkdir(parents=True, exist_ok=True)
    make_hero_triptych()
    make_natural_rgb()
    make_kiwi_figure()
    make_brain_figure()
    make_kidney_dce_figure()
    make_multimodal_figure()
    copy_webapp_preview()


if __name__ == "__main__":
    main()
