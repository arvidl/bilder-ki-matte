# Datasett og opprinnelse / Datasets and Provenance

Denne mappen dokumenterer de åpne bildedatasettene som brukes i foredraget og i den interaktive webapplikasjonen. Råfilene lagres lokalt i `data/raw/` (ignorert i git), mens lette, web-optimaliserte uttrekk lagres i `app/public/data/` og regenereres med:

```bash
uv run python scripts/fetch_data.py
uv run python scripts/prepare_web_data.py
```

## 1. Kiwi-challenge (7T 3D-MR av hel kiwifrukt)
- **Kilde:** `arvidl/BMED365-2027` — `Lab4-Comp-Imag/Kiwi-challenge/data/`
- **Filer:** `kiwi_20050217191129_131073_RARE_high_res_axial.nii.gz`, `kiwi_micro_gt_labels.nii.gz`, `kiwi_20050217191129_131073_RARE_high_res_axial.json`
- **Opptak:** 7 T Bruker Pharmascan (`RARE`, T2-vektet), Molecular Imaging Center (MIC), Universitetet i Bergen (2005).
- **Pedagogisk rolle:** Intuitiv overgang fra hverdagsverden til 3D medisinsk bildebehandling (tallmatriser, histogrammer, terskling, segmentering og volumestimering — analogi til lesjonsbyrde i hjernen).

## 2. 3D hjerne-MR (MNI ICBM152 T1-vektet mal)
- **Kilde:** `arvidl/BMED365-2027` — `Lab4-Comp-Imag/data/mri/mni_icbm152_t1_tal_nlin_sym_09c.nii.gz`
- **Opptak:** Åpen standardisert gjennomsnittsmal av friske menneskehjerner (ICBM 152 Nonlinear Symmetric 2009c, McConnell Brain Imaging Centre). Helt anonymisert og åpent tilgjengelig.
- **Pedagogisk rolle:** 3D-koordinatsystem $(x,y,z)$, ortogonale snittplan (aksialt, koronalt, sagittalt), vevsfordelinger (grå/hvit substans, CSF), romlig geometri og kantdeteksjon.

## 3. DCE-MRI nyre (4D: rom + tid)
- **Kilde:** `computational-medicine/BMED360-2021` — `Lab5-DCE-MRI/01-dce-mri-kidney-explore.ipynb` (`kidney_capio_20050419_series_13_32.nii.gz` via åpen kurs-Google Drive).
- **Opptak:** Dynamisk kontrastforsterket 3D+tid MR-opptak av menneskenyre over flere tidspunkter.
- **Pedagogisk rolle:** Funksjoner over tid $S(x,y,z,t)$, kontrastopptak i aorta, nyrebark og nyremarg, derivasjon (opptakshastighet), integrasjon (areal under kurven), Patlak-analyse og kompartmentmodeller (filtrasjon/GFR), samt $\mathbb{R}^T$ vektorrom for tidskurver.

## 4. Naturlig scene (hverdagsbilde)
- **Kilde:** `arvidl/BMED365-2027` — `Lab4-Comp-Imag/data/Zebra_running_Ngorongoro.jpg` (Wikimedia Commons).
- **Pedagogisk rolle:** RGB-fargekanaler (3 matriser), mønster/kontrast, romlig frekvens og multimodal bilde–tekst-likhet.
