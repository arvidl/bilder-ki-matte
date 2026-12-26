"""Prepare compact, web-ready binary & JSON packages from data/raw/ into app/public/data/.

Usage:
    uv run python scripts/prepare_web_data.py
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import nibabel as nib
import numpy as np
from PIL import Image
from scipy.ndimage import zoom
from sklearn.cluster import KMeans

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "app" / "public" / "data"


def normalize_uint8(arr: np.ndarray, p_low: float = 0.5, p_high: float = 99.5) -> np.ndarray:
    lo = float(np.percentile(arr, p_low))
    hi = float(np.percentile(arr, p_high))
    if hi <= lo:
        hi = lo + 1.0
    scaled = np.clip((arr - lo) / (hi - lo), 0.0, 1.0)
    return (scaled * 255.0).round().astype(np.uint8)


def prepare_natural() -> dict:
    src = RAW / "natural" / "Zebra_running_Ngorongoro.jpg"
    img = Image.open(src).convert("RGB")
    # Display copy (480px wide)
    disp_w = 480
    disp_h = int(round(img.height * disp_w / img.width))
    disp = img.resize((disp_w, disp_h), Image.Resampling.LANCZOS)
    disp_path = OUT / "natural_scene.jpg"
    disp.save(disp_path, quality=88)

    # Compact numerical RGB grid (48 x 36) for pixel-matrix & channel inspection
    gw, gh = 48, 36
    small = np.asarray(img.resize((gw, gh), Image.Resampling.BILINEAR), dtype=np.uint8)
    meta = {
        "width": disp_w,
        "height": disp_h,
        "gridWidth": gw,
        "gridHeight": gh,
        "imagePath": "data/natural_scene.jpg",
        "source": "arvidl/BMED365-2027 · Lab4-Comp-Imag/data/Zebra_running_Ngorongoro.jpg",
        "gridR": small[:, :, 0].ravel().tolist(),
        "gridG": small[:, :, 1].ravel().tolist(),
        "gridB": small[:, :, 2].ravel().tolist(),
        "channelMeans": {
            "r": round(float(small[:, :, 0].mean()), 1),
            "g": round(float(small[:, :, 1].mean()), 1),
            "b": round(float(small[:, :, 2].mean()), 1),
        },
    }
    (OUT / "natural_web.json").write_text(json.dumps(meta))
    print(f"[ok] natural: {disp_w}x{disp_h} + {gw}x{gh} RGB grid")
    return meta


def prepare_kiwi() -> dict:
    nii_path = RAW / "kiwi" / "kiwi_7T_rare.nii.gz"
    gt_path = RAW / "kiwi" / "kiwi_micro_gt_labels.nii.gz"
    photo_src = RAW / "kiwi" / "photo_mri_kiwi_20050219.jpg"

    img = nib.load(nii_path)
    arr = img.get_fdata()  # (256, 256, 128)
    gt = nib.load(gt_path).get_fdata().astype(np.int32)
    zooms = tuple(float(z) for z in img.header.get_zooms()[:3])  # (0.234, 0.234, 0.5)

    # Rotate each axial slice with np.rot90 so orientation matches radiological/visual standard
    # New array in (Z, H, W)
    z_dim = arr.shape[2]
    vol_rot = np.stack([np.rot90(arr[:, :, z]) for z in range(z_dim)], axis=0)  # (128, 256, 256)
    gt_rot = np.stack([np.rot90(gt[:, :, z]) for z in range(z_dim)], axis=0)

    # Normalize consistently across whole 3D volume
    lo = float(np.percentile(vol_rot, 1.0))
    hi = float(np.percentile(vol_rot, 99.5))
    vol_u8 = np.clip((vol_rot - lo) / (hi - lo) * 255.0, 0, 255).round().astype(np.uint8)

    # Copy teaser photo
    photo_dst = OUT / "kiwi_photo.jpg"
    shutil.copy2(photo_src, photo_dst)

    # High-res mid slice (z = 64) downsampled gently to 160x160 for fast JSON + sharp matrix zoom
    mid_z_orig = 64
    mid_slice = vol_u8[mid_z_orig]  # (256, 256)
    mid_gt = (gt_rot[mid_z_orig] > 0).astype(np.uint8)
    gt_ids_in_slice = np.unique(gt_rot[mid_z_orig])
    gt_seed_count_in_slice = int(np.sum(gt_ids_in_slice > 0))
    gt_total_seeds_in_roi = int(np.sum(np.unique(gt_rot) > 0))

    # ROI bounding box in rotated 256x256 mid-slice
    nz_y, nz_x = np.where(gt_rot.max(axis=0) > 0)
    roi_256 = {
        "x0": int(nz_x.min()),
        "x1": int(nz_x.max()),
        "y0": int(nz_y.min()),
        "y1": int(nz_y.max()),
    }

    # Keep full 128x128 high-res mid slice (stride 2) + exact 3D volume (64, 128, 128) = 1.0 MB
    vol_small = vol_u8[::2, ::2, ::2]  # (64, 128, 128)
    (OUT / "kiwi_vol.bin").write_bytes(vol_small.tobytes())

    # Full-resolution 256x256 mid-slice saved compactly as 160x160? Even better: 128x128 matches 3D,
    # OR keep exact 256x256 mid slice in kiwi_mid_256.bin (65 KB!) and gt in kiwi_mid_gt_256.bin (65 KB!)
    # Wait: let's keep 128x128 in JSON for instant parsing AND sharp detail (every seed is still clearly visible!)
    # Actually 128x128 has 16,384 integers (~60 KB JSON) and 1:1 matches the 3D volume coordinates!
    mid_128 = vol_small[mid_z_orig // 2]
    # Preserve every GT seed pixel when downsampling 256->128 using 2x2 max-pool
    mid_gt_128 = mid_gt.reshape(128, 2, 128, 2).max(axis=(1, 3))

    whole_fruit_mask = vol_small > 22
    whole_fruit_count = int(whole_fruit_mask.sum())

    meta = {
        "shape": list(vol_small.shape),  # [64, 128, 128]
        "voxelMm": [round(zooms[2] * 2, 3), round(zooms[1] * 2, 3), round(zooms[0] * 2, 3)],
        "binPath": "data/kiwi_vol.bin",
        "photoPath": "data/kiwi_photo.jpg",
        "midSliceZ": mid_z_orig // 2,
        "midSliceHighRes": {
            "width": 128,
            "height": 128,
            "values": mid_128.ravel().tolist(),
            "gtMask": mid_gt_128.ravel().tolist(),
            "gtSeedCountInSlice": gt_seed_count_in_slice,
            "gtTotalSeedsInRoi": gt_total_seeds_in_roi,
            "roiBox": {
                "x0": roi_256["x0"] // 2,
                "x1": roi_256["x1"] // 2,
                "y0": roi_256["y0"] // 2,
                "y1": roi_256["y1"] // 2,
            },
        },
        "wholeFruitMaskCount": whole_fruit_count,
        "source": "arvidl/BMED365-2027 · Lab4-Comp-Imag/Kiwi-challenge",
        "acquisition": "7T Bruker Pharmascan 2D RARE (T2-vektet), MIC / UiB (2005)",
    }
    (OUT / "kiwi_web.json").write_text(json.dumps(meta))
    print(
        f"[ok] kiwi: 3D={vol_small.shape} ({(OUT / 'kiwi_vol.bin').stat().st_size / 1024:.0f} KB), "
        f"GT seeds in slice={gt_seed_count_in_slice}, ROI total={gt_total_seeds_in_roi}"
    )
    return meta


def prepare_brain() -> dict:
    nii_path = RAW / "brain" / "mni_icbm152_t1.nii.gz"
    img = nib.load(nii_path)
    arr = img.get_fdata()  # (193, 229, 193) = (X, Y, Z) RAS-like
    zooms = tuple(float(z) for z in img.header.get_zooms()[:3])

    # Downsample by 2x to (96, 114, 96) in (X, Y, Z), then reorder to (Z, Y, X)
    # where:
    #   z increases inferior -> superior (top of head at high z)
    #   y increases posterior -> anterior (nose at high y)
    #   x increases left -> right
    # Let's store in (Z, Y, X) with flip on z and y so standard top-down canvas coordinates work naturally:
    # Actually keep raw (Z, Y, X) with explicit orientation conventions documented:
    # In our inspect plot:
    #   Axial = np.rot90(brain[:, :, z]) -> row = Y reversed (anterior at top!), col = X (left->right)
    #   Coronal = np.rot90(brain[:, y, :]) -> row = Z reversed (superior at top!), col = X
    #   Sagittal = np.rot90(brain[x, :, :]) -> row = Z reversed (superior at top!), col = Y (posterior->anterior, nose right!)
    arr_ds = arr[::2, ::2, ::2]  # (97, 115, 97)
    arr_u8 = normalize_uint8(arr_ds, p_low=0.5, p_high=99.6)
    # Store as (Z_topdown, Y_frontdown, X_leftright) so slicing is trivial:
    # Wait: if we store V[z_idx, y_idx, x_idx] where:
    #   z_idx = 0 is SUPERIOR (top of head), Z-1 is INFERIOR (neck)
    #   y_idx = 0 is ANTERIOR (nose), Y-1 is POSTERIOR (back of head)
    #   x_idx = 0 is LEFT, X-1 is RIGHT
    # Then:
    #   Axial slice at z:     V[z, y, x] -> row=y (nose UP!), col=x (left->right) — ZERO rotation needed!
    #   Coronal slice at y:   V[z, y, x] -> row=z (top of head UP!), col=x (left->right) — ZERO rotation needed!
    #   Sagittal slice at x:  V[z, y, x] -> row=z (top of head UP!), col=(Y-1-y) (nose RIGHT!)
    vol_zyx = np.transpose(arr_u8, (2, 1, 0))  # (Z, Y, X)
    vol_zyx = vol_zyx[::-1, ::-1, :].copy()  # Z: superior->inferior, Y: anterior->posterior, X: L->R

    (OUT / "brain_vol.bin").write_bytes(vol_zyx.tobytes())
    Z, Y, X = vol_zyx.shape
    meta = {
        "shape": [Z, Y, X],
        "voxelMm": [round(zooms[2] * 2, 2), round(zooms[1] * 2, 2), round(zooms[0] * 2, 2)],
        "binPath": "data/brain_vol.bin",
        "defaultSlice": [Z // 2, Y // 2, X // 2],
        "source": "arvidl/BMED365-2027 · MNI ICBM152 Nonlinear Symmetric 2009c (T1)",
        "acquisition": "MNI ICBM152 3D T1-vektet gjennomsnittsmal (1 mm isotrop, nedskalert 2x til web)",
    }
    (OUT / "brain_web.json").write_text(json.dumps(meta))
    print(f"[ok] brain: 3D={vol_zyx.shape} ({(OUT / 'brain_vol.bin').stat().st_size / 1024:.0f} KB)")
    return meta


def prepare_kidney_dce() -> dict:
    nii_path = RAW / "kidney_dce" / "data" / "kidney_capio_20050419_series_13_32_reg.nii.gz"
    img = nib.load(nii_path)
    arr = img.get_fdata()  # (256, 256, 20, 20)
    zooms = tuple(float(z) for z in img.header.get_zooms())  # (1.484, 1.484, 3.0, 2.508)
    dt = round(zooms[3], 2)

    slice_z = 10  # Crystal-clear bilateral coronal renal slice with cortex, medulla & aorta
    T = arr.shape[3]
    # Rotate each time frame so superior is up (matching kidney_slices.png)
    frames_256 = np.stack([np.rot90(arr[:, :, slice_z, t]) for t in range(T)], axis=0)  # (20, 256, 256)
    # Downsample spatially 2x -> (20, 128, 128) = 327 KB uint8!
    frames_128 = frames_256.reshape(T, 128, 2, 128, 2).mean(axis=(2, 4))

    hi = float(np.percentile(frames_128, 99.7))
    frames_u8 = np.clip(frames_128 / hi * 255.0, 0, 255).round().astype(np.uint8)
    (OUT / "kidney_dce.bin").write_bytes(frames_u8.tobytes())

    # Identify clean anatomical ROI centers in 128x128 space from the real enhancement dynamics
    base = frames_u8[0].astype(float)
    early = frames_u8[2:6].astype(float).max(axis=0) - base
    late = frames_u8[7:15].astype(float).mean(axis=0) - base

    def pick_best(y0: int, y1: int, x0: int, x1: int, score_map: np.ndarray) -> tuple[int, int]:
        sub = score_map[y0:y1, x0:x1]
        idx = int(np.argmax(sub))
        dy, dx = divmod(idx, sub.shape[1])
        return x0 + dx, y0 + dy

    # Right kidney (viewer's left): cortex is x in [32..52], y in [38..68]; bright early enhancement
    cortex_x, cortex_y = pick_best(42, 65, 32, 48, early)
    # Right kidney medulla: inner region x in [38..50], y in [46..62] where late > early*0.6 and low baseline
    medulla_score = late - 0.5 * early + (frames_u8[12].astype(float) - frames_u8[3].astype(float))
    medulla_x, medulla_y = pick_best(46, 62, 38, 49, medulla_score)
    # Abdominal aorta / iliac arterial input: midline with sharp early bolus & washout
    base2 = frames_u8[:2].astype(float).mean(axis=0)
    peak_early = frames_u8[2:7].astype(float).max(axis=0)
    late_tail = frames_u8[14:].astype(float).mean(axis=0)
    aorta_score = (peak_early - base2) + 0.6 * (peak_early - late_tail)
    aorta_x, aorta_y = pick_best(95, 112, 56, 68, aorta_score)
    # Liver / soft tissue baseline reference (upper viewer-left, x=32, y=24)
    bg_x, bg_y = 32, 24

    # K-means clustering in R^T (T=20) — faithful to BMED360-2021 Lab5 notebook!
    X_feat = frames_u8.reshape(T, -1).T.astype(np.float32)  # (16384, 20)
    km = KMeans(n_clusters=5, random_state=42, n_init=10)
    raw_labels = km.fit_predict(X_feat)
    centers = km.cluster_centers_  # (5, 20)
    # Sort clusters by peak enhancement (max - baseline) so cluster IDs are semantically ordered
    order = np.argsort(centers.max(axis=1) - centers[:, 0])
    remap = np.zeros(5, dtype=np.int32)
    for new_i, old_i in enumerate(order):
        remap[old_i] = new_i
    labels_sorted = remap[raw_labels]
    centers_sorted = centers[order]

    rois = [
        {
            "id": "aorta",
            "nameNb": "Aorta / Arterie (AIF)",
            "nameEn": "Aorta / Artery (AIF)",
            "color": "#ef4444",
            "x": int(aorta_x),
            "y": int(aorta_y),
            "radius": 1,
        },
        {
            "id": "cortex",
            "nameNb": "Nyrebark (Cortex)",
            "nameEn": "Renal Cortex",
            "color": "#f59e0b",
            "x": int(cortex_x),
            "y": int(cortex_y),
            "radius": 2,
        },
        {
            "id": "medulla",
            "nameNb": "Nyremarg (Medulla)",
            "nameEn": "Renal Medulla",
            "color": "#06b6d4",
            "x": int(medulla_x),
            "y": int(medulla_y),
            "radius": 2,
        },
        {
            "id": "background",
            "nameNb": "Lever / Referanse",
            "nameEn": "Liver / Reference",
            "color": "#94a3b8",
            "x": int(bg_x),
            "y": int(bg_y),
            "radius": 3,
        },
    ]

    meta = {
        "shape": [T, 128, 128],
        "dtSeconds": dt,
        "timePointsSec": [round(t * dt, 1) for t in range(T)],
        "sliceIndex": slice_z,
        "voxelMm": [round(zooms[0] * 2, 2), round(zooms[1] * 2, 2)],
        "binPath": "data/kidney_dce.bin",
        "clusterMap": labels_sorted.tolist(),
        "clusterMeans": [[round(float(v), 1) for v in row] for row in centers_sorted],
        "rois": rois,
        "source": "computational-medicine/BMED360-2021 · Lab5-DCE-MRI (kidney_capio_20050419_series_13_32_reg)",
        "acquisition": f"4D kontrastforsterket nyre-MR (bevegelsesregistrert), snitt {slice_z+1}/20, Δt = {dt} s",
    }
    (OUT / "kidney_dce_web.json").write_text(json.dumps(meta))

    # Print sample curves for quick verification
    for r in rois:
        yy, xx = np.ogrid[:128, :128]
        m = (xx - r["x"]) ** 2 + (yy - r["y"]) ** 2 <= r["radius"] ** 2
        curve = [round(float(frames_u8[t][m].mean()), 1) for t in range(T)]
        print(f"  ROI {r['id']:10s} ({r['x']:3d},{r['y']:3d}): {curve[:8]} ... {curve[-4:]}")
    print(f"[ok] kidney DCE: 2D+t={frames_u8.shape} ({(OUT / 'kidney_dce.bin').stat().st_size / 1024:.0f} KB)")
    return meta


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    prepare_natural()
    prepare_kiwi()
    prepare_brain()
    prepare_kidney_dce()

    total_kb = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file()) / 1024
    print(f"\nAll web datasets ready in {OUT.relative_to(ROOT)} — total size: {total_kb / 1024:.2f} MB")


if __name__ == "__main__":
    main()
