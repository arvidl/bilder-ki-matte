# Bruk av digitale bilder og KI i matematikkundervisningen
### *Using Digital Images and AI in Mathematics Education*

[![Deploy to GitHub Pages](https://github.com/arvidl/bilder-ki-matte/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/arvidl/bilder-ki-matte/actions/workflows/deploy-pages.yml)

> **Status:** Ressursen er under aktiv utvikling fram mot **Lærernes dag 29. januar 2027** (*Actively developed ahead of Teachers' Day, 29 January 2027*).  
> **Forfatter / Author:** [Arvid Lundervold](https://www.uib.no/finn-ansatte/Arvid.Lundervold) ([English UiB profile](https://www.uib.no/en/find-employees/Arvid.Lundervold)), Institutt for biomedisin, Universitetet i Bergen  
> **Interaktiv nettressurs (GitHub Pages):** **[https://arvidl.github.io/bilder-ki-matte/](https://arvidl.github.io/bilder-ki-matte/)**  
> **Arrangement:** [Lærernes dag (UiB)](https://laerernesdag.kulturoperatorene.no) · [Programside for sesjon S10](https://laerernesdag.kulturoperatorene.no/sesjon/s10)

---

## Norsk (Bokmål)

### Om prosjektet
Representasjon av digitale bilder i rom og tid (som medisinske 3D/4D MR-bildeopptak og hverdagslige motiver) sammen med multimodale KI-modeller illustrerer relevansen av — og motiverer interessen for — matematikk i nær sagt all sin bredde og dybde.

Den interaktive webapplikasjonen er bygget for å leve videre utover selve 30-minuttersforedraget, som en åpen ressurs for inspirasjon, fordypning og klasseromsbruk:

1. **Tre faglige pilarer:**
   - **Digitale bilder i rom og tid:** Naturlig scene (RGB), *Kiwi-challenge* (7T 3D-MR av hel kiwifrukt), 3D hjerne-MR (MNI ICBM152) og 4D DCE-MRI nyre (kontrastopptak over tid).
   - **Multimodal KI (bilde + tekst):** Hvordan bildebiter (*patches*), vektorrom (*embeddings*), kosinuslikhet, matrisemultiplikasjon og softmax kobler språk og bilder — inkludert styrker, begrensninger og hallusinering.
   - **Matematiske spesialiteter (*Six Math Essentials*):** Inspirert av Terence Taos bok *Six Math Essentials: How to Model the World* (2026): **Tall**, **Algebra**, **Geometri**, **Sannsynlighet**, **Analyse** og **Dynamikk**.
2. **Tre brukerstyrte nivåer:**
   - **Ungdomsskole (8.–10. trinn)** · **Videregående skole (1P/1T, R1/R2, S1/S2)** · **Universitet og høyskole**
3. **Tospråklig:** Umiddelbar veksling mellom **norsk (bokmål)** og **engelsk**.
4. **Nivåtilpasset begrepsbank (20 nøkkelbegreper × 3 nivåer):** Søkbar ordliste der hvert begrep (*piksel/voksel*, *kosinuslikhet*, *gradient*, *Patlak-modell*, *softmax*, *hallusinering*, m.m.) forklares både tilpasset valgt nivå og med **side-om-side progresjonsvisning** fra ungdomsskole til universitet.
5. **NotebookLM-inspirert arbeidsflate:**
   - Kilder (`K1`–`K8`) og datavelger til venstre, grafisk utforsking og interaktive bilde-/KI-laber i midten, og studie-/KI-panel til høyre (forklaringer, LK20-oppgaver, quiz, begrepssøk, kildeeksport til Google NotebookLM og modulær KI-chat).

### Åpenhet om KI-bruk — og hvordan lærere kan lage egne matte-verktøy
Denne GitHub Pages-ressursen er utviklet i et samspill mellom **faglærer** (didaktisk visjon, utvalg av ekte UiB-datasett, LK20/Tao-forankring og faglig verifisering) og **KI-kodeassistent** (Google Antigravity / Gemini for oppsett av `uv`-pipeline, React/TypeScript/Canvas-visualiseringer, KaTeX og GitHub Actions). Under fanen **«Dokumentasjon & Bygg med KI»** finner lærere en konkret 5-stegs oppskrift, etikk-/personvernsjekkliste og ferdige kopierbare start-prompter for å lage egne skreddersydde hjelpemidler til sin matematikkundervisning.

### Aktiv KI-chat og lokal live-demo (M4 Max / Ollama / MLX)
Webapplikasjonen kjører 100 % statisk på GitHub Pages uten backend og uten lagrede API-nøkler, og støtter fire moduser i KI-panelet:
1. **Kildebasert studieassistent (standard):** Kjører umiddelbart i alle nettlesere (mobil, nettbrett, skole-Chromebook) med kildehenvisninger fra prosjektets kilder.
2. **Lokal multimodal KI-server (`localhost`):** Perfekt for live-demo fra egen Mac under foredrag (uavhengig av auditoriums-Wi-Fi!). Start f.eks. Ollama med CORS aktivert:
   ```bash
   OLLAMA_ORIGINS="*" ollama serve
   ollama pull gemma3:27b   # eller qwen2.5vl / llama3.2-vision
   ```
   Velg deretter **Lokal server (Ollama / OpenAI-kompatibel)** i KI-panelet for å sende det aktive MR-/Kiwi-bildet og spørsmål direkte til din lokale multimodale modell.
3. **Egen Gemini API-nøkkel (BYOK, valgfritt):** Lagres kun midlertidig i brukerens egen nettleser (`sessionStorage`) for direkte multimodal Gemini-chat.
4. **Eksport til Google NotebookLM:** Last ned en samlet kildepakke (Markdown) med ett klikk for bruk direkte i [Google NotebookLM](https://notebooklm.google.com).

### Kom i gang lokalt

```bash
# 1. Installer Python-miljø med uv
uv sync

# 2. Hent åpne bildedatasett (BMED365-2027 og BMED360-2021) og lag web-optimaliserte datafiler
uv run python scripts/fetch_data.py
uv run python scripts/prepare_web_data.py

# 3. Kjør interaktiv webapplikasjon lokalt
cd app
npm install
npm run dev
```

---

## English

### Overview
Digital images in space and time (from everyday photographs to 3D/4D medical MRI acquisitions) paired with multimodal AI models offer a vivid gateway into mathematics across every educational level. Developed for *Lærernes dag* (Teachers' Day) at the University of Bergen on 29 January 2027 (Session S10), this repository hosts both the talk materials and a standalone, bilingual interactive web resource deployed via GitHub Pages.

### Key Features
- **Three Interdisciplinary Pillars:**
  1. *Digital Images in Space & Time:* Natural RGB scene, the *Kiwi Challenge* (7T 3D MRI of an intact kiwifruit), 3D Brain MRI (MNI ICBM152), and 4D Renal DCE-MRI (contrast perfusion and filtration over time).
  2. *Multimodal AI:* Visual patches, shared image–text embedding geometry (cosine similarity), linear layers, softmax temperature, and live multimodal VLM interaction.
  3. *Six Mathematical Specialties:* Structured around Terence Tao's *Six Math Essentials: How to Model the World* (2026) — **Numbers**, **Algebra**, **Geometry**, **Probability**, **Analysis**, and **Dynamics**.
- **Three Adaptive Levels & Progression Glossary:** Lower Secondary · Upper Secondary · University / Higher Education — including a searchable 20-term glossary with side-by-side 3-level progression comparison.
- **Bilingual UI & Content:** Instant switching between **Norwegian (Bokmål)** and **English**.
- **Built with AI — Educator Playbook:** Transparent explanation of how this GitHub Pages resource was co-developed with AI coding tools (human domain/didactic ownership + AI engineering speed), plus a 5-step guide and copyable starter prompts so mathematics teachers can craft their own custom interactive web tools.
- **NotebookLM-Inspired Studio:** Three-pane workspace combining curated sources, interactive visual labs, level-adapted study guides, classroom tasks, quizzes, concept connections, NotebookLM Markdown export, and a modular AI assistant (instant client-side source RAG, local multimodal Ollama/MLX server for offline live demos, and optional BYOK Gemini API).

### Repository Structure
```text
bilder-ki-matte/
├── pyproject.toml                  # Python environment managed by uv
├── scripts/
│   ├── fetch_data.py               # Reproducibly downloads open MRI/Kiwi/natural datasets
│   └── prepare_web_data.py         # Builds lightweight web-ready slices/volumes in app/public/data/
├── notebooks/                      # Companion Jupyter notebooks (uv / Google Colab)
├── data/                           # Provenance docs (raw NIfTI files live in gitignored data/raw/)
├── app/                            # Static React + TypeScript + Vite + KaTeX web app (GitHub Pages)
├── latex/                          # Printable 2-page teacher handout (LaTeX)
├── slides/                         # 30-minute talk structure and Google Slides notes
└── .github/workflows/
    └── deploy-pages.yml            # Automatic build & deployment to GitHub Pages
```

### Quick Start
```bash
uv sync
uv run python scripts/fetch_data.py
uv run python scripts/prepare_web_data.py

cd app && npm install && npm run dev
```

### GitHub Pages Deployment
1. Push to `main` on GitHub.
2. In your repository settings, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The workflow `.github/workflows/deploy-pages.yml` builds `app/` with the proper base path and publishes the static site automatically.

### Credits & References
- Terence Tao, *Six Math Essentials: How to Model the World* (Quanta Books / Pelican, 2026) — [teorth.github.io/tao-web/six-math-essentials.html](https://teorth.github.io/tao-web/six-math-essentials.html)
- University of Bergen Computational Medicine & Biomedical Imaging courses: [BMED365-2027](https://github.com/arvidl/BMED365-2027/tree/main/Lab4-Comp-Imag) and [BMED360-2021](https://github.com/computational-medicine/BMED360-2021/tree/main/Lab5-DCE-MRI)
