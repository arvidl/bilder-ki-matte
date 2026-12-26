"""Reproducibly download open datasets from BMED365-2027 and BMED360-2021 into data/raw/.

Usage:
    uv run python scripts/fetch_data.py
"""

from __future__ import annotations

import shutil
import zipfile
from pathlib import Path

import gdown
import httpx

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"

GITHUB_FILES: dict[str, str] = {
    # 1. Kiwi-challenge (7T 3D MRI of intact kiwifruit, UiB BMED365-2027)
    "kiwi/kiwi_7T_rare.nii.gz": (
        "https://raw.githubusercontent.com/arvidl/BMED365-2027/main/"
        "Lab4-Comp-Imag/Kiwi-challenge/data/"
        "kiwi_20050217191129_131073_RARE_high_res_axial.nii.gz"
    ),
    "kiwi/kiwi_7T_rare.json": (
        "https://raw.githubusercontent.com/arvidl/BMED365-2027/main/"
        "Lab4-Comp-Imag/Kiwi-challenge/data/"
        "kiwi_20050217191129_131073_RARE_high_res_axial.json"
    ),
    "kiwi/kiwi_micro_gt_labels.nii.gz": (
        "https://raw.githubusercontent.com/arvidl/BMED365-2027/main/"
        "Lab4-Comp-Imag/Kiwi-challenge/data/kiwi_micro_gt_labels.nii.gz"
    ),
    "kiwi/kiwi_064.png": (
        "https://raw.githubusercontent.com/arvidl/BMED365-2027/main/"
        "Lab4-Comp-Imag/Kiwi-challenge/data/kiwi_064.png"
    ),
    "kiwi/photo_mri_kiwi_20050219.jpg": (
        "https://raw.githubusercontent.com/arvidl/BMED365-2027/main/"
        "Lab4-Comp-Imag/Kiwi-challenge/assets/photo_mri_kiwi_20050219.jpg"
    ),
    # 2. 3D Brain MRI (MNI ICBM152 T1 template, UiB BMED365-2027)
    "brain/mni_icbm152_t1.nii.gz": (
        "https://raw.githubusercontent.com/arvidl/BMED365-2027/main/"
        "Lab4-Comp-Imag/data/mri/mni_icbm152_t1_tal_nlin_sym_09c.nii.gz"
    ),
    # 3. Natural RGB scene (Zebra running in Ngorongoro, UiB BMED365-2027)
    "natural/Zebra_running_Ngorongoro.jpg": (
        "https://raw.githubusercontent.com/arvidl/BMED365-2027/main/"
        "Lab4-Comp-Imag/data/Zebra_running_Ngorongoro.jpg"
    ),
}

# 4. 4D Renal DCE-MRI (BMED360-2021 Lab5-DCE-MRI open Google Drive data.zip)
KIDNEY_GDRIVE_ID = "13e8EqQF9xgdRdCCi-bB_BaYrkUCVs0sX"


def download_github_files() -> None:
    with httpx.Client(follow_redirects=True, timeout=120.0) as client:
        for rel_path, url in GITHUB_FILES.items():
            dest = RAW_DIR / rel_path
            dest.parent.mkdir(parents=True, exist_ok=True)
            if dest.exists() and dest.stat().st_size > 0:
                print(f"[skip] {rel_path} ({dest.stat().st_size / 1024:.1f} KB)")
                continue
            print(f"[fetch] {rel_path} ...")
            resp = client.get(url)
            resp.raise_for_status()
            dest.write_bytes(resp.content)
            print(f"   -> saved {dest.stat().st_size / 1024:.1f} KB")


def download_kidney_dce() -> None:
    kidney_dir = RAW_DIR / "kidney_dce"
    kidney_dir.mkdir(parents=True, exist_ok=True)
    target_nii = list(kidney_dir.rglob("kidney_capio*.nii.gz"))
    if target_nii:
        print(f"[skip] kidney DCE-MRI already present: {target_nii[0].name}")
        return

    zip_path = kidney_dir / "data.zip"
    url = f"https://drive.google.com/uc?id={KIDNEY_GDRIVE_ID}"
    print(f"[fetch] kidney DCE-MRI zip via gdown ({KIDNEY_GDRIVE_ID}) ...")
    try:
        out = gdown.download(url, str(zip_path), quiet=False)
        if not out or not zip_path.exists():
            print("[warn] gdown did not produce data.zip; kidney DCE-MRI will use synthetic fallback.")
            return
        with zipfile.ZipFile(zip_path, "r") as zf:
            zf.extractall(kidney_dir)
        zip_path.unlink(missing_ok=True)
        found = list(kidney_dir.rglob("*.nii*"))
        print(f"   -> extracted {len(found)} NIfTI file(s): {[p.name for p in found]}")
    except Exception as exc:
        print(f"[warn] Could not download kidney DCE-MRI from Google Drive: {exc}")
        if zip_path.exists():
            zip_path.unlink(missing_ok=True)


def main() -> None:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    download_github_files()
    download_kidney_dce()
    print("\nDone! Files in data/raw:")
    for p in sorted(RAW_DIR.rglob("*")):
        if p.is_file():
            print(f"  {p.relative_to(RAW_DIR)}  ({p.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
