import type {
  CuratedSource,
  LabGuide,
  QuizItem,
  TaoPillar,
} from "../types";

export const CURATED_SOURCES: CuratedSource[] = [
  {
    id: "K1",
    shortTitle: { nb: "Kiwi-challenge (7T MR)", en: "Kiwi Challenge (7T MRI)" },
    fullTitle: {
      nb: "K1 · 7T 3D-MR av hel kiwifrukt (BMED365-2027, UiB)",
      en: "K1 · 7T 3D MRI of Intact Kiwifruit (BMED365-2027, UiB)",
    },
    category: "images",
    origin: "arvidl/BMED365-2027/Lab4-Comp-Imag/Kiwi-challenge",
    summary: {
      nb: "Et 7 Tesla høyoppløselig T2-vektet 3D MR-opptak (256×256×128 voksler) av en hel kiwifrukt fra Molecular Imaging Center (UiB). Vannrik gel lyser sterkt, mens frø, kjerne (columella) og skall vises mørke. Analogien til medisinsk bildeanalyse er slående: erstatt kiwien med en hjerne og frøene med MS-lesjoner eller mikroblødninger.",
      en: "A 7 Tesla high-resolution T2-weighted 3D MRI scan (256×256×128 voxels) of an intact kiwifruit from the Molecular Imaging Center (UiB). Water-rich locular gel appears bright while seeds, central columella, and peel appear dark. Clinically analogous to counting focal lesions (e.g., MS plaques or microbleeds) in a human brain.",
    },
    keyFacts: {
      nb: [
        "Opprinnelig oppløsning: 0,234 × 0,234 × 0,500 mm per voksel (T2-vektet 2D RARE).",
        "Manuell fasit (ground truth) markerer 98 enkeltfrø i et kalibrert delvolum — hele kiwien har anslagsvis 1 000–1 650 frø.",
        "«Lesjonsbyrde»-analogi: volumfraksjonen V_frø / V_kiwi beregnes ved enkel vokselopptelling ganget med vokselvolumet.",
      ],
      en: [
        "Native resolution: 0.234 × 0.234 × 0.500 mm per voxel (T2-weighted 2D RARE).",
        "Manual ground truth annotates 98 individual seeds in a calibrated sub-ROI; the whole fruit contains ~1,000–1,650 seeds.",
        "'Lesion load' analogy: volume fraction V_seeds / V_kiwi computed directly from voxel counts × physical voxel volume.",
      ],
    },
    linkedView: "kiwi",
    linkedTao: ["numbers", "algebra", "geometry", "probability"],
  },
  {
    id: "K2",
    shortTitle: { nb: "3D Hjerne-MR (ICBM152)", en: "3D Brain MRI (ICBM152)" },
    fullTitle: {
      nb: "K2 · 3D T1-vektet hjerne-MR (MNI ICBM152, BMED365-2027)",
      en: "K2 · 3D T1-Weighted Brain MRI (MNI ICBM152, BMED365-2027)",
    },
    category: "images",
    origin: "arvidl/BMED365-2027/Lab4-Comp-Imag/data/mri/mni_icbm152_t1_tal_nlin_sym_09c.nii.gz",
    summary: {
      nb: "En åpen, helt anonymisert 3D T1-vektet gjennomsnittsmal av friske menneskehjerner (1 mm isotrope voksler). Gjør det mulig å utforske 3D-koordinatsystemet (x, y, z), tre ortogonale snittplan (aksialt, koronalt, sagittalt), vevsfordelinger (CSF, grå substans, hvit substans) og romlige kanter.",
      en: "An open, standardized 3D T1-weighted human brain template (1 mm isotropic voxels). Ideal for exploring 3D coordinate systems (x, y, z), orthogonal slicing planes (axial, coronal, sagittal), tissue intensity distributions (CSF, gray matter, white matter), and spatial edge gradients.",
    },
    keyFacts: {
      nb: [
        "Hver voksel har fysiske koordinater i millimeter og én intensitetsverdi I(x, y, z).",
        "På T1-vektet MR er cerebrospinalvæske (CSF) mørk, grå substans middels grå, og hvit substans lys.",
        "Gradientoperatorer (Sobel) bruker tilnærmede partielle deriverte for å fremheve grenser mellom hjernebark og væske.",
      ],
      en: [
        "Each voxel carries physical coordinates in millimeters and a scalar intensity I(x, y, z).",
        "In T1-weighted MRI, cerebrospinal fluid (CSF) is dark, gray matter is intermediate, and white matter is bright.",
        "Gradient operators (Sobel) approximate partial derivatives to detect boundaries between cortex and fluid.",
      ],
    },
    linkedView: "brain",
    linkedTao: ["geometry", "probability", "analysis"],
  },
  {
    id: "K3",
    shortTitle: { nb: "DCE-MRI Nyre (4D)", en: "Renal DCE-MRI (4D)" },
    fullTitle: {
      nb: "K3 · Dynamisk kontrastforsterket nyre-MR i rom og tid (BMED360-2021)",
      en: "K3 · Dynamic Contrast-Enhanced Renal MRI in Space & Time (BMED360-2021)",
    },
    category: "images",
    origin: "computational-medicine/BMED360-2021/Lab5-DCE-MRI",
    summary: {
      nb: "Et 4D (3D + tid) kontrastforsterket MR-opptak av nyrer over 20 tidspunkter (Δt ≈ 2,5 s). Viser hvordan kontrastmiddel ankommer via aorta, lyser opp nyrebarken raskt og filtreres videre til nyremargen. Hver piksel blir en tidsfunksjon C(t) — og samtidig en vektor i R^20 som kan grupperes med K-means.",
      en: "A 4D (3D + time) contrast-enhanced MRI acquisition of human kidneys across 20 timepoints (Δt ≈ 2.5 s). Shows tracer arrival via the aorta, rapid cortical uptake, and delayed filtration into the renal medulla. Every pixel is both a curve C(t) and a vector in R^20 amenable to K-means clustering.",
    },
    keyFacts: {
      nb: [
        "Kontrastkurven i aorta fungerer som arteriell inndatafunksjon (AIF) for fysiologiske kompartmentmodeller.",
        "Opptakshastigheten er den deriverte dC/dt, total eksponering er integralet ∫C(t)dt, og Patlak-plottet lineariserer filtrasjonshastigheten (GFR).",
        "K-means i R^20 skiller automatisk bakgrunn, lever, nyremarg og nyrebark basert utelukkende på form på tidskurvene.",
      ],
      en: [
        "The aortic enhancement curve serves as the Arterial Input Function (AIF) in physiological compartment models.",
        "Uptake rate is the derivative dC/dt, cumulative exposure is the integral ∫C(t)dt, and Patlak analysis linearizes filtration rate (GFR).",
        "K-means clustering in R^20 separates background, liver, medulla, and cortex purely from time-course geometry.",
      ],
    },
    linkedView: "kidney",
    linkedTao: ["analysis", "dynamics", "geometry", "algebra"],
  },
  {
    id: "K4",
    shortTitle: { nb: "Naturlig scene (RGB)", en: "Natural Scene (RGB)" },
    fullTitle: {
      nb: "K4 · Digitalt fargebilde som 3-kanals tallmatrise (Zebra, Ngorongoro)",
      en: "K4 · Digital Color Photograph as a 3-Channel Numerical Tensor (Zebra, Ngorongoro)",
    },
    category: "images",
    origin: "arvidl/BMED365-2027/Lab4-Comp-Imag/data/Zebra_running_Ngorongoro.jpg",
    summary: {
      nb: "Et fargefotografi består av tre overlappende tallmatriser — Rød (R), Grønn (G) og Blå (B) — der hver piksel har tre heltall mellom 0 og 255. Perfekt inngang før medisinske 3D/4D-bilder.",
      en: "A color photograph consists of three stacked numerical matrices — Red (R), Green (G), and Blue (B) — each storing integers from 0 to 255. An intuitive stepping stone before 3D/4D medical MRI.",
    },
    keyFacts: {
      nb: [
        "Et bilde på 480 × 320 piksler i RGB inneholder 480 × 320 × 3 = 460 800 tall.",
        "Gråtoneverdi beregnes som en vektet lineærkombinasjon: Y = 0,299 R + 0,587 G + 0,114 B.",
        "Lysstyrke og kontrast er en lineær funksjon f(I) = a·I + b.",
      ],
      en: [
        "A 480 × 320 RGB photo stores 480 × 320 × 3 = 460,800 numbers.",
        "Luminance grayscale is a weighted linear combination: Y = 0.299 R + 0.587 G + 0.114 B.",
        "Brightness and contrast adjustments are a linear function f(I) = a·I + b.",
      ],
    },
    linkedView: "natural",
    linkedTao: ["numbers", "algebra"],
  },
  {
    id: "K5",
    shortTitle: { nb: "Taos Six Math Essentials", en: "Tao's Six Math Essentials" },
    fullTitle: {
      nb: "K5 · Terence Tao: Six Math Essentials — How to Model the World (2026)",
      en: "K5 · Terence Tao: Six Math Essentials — How to Model the World (2026)",
    },
    category: "math",
    origin: "https://teorth.github.io/tao-web/six-math-essentials.html",
    summary: {
      nb: "Fields-medaljevinner Terence Tao samler matematisk modellering rundt seks grunnpilarer: Tall (kvantitativ tenkning), Algebra (abstraksjon), Geometri (beregne utover det vi ser), Sannsynlighet (navigere usikkerhet), Analyse (temme det svært store og små) og Dynamikk (endringens matematikk).",
      en: "Fields Medalist Terence Tao organizes mathematical modeling around six pillars: Numbers (quantitative thinking), Algebra (abstraction), Geometry (calculating beyond what we can see), Probability (navigating uncertainty), Analysis (taming the very large and small), and Dynamics (the mathematics of change).",
    },
    keyFacts: {
      nb: [
        "Matematikk er ikke isolerte oppskrifter, men seks sammenvevde linser for å modellere virkeligheten.",
        "Alle seks søylene opptrer samtidig i moderne medisinsk bildebehandling og multimodal generativ KI.",
      ],
      en: [
        "Mathematics is not isolated procedures, but six interconnected lenses for modeling reality.",
        "All six essentials operate simultaneously inside modern medical imaging and multimodal generative AI.",
      ],
    },
    linkedView: "hub",
    linkedTao: ["numbers", "algebra", "geometry", "probability", "analysis", "dynamics"],
  },
  {
    id: "K6",
    shortTitle: { nb: "Multimodal KI & VLM", en: "Multimodal AI & VLMs" },
    fullTitle: {
      nb: "K6 · Multimodale språkmodeller (bilde + tekst) og underliggende matematikk",
      en: "K6 · Multimodal Vision-Language Models (Image + Text) & Mathematical Foundations",
    },
    category: "ai",
    origin: "Vision Transformers (ViT), CLIP/SigLIP, Attention & Softmax",
    summary: {
      nb: "Multimodale KI-modeller (som Gemini, Gemma 3 og Qwen2.5-VL) deler et bilde i små lapper (patches), projiserer både bildebiter og tekst-tokens inn i et felles vektorrom, kobler dem med skalarprodukt og oppmerksomhetsvekter (attention), og genererer svar ord for ord via softmax-sannsynligheter.",
      en: "Multimodal AI models (such as Gemini, Gemma 3, and Qwen2.5-VL) split images into patches, project visual patches and text tokens into a shared vector space, link them through dot-product attention, and sample answers token-by-token from softmax probabilities.",
    },
    keyFacts: {
      nb: [
        "Likhet mellom et bilde og en tekstbeskrivelse måles geometrisk med kosinuslikhet: cos(θ) = (u · v) / (||u|| ||v||).",
        "Temperaturparameteren T i softmax styrer balansen mellom presisjon (lav T) og kreativitet/hallusinering (høy T).",
        "KI «forstår» ikke anatomi som en lege — den beregner betingede sannsynligheter, og kan derfor hallusinere troverdig lydende feil.",
      ],
      en: [
        "Image–text alignment is measured geometrically via cosine similarity: cos(θ) = (u · v) / (||u|| ||v||).",
        "Softmax temperature T controls precision (low T) vs. diversity and hallucination risk (high T).",
        "AI does not 'understand' anatomy like a clinician — it computes conditional probabilities and can hallucinate plausible errors.",
      ],
    },
    linkedView: "multimodal",
    linkedTao: ["algebra", "geometry", "probability", "analysis"],
  },
  {
    id: "K7",
    shortTitle: { nb: "LK20 & Fagdidaktikk", en: "Curriculum & Didactics" },
    fullTitle: {
      nb: "K7 · Kobling til LK20 (ungdomsskole og VGS) og didaktisk bruk i klasserommet",
      en: "K7 · Curriculum Alignment (Norwegian LK20 / Secondary) & Classroom Didactics",
    },
    category: "math",
    origin: "Udir LK20 Matematikk (1–10, 1P, 1T, R1, R2, S1, S2)",
    summary: {
      nb: "Digitale bilder og KI kobler direkte til kjerneelementene i LK20: utforsking og problemløsing, modellering og anvendelser, resonnering og argumentasjon, representasjon og kommunikasjon, abstraksjon og generalisering.",
      en: "Digital images and AI connect directly to core mathematics competencies: exploration and problem solving, modeling and applications, representation and communication, abstraction, and computational thinking.",
    },
    keyFacts: {
      nb: [
        "Ungdomsskole (8.–10. trinn): tallsystemer, koordinatsystem, prosent/andeler, areal/volum, statistikk og enkel programmering.",
        "Videregående (1T/1P, R1/R2, S1/S2): lineære funksjoner, vektorer og skalarprodukt, derivasjon, integrasjon, differensialligninger og sannsynlighet.",
        "Kritisk KI-kompetanse: elever som ser matematikken bak KI, blir bedre til å vurdere feilkilder og hallusinering.",
      ],
      en: [
        "Lower Secondary: number sense, coordinate systems, percentages/ratios, area/volume, histograms, and introductory coding.",
        "Upper Secondary: linear functions, vectors and dot products, derivatives, integrals, differential equations, and probability.",
        "Critical AI literacy: students who see the math beneath AI evaluate uncertainty and hallucinations much more critically.",
      ],
    },
    linkedView: "docs",
    linkedTao: ["numbers", "algebra", "geometry", "probability", "analysis", "dynamics"],
  },
  {
    id: "K8",
    shortTitle: { nb: "Bygg egne verktøy med KI", en: "Build Tools with AI" },
    fullTitle: {
      nb: "K8 · Åpenhet om KI i utviklingen & oppskrift for lærere (GitHub Pages)",
      en: "K8 · Transparency on AI Creation & Educator Playbook (GitHub Pages)",
    },
    category: "ai",
    origin: "Menneske + KI-samarbeid (Google Antigravity / Gemini + GitHub Pages)",
    summary: {
      nb: "Denne ressursen er utviklet i samspill mellom faglærer (didaktisk visjon, ekte UiB-data, faglig kontroll) og KI-kodeassistent (rask bygging av Python-pipeline, interaktiv webapplikasjon og GitHub Pages). Matematikklærere kan bruke samme metode til å lage egne, skreddersydde hjelpemidler for sin klasse.",
      en: "This resource was created through human–AI collaboration: the educator provided pedagogical design, authentic UiB datasets, and mathematical verification while an AI coding assistant accelerated the Python pipeline, interactive web app, and GitHub Pages setup. Math teachers can apply the same workflow to build bespoke tools for their classes.",
    },
    keyFacts: {
      nb: [
        "Én frittstående HTML-fil eller en gratis GitHub Pages-side kjører direkte på skole-PC, Chromebook, nettbrett og mobil.",
        "Start med ett tydelig læringsmål (LK20), gi en presis prompt, verifiser matematikken selv og vær åpen om KI-bruk.",
        "Last aldri opp personopplysninger om elever eller ikke-anonymiserte helsedata til eksterne KI-verktøy.",
      ],
      en: [
        "A single standalone HTML file or free GitHub Pages site runs instantly on school laptops, Chromebooks, tablets, and phones.",
        "Start from one learning goal, write a clear prompt, manually verify formulas/edge cases, and disclose AI usage transparently.",
        "Never upload student personal data or non-anonymized clinical data to external AI tools.",
      ],
    },
    linkedView: "docs",
    linkedTao: ["numbers", "algebra", "geometry", "probability", "analysis", "dynamics"],
  },
];

export const TAO_PILLARS: TaoPillar[] = [
  {
    id: "numbers",
    number: 1,
    color: "#0284c7",
    name: { nb: "Tall", en: "Numbers" },
    taoSubtitle: {
      nb: "Porten til kvantitativ tenkning",
      en: "The gateway to quantitative thinking",
    },
    imageBridge: {
      nb: "Hver piksel og voksel i et fotografi eller MR-bilde er et tall — fra 0 (svart) til 255 (hvitt) eller 16-bits MR-signal.",
      en: "Every pixel and voxel in a photograph or MRI scan is a number — from 0 (black) to 255 (white) or 16-bit MRI intensity.",
    },
    aiBridge: {
      nb: "Tekst gjøres om til token-ID-er og bilder til tallmatriser; hele KI-modellen regner utelukkende på flyttall.",
      en: "Text is mapped to token IDs and images to numerical tensors; the entire AI model computes solely with floating-point numbers.",
    },
    relatedViews: ["natural", "kiwi"],
    relatedSources: ["K1", "K4", "K5"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Et digitalt bilde er ikke maling på et lerret, men et stort rutenett fullt av tall! Jo høyere tall (fra 0 til 255), desto lysere er ruten.",
          en: "A digital image is not paint on canvas — it is a giant grid of numbers! The higher the number (from 0 to 255), the brighter the square.",
        },
        mathDetail: {
          nb: "I et 8-bits gråtonebilde bruker hver piksel $2^8 = 256$ mulige verdier (fra $0$ til $255$). I et fargebilde (RGB) har hver piksel tre tall: $(R, G, B)$, som gir $256^3 = 16\\,777\\,216$ mulige farger. I et 3D MR-bilde av en kiwi med $256 \\times 256 \\times 128$ voksler har vi over $8{,}3$ millioner tall!",
          en: "An 8-bit grayscale image assigns each pixel $2^8 = 256$ possible values ($0$ to $255$). An RGB color image stores three numbers $(R, G, B)$ per pixel, giving $256^3 = 16,777,216$ colors. Our 3D kiwifruit MRI ($256 \\times 256 \\times 128$ voxels) contains over $8.3$ million numbers!",
        },
        formulaLatex: "N_{\\text{voksler}} = 256 \\times 256 \\times 128 = 8\\,388\\,608, \\qquad 2^8 = 256",
        curriculumTag: {
          nb: "LK20 8.–10. trinn · Tallforståelse, potenser, store tall og prosent",
          en: "Lower Secondary · Place value, powers of 2, large numbers, percentages",
        },
        classroomTask: {
          nb: "Åpne Kiwi-laben og slå på «Tallmatrise-zoom». Be elevene finne mørke frø-piksler (< 55) og lys gel (> 150), og beregne hvor mange prosent av et 8×8-utsnitt som er frø.",
          en: "Open the Kiwi Lab and enable 'Pixel Matrix Zoom'. Ask students to spot dark seed pixels (< 55) vs. bright gel (> 150) and compute the seed percentage in an 8×8 patch.",
        },
        keyTakeaway: {
          nb: "Når bilder blir tall, kan datamaskiner måle, telle og sammenligne ting øyet bare kan gjette.",
          en: "Once images become numbers, computers can measure, count, and compare what the eye can only guess.",
        },
      },
      vgs: {
        summary: {
          nb: "Kvantisering, bitdybde og skalering avgjør hvor mye informasjon et digitalt bilde eller en KI-modell kan representere — og hvor mye minne det krever.",
          en: "Quantization, bit depth, and scaling govern how much information a digital image or AI model can represent — and how much memory it requires.",
        },
        mathDetail: {
          nb: "Et 3D-volum med oppløsning $W \\times H \\times D$ og bitdybde $b$ krever $W \\cdot H \\cdot D \\cdot b / 8$ byte ukomprimert. Når vi normaliserer rå MR-verdier $I \\in [I_{\\min}, I_{\\max}]$ til $[0, 255]$, bruker vi affin skalering. Tilsvarende lagrer store KI-modeller milliarder av parametere i 16-bits eller 4-bits kvantiserte tall.",
          en: "A 3D volume of size $W \\times H \\times D$ at bit depth $b$ takes $W \\cdot H \\cdot D \\cdot b / 8$ uncompressed bytes. Mapping raw MRI intensities $I \\in [I_{\\min}, I_{\\max}]$ to $[0, 255]$ uses affine rescaling. Similarly, modern LLMs quantize billions of weights into 16-bit or 4-bit numbers.",
        },
        formulaLatex: "I_{\\text{norm}} = \\operatorname{clip}\\!\\left(255 \\cdot \\frac{I - I_{\\text{lav}}}{I_{\\text{høy}} - I_{\\text{lav}}},\\; 0,\\; 255\\right)",
        curriculumTag: {
          nb: "LK20 VGS (1P/1T/R1) · Eksponentialvekst, skalering og numerisk representasjon",
          en: "Upper Secondary · Exponential scaling, normalization, quantization",
        },
        classroomTask: {
          nb: "La elevene beregne minnebehovet til en 4D DCE-MRI nyreserie (256×256×20×20 i 16-bit) sammenlignet med 1-bits binærmaske — og drøfte hva informasjon som går tapt ved kvantisering.",
          en: "Have students calculate the memory footprint of the 4D kidney DCE-MRI (256×256×20×20 in 16-bit) vs. a 1-bit binary mask, discussing what quantization loses.",
        },
        keyTakeaway: {
          nb: "Valg av tallrepresentasjon er en balanse mellom presisjon, støy og regnekostnad.",
          en: "Choosing a numerical representation balances precision, noise, and computational cost.",
        },
      },
      universitet: {
        summary: {
          nb: "Fra diskrete tensorer $I \\in \\mathbb{R}^{C \\times D \\times H \\times W}$ til flyttalls-kvantisering (FP16/BF16/INT4) og informasjonsteoretisk entropi i bildedata.",
          en: "From discrete tensors $I \\in \\mathbb{R}^{C \\times D \\times H \\times W}$ to floating-point quantization (FP16/BF16/INT4) and information-theoretic entropy in imaging.",
        },
        mathDetail: {
          nb: "Rå MR-data i 7T Kiwi-opptaket har 16-bits dynamisk område ($[71, 32766]$) der robuste persentilgrenser ($P_{1}, P_{99.5}$) hindrer at uteliggere komprimerer vevskontrasten. Shannon-entropien $H(I) = -\\sum_k p_k \\log_2 p_k$ måler effektiv bitdybde per voksel og gir nedre grense for tapsfri kompresjon.",
          en: "Raw 7T Kiwi MRI data spans 16-bit dynamic range ($[71, 32766]$); percentile windowing ($P_{1}, P_{99.5}$) prevents outliers from crushing tissue contrast. Shannon entropy $H(I) = -\\sum_k p_k \\log_2 p_k$ quantifies effective bits per voxel and lower-bounds lossless compression.",
        },
        formulaLatex: "H(I) = -\\sum_{k=0}^{255} p_k \\log_2 p_k \\quad \\text{[bit/piksel]}",
        curriculumTag: {
          nb: "Universitet · Numerisk analyse, informasjonsteori og kvantisering i dyp læring",
          en: "University · Numerical analysis, information theory, and deep learning quantization",
        },
        classroomTask: {
          nb: "Diskuter hvorfor 7T MR-opptak krever robust persentilnormalisering før trening av 3D U-Net, og sammenlign med kvantisering av vekter i lokale VLM-er (Q4 vs. FP16 på M4 Max).",
          en: "Discuss why 7T MRI requires robust percentile normalization before 3D U-Net training, comparing with weight quantization in local VLMs (Q4 vs. FP16 on Apple Silicon).",
        },
        keyTakeaway: {
          nb: "Tallformat og normalisering er ofte avgjørende for om en modell konvergerer eller feiler på nye skannere.",
          en: "Numerical scaling and precision often determine whether a model generalizes or fails across scanners.",
        },
      },
    },
  },
  {
    id: "algebra",
    number: 2,
    color: "#7c3aed",
    name: { nb: "Algebra", en: "Algebra" },
    taoSubtitle: {
      nb: "Porten til abstraksjon",
      en: "The gateway to abstraction",
    },
    imageBridge: {
      nb: "Lysstyrke og kontrast er lineære funksjoner a·I + b; filtre, rotasjoner og RGB→gråtone er matriseoperasjoner.",
      en: "Brightness and contrast are linear functions a·I + b; filters, rotations, and RGB→grayscale are matrix operations.",
    },
    aiBridge: {
      nb: "Hvert lag i en KI-modell er en matrisemultiplikasjon pluss en ikke-lineær funksjon: y = σ(Wx + b).",
      en: "Every layer in an AI model is a matrix multiplication plus a nonlinearity: y = σ(Wx + b).",
    },
    relatedViews: ["natural", "kiwi", "multimodal"],
    relatedSources: ["K4", "K5", "K6"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Med én enkel formel kan vi endre alle 100 000 pikslene i et bilde samtidig! Algebra lar oss beskrive en regel én gang i stedet for piksel for piksel.",
          en: "With a single formula we can transform all 100,000 pixels in an image at once! Algebra lets us write one general rule instead of editing pixel by pixel.",
        },
        mathDetail: {
          nb: "Når du skrur opp kontrast ($a$) og lysstyrke ($b$) på mobilen eller på et MR-bilde, regner maskinen ut $I_{\\text{ny}} = a \\cdot I + b$ for hver eneste piksel! Og for å gjøre et fargebilde til svart-hvitt tar den et vektet gjennomsnitt av Rød, Grønn og Blå.",
          en: "When you adjust contrast ($a$) and brightness ($b$) on a phone or MRI console, the computer evaluates $I_{\\text{new}} = a \\cdot I + b$ for every pixel! Converting color to grayscale is simply a weighted average of Red, Green, and Blue.",
        },
        formulaLatex: "I_{\\text{ny}} = a \\cdot I + b, \\qquad Y = 0{,}299 R + 0{,}587 G + 0{,}114 B",
        curriculumTag: {
          nb: "LK20 8.–10. trinn · Bokstavregning, formler og lineære sammenhenger",
          en: "Lower Secondary · Variables, formulas, and linear expressions",
        },
        classroomTask: {
          nb: "I «Naturlig scene (RGB)»: la elevene sette a = -1 og b = 255. Hva skjer med bildet? (Negativt bilde!) Be dem finne hvilken a og b som gjør mørke områder tydeligere.",
          en: "In 'Natural Scene (RGB)': ask students to set a = -1 and b = 255. What happens? (Image negative!) Then ask them to tune a and b to brighten dark areas.",
        },
        keyTakeaway: {
          nb: "Algebra er det som gjør én enkel idé brukbar på millioner av piksler — og milliarder av KI-beregninger.",
          en: "Algebra turns a single rule into a superpower applied across millions of pixels — and billions of AI weights.",
        },
      },
      vgs: {
        summary: {
          nb: "Lineære transformasjoner, matriser og ikke-lineære aktiveringsfunksjoner binder klassisk bildebehandling direkte sammen med moderne nevrale nettverk.",
          en: "Linear transformations, matrices, and nonlinear activation functions link classical image processing directly to modern neural networks.",
        },
        mathDetail: {
          nb: "Et helt bildefilter (konvolusjon) er en vektet sum over nabopiksler. Et lag i en språk- eller bildemodell gjør nøyaktig den samme lineære algebraen: det multipliserer inndatavektoren $\\mathbf{x}$ med en vektmatrise $W$, legger til $\\mathbf{b}$ og bruker en aktiveringsfunksjon $\\sigma$ (f.eks. ReLU eller GELU).",
          en: "An image filter (convolution) is a weighted sum over neighboring pixels. A layer in a vision or language model performs the same linear algebra: multiplying input vector $\\mathbf{x}$ by weight matrix $W$, adding bias $\\mathbf{b}$, and applying a nonlinearity $\\sigma$ (like ReLU or GELU).",
        },
        formulaLatex: "\\mathbf{y} = \\sigma(W\\mathbf{x} + \\mathbf{b}), \\qquad \\operatorname{ReLU}(z) = \\max(0, z)",
        curriculumTag: {
          nb: "LK20 VGS (1T/R1/R2) · Lineære funksjoner, matriser, vektorer og sammensatte funksjoner",
          en: "Upper Secondary · Linear mappings, matrices, composite functions",
        },
        classroomTask: {
          nb: "Vis hvordan to lineære lag etter hverandre ($W_2(W_1 \\mathbf{x})$) bare blir én ny matrise — og la elevene oppdage hvorfor ikke-lineariteten $\\sigma$ er helt nødvendig for at «dype» nettverk skal være dype!",
          en: "Show that composing two linear layers ($W_2(W_1\\mathbf{x})$) collapses into a single matrix — letting students discover why the nonlinearity $\\sigma$ is essential for deep learning!",
        },
        keyTakeaway: {
          nb: "Bak «kunstig intelligens» skjuler det seg sammensatte funksjoner og enormt mange matrisemultiplikasjoner.",
          en: "Beneath 'artificial intelligence' lie composite functions and massive cascades of matrix multiplications.",
        },
      },
      universitet: {
        summary: {
          nb: "Fra lineære operatorer og SVD/lavrang-kompresjon i bildebehandling til skalert indreprodukt-oppmerksomhet (Attention) i multimodale transformere.",
          en: "From linear operators and SVD/low-rank approximation in imaging to Scaled Dot-Product Attention in multimodal transformers.",
        },
        mathDetail: {
          nb: "I en multimodal transformer projiseres både visuelle patch-embeddings og tekst-tokens til spørringer $Q$, nøkler $K$ og verdier $V$ via lærte lineære avbildninger ($Q = XW_Q$, $K = XW_K$, $V = XW_V$). Oppmerksomhetsmekanismen kobler hvilke bildebiter som er relevante for hvert ord i spørsmålet gjennom ren matrisealgebra.",
          en: "In a multimodal transformer, both visual patch embeddings and text tokens are linearly projected into queries $Q = XW_Q$, keys $K = XW_K$, and values $V = XW_V$. Cross-modal attention binds image patches to text tokens via pure matrix algebra.",
        },
        formulaLatex: "\\operatorname{Attention}(Q, K, V) = \\operatorname{softmax}\\!\\left(\\frac{QK^{\\top}}{\\sqrt{d_k}}\\right) V",
        curriculumTag: {
          nb: "Universitet · Lineær algebra, bilineære former og transformer-arkitektur",
          en: "University · Linear algebra, bilinear forms, and transformer architectures",
        },
        classroomTask: {
          nb: "Utled hvorfor skaleringen $1/\\sqrt{d_k}$ bevarer variansen til $q \\cdot k$ når komponentene har varians 1, og hvordan dette hindrer mettede gradienter i softmax.",
          en: "Derive why scaling by $1/\\sqrt{d_k}$ preserves unit variance of $q \\cdot k$, preventing gradient saturation in softmax.",
        },
        keyTakeaway: {
          nb: "Abstraksjon i lineær algebra lar samme arkitektur (Transformer) behandle tekst, 2D-bilder og 3D/4D-MR i ett felles rammeverk.",
          en: "Linear-algebraic abstraction allows a single architecture (the Transformer) to unify text, 2D images, and 3D/4D MRI.",
        },
      },
    },
  },
  {
    id: "geometry",
    number: 3,
    color: "#0d9488",
    name: { nb: "Geometri", en: "Geometry" },
    taoSubtitle: {
      nb: "Å beregne utover det vi kan se",
      en: "Calculating beyond what we can see",
    },
    imageBridge: {
      nb: "3D-koordinater (x, y, z) og ortogonale snittplan i hjerne- og kiwi-MR, pluss volum av usynlige indre strukturer.",
      en: "3D coordinates (x, y, z) and orthogonal slices in brain and kiwi MRI, plus volume of unseen internal structures.",
    },
    aiBridge: {
      nb: "I multimodale KI-modeller blir både et bilde og en setning punkter/vektorer i et felles rom — likhet er vinkelen mellom dem!",
      en: "In multimodal AI, both an image and a sentence become vectors in a shared space — semantic similarity is the angle between them!",
    },
    relatedViews: ["brain", "kiwi", "multimodal"],
    relatedSources: ["K1", "K2", "K6"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Med et 3D-koordinatsystem $(x, y, z)$ kan leger «skjære» virtuelt gjennom en hjerne eller en kiwi i tre retninger — og måle areal og volum uten operasjon!",
          en: "With a 3D coordinate system $(x, y, z)$, doctors can slice virtually through a brain or kiwifruit along three axes — measuring area and volume without a knife!",
        },
        mathDetail: {
          nb: "Hver liten kube (voksel) i et 3D MR-bilde har en fysisk størrelse i millimeter, f.eks. $0{,}47 \\times 0{,}47 \\times 1{,}0\\text{ mm}^3$. Hvis vi teller hvor mange voksler som tilhører frøene eller hele kiwien, finner vi volumet ved å gange antall voksler med volumet av én voksel.",
          en: "Each tiny cube (voxel) in a 3D MRI has a real physical size in millimeters, e.g., $0.47 \\times 0.47 \\times 1.0\\text{ mm}^3$. Counting voxels inside the seeds or whole fruit gives the exact volume: voxel count times single-voxel volume.",
        },
        formulaLatex: "V = N_{\\text{voksler}} \\cdot (\\Delta x \\cdot \\Delta y \\cdot \\Delta z)",
        curriculumTag: {
          nb: "LK20 8.–10. trinn · Koordinatsystem, romgeometri, areal og volum",
          en: "Lower Secondary · Coordinate systems, 3D geometry, area, and volume",
        },
        classroomTask: {
          nb: "Åpne «3D Hjerne-MR» og klikk i krysset mellom aksialt, koronalt og sagittalt snitt. Be elevene forklare hvilken akse (x, y eller z) som endrer seg når de flytter oppover, forover eller til høyre.",
          en: "Open '3D Brain MRI' and click across axial, coronal, and sagittal views. Ask students which coordinate (x, y, or z) changes as they move up, forward, or right.",
        },
        keyTakeaway: {
          nb: "Geometri gir oss «røntgensyn»: vi kan beregne form og volum inni noe vi aldri har åpnet.",
          en: "Geometry gives us 'X-ray vision': we can compute shape and volume inside objects we never open.",
        },
      },
      vgs: {
        summary: {
          nb: "Skalarproduktet fra R1/R2 brukes direkte inne i multimodal KI for å måle hvor godt en tekstbeskrivelse passer til et bilde!",
          en: "The dot product from high-school vector geometry is used directly inside multimodal AI to measure how well a text caption matches an image!",
        },
        mathDetail: {
          nb: "Når en multimodal modell (som CLIP/SigLIP) leser et MR-bilde får den en bildevektor $\\mathbf{u}$, og teksten «tverrsnitt av menneskehjerne» gir en tekstvektor $\\mathbf{v}$. Hvor like de er, beregnes rett og slett med cosinus til vinkelen $\\theta$ mellom vektorene — nøyaktig samme formel som i R1/R2, bare i 512 eller 1024 dimensjoner!",
          en: "When a multimodal model (like CLIP/SigLIP) encodes an MRI scan into vector $\\mathbf{u}$ and the text 'human brain MRI' into vector $\\mathbf{v}$, their match is literally the cosine of the angle $\\theta$ between them — the exact high-school dot-product formula, just in 512+ dimensions!",
        },
        formulaLatex: "\\cos(\\theta) = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|}",
        curriculumTag: {
          nb: "LK20 VGS (R1/R2) · Vektorer i 2D/3D, skalarprodukt og vinkel mellom vektorer",
          en: "Upper Secondary · Vectors, dot product, and angle/cosine similarity",
        },
        classroomTask: {
          nb: "Gå til «Multimodal KI & Vektorrom». Klikk på ulike bilde- og tekstkort, les av koordinatene og la elevene kontrollregne $\\cos(\\theta)$ for hånd før de sjekker modellens poengsum.",
          en: "Go to 'Multimodal AI & Vectors'. Pick image and text cards, read their 2D coordinates, and have students hand-calculate $\\cos(\\theta)$ to verify the model's similarity score.",
        },
        keyTakeaway: {
          nb: "Vinkel mellom vektorer gjelder ikke bare i 2D og 3D — i KI er geometri selve språket for mening og likhet.",
          en: "Angles between vectors don't stop at 3D — in AI, high-dimensional geometry is the language of meaning.",
        },
      },
      universitet: {
        summary: {
          nb: "Affin registrering i fysisk pasientrom ($SE(3)$), klynging av tidskurver i $\\mathbb{R}^T$ (BMED360) og kontrastiv læring på enhetshypersfæren $S^{d-1}$.",
          en: "Affine registration in physical space ($SE(3)$), time-course clustering in $\\mathbb{R}^T$ (BMED360), and contrastive learning on the unit hypersphere $S^{d-1}$.",
        },
        mathDetail: {
          nb: "NIfTI-filer lagrer en $4\\times 4$ affin transformasjonsmatrise $A$ som avbilder vokselindekser $(i,j,k)$ til fysiske scanner-koordinater $(x,y,z)$ i mm. I DCE-MRI nyre tolkes hver piksels 20-punkts tidskurve som et punkt i $\\mathbb{R}^{20}$, og K-means partisjonerer dette rommet i fysiologiske Voronoi-celler. I kontrastive VLM-er (InfoNCE) normaliseres embeddings til $S^{d-1}$ slik at geodetisk avstand er proporsjonal med $\\arccos(\\mathbf{u}^\\top \\mathbf{v})$.",
          en: "NIfTI volumes encode a $4\\times 4$ affine matrix $A$ mapping voxel indices $(i,j,k)$ to physical scanner coordinates $(x,y,z)$ in mm. In renal DCE-MRI, each pixel's 20-point time course is a point in $\\mathbb{R}^{20}$ partitioned into physiological Voronoi cells by K-means. Contrastive VLMs (InfoNCE) normalize embeddings onto $S^{d-1}$, making cosine similarity a geodesic metric.",
        },
        formulaLatex: "\\begin{bmatrix} x \\\\ y \\\\ z \\\\ 1 \\end{bmatrix} = A \\begin{bmatrix} i \\\\ j \\\\ k \\\\ 1 \\end{bmatrix}, \\qquad \\mathcal{L}_{\\text{InfoNCE}} = -\\log \\frac{\\exp(\\mathbf{u}_i^\\top \\mathbf{v}_i / \\tau)}{\\sum_j \\exp(\\mathbf{u}_i^\\top \\mathbf{v}_j / \\tau)}",
        curriculumTag: {
          nb: "Universitet · Affin geometri, høydimensjonale metriske rom og kontrastiv læring",
          en: "University · Affine transformations, high-dimensional metric spaces, contrastive learning",
        },
        classroomTask: {
          nb: "Aktiver «K-means i R²⁰» i DCE-MRI Nyre-laben og sammenlign euklidsk avstand i intensitetsrommet med fysiologisk anatomi (aorta, nyrebark, nyremarg, lever).",
          en: "Enable 'K-means in R²⁰' in the Renal DCE-MRI Lab and compare Euclidean Voronoi clusters in time-course space against renal anatomy.",
        },
        keyTakeaway: {
          nb: "Når både anatomi, dynamiske kurver og språk representeres geometrisk, kan vi overføre kraftige geometriske metoder på tvers av fagfelt.",
          en: "Representing anatomy, dynamic curves, and language geometrically lets us transfer powerful geometric tools across domains.",
        },
      },
    },
  },
  {
    id: "probability",
    number: 4,
    color: "#db2777",
    name: { nb: "Sannsynlighet", en: "Probability" },
    taoSubtitle: {
      nb: "Å navigere usikkerhet med presis tenkning",
      en: "Navigating uncertainty with rigorous thinking",
    },
    imageBridge: {
      nb: "Støy i MR-bilder, histogrammer for ulike vevstyper, og usikkerhet når grensen mellom frø og fruktkjøtt er uklar.",
      en: "Noise in MRI scans, intensity histograms of tissue classes, and uncertainty along fuzzy seed or tissue boundaries.",
    },
    aiBridge: {
      nb: "Generativ KI velger neste ord fra en sannsynlighetsfordeling (softmax) — det forklarer både styrke og hallusinering!",
      en: "Generative AI samples the next token from a probability distribution (softmax) — explaining both fluency and hallucination!",
    },
    relatedViews: ["kiwi", "brain", "multimodal"],
    relatedSources: ["K1", "K2", "K6"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Verken virkeligheten eller KI er 100 % sikker. Et histogram viser hvordan pikselverdiene fordeler seg, og en KI-modell tipper neste ord ut fra sannsynlighet!",
          en: "Neither real measurements nor AI are 100% certain. A histogram shows how pixel values are distributed, and an AI predicts the next word by probability!",
        },
        mathDetail: {
          nb: "I Kiwi-MR-bildet har mørke frø lave tall og lys gel høye tall, men akkurat i overgangen overlapper de litt. Derfor er antallet frø alltid et anslag med usikkerhet (f.eks. mellom $1\\,100$ og $1\\,600$ frø). På samme måte gir en språkmodell en prosent-sjanse for hvert mulig neste ord.",
          en: "In the Kiwi MRI, dark seeds have low values and bright gel has high values, but boundary voxels overlap. Thus a seed count always has an uncertainty range (e.g., $1,100$ to $1,600$). Likewise, a language model assigns a percentage chance to every candidate next word.",
        },
        formulaLatex: "P(\\text{ord}_i) = \\frac{\\text{poeng}_i}{\\text{sum av alle poeng}}, \\qquad \\sum_i P(\\text{ord}_i) = 1",
        curriculumTag: {
          nb: "LK20 8.–10. trinn · Histogram, relativ frekvens, sannsynlighet og usikkerhet",
          en: "Lower Secondary · Histograms, relative frequency, probability, and uncertainty",
        },
        classroomTask: {
          nb: "Juster terskelverdien i Kiwi-laben opp og ned med ±10. Hvor mye endrer det estimerte frøarealet seg? Diskuter hvorfor to leger (eller to KI-modeller) kan få litt ulike mål.",
          en: "Nudge the threshold slider in the Kiwi Lab by ±10. How much does the estimated seed area change? Discuss why two clinicians (or AI models) can produce slightly different measurements.",
        },
        keyTakeaway: {
          nb: "Gode modeller gir ikke bare ett tall — de forteller også hvor sikre eller usikre de er.",
          en: "Good models don't just give a single number — they tell us how certain or uncertain they are.",
        },
      },
      vgs: {
        summary: {
          nb: "Betinget sannsynlighet $P(y \\mid x)$, Bayes' setning for vevsklassifisering og softmax-funksjonen med temperatur $T$ i generativ KI.",
          en: "Conditional probability $P(y \\mid x)$, Bayes' rule for tissue classification, and softmax with temperature $T$ in generative AI.",
        },
        mathDetail: {
          nb: "Når en KI-modell ser et bilde $x$ og skriver en beskrivelse ord for ord, beregner den betinget sannsynlighet $P(w_t \\mid w_1, \\dots, w_{t-1}, x)$ via softmax-funksjonen. Lav temperatur $T$ gjør modellen forsiktig og forutsigbar; høy $T$ flater ut fordelingen og øker sjansen for uventede eller feilaktige påstander (hallusinering).",
          en: "When an AI inspects an image $x$ and writes a caption word by word, it computes conditional probabilities $P(w_t \\mid w_1, \\dots, w_{t-1}, x)$ via softmax. Low temperature $T$ sharpens the peak; high $T$ flattens it, boosting creativity — and hallucination risk.",
        },
        formulaLatex: "P(y_i \\mid x) = \\frac{e^{z_i / T}}{\\sum_{j=1}^{K} e^{z_j / T}}",
        curriculumTag: {
          nb: "LK20 VGS (S1/S2/R1) · Betinget sannsynlighet, Bayes' setning og eksponentialfunksjoner",
          en: "Upper Secondary · Conditional probability, Bayes' theorem, exponential distributions",
        },
        classroomTask: {
          nb: "Bruk temperatur-slideren i «Multimodal KI»-laben ($T = 0{,}2 \\to 2{,}0$). La elevene observere hvordan sannsynligheten for det mest sannsynlige ordet faller mens usannsynlige ord plutselig kan bli trukket.",
          en: "Sweep the temperature slider in the 'Multimodal AI' lab ($T = 0.2 \\to 2.0$). Have students observe how top-token probability drops while unlikely tokens suddenly become plausible.",
        },
        keyTakeaway: {
          nb: "Hallusinering i språkmodeller er ikke en mystisk feil — det er en direkte konsekvens av sannsynlighetsbasert tekstgenerering.",
          en: "Hallucination in LLMs is not a mysterious glitch — it is a direct consequence of probabilistic token sampling.",
        },
      },
      universitet: {
        summary: {
          nb: "Gaussiske miksturmodeller (GMM) for MR-vevsklassifisering, Bayesiansk posterior $p(\\theta \\mid I)$, kryssentropitap og kalibrering av usikkerhet.",
          en: "Gaussian Mixture Models (GMM) for MRI tissue segmentation, Bayesian posteriors $p(\\theta \\mid I)$, cross-entropy loss, and uncertainty calibration.",
        },
        mathDetail: {
          nb: "Intensitetshistogrammet i 3D hjerne-MR modelleres naturlig som en blanding av Gauss-fordelinger (CSF, grå substans, hvit substans) der posterior sannsynlighet $P(c \\mid I)$ gir myk segmentering. Generativ trening minimerer negativ log-sannsynlighet (kryssentropi), som tilsvarer å minimere Kullback–Leibler-divergensen $D_{\\text{KL}}(p_{\\text{data}} \\parallel p_\\theta)$.",
          en: "The 3D brain MRI histogram is naturally modeled as a Gaussian mixture (CSF, gray matter, white matter) yielding soft posteriors $P(c \\mid I)$. Autoregressive training minimizes negative log-likelihood (cross-entropy), equivalent to minimizing $D_{\\text{KL}}(p_{\\text{data}} \\parallel p_\\theta)$.",
        },
        formulaLatex: "P(c \\mid I) = \\frac{\\pi_c \\,\\mathcal{N}(I;\\,\\mu_c, \\sigma_c^2)}{\\sum_k \\pi_k \\,\\mathcal{N}(I;\\,\\mu_k, \\sigma_k^2)}, \\qquad \\mathcal{L}_{\\text{CE}} = -\\sum_t \\log P_\\theta(w_t \\mid w_{<t}, x)",
        curriculumTag: {
          nb: "Universitet · Statistisk inferens, EM-algoritme, kryssentropi og usikkerhetskvantifisering",
          en: "University · Statistical inference, EM/GMM, cross-entropy, and uncertainty quantification",
        },
        classroomTask: {
          nb: "Drøft «Semi-Verifiability» fra Kiwi-challengen: hvordan kan vi estimere presisjon, sensitivitet og konfidensintervall for antall frø i hele 3D-frukten når bare et delvolum har manuell fasit?",
          en: "Discuss 'Semi-Verifiability' from the Kiwi Challenge: how can we bound precision, recall, and confidence intervals across the entire 3D fruit when only a sub-ROI has ground truth?",
        },
        keyTakeaway: {
          nb: "Sannsynlighetsteori forener støyfylt fysikk i MR-skanneren med usikkerhet og kalibrering i moderne KI.",
          en: "Probability theory unifies noisy MRI acquisition physics with uncertainty and calibration in modern AI.",
        },
      },
    },
  },
  {
    id: "analysis",
    number: 5,
    color: "#ea580c",
    name: { nb: "Analyse", en: "Analysis" },
    taoSubtitle: {
      nb: "Å temme det svært store og det svært små",
      en: "Taming the very large or the very small",
    },
    imageBridge: {
      nb: "Kanter i bilder er store endringer (deriverte/gradienter); total kontrastmengde i nyren er arealet under kurven (integralet); MR-opptak skjer i frekvensrommet (Fourier).",
      en: "Edges in images are sharp changes (derivatives/gradients); cumulative contrast in the kidney is the area under the curve (integral); MRI acquires data in frequency space (Fourier).",
    },
    aiBridge: {
      nb: "Trening av KI-modeller skjer ved gradientnedstigning — deriverte som styrer milliarder av parametere nedover et feillandskap.",
      en: "Training AI relies on gradient descent — derivatives guiding billions of parameters downhill across a loss landscape.",
    },
    relatedViews: ["brain", "kidney", "multimodal"],
    relatedSources: ["K2", "K3", "K5", "K6"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "En datamaskin finner kanter i et bilde ved å se hvor tallene hopper raskt fra mørkt til lyst — og i nyre-MR måler den hvor bratt kurven stiger og hvor stort arealet under den er!",
          en: "A computer finds edges in an image by spotting where numbers jump sharply from dark to bright — and in kidney MRI it checks how steeply the curve rises and the area underneath it!",
        },
        mathDetail: {
          nb: "Tenk deg at to nabopiksler har verdiene $42$ og $44$: forskjellen er $2$ (flatt område). Hvis nabopikslene er $40$ og $190$, er forskjellen $150$ — der er det en skarp **kant**! I nyre-MR ser vi tilsvarende på hvor raskt kontrasten øker fra sekund til sekund.",
          en: "If two neighboring pixels are $42$ and $44$, the difference is $2$ (flat tissue). If they are $40$ and $190$, the jump is $150$ — that's a sharp **edge**! In renal MRI we similarly track how fast signal rises from second to second.",
        },
        formulaLatex: "\\text{Kantstyrke} \\approx |I(x+1, y) - I(x-1, y)|",
        curriculumTag: {
          nb: "LK20 8.–10. trinn · Endringsrate, stigningstall, areal under graf og tilnærming",
          en: "Lower Secondary · Rate of change, slope, area under a graph, approximation",
        },
        classroomTask: {
          nb: "Slå på «Kantfilter (gradient)» i 3D Hjerne-MR-laben. Hvorfor lyser hjernebarken og ytterkanten av skallen opp, mens jevne flater blir helt svarte?",
          en: "Toggle 'Edge Filter (Gradient)' in the 3D Brain MRI Lab. Why do the cortex boundary and skull light up while uniform areas turn completely black?",
        },
        keyTakeaway: {
          nb: "Å måle små forskjeller og summere mange små biter er nøkkelen bak både kantdeteksjon, MR-analyse og KI-trening.",
          en: "Measuring small differences and summing small pieces powers edge detection, MRI analysis, and AI training alike.",
        },
      },
      vgs: {
        summary: {
          nb: "Derivasjon og integrasjon fra R1/R2 i levende live: romlig gradient i hjerne-MR, opptakshastighet $C'(t)$ og AUC $\\int C(t)\\,dt$ i nyre-MR, og gradientnedstigning i KI.",
          en: "Derivatives and integrals from calculus in action: spatial gradients in brain MRI, uptake rate $C'(t)$ and AUC $\\int C(t)\\,dt$ in renal MRI, and gradient descent in AI.",
        },
        mathDetail: {
          nb: "I 2D-bilder måler gradientlengden $\\|\\nabla I\\| = \\sqrt{(\\partial I / \\partial x)^2 + (\\partial I / \\partial y)^2}$ kantstyrken. I DCE-MRI nyre gir den deriverte $C'(t)$ maksimal opptakshastighet i nyrebarken, mens integralet $\\int_0^T C(t)\\,dt$ (trapesmetoden!) måler total kontrasteksponering. Under KI-trening oppdateres vektene ved å gå mot den deriverte av tapsfunksjonen.",
          en: "In 2D images, gradient magnitude $\\|\\nabla I\\| = \\sqrt{(\\partial I / \\partial x)^2 + (\\partial I / \\partial y)^2}$ detects edges. In renal DCE-MRI, $C'(t)$ measures peak cortical uptake rate while $\\int_0^T C(t)\\,dt$ (trapezoidal rule!) gives cumulative exposure. In AI training, weights step opposite the derivative of the loss.",
        },
        formulaLatex: "\\|\\nabla I\\| = \\sqrt{\\left(\\frac{\\partial I}{\\partial x}\\right)^2 + \\left(\\frac{\\partial I}{\\partial y}\\right)^2}, \\qquad \\text{AUC} = \\int_{t_0}^{t_N} C(t)\\,dt, \\qquad w_{k+1} = w_k - \\eta \\frac{dL}{dw}",
        curriculumTag: {
          nb: "LK20 VGS (R1/R2) · Derivasjon, numerisk integrasjon (trapesmetoden) og optimalisering",
          en: "Upper Secondary · Differentiation, numerical integration (trapezoidal rule), optimization",
        },
        classroomTask: {
          nb: "Åpne «DCE-MRI Nyre» og sammenlign toppunktet til $C'(t)$ (størst stigning) for Aorta, Nyrebark og Nyremarg. Hvorfor kommer toppen i nyrebarken noen sekunder etter aorta?",
          en: "Open 'Renal DCE-MRI' and compare peak $C'(t)$ (steepest slope) across Aorta, Cortex, and Medulla. Why does the cortex peak a few seconds after the aorta?",
        },
        keyTakeaway: {
          nb: "Derivasjon og integrasjon er ikke pensum for eksamens skyld — de lar oss måle blodstrøm i nyrer og trene kunstig intelligens.",
          en: "Derivatives and integrals aren't just exam exercises — they measure kidney perfusion and train artificial intelligence.",
        },
      },
      universitet: {
        summary: {
          nb: "Fourier-transformasjon i MR-fysikk (k-rom), konvolusjon og dekonvolusjon i DCE-MRI, og stokastisk gradientnedstigning (SGD/Adam) i høydimensjonale parameterrom.",
          en: "Fourier transforms in MRI physics (k-space), convolution/deconvolution in DCE-MRI, and stochastic gradient descent (SGD/Adam) in high-dimensional parameter spaces.",
        },
        mathDetail: {
          nb: "En MR-skanner måler egentlig ikke piksler direkte — den sampler romlige frekvenser $S(k_x, k_y)$ i $k$-rommet, og bildet rekonstrueres med den inverse 2D/3D Fourier-transformasjonen. I fysiologisk modellering kobles arteriell inndata $C_a(t)$ og vevskurve $C_t(t)$ via konvolusjon $C_t(t) = F \\cdot (C_a * R)(t)$ med impulsresponsen $R(t)$.",
          en: "An MRI scanner does not measure pixels directly — it samples spatial frequencies $S(k_x, k_y)$ in $k$-space, reconstructing the image via inverse 2D/3D Fourier transform. In tracer kinetics, tissue concentration is a convolution $C_t(t) = F \\cdot (C_a * R)(t)$ of arterial input $C_a(t)$ with impulse residue function $R(t)$.",
        },
        formulaLatex: "I(x, y) = \\iint S(k_x, k_y)\\, e^{i 2\\pi (k_x x + k_y y)}\\,dk_x\\,dk_y, \\qquad C_t(t) = F \\int_0^t C_a(\\tau)\\, R(t - \\tau)\\,d\\tau",
        curriculumTag: {
          nb: "Universitet · Fourier-analyse, konvolusjon, inversproblemer og stokastisk optimalisering",
          en: "University · Fourier analysis, convolution, inverse problems, and stochastic optimization",
        },
        classroomTask: {
          nb: "Diskuter hvorfor under-sampling i $k$-rom (Compressed Sensing / dyp læring) gir raskere MR-opptak, og hvorfor dekonvolusjon i DCE-MRI er et dårlig stilt inversproblem som krever regularisering.",
          en: "Discuss why undersampling $k$-space (Compressed Sensing / deep learning) accelerates MRI, and why DCE-MRI deconvolution is an ill-posed inverse problem requiring regularization.",
        },
        keyTakeaway: {
          nb: "Analyse bygger bro mellom kontinuerlig fysikk og diskrete målinger — fra MR-spoler til backpropagation.",
          en: "Analysis bridges continuous physics and discrete measurements — from MRI coils to backpropagation.",
        },
      },
    },
  },
  {
    id: "dynamics",
    number: 6,
    color: "#16a34a",
    name: { nb: "Dynamikk", en: "Dynamics" },
    taoSubtitle: {
      nb: "Endringens matematikk",
      en: "The mathematics of change",
    },
    imageBridge: {
      nb: "4D DCE-MRI av nyren viser et levende organ i endring: blodstrøm, filtrasjon og utskillelse sekund for sekund.",
      en: "4D Renal DCE-MRI captures a living organ in motion: perfusion, filtration, and clearance second by second.",
    },
    aiBridge: {
      nb: "Diffusjonsmodeller skaper bilder gjennom en dynamisk prosess som gradvis fjerner støy steg for steg; trening er også et dynamisk system.",
      en: "Diffusion models generate images via a dynamical trajectory denoising step by step; neural training itself is a dynamical system.",
    },
    relatedViews: ["kidney", "multimodal"],
    relatedSources: ["K3", "K5", "K6"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Når vi tar bilder hvert 2,5. sekund, ser vi ikke bare hvordan nyren ser ut — vi ser hvordan den *jobber*! Kurvene forteller en historie i tid.",
          en: "Taking MRI snapshots every 2.5 seconds doesn't just show what a kidney looks like — it shows how it *works*! The curves tell a story over time.",
        },
        mathDetail: {
          nb: "Trykk «Spill av» i DCE-MRI Nyre-laben og følg med på tre grafer samtidig: først kommer kontrastbølgen i **aorta**, få sekunder senere lyser **nyrebarken** opp, og deretter siver kontrasten inn i **nyremargen**. En frisk nyre og en syk nyre har helt ulike tidskurver!",
          en: "Press 'Play' in the Renal DCE-MRI Lab and watch three curves unfold: contrast arrives first in the **aorta**, lights up the **renal cortex** seconds later, and then drains into the **medulla**. Healthy and impaired kidneys have very different curves!",
        },
        formulaLatex: "S(x, y, t_0) \\;\\longrightarrow\\; S(x, y, t_1) \\;\\longrightarrow\\; \\dots \\;\\longrightarrow\\; S(x, y, t_{19})",
        curriculumTag: {
          nb: "LK20 8.–10. trinn · Grafer som viser endring over tid, tolkning og sammenligning",
          en: "Lower Secondary · Time-series graphs, interpreting change over time",
        },
        classroomTask: {
          nb: "La elevene klikke i ulike punkter i nyren og i leveren i DCE-MRI-laben, og beskrive med egne ord forskjellen mellom kurvene (når starter oppgangen, når er toppen, og går den ned igjen?).",
          en: "Have students click different points in the kidney and liver in the DCE-MRI Lab and describe the curves in their own words (onset, peak time, and washout).",
        },
        keyTakeaway: {
          nb: "Bilder i tid forvandler et statisk fotografi til en måling av liv og funksjon.",
          en: "Imaging across time transforms a static snapshot into a measurement of living function.",
        },
      },
      vgs: {
        summary: {
          nb: "Fra tidsserier til kompartmentmodeller og differensialligninger: hvordan beskriver vi strømmen inn og ut av nyren med matematikk?",
          en: "From time series to compartment models and differential equations: how do we model flow into and out of the kidney mathematically?",
        },
        mathDetail: {
          nb: "Tenk på nyren som to tanker (blodplasma og filtrasjonsrør): endringen i kontrastmengde i nyrevevet per sekund er lik **det som strømmer inn minus det som strømmer ut**. I den tidlige fasen (før utskillelse) gir Patlak-modellen en rett linje der stigningstallet er et mål på filtrasjonshastigheten (GFR)!",
          en: "Picture the kidney as connected tanks (blood plasma and tubules): the rate of change of contrast in tissue equals **inflow minus outflow**. During early uptake, the Patlak graphical model transforms the curve into a straight line whose slope estimates the filtration rate (GFR)!",
        },
        formulaLatex: "\\frac{dC_t}{dt} = K^{\\text{trans}} C_a(t) - k_{\\text{ep}} C_t(t), \\qquad \\frac{C_t(t)}{C_a(t)} \\approx v_p + K_i \\frac{\\int_0^t C_a(\\tau)\\,d\\tau}{C_a(t)}",
        curriculumTag: {
          nb: "LK20 VGS (R2) · Differensialligninger, vekst- og strømningsmodeller, lineær regresjon",
          en: "Upper Secondary · Differential equations, compartment flow models, linearization",
        },
        classroomTask: {
          nb: "Bytt til «Patlak-plott» i DCE-MRI Nyre-laben. Se hvordan den krumme tidskurven for nyrebarken blir tilnærmet lineær når vi deler på $C_a(t)$ og plotter mot $\\int C_a / C_a$ — og diskuter hva stigningstallet $K_i$ betyr fysisk!",
          en: "Switch to 'Patlak Plot' in the Renal DCE-MRI Lab. Observe how the curved cortical uptake becomes nearly linear when plotting $C_t(t)/C_a(t)$ vs. $\\int C_a/C_a$ — and interpret the slope $K_i$!",
        },
        keyTakeaway: {
          nb: "Ved å skrive om en dynamisk prosess som en enkel modell kan vi måle usynlig organfunksjon (som GFR) uten blodprøver eller inngrep.",
          en: "Turning a dynamical process into a mathematical model lets us quantify invisible organ function (like GFR) non-invasively.",
        },
      },
      universitet: {
        summary: {
          nb: "Farmakokinetiske ODE-systemer (Patlak–Rutland, Tofts, to-kompartment nyremodell) og kontinuerlige strømnings-/diffusjons-ODE/SDE-er i generativ KI.",
          en: "Pharmacokinetic ODE systems (Patlak–Rutland, Tofts, two-compartment renal models) and continuous-time flow/diffusion ODEs & SDEs in generative AI.",
        },
        mathDetail: {
          nb: "Nyren er et utskillende organ med transittid, så en ren toveis Tofts-modell bryter sammen i ekskresjonsfasen — mens Patlak-linearisering i tidlig opptaksfase eller en to-kompartment tubulær filtrasjonsmodell (2CFM) skiller vaskulær perfusjon fra glomerulær filtrasjon. Interessant nok bygger moderne bildegenerering (diffusjon / Flow Matching) på nært beslektede tidsutviklingsligninger $\\frac{d\\mathbf{x}}{dt} = v_\\theta(\\mathbf{x}, t)$ som transporterer ren Gauss-støy til skarpe bilder.",
          en: "Because the kidney is an excretory organ with finite transit time, closed two-way Tofts breaks down during washout — whereas early-phase Patlak or a Two-Compartment Filtration Model (2CFM) separates perfusion from GFR. Strikingly, modern generative imaging (Diffusion / Flow Matching) rests on closely related dynamical equations $\\frac{d\\mathbf{x}}{dt} = v_\\theta(\\mathbf{x}, t)$ transporting Gaussian noise into crisp images.",
        },
        formulaLatex: "\\frac{dC_p}{dt} = \\frac{F_p}{v_p}(C_a - C_p) - \\frac{F_t}{v_p}C_p, \\quad \\frac{dC_t}{dt} = \\frac{F_t}{v_t}C_p - \\frac{F_t}{v_t}C_t \\;\\;\\Big|\\;\\; \\frac{d\\mathbf{x}}{dt} = v_\\theta(\\mathbf{x}, t)",
        curriculumTag: {
          nb: "Universitet · Koplede ODE-er, fysiologisk modellering (BMED360) og Flow Matching / Diffusjon",
          en: "University · Coupled ODEs, physiological modeling (BMED360), and Flow Matching / Diffusion",
        },
        classroomTask: {
          nb: "Sammenlign tidsforløpet til det matematiske inversproblemet i 4D nyre-MR (estimere parametere fra data over tid) med generativ dynamikk (generere data fra støy over kunstig tid $t \\in [0,1]$).",
          en: "Compare inverse dynamical modeling in 4D renal MRI (inferring parameters from temporal data) with generative dynamics (evolving noise into data over flow time $t \\in [0,1]$).",
        },
        keyTakeaway: {
          nb: "Fra nyrefiltrasjon til diffusjonsmodeller: differensialligninger er fortsatt det kraftigste språket for å beskrive systemer i endring.",
          en: "From renal filtration to diffusion models, differential equations remain the sharpest language for systems in motion.",
        },
      },
    },
  },
];

export const LAB_GUIDES: Record<Exclude<LabGuide["viewId"], never>, LabGuide> = {
  natural: {
    viewId: "natural",
    title: { nb: "Naturlig scene: RGB-matriser", en: "Natural Scene: RGB Matrices" },
    subtitle: {
      nb: "Se hvordan et kjent fotografi (sebra i Ngorongoro) egentlig er tre overlappende talltabeller.",
      en: "See how a familiar photograph (zebra in Ngorongoro) is really three stacked tables of numbers.",
    },
    taoIds: ["numbers", "algebra"],
    sourceIds: ["K4", "K5", "K7"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Alle digitale bilder på telefonen din er laget av små ruter (piksler) der hver rute har tre tall mellom 0 og 255 for Rød, Grønn og Blå.",
          en: "Every photo on your phone is built from tiny squares (pixels), each holding three numbers from 0 to 255 for Red, Green, and Blue.",
        },
        mathDetail: {
          nb: "Prøv å klikke på en lys stripe og en mørk stripe på sebraen, og sammenlign $(R, G, B)$-tallene. Når $R \\approx G \\approx B$, blir fargen grå eller hvit! Juster kontrast ($a$) og lysstyrke ($b$) for å se funksjonen $a \\cdot I + b$ i sanntid.",
          en: "Click a white stripe and a black stripe on the zebra and compare their $(R, G, B)$ values. Whenever $R \\approx G \\approx B$, the color is gray or white! Drag contrast ($a$) and brightness ($b$) to see $a \\cdot I + b$ live.",
        },
        formulaLatex: "I_{\\text{ny}}(x,y) = a \\cdot I(x,y) + b",
        curriculumTag: { nb: "LK20 8.–10. trinn · Tall, koordinater og enkel algebra", en: "Lower Secondary · Numbers, coordinates, linear rule" },
        classroomTask: {
          nb: "Be elevene finne en piksel i gresset og en på sebraen, og forklare ut fra tallene alene (uten å se bildet!) hvordan de kan vite hvilken som er grønn og hvilken som er svart/hvit.",
          en: "Ask students to pick one pixel on the grass and one on the zebra, and explain from the numbers alone how to tell green grass apart from black/white stripes.",
        },
        keyTakeaway: {
          nb: "Et bilde er en funksjon som gir hvert punkt $(x, y)$ en tallkode.",
          en: "An image is a function assigning each point $(x, y)$ a numerical code.",
        },
      },
      vgs: {
        summary: {
          nb: "Fargebilder er 3-dimensjonale datatabeller (tensorer) av form $H \\times W \\times 3$, og bildebehandling er punktvis funksjonsanvendelse og lineærkombinasjoner.",
          en: "Color images are 3D numerical arrays (tensors) of shape $H \\times W \\times 3$, and image editing is pointwise function application and linear combinations.",
        },
        mathDetail: {
          nb: "Konvertering til luminans bruker en vektet indreprodukt-projeksjon av fargevektoren $(R, G, B)$ på øyets følsomhetsvektor $(0{,}299,\\; 0{,}587,\\; 0{,}114)$. Ved å sette $a < 0$ inverteres stigningstallet til transformasjonen.",
          en: "Grayscale luminance projects the color vector $(R, G, B)$ via a dot product onto human perceptual weights $(0.299,\\; 0.587,\\; 0.114)$. Setting $a < 0$ inverts the slope of the linear map.",
        },
        formulaLatex: "Y = \\begin{bmatrix} 0{,}299 & 0{,}587 & 0{,}114 \\end{bmatrix} \\begin{bmatrix} R \\\\ G \\\\ B \\end{bmatrix}",
        curriculumTag: { nb: "LK20 VGS (1T/R1) · Lineære funksjoner, vektorer og skalarprodukt", en: "Upper Secondary · Linear functions, vectors, dot products" },
        classroomTask: {
          nb: "Hvorfor veier grønn ($0{,}587$) mer enn fem ganger så mye som blå ($0{,}114$) i gråtoneformelen? Undersøk hvordan sebraens striper endrer kontrast når du bare ser på R-, G- eller B-kanalen.",
          en: "Why does green ($0.587$) weigh over five times more than blue ($0.114$) in luminance? Compare stripe contrast across R, G, and B channels.",
        },
        keyTakeaway: {
          nb: "Fargerom er 3D-vektorrom der lineær algebra kobler fysikk og menneskelig syn.",
          en: "Color spaces are 3D vector spaces linking physics and human perception through linear algebra.",
        },
      },
      universitet: {
        summary: {
          nb: "Fra 2D-diskrete felt $I: \\Omega \\subset \\mathbb{Z}^2 \\to [0,255]^3$ til romlig frekvensinnhold (sebrastriper!) og patch-embeddings i Vision Transformers.",
          en: "From discrete 2D fields $I: \\Omega \\subset \\mathbb{Z}^2 \\to [0,255]^3$ to spatial frequency content (zebra stripes!) and patch embeddings in Vision Transformers.",
        },
        mathDetail: {
          nb: "Sebrastripene har tydelig retningsbestemt romlig frekvens, noe som gjør motivet til et klassisk eksempel i både Fourier-analyse og teksturrepresentasjon. Det danner også en direkte kontrast til 1-kanals 3D/4D MR-skalarfelt.",
          en: "Zebra stripes carry strong oriented spatial frequencies, making this scene a classic probe for Fourier analysis and texture filters — and a crisp contrast to scalar-valued 3D/4D MRI fields.",
        },
        formulaLatex: "I \\in \\{0, \\dots, 255\\}^{H \\times W \\times 3}, \\qquad T_{a,b}(I) = \\operatorname{clip}(a I + b, 0, 255)",
        curriculumTag: { nb: "Universitet · Bildeanalyse, fargerom og signalrepresentasjon", en: "University · Image analysis, color spaces, signal representation" },
        classroomTask: {
          nb: "Diskuter hvordan fargerom-transformasjoner (RGB → YCbCr / HSV) utnytter lineære og ikke-lineære koordinatbytter for kompresjon (JPEG) og databerikelse i maskinlæring.",
          en: "Discuss how color-space changes (RGB → YCbCr / HSV) exploit coordinate transforms for JPEG compression and ML data augmentation.",
        },
        keyTakeaway: {
          nb: "Samme matematiske tensorbegrep favner alt fra mobilfotos til 7T 3D-MR og 4D nyreperfusjon.",
          en: "The same mathematical tensor concept spans smartphone photos, 7T 3D MRI, and 4D renal perfusion.",
        },
      },
    },
    suggestedPrompts: {
      nb: [
        "Hvordan forklarer jeg RGB-piksler til en 8.-klasse på 2 minutter?",
        "Hvorfor gir a = -1 og b = 255 et negativt bilde?",
        "Hva er forskjellen på et RGB-bilde og et MR-bilde matematisk sett?",
      ],
      en: [
        "How do I explain RGB pixels to 8th graders in 2 minutes?",
        "Why do a = -1 and b = 255 produce a photographic negative?",
        "What is the mathematical difference between an RGB photo and an MRI scan?",
      ],
    },
  },
  kiwi: {
    viewId: "kiwi",
    title: { nb: "Kiwi-challenge: 7T 3D-MR av hel kiwifrukt", en: "Kiwi Challenge: 7T 3D MRI of Intact Kiwifruit" },
    subtitle: {
      nb: "Kan vi finne og telle alle frøene i en kiwi uten å skjære den opp? En konkret analogi til hjernelesjoner.",
      en: "Can we segment and count every seed inside a kiwifruit without cutting it open? A concrete analogy to brain lesions.",
    },
    taoIds: ["numbers", "algebra", "geometry", "probability"],
    sourceIds: ["K1", "K5", "K7"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Dette er et ekte 7 Tesla MR-bilde av en hel kiwifrukt fra UiB! Dra i snitt-slideren for å reise gjennom frukten, og bruk terskelen for å fange de mørke frøene.",
          en: "This is a real 7 Tesla MRI scan of an intact kiwifruit from UiB! Drag the slice slider to fly through the fruit and tune the threshold to catch the dark seeds.",
        },
        mathDetail: {
          nb: "I dette MR-bildet lyser vannrik gel (høye tall), mens frøene er mørke prikker (lave tall). Men pass på: kjernen i midten og skallet er *også* mørke! Derfor holder ikke en enkel tallterskel alene — du må kombinere tall med geometri (hvor frøene ligger).",
          en: "In this MRI scan, water-rich gel is bright (high numbers) while seeds are dark dots (low numbers). Watch out: the central core and peel are *also* dark! So a simple number threshold isn't enough — you must combine numbers with geometry.",
        },
        formulaLatex: "\\text{Frøandel (lesjonsbyrde)} = \\frac{V_{\\text{frø}}}{V_{\\text{kiwi}}} \\times 100\\%",
        curriculumTag: { nb: "LK20 8.–10. trinn · Tallmatrise, histogram, prosent og volum", en: "Lower Secondary · Pixel grid, histograms, ratios, and volume" },
        classroomTask: {
          nb: "Slå på «Fasit-frø (GT ROI)» på midtsnittet. La elevene prøve å stille terskelen slik at de treffer flest mulig grønne fasit-frø uten å ta med hele kjernen — og tell feiltreff!",
          en: "Toggle 'Ground-Truth Seeds (GT ROI)' on the mid-slice. Challenge students to tune the threshold to capture real seeds without grabbing the dark center core — and count false positives!",
        },
        keyTakeaway: {
          nb: "En liten frukt viser hele utfordringen i medisinsk KI: ekte data har støy, uskarpe kanter og strukturer som ligner på det vi leter etter.",
          en: "A simple fruit reveals the core challenge of medical AI: real data has noise, blurred edges, and look-alike structures.",
        },
      },
      vgs: {
        summary: {
          nb: "Terskling, intensitetshistogram, falske positiver vs. falske negativer, og volumestimering med usikkerhetsintervall — med ekte 7T MR-fasit.",
          en: "Thresholding, intensity histograms, false positives vs. false negatives, and volume estimation with uncertainty bounds — verified against real 7T ground truth.",
        },
        mathDetail: {
          nb: "En enkel terskel $I(x,y) \\in [\\tau_{\\min}, \\tau_{\\max}]$ illustrerer klassifikasjonsavveiningen mellom **sensitivitet (recall)** og **presisjon (precision)**: senker vi terskelen mister vi svake frø (falske negativer); hever vi den tar vi med mørke fiberstråler (falske positiver). I klinikken er problemet identisk når man måler MS-lesjonsbyrde i hjernen.",
          en: "A threshold rule $I(x,y) \\in [\\tau_{\\min}, \\tau_{\\max}]$ directly reveals the **precision–recall trade-off**: too strict misses faint seeds (false negatives); too loose flags dark fibrous septa (false positives). In clinical radiology, estimating MS lesion load faces the exact same trade-off.",
        },
        formulaLatex: "\\begin{aligned}\\text{Presisjon} &= \\frac{TP}{TP + FP},\\quad \\text{Sensitivitet} = \\frac{TP}{TP + FN}\\\\[4pt]\\text{Dice} &= \\frac{2\\,TP}{2\\,TP + FP + FN}\\end{aligned}",
        curriculumTag: { nb: "LK20 VGS (S1/S2/R1) · Klassifikasjon, statistikk, volum og feilvurdering", en: "Upper Secondary · Classification metrics, statistics, volume, error bounds" },
        classroomTask: {
          nb: "Bruk fasit-feltet (ROI) på midtsnittet og les av Dice-skåren mens terskelen endres. Ved hvilken terskel maksimeres overlappen, og hvorfor blir den aldri 1,00 med bare intensitet?",
          en: "Use the ground-truth ROI on the mid-slice and watch the Dice score as you move the threshold. Where does it peak, and why can intensity alone never reach 1.00?",
        },
        keyTakeaway: {
          nb: "Gode metrikker (presisjon, sensitivitet, Dice) avslører når en enkel regel svikter — og motiverer hvorfor vi trenger romlige/KI-modeller.",
          en: "Clear metrics (precision, recall, Dice) reveal where simple rules fail — motivating spatial and AI models.",
        },
      },
      universitet: {
        summary: {
          nb: "Fra regelbasert terskling til romlige priorer (Organ-GPS), 3D U-Net, Foundation Models (SAM 2.1/MedSAM) og «semi-verifiability» uten fullstendig fasit.",
          en: "From rule-based thresholding to spatial priors (Organ-GPS), 3D U-Net, Foundation Models (SAM 2.1/MedSAM), and semi-verifiability without complete ground truth.",
        },
        mathDetail: {
          nb: "Kiwi-datasettet fra BMED365 har 98 annoterte 3D-frø i et delvolum, mens hele frukten inneholder ~1 082–1 668 frø avhengig av metode og kalibrering. Uten romlig kontekst kolliderer intensitetsfordelingen til frø med *columella* og *septa* — noe som motiverer både nevro-symbolsk KI (anatomiske priorer) og usikkerhetskalibrering.",
          en: "The BMED365 Kiwi benchmark provides 98 manually labeled 3D seeds in a sub-ROI while the intact fruit holds ~1,082–1,668 seeds. Because seed intensities overlap with the dark *columella* and radial *septa*, purely local pixel rules fail — motivating neurosymbolic spatial priors and calibrated 3D segmentation.",
        },
        formulaLatex: "V_{\\text{lesjonsbyrde}} = \\frac{\\sum_{v \\in \\Omega} \\mathbb{I}[\\hat{y}_v = 1]\\,\\Delta V}{\\sum_{v \\in \\Omega_{\\text{frukt}}} \\Delta V}",
        curriculumTag: { nb: "Universitet (BMED365) · 3D-segmentering, domene-prior og validering", en: "University (BMED365) · 3D segmentation, spatial priors, validation" },
        classroomTask: {
          nb: "Undersøk «Tallmatrise-zoom» over et enkelt fasit-frø: hvordan skaper partial-volume-effekten (0,234 × 0,234 × 0,5 mm) gradvise overganger i intensitet rundt frøkjernen?",
          en: "Inspect 'Pixel Matrix Zoom' over a single ground-truth seed: how does partial-volume averaging (0.234 × 0.234 × 0.5 mm) blur the boundary intensities?",
        },
        keyTakeaway: {
          nb: "Kiwi-challengen fungerer som en rød tråd fra enkel pikselregning til forskningsfronten innen 3D biomedisinsk KI.",
          en: "The Kiwi Challenge forms a seamless bridge from basic pixel arithmetic to frontier 3D biomedical AI.",
        },
      },
    },
    suggestedPrompts: {
      nb: [
        "Hvorfor er det vanskelig å telle frøene i kiwien med én enkel tallterskel?",
        "Hva er sammenhengen mellom kiwifrø og MS-lesjoner i hjernen?",
        "Lag en 15-minutters oppgave for 10. trinn basert på Kiwi-MR-bildet.",
      ],
      en: [
        "Why is a single intensity threshold not enough to count all kiwi seeds?",
        "How does the Kiwi Challenge relate to clinical brain lesion load?",
        "Design a 15-minute classroom task for lower secondary using the Kiwi MRI.",
      ],
    },
  },
  brain: {
    viewId: "brain",
    title: { nb: "3D Hjerne-MR: Rom, snittplan & kanter", en: "3D Brain MRI: Space, Planes & Edges" },
    subtitle: {
      nb: "Utforsk menneskehjernen (MNI ICBM152) samtidig i tre ortogonale snittplan: aksialt, koronalt og sagittalt.",
      en: "Explore the human brain (MNI ICBM152) simultaneously across three orthogonal planes: axial, coronal, and sagittal.",
    },
    taoIds: ["geometry", "probability", "analysis"],
    sourceIds: ["K2", "K5", "K7"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Et 3D-bilde av hjernen er som en brødskive-stabel som du kan skjære fra tre ulike vinkler samtidig! Klikk hvor som helst for å flytte det 3D-koordinerte siktet.",
          en: "A 3D brain scan is like a loaf you can slice along three perpendicular directions at once! Click anywhere to move the 3D crosshair.",
        },
        mathDetail: {
          nb: "Se på koordinatene $(x, y, z)$ i millimeter mens du klikker i bildet: $x$ går fra venstre til høyre, $y$ fra panne til bakhode, og $z$ fra topp til bunn. Det mørke i midten er væskefylte hulrom (ventrikler), mens det lyse er nervebaner (hvit substans).",
          en: "Watch the $(x, y, z)$ coordinates in millimeters as you click: $x$ runs left–right, $y$ runs front–back, and $z$ runs top–bottom. The dark central butterflies are fluid cavities (ventricles), while the brightest tissue is white-matter nerve tracts.",
        },
        formulaLatex: "P = (x, y, z) \\;\\longmapsto\\; I(x, y, z) \\in [0, 255]",
        curriculumTag: { nb: "LK20 8.–10. trinn · 3D-koordinatsystem, symmetri og romforståelse", en: "Lower Secondary · 3D coordinates, symmetry, spatial reasoning" },
        classroomTask: {
          nb: "Be elevene finne «midten» av hjernen (symmetriplanet) i aksialt og koronalt snitt, og sjekke hva som skjer i det sagittale snittet akkurat der (hjernebjelken / corpus callosum dukker opp!).",
          en: "Ask students to locate the brain's midline symmetry plane in axial/coronal view and observe what appears in the sagittal view right at the midline (the corpus callosum!).",
        },
        keyTakeaway: {
          nb: "Et 3D-koordinatsystem lar oss peke på nøyaktig samme millimeter i hjernen fra tre vinkler samtidig.",
          en: "A 3D coordinate system lets us pinpoint the exact same millimeter of tissue from three views at once.",
        },
      },
      vgs: {
        summary: {
          nb: "3D-romgeometri, intensitetshistogram for vevstyper (CSF, grå og hvit substans) og romlig derivasjon (Sobel-gradient) for automatisk kantdeteksjon.",
          en: "3D coordinate geometry, multi-modal tissue intensity histograms (CSF, gray, white matter), and spatial derivatives (Sobel gradient) for edge detection.",
        },
        mathDetail: {
          nb: "Slå på **Kantfilter (Sobel-gradient)** for å se hvordan datamaskinen beregner tilnærmede partielle deriverte $G_x \\approx \\frac{\\partial I}{\\partial x}$ og $G_y \\approx \\frac{\\partial I}{\\partial y}$, og deretter lengden av gradientvektoren $\\|\\nabla I\\| = \\sqrt{G_x^2 + G_y^2}$.",
          en: "Toggle **Edge Filter (Sobel Gradient)** to see how the computer estimates partial derivatives $G_x \\approx \\frac{\\partial I}{\\partial x}$ and $G_y \\approx \\frac{\\partial I}{\\partial y}$, then computes the vector norm $\\|\\nabla I\\| = \\sqrt{G_x^2 + G_y^2}$.",
        },
        formulaLatex: "\\begin{aligned}\\nabla I &= \\left(\\frac{\\partial I}{\\partial x},\\; \\frac{\\partial I}{\\partial y}\\right)\\\\[4pt]\\|\\nabla I\\| &= \\sqrt{G_x^2 + G_y^2}\\end{aligned}",
        curriculumTag: { nb: "LK20 VGS (R1/R2) · Vektorlengde, derivasjon og histogramfordelinger", en: "Upper Secondary · Vector magnitude, derivatives, and distributions" },
        classroomTask: {
          nb: "Se på intensitetshistogrammet av hjernesnittet og identifiser de to tydelige toppene (grå substans vs. hvit substans). Hvor ville du plassert en terskel for å skille dem?",
          en: "Inspect the brain slice histogram and locate the two distinct tissue peaks (gray matter vs. white matter). Where would you place a threshold to separate them?",
        },
        keyTakeaway: {
          nb: "Vektorer og derivasjon fra R1/R2 er selve verktøyene som finner hjernebarkens konturer i moderne bildeanalyse.",
          en: "Vectors and derivatives from calculus are the exact tools that trace cortical boundaries in modern imaging.",
        },
      },
      universitet: {
        summary: {
          nb: "Isotrop 3D-skalarfeltrepresentasjon i MNI-stereotaktisk rom, lineær konvolusjon med Sobel-kjerner og bimodale/trimodale vevsfordelinger (GMM).",
          en: "Isotropic 3D scalar field in MNI stereotactic space, linear convolution with Sobel kernels, and multimodal tissue distributions (GMM).",
        },
        mathDetail: {
          nb: "MNI ICBM152 er en ikke-lineært registrert gjennomsnittsmal som gjør det mulig å sammenligne hjerner på tvers av individer i et felles koordinatsystem. Første lag i et konvolusjonsnettverk (CNN) lærer ofte filtre som ligner bemerkelsesverdig på klassiske Sobel- og Gabor-derivatoperatorer.",
          en: "MNI ICBM152 is a nonlinearly registered template enabling population comparisons in a standard coordinate frame. Notably, the first layer of a convolutional neural network (CNN) typically learns oriented edge filters closely resembling Sobel and Gabor derivative operators.",
        },
        formulaLatex: "G_x = \\begin{bmatrix}-1 & 0 & 1\\\\ -2 & 0 & 2\\\\ -1 & 0 & 1\\end{bmatrix} * I, \\qquad G_y = G_x^\\top * I",
        curriculumTag: { nb: "Universitet · 3D bildebehandling, konvolusjon og statistisk vevsmodellering", en: "University · 3D image processing, convolution, and statistical tissue modeling" },
        classroomTask: {
          nb: "Sammenlign eksplisitte deriverte filtre (Sobel) med lærte konvolusjonskjerner i CNN-er: hva vinner og mister man ved å lære filtrene fra data?",
          en: "Compare analytical derivative filters (Sobel) with learned CNN kernels: what do we gain and trade off when learning filters from data?",
        },
        keyTakeaway: {
          nb: "Klassisk matematisk analyse (gradienter, konvolusjon) utgjør grunnmuren som dype bilde-KI-modeller bygger videre på.",
          en: "Classical mathematical analysis (gradients, convolution) forms the bedrock upon which deep vision AI is built.",
        },
      },
    },
    suggestedPrompts: {
      nb: [
        "Hva betyr aksialt, koronalt og sagittalt snitt i 3D-koordinatsystemet?",
        "Hvordan henger Sobel-kantfilteret sammen med derivasjon i R1?",
        "Hvorfor har hjerne-histogrammet flere topper?",
      ],
      en: [
        "What do axial, coronal, and sagittal planes mean in 3D coordinates?",
        "How does the Sobel edge filter connect to calculus derivatives?",
        "Why does the brain intensity histogram show multiple peaks?",
      ],
    },
  },
  kidney: {
    viewId: "kidney",
    title: { nb: "DCE-MRI Nyre: Rom og tid (4D)", en: "Renal DCE-MRI: Space & Time (4D)" },
    subtitle: {
      nb: "Ekte kontrastforsterket nyre-MR over 20 tidspunkter (BMED360). Klikk i nyren, spill av og se derivasjon, integral og Patlak-modell live!",
      en: "Real dynamic contrast-enhanced renal MRI across 20 timepoints (BMED360). Play the bolus, click ROIs, and inspect derivatives, integrals, and Patlak analysis live!",
    },
    taoIds: ["analysis", "dynamics", "geometry", "algebra"],
    sourceIds: ["K3", "K5", "K7"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Her legger vi til **tid**! Kontrastvæske sprøytes inn i blodet og lyser opp nyrene mens de filtrerer blodet. Hvert punkt i bildet har sin egen graf over tid.",
          en: "Now we add **time**! Contrast tracer enters the bloodstream and lights up the kidneys as they filter blood. Every pixel traces its own curve over time.",
        },
        mathDetail: {
          nb: "Trykk **Spill av** og se kontrastbølgen ankomme først i blodåren (aorta, rød), deretter ytterst i nyrebarken (oransje) og til slutt lengre inne i nyremargen (turkis). Klikk hvor som helst på bildet for å måle en egen kurve!",
          en: "Press **Play** and watch the contrast wave arrive first in the artery (aorta, red), next in the outer renal cortex (amber), and finally in the inner medulla (cyan). Click anywhere to probe your own pixel curve!",
        },
        formulaLatex: "t = 0\\text{ s},\\; 2{,}5\\text{ s},\\; 5{,}0\\text{ s},\\; \\dots,\\; 47{,}7\\text{ s}",
        curriculumTag: { nb: "LK20 8.–10. trinn · Tolke grafer over tid, stigning og sammenligning", en: "Lower Secondary · Reading time-series graphs, rise and fall" },
        classroomTask: {
          nb: "Spør elevene: Hvilken del av nyren når høyest verdi først — nyrebarken eller nyremargen? Hvor mange sekunder skiller toppene, og hvorfor tror dere det er slik biologisk?",
          en: "Ask students: Which kidney zone peaks first — cortex or medulla? How many seconds separate them, and why does that make biological sense?",
        },
        keyTakeaway: {
          nb: "En graf over tid avslører usynlige biologiske prosesser inni kroppen — helt smertefritt.",
          en: "A graph over time reveals invisible biological processes inside the living body — completely non-invasively.",
        },
      },
      vgs: {
        summary: {
          nb: "Levende anvendelse av R1/R2: tidskurver $C(t)$, opptakshastighet $C'(t)$ (derivert), total eksponering $\\int C(t)\\,dt$ (integral) og Patlak-linearisering!",
          en: "Calculus brought to life: concentration curves $C(t)$, uptake rate $C'(t)$ (derivative), cumulative AUC $\\int C(t)\\,dt$ (integral), and Patlak linearization!",
        },
        mathDetail: {
          nb: "Velg mellom tre matematiske linser over grafen: **1) Signal/opptak $\\Delta S(t)$**, **2) Endringsrate $dS/dt$** (deriverte viser akkurat når kontrastbølgen ankommer!) og **3) Patlak-plott** (bruker integralet av aorta-kurven til å finne en rett linje der stigningstallet måler filtrasjonshastigheten).",
          en: "Switch between three mathematical lenses on the chart: **1) Uptake $\\Delta S(t)$**, **2) Rate of change $dS/dt$** (derivative pinpoints bolus arrival!), and **3) Patlak plot** (uses the integral of the arterial input curve to linearize filtration rate).",
        },
        formulaLatex: "\\begin{aligned}\\frac{dS}{dt} &\\approx \\frac{S(t_{k+1}) - S(t_{k-1})}{2\\Delta t}\\\\[4pt]\\text{AUC} &= \\sum_{k} \\frac{\\Delta S_k + \\Delta S_{k+1}}{2}\\Delta t\\end{aligned}",
        curriculumTag: { nb: "LK20 VGS (R1/R2) · Numerisk derivasjon, trapesintegrasjon, differensialligninger", en: "Upper Secondary · Numerical derivatives, trapezoidal integration, ODEs" },
        classroomTask: {
          nb: "Bytt til «Derivert dS/dt» og se hvor $dS/dt = 0$ etter toppen. La elevene koble fortegnsskiftet til $dS/dt$ med når nyrebarken går fra kontrastopptak til utvasking!",
          en: "Switch to 'Derivative dS/dt' and find where $dS/dt = 0$ after the surge. Have students link the sign change of $dS/dt$ to the shift from uptake to washout!",
        },
        keyTakeaway: {
          nb: "Derivasjon, integrasjon og lineær regresjon jobber sammen for å estimere nyrefunksjon hos pasienter.",
          en: "Derivatives, integrals, and linear regression work together to quantify patient kidney function.",
        },
      },
      universitet: {
        summary: {
          nb: "4D farmakokinetisk modellering (Patlak–Rutland vs. Tofts for ekskretorisk organ) og useminert K-means-klynging i $\\mathbb{R}^{20}$ (BMED360 Lab 5).",
          en: "4D pharmacokinetic modeling (Patlak–Rutland vs. Tofts in an excretory organ) and unsupervised K-means clustering in $\\mathbb{R}^{20}$ (BMED360 Lab 5).",
        },
        mathDetail: {
          nb: "Slå på **«K-means i $\\mathbb{R}^{20}$»** for å se hvordan klynging av hver piksels 20-dimensjonale tidsvektor automatisk segmenterer nyrebark, nyremarg, lever og bakgrunn uten anatomisk fasit. I Patlak-plottet plottes $C_t(t)/C_a(t)$ mot «strekt tid» $\\Theta(t) = \\int_0^t C_a(\\tau)\\,d\\tau / C_a(t)$ for å estimere innstrømningskonstanten $K_i$ (relatert til GFR).",
          en: "Toggle **'K-means in $\\mathbb{R}^{20}$'** to see unsupervised clustering of every pixel's 20-D time vector automatically separate renal cortex, medulla, liver, and background without manual labels. The Patlak plot maps $C_t(t)/C_a(t)$ against stretched time $\\Theta(t) = \\int_0^t C_a(\\tau)\\,d\\tau / C_a(t)$ to estimate influx constant $K_i$ (proportional to GFR).",
        },
        formulaLatex: "\\begin{aligned}\\frac{C_t(t)}{C_a(t)} &= v_p + K_i\\,\\Theta(t)\\\\[4pt]\\Theta(t) &= \\frac{\\int_0^t C_a(\\tau)\\,d\\tau}{C_a(t)}\\end{aligned}",
        curriculumTag: { nb: "Universitet (BMED360) · Tracerkinetikk, Patlak-analyse og klynging i R^T", en: "University (BMED360) · Tracer kinetics, Patlak modeling, clustering in R^T" },
        classroomTask: {
          nb: "Sammenlign K-means-klyngene i $\\mathbb{R}^{20}$ med den anatomiske nyrebarken og diskuter hvorfor bevegelsesregistrering (`_reg`) var kritisk før pikselvis tidsserieanalyse.",
          en: "Compare K-means clusters in $\\mathbb{R}^{20}$ against renal cortex anatomy and discuss why motion registration (`_reg`) was critical before pixel-wise kinetic fitting.",
        },
        keyTakeaway: {
          nb: "Når hver piksel løftes til en vektor i tidsrommet $\\mathbb{R}^T$, smelter dynamikk, geometri og maskinlæring sammen.",
          en: "Lifting each pixel to a time-course vector in $\\mathbb{R}^T$ fuses dynamics, geometry, and machine learning.",
        },
      },
    },
    suggestedPrompts: {
      nb: [
        "Hva måler egentlig Patlak-plottet i nyre-MR, og hvordan bruker det integrasjon?",
        "Hvorfor fungerer K-means på tidskurver i R^20 uten å vite noe om anatomi?",
        "Hvordan kan jeg bruke DCE-MRI nyre i en R2-time om derivasjon og integrasjon?",
      ],
      en: [
        "What does the Patlak plot measure in renal MRI, and how does it use integration?",
        "Why can K-means in R^20 segment kidney anatomy without knowing anything about organs?",
        "How can I use renal DCE-MRI in a calculus lesson on derivatives and integrals?",
      ],
    },
  },
  multimodal: {
    viewId: "multimodal",
    title: { nb: "Multimodal KI: Bilde ↔ Tekst & Vektorrom", en: "Multimodal AI: Image ↔ Text & Vector Space" },
    subtitle: {
      nb: "Se under panseret på multimodale språkmodeller: bildebiter (patches), vektorlikhet (cos θ) og sannsynlighet (softmax/temperatur).",
      en: "Look under the hood of multimodal AI: visual patches, shared vector similarity (cos θ), and probability sampling (softmax temperature).",
    },
    taoIds: ["algebra", "geometry", "probability", "analysis"],
    sourceIds: ["K6", "K5", "K1", "K2", "K3"],
    levels: {
      ungdomsskole: {
        summary: {
          nb: "Hvordan kan en KI både se et bilde og svare med ord? Først klipper den bildet i små ruter (patches), så oversetter den både bilde og tekst til piler på et «betydningskart»!",
          en: "How can an AI see an image and answer in words? First it cuts the image into tiny tiles (patches), then turns both image and text into arrows on a 'meaning map'!",
        },
        mathDetail: {
          nb: "Når pilen til et MR-bilde og pilen til teksten «hjerne-MR» peker i nesten samme retning, sier modellen at de passer godt sammen! Til slutt velger den neste ord i svaret ved å trekke lodd etter sannsynlighet.",
          en: "When an MRI image's arrow and the caption arrow 'brain MRI' point in nearly the same direction, the model scores them as a strong match! Finally, it writes answers word by word using weighted probability.",
        },
        formulaLatex: "\\text{Likhet} = \\cos(\\theta) \\in [-1, 1]",
        curriculumTag: { nb: "LK20 8.–10. trinn · Koordinater, vinkler, sannsynlighet og kritisk KI-forståelse", en: "Lower Secondary · Coordinates, angles, probability, critical AI literacy" },
        classroomTask: {
          nb: "Test temperatur-slideren nederst i laben. Når temperaturen er lav ($T = 0{,}3$) svarer modellen kjedelig men trygt; når $T = 1{,}8$ kan den finne på gale ord (hallusinere). Hvorfor bør medisinsk KI ha lav temperatur?",
          en: "Play with the temperature slider. At low temperature ($T = 0.3$) the model stays accurate; at $T = 1.8$ it can hallucinate wrong words. Why should medical AI use low temperature?",
        },
        keyTakeaway: {
          nb: "Multimodal KI har ikke øyne eller bevissthet — den regner ut retninger mellom piler og sannsynlighet for neste ord.",
          en: "Multimodal AI has no eyes or consciousness — it computes directions between vectors and probabilities over words.",
        },
      },
      vgs: {
        summary: {
          nb: "Kosinuslikhet $\\cos(\\theta)$ mellom bilde- og tekstvektorer, visuell tokenisering (patches) og eksponentiell sannsynlighetsfordeling (softmax med temperatur $T$).",
          en: "Cosine similarity $\\cos(\\theta)$ between image and text vectors, visual patch tokenization, and exponential probability distributions (softmax temperature $T$).",
        },
        mathDetail: {
          nb: "Velg ett bilde og sammenlign skalarproduktet $\\mathbf{u} \\cdot \\mathbf{v}$ mot alle tekstbeskrivelsene i kartet. Legg merke til at modellens poengsum $z_i = s \\cdot \\cos(\\theta_i)$ deretter sendes inn i softmax for å gi en sannsynlighetsfordeling over mulige merkelapper eller neste ord.",
          en: "Pick an image and compare its dot product $\\mathbf{u} \\cdot \\mathbf{v}$ against every text prompt on the map. Notice how similarity logits $z_i = s \\cdot \\cos(\\theta_i)$ are then fed through softmax to yield probabilities over labels or next tokens.",
        },
        formulaLatex: "\\cos(\\theta) = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}, \\qquad P_i = \\frac{e^{z_i / T}}{\\sum_j e^{z_j / T}}",
        curriculumTag: { nb: "LK20 VGS (R1/R2/S1/S2) · Skalarprodukt, vinkel mellom vektorer, eksponentialfunksjon", en: "Upper Secondary · Dot product, vector angles, exponential softmax" },
        classroomTask: {
          nb: "Be elevene regne ut $\\cos(\\theta)$ for to vektorer i kartet (f.eks. Hjerne-MR vs. Kiwi-MR) og drøfte hvorfor selv to helt ulike objekter kan ha positiv likhet hvis begge er «3D MR-bilder»!",
          en: "Ask students to compute $\\cos(\\theta)$ between two vectors on the map (e.g. Brain MRI vs. Kiwi MRI) and discuss why two distinct objects still share positive similarity as '3D MRI scans'!",
        },
        keyTakeaway: {
          nb: "Vektorregning og sannsynlighet fra videregående er bokstavelig talt motoren i moderne multimodale KI-modeller.",
          en: "High-school vector geometry and probability are literally the engine inside modern multimodal AI.",
        },
      },
      universitet: {
        summary: {
          nb: "Vision Transformer (ViT) patch-projeksjon, kontrastiv multimodal innretting (CLIP/SigLIP), kryssoppmerksomhet og autoregressiv dekoding i VLM-er.",
          en: "Vision Transformer (ViT) patch projection, contrastive multimodal alignment (CLIP/SigLIP), cross-attention, and autoregressive decoding in VLMs.",
        },
        mathDetail: {
          nb: "Et $256\\times 256$-bilde delt i $16\\times 16$-lapper gir $256$ visuelle tokens $\\mathbf{p}_k \\in \\mathbb{R}^{d}$, som sammen med posisjonskoding mates inn i samme transformer-ryggrad som tekst-tokens. Under live-demo fra Mac (Ollama/MLX) kan du sende selve bildeutsnittet inn i en lokal VLM (f.eks. Gemma 3 / Qwen2.5-VL) og evaluere domene-gapet mellom generelle naturdata og 7T/DCE-MR.",
          en: "A $256\\times 256$ image split into $16\\times 16$ patches yields $256$ visual tokens $\\mathbf{p}_k \\in \\mathbb{R}^{d}$ fed alongside text tokens into a shared transformer backbone. Using the local VLM mode on Apple Silicon (Ollama/MLX), you can probe live domain shift between natural photographs and 7T/DCE MRI.",
        },
        formulaLatex: "\\mathbf{z}_0 = [\\mathbf{x}_p^1 E;\\; \\dots;\\; \\mathbf{x}_p^N E] + E_{\\text{pos}}, \\qquad E \\in \\mathbb{R}^{(P^2 C) \\times d}",
        curriculumTag: { nb: "Universitet · Vision Transformers, multimodale embeddings og VLM-evaluering", en: "University · Vision Transformers, multimodal embeddings, VLM evaluation" },
        classroomTask: {
          nb: "Koble til en lokal VLM i KI-panelet, send inn midtsnittet av 7T Kiwi-MR uten å fortelle hva det er, og analyser om modellen gjetter kiwifrukt, anatomi eller hallusinerer en diagnose!",
          en: "Connect a local VLM in the AI panel, submit the 7T Kiwi MRI mid-slice blind, and analyze whether the model recognizes a kiwifruit or hallucinates a clinical organ!",
        },
        keyTakeaway: {
          nb: "Å teste en multimodal modell på grensetilfeller (som 7T kiwi-MR) gjør matematiske skjevheter og treningsdata-bias umiddelbart synlige.",
          en: "Probing a multimodal model on edge cases (like 7T kiwi MRI) immediately exposes training-data priors and failure modes.",
        },
      },
    },
    suggestedPrompts: {
      nb: [
        "Hvordan kobler en multimodal KI-modell sammen bilder og tekst matematisk?",
        "Hvorfor hallusinerer multimodale språkmodeller noen ganger på medisinske bilder?",
        "Hvordan setter jeg opp lokal Ollama på Mac-en for live-demo under foredraget?",
      ],
      en: [
        "How does a multimodal AI connect images and text mathematically?",
        "Why do multimodal vision-language models sometimes hallucinate on medical scans?",
        "How do I run local Ollama on my Mac for a live offline demo?",
      ],
    },
  },
};

export const QUIZ_ITEMS: QuizItem[] = [
  // Ungdomsskole
  {
    id: "q-u-1",
    topicId: "natural",
    level: "ungdomsskole",
    question: {
      nb: "En piksel i et 8-bits RGB-bilde har verdiene R = 240, G = 240, B = 240. Hvilken farge ser vi?",
      en: "A pixel in an 8-bit RGB image has values R = 240, G = 240, B = 240. What color do we see?",
    },
    options: {
      nb: ["Mørk blå", "Svært lys grå / nesten hvit", "Skarp grønn", "Helt svart"],
      en: ["Dark blue", "Very light gray / nearly white", "Bright green", "Pure black"],
    },
    correctIndex: 1,
    explanation: {
      nb: "Når Rød, Grønn og Blå er like store, får vi en gråtone. Siden 240 er svært nær maksverdien 255, blir pikselen nesten helt hvit.",
      en: "Equal Red, Green, and Blue produce a shade of gray. Since 240 is very close to the maximum 255, the pixel appears almost white.",
    },
    sourceRef: "K4",
  },
  {
    id: "q-u-2",
    topicId: "kiwi",
    level: "ungdomsskole",
    question: {
      nb: "Hvorfor er det IKKE nok med én enkel terskel («velg alle mørke piksler») for å finne bare frøene i 7T MR-bildet av kiwien?",
      en: "Why is a single threshold ('select all dark pixels') NOT enough to isolate only the seeds in the 7T kiwifruit MRI?",
    },
    options: {
      nb: [
        "Fordi frøene er helt usynlige på MR",
        "Fordi kjernen i midten, skallet og bakgrunnen også har lave (mørke) tallverdier",
        "Fordi MR-bilder ikke består av tall",
        "Fordi kiwien bare har 5 frø",
      ],
      en: [
        "Because seeds are completely invisible in MRI",
        "Because the central core, peel, and background also have low (dark) values",
        "Because MRI scans are not made of numbers",
        "Because a kiwifruit only has 5 seeds",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "På T2-vektet MR er både frøene, den tette kjernen (columella), fiberstråler og bakgrunnen mørke — derfor må vi kombinere tall med geometri og plassering.",
      en: "In T2-weighted MRI, seeds, central columella, fibrous septa, and air background are all dark — so intensity must be combined with geometry.",
    },
    sourceRef: "K1",
  },
  {
    id: "q-u-3",
    topicId: "brain",
    level: "ungdomsskole",
    question: {
      nb: "Et 3D MR-bilde har størrelse 100 × 100 × 100 voksler. Hvor mange små terninger (voksler) inneholder bildet til sammen?",
      en: "A 3D MRI volume has size 100 × 100 × 100 voxels. How many tiny cubes (voxels) does it contain in total?",
    },
    options: {
      nb: ["300", "10 000", "1 000 000", "100 000 000"],
      en: ["300", "10,000", "1,000,000", "100,000,000"],
    },
    correctIndex: 2,
    explanation: {
      nb: "100 × 100 × 100 = 10⁶ = 1 000 000 voksler! Et ekte 7T kiwi-opptak (256 × 256 × 128) har over 8,3 millioner voksler.",
      en: "100 × 100 × 100 = 10⁶ = 1,000,000 voxels! Our real 7T kiwi scan (256 × 256 × 128) holds over 8.3 million voxels.",
    },
    sourceRef: "K2",
  },
  {
    id: "q-u-4",
    topicId: "kidney",
    level: "ungdomsskole",
    question: {
      nb: "I 4D DCE-MRI av nyren sprøytes kontrast inn i blodet. I hvilken rekkefølge lyser områdene typisk opp?",
      en: "In 4D renal DCE-MRI, contrast is injected into the bloodstream. In which order do regions typically brighten?",
    },
    options: {
      nb: [
        "Nyremarg → nyrebark → aorta",
        "Aorta (hovedpulsåre) → nyrebark → nyremarg",
        "Alle områder lyser opp i nøyaktig samme millisekund",
        "Lever → bakgrunn → aorta",
      ],
      en: [
        "Medulla → cortex → aorta",
        "Aorta (main artery) → renal cortex → renal medulla",
        "All regions brighten at the exact same millisecond",
        "Liver → background → aorta",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "Kontrasten følger blodstrømmen fra hovedpulsåren (aorta) ut i den blodrike nyrebarken først, og filtreres deretter videre inn i nyremargen.",
      en: "Contrast follows blood flow from the aorta into the highly perfused outer cortex first, then filters inward into the renal medulla.",
    },
    sourceRef: "K3",
  },
  {
    id: "q-u-5",
    topicId: "multimodal",
    level: "ungdomsskole",
    question: {
      nb: "Hva skjer hvis vi skrur «temperatur»-innstillingen i en KI-modell veldig høyt opp?",
      en: "What happens if we turn the 'temperature' setting in a generative AI model very high?",
    },
    options: {
      nb: [
        "Modellen blir 100 % sikker og gjør aldri feil",
        "Sannsynlighetene flates ut, så modellen velger oftere uvanlige ord og kan lettere finne på feil (hallusinere)",
        "Datamaskinen blir fysisk varmere, men svarene blir helt like",
        "Modellen slutter å bruke tall",
      ],
      en: [
        "The model becomes 100% certain and never makes mistakes",
        "Probabilities flatten out, so the model picks unusual words more often and hallucinates more easily",
        "The computer gets physically hotter, but answers stay identical",
        "The model stops using numbers",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "Høy temperatur gjør at mindre sannsynlige ord får større sjanse til å bli valgt — det gir mer variasjon, men også større risiko for feilaktige påstander.",
      en: "High temperature boosts the probability of less likely tokens — increasing diversity, but also raising the risk of factual errors.",
    },
    sourceRef: "K6",
  },

  // Videregående skole (VGS)
  {
    id: "q-v-1",
    topicId: "natural",
    level: "vgs",
    question: {
      nb: "En lineær intensitetstransformasjon er gitt ved f(I) = a·I + b på [0, 255]. Hva gjør valget a = -1 og b = 255 med bildet?",
      en: "A linear intensity transform is given by f(I) = a·I + b on [0, 255]. What does choosing a = -1 and b = 255 do?",
    },
    options: {
      nb: [
        "Øker kontrasten uten å endre lyse og mørke områder",
        "Inverterer bildet til et negativ (0 blir 255 og 255 blir 0)",
        "Gjør hele bildet helt grått",
        "Roterer bildet 90 grader",
      ],
      en: [
        "Increases contrast without swapping bright and dark areas",
        "Inverts the image into a photographic negative (0→255, 255→0)",
        "Turns the whole image flat gray",
        "Rotates the image by 90 degrees",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "f(0) = 255 og f(255) = 0, med stigningstall a = -1 — en perfekt linje som speiler intensitetsskalaen.",
      en: "f(0) = 255 and f(255) = 0 with slope a = -1 — a linear reflection of the intensity scale.",
    },
    sourceRef: "K4",
  },
  {
    id: "q-v-2",
    topicId: "kiwi",
    level: "vgs",
    question: {
      nb: "I Kiwi-challengen har en terskelmetode svært høy sensitivitet (recall = 0,95), men lav presisjon (precision = 0,30). Hva betyr det?",
      en: "In the Kiwi Challenge, a threshold yields very high recall (0.95) but low precision (0.30). What does that mean?",
    },
    options: {
      nb: [
        "Den finner nesten ingen frø i det hele tatt",
        "Den fanger nesten alle ekte frø, men markerer også mange falske positiver (f.eks. mørke fibre/kjerne)",
        "Den har perfekt Dice-skår = 1,0",
        "Volumestimatet blir altfor lite",
      ],
      en: [
        "It misses almost all seeds",
        "It catches almost every true seed, but also flags many false positives (e.g., dark fibers/core)",
        "It achieves a perfect Dice score of 1.0",
        "The estimated seed volume will be way too small",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "Høy sensitivitet betyr få falske negativer, mens lav presisjon betyr at 70 % av de markerte pikslene faktisk ikke er frø.",
      en: "High recall means few false negatives, while low precision means 70% of flagged pixels are actually not seeds.",
    },
    sourceRef: "K1",
  },
  {
    id: "q-v-3",
    topicId: "brain",
    level: "vgs",
    question: {
      nb: "Et kantfilter (Sobel) beregner G_x ≈ ∂I/∂x og G_y ≈ ∂I/∂y. Hva skjer med ||∇I|| = √(G_x² + G_y²) inne i et helt jevnt, lyst område av hvit substans?",
      en: "A Sobel edge filter estimates G_x ≈ ∂I/∂x and G_y ≈ ∂I/∂y. What is ||∇I|| = √(G_x² + G_y²) inside a uniform bright patch of white matter?",
    },
    options: {
      nb: [
        "Den blir maksimal (255)",
        "Den blir nær 0 (mørk), fordi den deriverte av en konstant funksjon er 0",
        "Den blir negativ",
        "Den blir lik pikselverdien selv",
      ],
      en: [
        "It is maximal (255)",
        "It is close to 0 (dark), because the derivative of a constant function is 0",
        "It becomes negative",
        "It equals the raw pixel intensity",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "Gradienten måler *endring*, ikke lysstyrke. Der intensiteten er konstant, er begge partielle deriverte 0 — derfor lyser bare overgangene (kantene) opp.",
      en: "The gradient measures *change*, not brightness. Where intensity is constant, both partial derivatives vanish — so only boundaries light up.",
    },
    sourceRef: "K2",
  },
  {
    id: "q-v-4",
    topicId: "kidney",
    level: "vgs",
    question: {
      nb: "I DCE-MRI av nyren ser vi på tidskurven C(t) for nyrebarken. Hva representerer nullpunktet der C'(t) går fra positiv til negativ?",
      en: "In renal DCE-MRI, consider the cortical curve C(t). What does the zero-crossing where C'(t) changes from positive to negative represent?",
    },
    options: {
      nb: [
        "Tidspunktet før kontrastvæsken ankommer",
        "Toppunktet for kontrastopptaket — overgangen fra netto innstrømming til netto utvasking",
        "Arealet under kurven",
        "Antall piksler i bildet",
      ],
      en: [
        "The time before contrast arrives",
        "Peak contrast enhancement — the transition from net uptake to net washout",
        "The area under the curve",
        "The pixel resolution of the image",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "Akkurat som i R1-funksjonsdrøfting: når den deriverte skifter fortegn fra + til −, har funksjonen C(t) et lokalt maksimum (topp-konsentrasjon i nyrebarken).",
      en: "Just like standard calculus curve sketching: a + to − sign change in the derivative marks a local maximum (peak cortical concentration).",
    },
    sourceRef: "K3",
  },
  {
    id: "q-v-5",
    topicId: "multimodal",
    level: "vgs",
    question: {
      nb: "En bildevektor u = (0,8, 0,6) og en tekstvektor v = (0,6, 0,8) har begge lengde 1. Hva er kosinuslikheten cos(θ) mellom dem?",
      en: "An image vector u = (0.8, 0.6) and a text vector v = (0.6, 0.8) both have unit length. What is their cosine similarity cos(θ)?",
    },
    options: {
      nb: ["0,48", "0,96", "1,00", "0,14"],
      en: ["0.48", "0.96", "1.00", "0.14"],
    },
    correctIndex: 1,
    explanation: {
      nb: "Siden ||u|| = ||v|| = 1, er cos(θ) = u · v = 0,8·0,6 + 0,6·0,8 = 0,48 + 0,48 = 0,96 — veldig høy likhet!",
      en: "Since ||u|| = ||v|| = 1, cos(θ) = u · v = 0.8·0.6 + 0.6·0.8 = 0.48 + 0.48 = 0.96 — very strong semantic alignment!",
    },
    sourceRef: "K6",
  },

  // Universitet
  {
    id: "q-h-1",
    topicId: "kidney",
    level: "universitet",
    question: {
      nb: "Hvorfor er den klassiske lukkede Tofts-modellen mindre egnet enn Patlak–Rutland (eller to-kompartment filtrasjonsmodell) for nyre-DCE-MRI i utskillingsfasen?",
      en: "Why is the standard closed Tofts model less suitable than Patlak–Rutland (or 2CFM) for renal DCE-MRI during clearance?",
    },
    options: {
      nb: [
        "Fordi Tofts-modellen ikke bruker noen arteriell inndatafunksjon",
        "Fordi nyren er et ekskretorisk organ med nedstrøms urinutskillelse, ikke bare toveis lekkasje tilbake til plasma",
        "Fordi nyren ikke tar opp gadolinium-kontrast",
        "Fordi Patlak-modellen ikke bruker integraler",
      ],
      en: [
        "Because Tofts does not use an Arterial Input Function",
        "Because the kidney is an excretory organ with downstream tubular clearance rather than pure bidirectional plasma back-flux",
        "Because kidneys do not take up gadolinium contrast",
        "Because Patlak analysis does not involve integration",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "I nyren filtreres kontrasten ut i tubuli og skilles ut i urinen. Patlak-linearisering i tidlig opptaksfase estimerer unidireksjonell filtrasjonsrate (Ki ∝ GFR) før betydelig utstrømning skjer.",
      en: "In the kidney, tracer is filtered into tubules and excreted downstream. Early-phase Patlak linearization captures unidirectional filtration influx (Ki ∝ GFR) before major outflow occurs.",
    },
    sourceRef: "K3",
  },
  {
    id: "q-h-2",
    topicId: "multimodal",
    level: "universitet",
    question: {
      nb: "I skalert indreprodukt-oppmerksomhet Attention(Q,K,V) = softmax(QKᵀ / √d_k)V — hvorfor deler man på √d_k?",
      en: "In Scaled Dot-Product Attention(Q,K,V) = softmax(QKᵀ / √d_k)V — why do we divide by √d_k?",
    },
    options: {
      nb: [
        "For å gjøre matrisen kvadratisk",
        "For å holde variansen til indreproduktet O(1) når dimensjonen d_k vokser, slik at softmax ikke metter med forsvinnende gradienter",
        "For å sikre at alle vekter blir negative",
        "For å redusere antall piksler i bildet",
      ],
      en: [
        "To make the matrix square",
        "To keep the dot-product variance O(1) as dimension d_k grows, preventing softmax saturation and vanishing gradients",
        "To ensure all weights are negative",
        "To downsample the input image",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "Hvis komponentene til q og k har forventning 0 og varians 1, har summen q·k varians d_k og standardavvik √d_k. Skaleringen hindrer ekstreme logits i softmax.",
      en: "If entries of q and k have zero mean and unit variance, q·k has variance d_k (std √d_k). Dividing by √d_k keeps logits well-scaled for gradient flow.",
    },
    sourceRef: "K6",
  },
  {
    id: "q-h-3",
    topicId: "kiwi",
    level: "universitet",
    question: {
      nb: "Hva innebærer «semi-verifiability» i BMED365 Kiwi-challengen?",
      en: "What does 'semi-verifiability' refer to in the BMED365 Kiwi Challenge?",
    },
    options: {
      nb: [
        "At man alltid kjenner eksakt fasit for alle 1 500 frøene i hele 3D-volumet",
        "At man har nøyaktig manuell fasit i et avgrenset 3D-delvolum (98 frø), og må bruke statistisk/romlig revisjon for å kalibrere helfrukt-estimatet",
        "At bildet bare har halve oppløsningen i x-retning",
        "At man ikke kan beregne Dice-skår",
      ],
      en: [
        "That exact ground truth is known for all ~1,500 seeds across the entire 3D scan",
        "That dense manual ground truth exists in a calibrated 3D sub-ROI (98 seeds), requiring statistical/spatial audits to trust whole-fruit counts",
        "That the image only has half resolution along x",
        "That Dice scores cannot be computed",
      ],
    },
    correctIndex: 1,
    explanation: {
      nb: "Nettopp som i reell medisinsk bildeanalyse er fullstendig 3D-fasit kostbar eller umulig; validering krever delvolum-fasit kombinert med biologiske og romlige konsistenssjekker.",
      en: "Just like real clinical imaging, exhaustive 3D manual labels are rarely available; trustworthy deployment relies on sub-ROI benchmarks plus spatial/physical audits.",
    },
    sourceRef: "K1",
  },
];
