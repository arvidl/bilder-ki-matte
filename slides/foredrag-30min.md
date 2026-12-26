# Disposisjon for foredrag (30 min) — Sesjon S10

**Arrangement:** Lærernes dag, Universitetet i Bergen (Nygårdshøyden), fredag 29. januar 2027  
**Tittel:** *Bruk av digitale bilder og KI i matematikkundervisningen*  
**Målgruppe:** Matematikklærere i ungdomsskole og videregående skole  
**Tid:** 30 minutter (25 min presentasjon/demo + 5 min spørsmål)

---

## Tidsplan og dramaturgi

| Tid | Del | Nøkkelbudskap & Tao-kobling | Live-innslag / Slide |
|---|---|---|---|
| **00–03 min** | **Innledning: Hvorfor bilder + KI i matte?** | KI er ikke magi og ikke bare et «jukseverktøy» — det er anvendt matematikk. Introduser Terence Taos *Six Math Essentials* (Tall, Algebra, Geometri, Sannsynlighet, Analyse, Dynamikk). | Slide 1–2 (Tittel + 3 pilarer) |
| **03–08 min** | **Case 1: Kiwi-challenge (7T MR)** | *«Kan vi telle frøene i en kiwi uten å skjære den opp?»* Et digitalt bilde er en matrise av tall. Histogram, terskling ($a \cdot I + b$) og areal/volum. Klinisk analogi: lesjonsbyrde i hjernen. (**Tall, Algebra, Geometri**) | Slide 3–4 + **Live i Kiwi-lab** (zoom til tallmatrise & terskel) |
| **08–13 min** | **Case 2: 3D hjerne-MR (rom)** | Fra frukt til menneskehjerne: $(x, y, z)$-koordinater, aksial/koronal/sagittal snittvisning, grå/hvit substans og usikkerhet i vevsgrenser. Vis hvordan nivåvelgeren skalerer fra 8.–10. trinn til R1/R2 og universitet. (**Geometri, Sannsynlighet**) | Slide 5–6 + **Live i 3D Hjerne-lab** |
| **13–19 min** | **Case 3: DCE-MRI nyre (rom + tid)** | Nå skrur vi på tiden $t$: kontrastvæske i aorta → nyrebark → nyremarg. Tidskurver $C(t)$, stigningstall (derivert), areal under kurven (integral) og Patlak-modell for nyrefiltrasjon (GFR). (**Analyse, Dynamikk**) | Slide 7–8 + **Live i DCE-MRI Nyre-lab** (avspilling + ROI-kurver) |
| **19–24 min** | **Multimodal KI: Der bilde og tekst møtes** | Hvordan «ser» en multimodal KI-modell et bilde? Bildebiter (patches), vektorrom (kosinuslikhet mellom bilde og tekst), matriser og softmax-sannsynlighet. **Live demo på M4 Max:** lokal multimodal modell beskriver MR-/Kiwi-snitt — og vi viser både styrker og hallusinasjonsrisiko! | Slide 9–10 + **Live i Multimodal KI-lab + lokal VLM-chat** |
| **24–26 min** | **Det digitale artifaktet & lag ditt eget med KI** | Vis grafisk inngangskart, nivåvelger, 3-nivås begrepsbank, NotebookLM-studio, og løft frem at **selve GitHub Pages-ressursen er laget i samspill med KI** — og at lærerne selv kan bruke start-promptene til å bygge egne matte-hjelpemidler. | Slide 11 (Stor QR-kode til GitHub Pages + start-prompter) |
| **26–30 min** | **Spørsmål og samtale** | Åpen diskusjon med lærerne. | Slide 12 (Kontakt & lenker) |

---

## Sikkerhetsnett for foredraget (live-demo-sjekkliste)
- [ ] Kjør webappen også lokalt (`npm run dev` / `npm run preview`) som backup for auditoriets Wi-Fi.
- [ ] Start lokal multimodal modell på M4 Max (f.eks. `OLLAMA_ORIGINS="*" ollama serve` med `gemma3:27b` eller `qwen2.5vl`) og forhåndslast modellen i minnet før foredraget.
- [ ] Ha 2–3 korte skjermopptak/skjermbilder i backup-slides dersom noe skulle henge.
