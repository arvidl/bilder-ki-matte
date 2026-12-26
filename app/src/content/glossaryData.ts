import type { GlossaryTerm } from "../types";

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "pixel-voxel",
    term: { nb: "Piksel og voksel", en: "Pixel and Voxel" },
    category: "images",
    taoIds: ["numbers", "geometry"],
    linkedView: "kiwi",
    sourceRef: "K1",
    formulaLatex: "I(x,y) \\in [0, 255], \\qquad V_{\\text{voksel}} = \\Delta x \\cdot \\Delta y \\cdot \\Delta z",
    definitions: {
      ungdomsskole: {
        nb: "En **piksel** er den minste lille ruten i et flatt 2D-bilde, med ett tall (gråtone) eller tre tall (farge). En **voksel** er den 3D-versjonen av en piksel — som en bitteliten klosse i en 3D MR-skanning.",
        en: "A **pixel** is the smallest square in a flat 2D image, storing one number (grayscale) or three numbers (color). A **voxel** is its 3D counterpart — a tiny cube inside a 3D MRI scan.",
      },
      vgs: {
        nb: "Diskrete prøvepunkter (elementer) i en 2D-matrise $I(i,j)$ eller et 3D-volum $I(i,j,k)$. Hver voksel representerer et lite fysisk volum $\\Delta x \\cdot \\Delta y \\cdot \\Delta z$ (målt i $\\text{mm}^3$), slik at organ- eller frøvolum kan beregnes ved opptelling.",
        en: "Discrete sampling elements of a 2D matrix $I(i,j)$ or 3D array $I(i,j,k)$. Each voxel corresponds to a physical volume $\\Delta x \\cdot \\Delta y \\cdot \\Delta z$ (in $\\text{mm}^3$), enabling direct volume measurement.",
      },
      universitet: {
        nb: "Diskretisert romlig støttepunkt på et regulært gitter $\\Omega \\subset \\mathbb{Z}^2$ eller $\\mathbb{Z}^3$, koblet til fysiske koordinater via en affin matrise $A \\in SE(3)$. Begrenset vokselstørrelse gir *partial-volume*-effekt ved vevsgrenser.",
        en: "Discretized spatial lattice element on $\\Omega \\subset \\mathbb{Z}^2$ or $\\mathbb{Z}^3$, mapped to physical scanner coordinates via an affine matrix $A$. Finite voxel extent causes partial-volume averaging across tissue boundaries.",
      },
    },
  },
  {
    id: "bit-depth-normalization",
    term: { nb: "Bitdybde og normalisering", en: "Bit Depth and Normalization" },
    category: "images",
    taoIds: ["numbers"],
    linkedView: "natural",
    sourceRef: "K4",
    formulaLatex: "2^8 = 256, \\qquad I_{\\text{norm}} = \\frac{I - I_{\\min}}{I_{\\max} - I_{\\min}} \\cdot 255",
    definitions: {
      ungdomsskole: {
        nb: "**Bitdybde** forteller hvor mange ulike lysstyrker hver piksel kan ha (8 bit = $2^8 = 256$ trinn, fra 0 til 255). **Normalisering** betyr å skalere tallene slik at mørkeste punkt blir 0 og lyseste blir 255.",
        en: "**Bit depth** tells how many brightness steps a pixel can hold (8-bit = $2^8 = 256$ levels, from 0 to 255). **Normalization** rescales numbers so the darkest value maps to 0 and brightest to 255.",
      },
      vgs: {
        nb: "Antall binære sifre $b$ per piksel gir $2^b$ diskrete nivåer og bestemmer både detaljrikdom og filstørrelse. Normalisering er en lineær omskalering som gjør ulike bilder (f.eks. fra ulike MR-skannere) sammenlignbare.",
        en: "The number of bits $b$ per pixel defines $2^b$ quantization levels and storage size. Normalization applies a linear rescaling so images from different acquisitions share a common scale.",
      },
      universitet: {
        nb: "Kvantiseringsoppløsning (f.eks. 12/16-bit DICOM/NIfTI vs. 8-bit visning) og robust intensitetsskalering (persentilklipping $P_1\\text{–}P_{99.5}$ eller $z$-skår) for å håndtere vilkårlige MR-enheter og unngå uteligger-kompresjon før dyp læring.",
        en: "Quantization precision (e.g., 12/16-bit MRI vs. 8-bit display) and robust intensity scaling (percentile clipping $P_1\\text{–}P_{99.5}$ or $z$-scoring) to stabilize non-standardized MRI units before model training.",
      },
    },
  },
  {
    id: "rgb-luminance",
    term: { nb: "RGB-kanaler og luminans (gråtone)", en: "RGB Channels and Luminance" },
    category: "images",
    taoIds: ["numbers", "algebra"],
    linkedView: "natural",
    sourceRef: "K4",
    formulaLatex: "Y = 0{,}299 R + 0{,}587 G + 0{,}114 B",
    definitions: {
      ungdomsskole: {
        nb: "Et fargebilde består av tre bilder oppå hverandre: ett for **Rød (R)**, ett for **Grønn (G)** og ett for **Blå (B)**. Når alle tre tallene er like, ser vi en gråtone. Øyet vårt er mest følsomt for grønt lys.",
        en: "A color photo stacks three grids: **Red (R)**, **Green (G)**, and **Blue (B)**. Equal values produce gray. Human eyes are most sensitive to green light.",
      },
      vgs: {
        nb: "Hver piksel er en 3D-fargevektor $(R, G, B) \\in [0,255]^3$. Overgang til gråtone (luminans $Y$) er et vektet skalarprodukt som tar hensyn til øyets fotopiske følsomhet (Rec. 601).",
        en: "Each pixel is a 3D color vector $(R, G, B) \\in [0,255]^3$. Grayscale luminance $Y$ is a weighted dot product reflecting human visual sensitivity (Rec. 601).",
      },
      universitet: {
        nb: "Additivt fargerom representert som en 3-kanals tensor $I \\in \\mathbb{R}^{H \\times W \\times 3}$, der luminansprojeksjonen er en lineær funksjonal $L: \\mathbb{R}^3 \\to \\mathbb{R}$ som danner første akse i YCbCr-kompresjon.",
        en: "Additive tristimulus space represented as a tensor $I \\in \\mathbb{R}^{H \\times W \\times 3}$, where luminance is a linear functional $L: \\mathbb{R}^3 \\to \\mathbb{R}$ forming the primary axis of YCbCr coding.",
      },
    },
  },
  {
    id: "linear-contrast",
    term: { nb: "Lineær bildejustering (vindu/nivå)", en: "Linear Intensity Transform (Window/Level)" },
    category: "images",
    taoIds: ["algebra"],
    linkedView: "natural",
    sourceRef: "K4",
    formulaLatex: "I_{\\text{ny}} = \\operatorname{clip}(a \\cdot I + b,\\; 0,\\; 255)",
    definitions: {
      ungdomsskole: {
        nb: "En enkel regneregel der vi ganger alle pikseltall med **kontrast** ($a$) og legger til **lysstyrke** ($b$). Setter vi $a = -1$ og $b = 255$, snur vi svart og hvitt (negativbilde)!",
        en: "A simple rule that multiplies every pixel by **contrast** ($a$) and adds **brightness** ($b$). Choosing $a = -1$ and $b = 255$ flips black and white into a negative!",
      },
      vgs: {
        nb: "En punktvis affin funksjon $f(I) = aI + b$ begrenset til $[0,255]$. Stigningstallet $a$ strekker eller krymper kontrasten, mens konstantleddet $b$ forskyver lysnivået. Innen radiologi kalles dette *window/level*.",
        en: "A pointwise affine map $f(I) = aI + b$ clipped to $[0,255]$. Slope $a$ scales contrast while intercept $b$ shifts brightness — known in radiology as *window/level*.",
      },
      universitet: {
        nb: "Punktvis stykkevis-lineær intensitetsoperator $T_{a,b}$ som forbedrer lokal kontrast-til-støy (CNR) innen et valgt dynamisk vindu uten å endre den underliggende informasjonsentropien innenfor det u-klippede intervallet.",
        en: "Pointwise piecewise-linear intensity operator $T_{a,b}$ optimizing perceived contrast-to-noise (CNR) within a target intensity window while preserving order inside the unclipped interval.",
      },
    },
  },
  {
    id: "threshold-segmentation",
    term: { nb: "Terskling og segmentering", en: "Thresholding and Segmentation" },
    category: "images",
    taoIds: ["numbers", "geometry", "probability"],
    linkedView: "kiwi",
    sourceRef: "K1",
    formulaLatex: "M(x,y) = \\begin{cases} 1 & \\text{hvis } \\tau_{\\min} \\le I(x,y) \\le \\tau_{\\max} \\\\ 0 & \\text{ellers} \\end{cases}",
    definitions: {
      ungdomsskole: {
        nb: "**Segmentering** betyr å tegne rundt eller fargelegge akkurat det vi vil måle (f.eks. kiwifrø eller en svulst). **Terskling** er den enkleste metoden: velg alle piksler med tall mellom to grenser.",
        en: "**Segmentation** means outlining or coloring the exact object we want to measure (like kiwi seeds or a tumor). **Thresholding** is the simplest rule: pick all pixels between two number bounds.",
      },
      vgs: {
        nb: "En klassifiseringsoppgave på pikselnivå som lager en binær maske $M(x,y) \\in \\{0, 1\\}$. Ren intensitetsterskling svikter når ulike strukturer (som kiwifrø og kjerne) har overlappende intensitet — da trengs geometri eller maskinlæring.",
        en: "Pixel-level classification producing a binary mask $M(x,y) \\in \\{0, 1\\}$. Pure intensity thresholding fails when different structures (e.g., seeds and core) share intensities — requiring geometry or ML.",
      },
      universitet: {
        nb: "Partisjonering av bildedomenet $\\Omega$ i semantiske klasser eller instanser (f.eks. 3D U-Net, SAM 2.1 eller nevro-symbolske romlige priorer som *Organ-GPS* i BMED365) for kvantitativ biomarkørekstraksjon.",
        en: "Partitioning image domain $\\Omega$ into semantic classes or object instances (e.g., 3D U-Net, SAM 2.1, or neurosymbolic spatial priors such as *Organ-GPS* in BMED365) for biomarker quantification.",
      },
    },
  },
  {
    id: "precision-recall-dice",
    term: { nb: "Presisjon, sensitivitet og Dice-skår", en: "Precision, Recall, and Dice Score" },
    category: "math",
    taoIds: ["probability"],
    linkedView: "kiwi",
    sourceRef: "K1",
    formulaLatex: "\\text{Dice} = \\frac{2\\,TP}{2\\,TP + FP + FN} = \\frac{2 \\cdot \\text{Pres} \\cdot \\text{Sens}}{\\text{Pres} + \\text{Sens}}",
    definitions: {
      ungdomsskole: {
        nb: "Måter å sjekke hvor flink en metode er til å finne riktig svar: **Presisjon** = hvor mange av funnene dine som faktisk er ekte frø. **Sensitivitet** = hvor stor andel av alle ekte frø du klarte å finne. **Dice** samler begge i ett tall fra 0 til 1.",
        en: "Ways to grade how well a method finds targets: **Precision** = fraction of your picks that are truly seeds. **Recall** = fraction of all true seeds you caught. **Dice** combines both into one score from 0 to 1.",
      },
      vgs: {
        nb: "Grunnleggende evalueringsmål fra feilmatrisen ($TP, FP, FN$). **Presisjon** $= TP/(TP+FP)$ straffer falske alarmer, **sensitivitet** $= TP/(TP+FN)$ straffer tapte funn, og **Dice-koeffisienten** er det harmoniske gjennomsnittet (F1-skår).",
        en: "Core confusion-matrix metrics ($TP, FP, FN$). **Precision** $= TP/(TP+FP)$ penalizes false alarms, **recall** $= TP/(TP+FN)$ penalizes misses, and the **Dice coefficient** is their harmonic mean (F1 score).",
      },
      universitet: {
        nb: "Sørensen–Dice-likhet $2|A \\cap B| / (|A| + |B|)$ for romlig maskeoverlapp i biomedisinsk bildeanalyse. Fordi små objekter (frø, mikroblødninger) domineres av bakgrunnsvoksler, foretrekkes Dice/F1 fremfor total nøyaktighet (accuracy).",
        en: "Sørensen–Dice overlap $2|A \\cap B| / (|A| + |B|)$ for spatial mask evaluation. Preferred over pixel accuracy under severe class imbalance (small seeds or lesions against large background).",
      },
    },
  },
  {
    id: "orthogonal-planes",
    term: { nb: "Ortogonale snittplan (aksial, koronal, sagittal)", en: "Orthogonal Planes (Axial, Coronal, Sagittal)" },
    category: "images",
    taoIds: ["geometry"],
    linkedView: "brain",
    sourceRef: "K2",
    formulaLatex: "z = z_0 \\;(\\text{aksial}), \\quad y = y_0 \\;(\\text{koronal}), \\quad x = x_0 \\;(\\text{sagittal})",
    definitions: {
      ungdomsskole: {
        nb: "Tre vinkelrette måter å «skjære» et 3D-bilde av kroppen på: **aksialt** (ovenfra, som brødskiver langs høyden), **koronalt** (forfra) og **sagittalt** (fra siden). De tre planene møtes i ett felles 3D-punkt $(x,y,z)$.",
        en: "Three perpendicular ways to slice a 3D body scan: **axial** (top-down), **coronal** (front-to-back), and **sagittal** (side profile). All three intersect at one 3D point $(x,y,z)$.",
      },
      vgs: {
        nb: "Koordinatplanene i et 3D-kartesisk koordinatsystem der én koordinat holdes konstant ($x=x_0$, $y=y_0$ eller $z=z_0$). Planenes normalvektorer står parvis vinkelrett på hverandre ($\\mathbf{e}_x \\cdot \\mathbf{e}_y = 0$).",
        en: "Coordinate planes in a 3D Cartesian frame obtained by fixing one coordinate ($x=x_0$, $y=y_0$, or $z=z_0$). Their unit normal vectors are mutually orthogonal ($\\mathbf{e}_x \\cdot \\mathbf{e}_y = 0$).",
      },
      universitet: {
        nb: "Multiplanar rekonstruksjon (MPR) langs kanoniske anatomiske akser i stereotaktisk rom (f.eks. MNI/RAS+: Right–Anterior–Superior), muliggjort av isotrope 3D-opptak eller trilineær interpolasjon.",
        en: "Multiplanar reconstruction (MPR) along canonical anatomical axes in stereotactic coordinates (e.g., MNI/RAS+: Right–Anterior–Superior), supported by isotropic voxels or trilinear interpolation.",
      },
    },
  },
  {
    id: "histogram",
    term: { nb: "Intensitetshistogram", en: "Intensity Histogram" },
    category: "math",
    taoIds: ["probability", "numbers"],
    linkedView: "brain",
    sourceRef: "K2",
    definitions: {
      ungdomsskole: {
        nb: "Et stolpediagram som teller hvor mange piksler som er mørke, mellomgrå eller lyse. I et hjerne-MR ser vi egne «hauger» (topper) for ulike vevstyper!",
        en: "A bar chart counting how many pixels are dark, mid-gray, or bright. In a brain MRI, separate 'hills' (peaks) reveal different tissue types!",
      },
      vgs: {
        nb: "Den empiriske frekvensfordelingen til pikselverdiene $I \\in [0,255]$. Deler vi på totalt antall piksler, får vi en estimert sannsynlighetsfordeling $p_k$ — dalen mellom to topper viser ofte en naturlig terskel.",
        en: "The empirical frequency distribution of intensities $I \\in [0,255]$. Dividing by total pixels gives an estimated probability distribution $p_k$; valleys between peaks suggest natural thresholds.",
      },
      universitet: {
        nb: "Ikke-parametrisk tetthetsestimat over bildets intensitetsrom, ofte modellert som en Gaussisk miksturmodell (GMM) for Bayesiansk vevsklassifisering (CSF, grå og hvit substans) eller optimal Otsu-terskling.",
        en: "Non-parametric density estimate over image intensities, commonly modeled via Gaussian Mixture Models (GMM) for Bayesian tissue segmentation (CSF, GM, WM) or Otsu thresholding.",
      },
    },
  },
  {
    id: "gradient-sobel",
    term: { nb: "Gradient og kantdeteksjon (Sobel)", en: "Gradient and Edge Detection (Sobel)" },
    category: "math",
    taoIds: ["analysis", "geometry"],
    linkedView: "brain",
    sourceRef: "K2",
    formulaLatex: "\\nabla I = \\left(\\frac{\\partial I}{\\partial x},\\; \\frac{\\partial I}{\\partial y}\\right), \\qquad \\|\\nabla I\\| = \\sqrt{G_x^2 + G_y^2}",
    definitions: {
      ungdomsskole: {
        nb: "En metode for å finne **kanter** i bilder ved å sjekke hvor mye pikseltallene hopper fra én rute til naboen. Stort hopp = skarp kant; null hopp = jevn flate.",
        en: "A way to detect **edges** by checking how much pixel numbers jump between neighbors. Big jump = sharp edge; zero jump = smooth area.",
      },
      vgs: {
        nb: "En tilnærming til den deriverte i to retninger ($x$ og $y$). Lengden av gradientvektoren $\\|\\nabla I\\| = \\sqrt{G_x^2 + G_y^2}$ blir stor der lysstyrken endrer seg raskt, som langs ytterkanten av hjernebarken.",
        en: "A discrete approximation to derivatives along $x$ and $y$. The gradient vector length $\\|\\nabla I\\| = \\sqrt{G_x^2 + G_y^2}$ peaks wherever brightness changes rapidly, tracing anatomical borders.",
      },
      universitet: {
        nb: "Romlig 2D-konvolusjon med separerbare derivat- og glattingskjerner (Sobel-operatorer) som estimerer $\\nabla I$. Første lag i konvolusjonsnettverk (CNN) lærer typisk retningsfølsomme filtre nært beslektet med Sobel/Gabor.",
        en: "Spatial 2D convolution with separable smoothing-derivative kernels (Sobel operators) estimating $\\nabla I$. Early CNN layers characteristically learn oriented edge detectors closely analogous to Sobel/Gabor filters.",
      },
    },
  },
  {
    id: "k-space-fourier",
    term: { nb: "k-rom og Fourier-transformasjon", en: "k-Space and Fourier Transform" },
    category: "images",
    taoIds: ["analysis"],
    linkedView: "brain",
    sourceRef: "K2",
    formulaLatex: "I(x,y) = \\iint S(k_x, k_y)\\, e^{i 2\\pi (k_x x + k_y y)}\\,dk_x\\,dk_y",
    definitions: {
      ungdomsskole: {
        nb: "En MR-skanner tar ikke et vanlig fotografi med kameralinse — den lytter etter radiobølger (mønstre av striper i ulike retninger), og en smart matematisk oppskrift bygger selve bildet ut fra bølgene!",
        en: "An MRI scanner has no camera lens — it listens to radio waves (patterns of stripes at different spacings), and a mathematical recipe reconstructs the image from those waves!",
      },
      vgs: {
        nb: "Ethvert bilde kan skrives som en sum av sinus- og cosinusbølger med ulike frekvenser. MR-skanneren måler styrken til hver bølge (*k-rommet*), og Fourier-transformasjonen oversetter bølgene tilbake til bildet vi ser.",
        en: "Any image can be written as a sum of sine and cosine waves of varying frequencies. MRI measures wave amplitudes (*k-space*), and the Fourier transform converts them back into the visible image.",
      },
      universitet: {
        nb: "MR-rådata samles direkte i 2D/3D romlig frekvensrom ($k$-rom) via magnetiske gradientfelt. Bilderekonstruksjon skjer med invers FFT — og under-sampling i $k$-rom (Compressed Sensing / dyp læring) muliggjør langt raskere skanning.",
        en: "Raw MRI signals are acquired directly in spatial frequency domain ($k$-space) via magnetic gradients. Reconstruction uses the inverse FFT, and $k$-space undersampling (Compressed Sensing / DL) accelerates scanning.",
      },
    },
  },
  {
    id: "time-curve-auc",
    term: { nb: "Tidskurve, opptakshastighet og AUC", en: "Time Curve, Uptake Rate, and AUC" },
    category: "math",
    taoIds: ["analysis", "dynamics"],
    linkedView: "kidney",
    sourceRef: "K3",
    formulaLatex: "\\text{AUC} = \\int_{t_0}^{t_N} \\Delta S(t)\\,dt \\approx \\sum_k \\frac{\\Delta S_k + \\Delta S_{k+1}}{2}\\Delta t",
    definitions: {
      ungdomsskole: {
        nb: "Når vi tar bilder hvert 2,5. sekund, kan vi tegne en graf over hvordan lysstyrken endrer seg i ett punkt. Hvor bratt grafen går opp viser hvor raskt kontrastvæsken strømmer inn, og arealet under grafen viser hvor mye som kom innom totalt.",
        en: "Capturing MRI frames every 2.5 seconds lets us graph how brightness changes at one spot. Steepness shows how fast contrast flows in, and the area underneath measures total exposure.",
      },
      vgs: {
        nb: "Signalendringen $\\Delta S(t)$ er en funksjon av tid: den **deriverte** $\\Delta S'(t)$ gir momentan opptakshastighet (toppunkt der $\\Delta S'(t) = 0$), mens **integralet** $\\text{AUC} = \\int \\Delta S(t)\\,dt$ (trapesmetoden) måler samlet kontrasteksponering.",
        en: "Signal enhancement $\\Delta S(t)$ is a function of time: its **derivative** $\\Delta S'(t)$ measures instantaneous uptake rate (peaking where $\\Delta S'(t)=0$), while its **integral** $\\text{AUC} = \\int \\Delta S(t)\\,dt$ (trapezoidal rule) measures cumulative exposure.",
      },
      universitet: {
        nb: "Semi-kvantitative DCE-MRI-biomarkører utledet fra pikselvise tidsserier $S(\\mathbf{x}, t)$: tidsderivert (maksimal *upslope*), tid-til-topp (TTP) og initial *Area Under the Curve* (iAUC), brukt før full farmakokinetisk modelltilpasning.",
        en: "Semi-quantitative DCE-MRI biomarkers extracted from pixelwise time courses $S(\\mathbf{x}, t)$: peak upslope, time-to-peak (TTP), and initial Area Under the Curve (iAUC), complementing full kinetic modeling.",
      },
    },
  },
  {
    id: "dce-patlak-gfr",
    term: { nb: "DCE-MRI og Patlak-modell (nyrefiltrasjon)", en: "DCE-MRI and Patlak Model (Renal GFR)" },
    category: "images",
    taoIds: ["dynamics", "analysis"],
    linkedView: "kidney",
    sourceRef: "K3",
    formulaLatex: "\\frac{C_t(t)}{C_a(t)} \\approx v_p + K_i \\frac{\\int_0^t C_a(\\tau)\\,d\\tau}{C_a(t)}",
    definitions: {
      ungdomsskole: {
        nb: "**DCE-MRI** betyr «MR-film med kontrastvæske». Ved å sammenligne grafen i hovedpulsåren (aorta) med grafen i nyren kan matematikk avsløre hvor godt nyren renser blodet — uten inngrep!",
        en: "**DCE-MRI** is a 'movie MRI with contrast tracer'. Comparing the graph in the main artery (aorta) with the kidney reveals how well the kidney filters blood — completely non-invasively!",
      },
      vgs: {
        nb: "En strømningsmodell som kobler kontrast i blodet $C_a(t)$ til opptaket i nyrebarken $C_t(t)$. **Patlak-trikset** skriver om den krumme kurven til en rett linje $y = v_p + K_i \\cdot \\Theta(t)$, der stigningstallet $K_i$ måler filtrasjonshastigheten!",
        en: "A flow model linking arterial contrast $C_a(t)$ to cortical uptake $C_t(t)$. The **Patlak plot** linearizes the curved uptake into $y = v_p + K_i \\cdot \\Theta(t)$, where slope $K_i$ estimates filtration rate!",
      },
      universitet: {
        nb: "Grafisk linearisering av unidireksjonell tracer-opptaksfase (Patlak–Rutland) som estimerer plasmavolumfraksjon $v_p$ og filtrasjonskonstant $K_i \\propto \\text{GFR}$ — mer egnet for tidlig nyreopptak enn lukket toveis Tofts-modell grunnet tubulær ekskresjon.",
        en: "Graphical linearization of unidirectional tracer uptake (Patlak–Rutland) estimating plasma fraction $v_p$ and influx rate $K_i \\propto \\text{GFR}$ — preferred over closed bidirectional Tofts during early renal filtration.",
      },
    },
  },
  {
    id: "kmeans-time-space",
    term: { nb: "K-means-klynging i tidsrommet ℝᵀ", en: "K-means Clustering in Time Space ℝᵀ" },
    category: "math",
    taoIds: ["geometry", "probability"],
    linkedView: "kidney",
    sourceRef: "K3",
    formulaLatex: "\\min_{\\boldsymbol{\\mu}_1,\\dots,\\boldsymbol{\\mu}_K} \\sum_{i} \\|\\mathbf{x}_i - \\boldsymbol{\\mu}_{c(i)}\\|_2^2, \\qquad \\mathbf{x}_i \\in \\mathbb{R}^{20}",
    definitions: {
      ungdomsskole: {
        nb: "En algoritme som automatisk grupperer piksler som oppfører seg likt over tid — for eksempel putter den alle nyrebark-piksler i én fargegruppe og bakgrunnen i en annen, helt uten at noen har pekt ut nyren først!",
        en: "An algorithm that automatically groups pixels behaving similarly over time — coloring all renal cortex pixels together and background separately without anyone outlining the kidney first!",
      },
      vgs: {
        nb: "Hver piksel i DCE-MRI nyre har 20 målinger i tid, altså en 20-dimensjonal vektor $\\mathbf{x}_i \\in \\mathbb{R}^{20}$. **K-means** finner $K$ gjennomsnittskurver (sentroider) og plasserer hver piksel i den gruppen den har kortest avstand til.",
        en: "Each renal DCE-MRI pixel has 20 time readings — a 20-D vector $\\mathbf{x}_i \\in \\mathbb{R}^{20}$. **K-means** finds $K$ prototype curves (centroids) and assigns every pixel to its nearest cluster.",
      },
      universitet: {
        nb: "Uveiledet partisjonering i funksjons-/egenskapsrommet $\\mathbb{R}^T$ (BMED360 Lab 5) som induserer Voronoi-celler og muliggjør både anatomisk segmentering og støyreduserende representasjon med $K$ prototypiske tidskurver.",
        en: "Unsupervised partitioning in time-course space $\\mathbb{R}^T$ (BMED360 Lab 5) inducing Voronoi cells for automatic functional tissue segmentation and prototype-curve denoising.",
      },
    },
  },
  {
    id: "token-patch",
    term: { nb: "Token og visuell lapp (Patch)", en: "Token and Visual Patch" },
    category: "ai",
    taoIds: ["numbers", "algebra"],
    linkedView: "multimodal",
    sourceRef: "K6",
    definitions: {
      ungdomsskole: {
        nb: "En KI-modell leser ikke hele bøker eller hele bilder i ett jafs: tekst deles opp i små ordbiter (**tokens**), og bilder klippes i små ruter (**patches**), som hvert gjøres om til en liste med tall.",
        en: "An AI doesn't swallow a whole book or image at once: text is split into word pieces (**tokens**) and images are tiled into small squares (**patches**), each turned into a list of numbers.",
      },
      vgs: {
        nb: "Grunnenhetene inn i en multimodal språkmodell. Et bilde på $256 \\times 256$ piksler delt i $8 \\times 8$ ruter gir $64$ visuelle tokens — akkurat som en setning deles i tekst-tokens.",
        en: "The atomic input units of a multimodal model. Splitting a $256 \\times 256$ image into an $8 \\times 8$ grid yields $64$ visual tokens — analogous to subword tokens in a sentence.",
      },
      universitet: {
        nb: "I en Vision Transformer (ViT) flates hver lapp $\\mathbf{x}_p \\in \\mathbb{R}^{P^2 C}$ ut og avbildes lineært via $E \\in \\mathbb{R}^{(P^2 C)\\times d}$ til sekvenselementer med posisjonskoding, slik at bilde og tekst deler samme transformer-ryggrad.",
        en: "In a Vision Transformer (ViT), each patch $\\mathbf{x}_p \\in \\mathbb{R}^{P^2 C}$ is flattened and linearly projected via $E \\in \\mathbb{R}^{(P^2 C)\\times d}$ with positional encodings into a unified token sequence.",
      },
    },
  },
  {
    id: "embedding",
    term: { nb: "Embedding og felles vektorrom", en: "Embedding and Shared Vector Space" },
    category: "ai",
    taoIds: ["geometry", "algebra"],
    linkedView: "multimodal",
    sourceRef: "K6",
    definitions: {
      ungdomsskole: {
        nb: "Et «betydningskart» laget av koordinater der ting som betyr nesten det samme havner nær hverandre — slik at bildet av en hjerne og ordet «hjerne» får nesten samme plass på kartet!",
        en: "A coordinate 'meaning map' where similar things land close together — so a photo of a brain and the word 'brain' end up at almost the same spot on the map!",
      },
      vgs: {
        nb: "En representasjon der hvert bilde eller hver setning gjøres om til en vektor $\\mathbf{u} \\in \\mathbb{R}^d$. I multimodale modeller trenes bilde- og tekstvektorer til å ligge i samme retning når de beskriver det samme.",
        en: "Mapping images and text into numerical vectors $\\mathbf{u} \\in \\mathbb{R}^d$. Multimodal encoders align image and text vectors to point in matching directions when semantically related.",
      },
      universitet: {
        nb: "Tett lavdimensjonal mangfoldighetsrepresentasjon i $\\mathbb{R}^d$ (typisk $d \\in [512, 4096]$) lært gjennom kontrastive mål (CLIP/SigLIP InfoNCE) på enhetshypersfæren $S^{d-1}$ for kryssmodal søking og resonnering.",
        en: "Dense latent representation in $\\mathbb{R}^d$ (typically $d \\in [512, 4096]$) trained via contrastive objectives (CLIP/SigLIP InfoNCE) on the unit hypersphere $S^{d-1}$ for cross-modal alignment.",
      },
    },
  },
  {
    id: "cosine-similarity",
    term: { nb: "Kosinuslikhet", en: "Cosine Similarity" },
    category: "math",
    taoIds: ["geometry", "algebra"],
    linkedView: "multimodal",
    sourceRef: "K6",
    formulaLatex: "\\cos(\\theta) = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|} \\in [-1, 1]",
    definitions: {
      ungdomsskole: {
        nb: "Et tall mellom $-1$ og $+1$ som måler om to piler peker i samme retning! Peker de helt likt er svaret $+1$ (full treff), står de vinkelrett er svaret $0$, og peker de motsatt vei er svaret $-1$.",
        en: "A score from $-1$ to $+1$ measuring whether two arrows point the same way! Identical direction = $+1$ (perfect match), perpendicular = $0$, opposite = $-1$.",
      },
      vgs: {
        nb: "Direkte anvendelse av skalarproduktet fra R1/R2: $\\cos(\\theta) = (\\mathbf{u}\\cdot\\mathbf{v}) / (\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|)$. Fordi vi deler på lengdene, måler den ren *retning* (meningslikhet) uavhengig av vektorlengde.",
        en: "Direct application of the high-school dot product: $\\cos(\\theta) = (\\mathbf{u}\\cdot\\mathbf{v}) / (\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|)$. Normalizing by length isolates pure directional (semantic) alignment.",
      },
      universitet: {
        nb: "Indreprodukt på enhetssfæren $S^{d-1}$, direkte relatert til euklidsk avstand via $\\|\\hat{\\mathbf{u}} - \\hat{\\mathbf{v}}\\|_2^2 = 2(1 - \\cos\\theta)$, og nøkkelprimitiv i både retrieval (RAG), kontrastive VLM-er og attention.",
        en: "Inner product on $S^{d-1}$, linked to Euclidean distance by $\\|\\hat{\\mathbf{u}} - \\hat{\\mathbf{v}}\\|_2^2 = 2(1 - \\cos\\theta)$ — foundational in RAG retrieval, contrastive VLMs, and attention.",
      },
    },
  },
  {
    id: "attention",
    term: { nb: "Oppmerksomhet (Attention)", en: "Attention Mechanism" },
    category: "ai",
    taoIds: ["algebra", "probability"],
    linkedView: "multimodal",
    sourceRef: "K6",
    formulaLatex: "\\operatorname{Attention}(Q,K,V) = \\operatorname{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V",
    definitions: {
      ungdomsskole: {
        nb: "Måten KI «ser seg rundt» i bildet og teksten på: når du spør om frøene i kiwien, gir modellen høy vekt til de mørke prikkene i bildet og lav vekt til den svarte bakgrunnen.",
        en: "How AI 'focuses' on the right parts of an image or sentence: when you ask about kiwi seeds, it puts high weight on the dark dots and ignores the empty black background.",
      },
      vgs: {
        nb: "Et vektet gjennomsnitt der vektene regnes ut automatisk ved å sammenligne (ta skalarproduktet mellom) det modellen leter etter (*Query*) og hvert bilde- eller ord-token (*Key*), normalisert med softmax.",
        en: "A learned weighted average whose weights come from dot products between what the model is looking for (*Query*) and every image or text token (*Key*), normalized via softmax.",
      },
      universitet: {
        nb: "Bilineær innholdsadressert operator i Transformer-arkitekturen som gir dynamisk, kontekstavhengig kobling mellom alle par av tekst- og bilde-tokens med skalert varianskontroll $1/\\sqrt{d_k}$.",
        en: "Bilinear content-addressed operator in Transformers enabling dynamic all-to-all cross-modal routing between text and image tokens with $1/\\sqrt{d_k}$ variance scaling.",
      },
    },
  },
  {
    id: "softmax-temperature",
    term: { nb: "Softmax og temperatur T", en: "Softmax and Temperature T" },
    category: "ai",
    taoIds: ["probability", "analysis"],
    linkedView: "multimodal",
    sourceRef: "K6",
    formulaLatex: "P_i = \\frac{e^{z_i / T}}{\\sum_j e^{z_j / T}}",
    definitions: {
      ungdomsskole: {
        nb: "**Softmax** gjør om modellens poengsummer til prosenter som summerer til 100 %. **Temperatur $T$** er en skruknapp: lav $T$ gjør modellen forsiktig og nøyaktig; høy $T$ gjør den mer leken — men øker sjansen for feil!",
        en: "**Softmax** converts raw scores into percentages summing to 100%. **Temperature $T$** is a dial: low $T$ keeps answers safe and focused; high $T$ makes them more varied — and more error-prone!",
      },
      vgs: {
        nb: "En eksponentialfunksjon som avbilder vilkårlige reelle tall (logits $z_i$) til en gyldig sannsynlighetsfordeling ($P_i > 0$, $\\sum P_i = 1$). Når $T \\to 0^+$ nærmer fordelingen seg 100 % på høyeste logit; når $T \\to \\infty$ blir alle valg like sannsynlige.",
        en: "An exponential mapping converting arbitrary logits $z_i \\in \\mathbb{R}$ into a valid probability distribution ($P_i > 0$, $\\sum P_i = 1$). As $T \\to 0^+$ mass concentrates on the argmax; as $T \\to \\infty$ it approaches uniform.",
      },
      universitet: {
        nb: "Boltzmann–Gibbs-fordeling fra statistisk mekanikk der invers temperatur $\\beta = 1/T$ styrer Shannon-entropien til den autoregressive utgangsfordelingen $P_\\theta(w_t \\mid w_{<t}, x)$ under dekoding.",
        en: "Boltzmann–Gibbs distribution from statistical mechanics where inverse temperature $\\beta = 1/T$ directly modulates the Shannon entropy of autoregressive decoding $P_\\theta(w_t \\mid w_{<t}, x)$.",
      },
    },
  },
  {
    id: "hallucination-verifiability",
    term: { nb: "Hallusinering og verifiserbarhet", en: "Hallucination and Verifiability" },
    category: "ai",
    taoIds: ["probability"],
    linkedView: "kiwi",
    sourceRef: "K6",
    definitions: {
      ungdomsskole: {
        nb: "**Hallusinering** er når en KI skriver noe som høres veldig overbevisende ut, men er feil (f.eks. kaller en kiwifrukt-MR for en hjernesvulst). Derfor må vi alltid **kontrollere** svarene med egne øyne og matematikk!",
        en: "**Hallucination** happens when an AI states something confidently that is actually false (like mistaking a kiwifruit MRI for a brain tumor). We must always **verify** outputs with math and domain knowledge!",
      },
      vgs: {
        nb: "Fordi språkmodeller genererer sannsynlige ordfølger snarere enn beviste fakta, kan de dikte opp tall, kilder eller funn — særlig på ukjente bilder. God vitenskapelig bruk krever kildegrunnlag (RAG) og etterprøvbar fasit.",
        en: "Because generative models sample probable text rather than verified truths, they can invent numbers or diagnoses — especially on out-of-distribution images. Trustworthy workflows require grounding (RAG) and validation.",
      },
      universitet: {
        nb: "Epistemisk svikt ved domene-skift og manglende kalibrering i VLM-er. I biomedisinsk bildeanalyse møtes dette med *semi-verifiability* (delvolum-fasit + fysiske/geometriske konsistenssjekker) og kildeforankret inferens.",
        en: "Epistemic failure under domain shift and miscalibration in VLMs. In biomedical imaging, mitigated via *semi-verifiability* (sub-ROI ground truth + physical consistency audits) and grounded inference.",
      },
    },
  },
  {
    id: "diffusion-flow",
    term: { nb: "Diffusjonsmodell og Flow Matching", en: "Diffusion Model and Flow Matching" },
    category: "ai",
    taoIds: ["dynamics", "probability"],
    linkedView: "multimodal",
    sourceRef: "K6",
    formulaLatex: "\\frac{d\\mathbf{x}}{dt} = v_\\theta(\\mathbf{x}, t), \\qquad \\mathbf{x}(0) \\sim \\mathcal{N}(\\mathbf{0}, I) \\;\\longrightarrow\\; \\mathbf{x}(1) \\sim p_{\\text{bilde}}",
    definitions: {
      ungdomsskole: {
        nb: "Slik moderne bilde-KI lager nye bilder: den starter med ren «TV-snø» (tilfeldig støy) og pusser bort litt og litt støy i mange små steg til et skarpt bilde vokser fram!",
        en: "How modern image AI creates pictures: it starts from pure TV static (random noise) and gently denoises step by step until a crisp image emerges!",
      },
      vgs: {
        nb: "En iterativ dynamisk prosess: først lærer modellen hvordan et bilde ødelegges når støy legges til gradvis, deretter trener den et nevralt nettverk til å spille filmen *baklengs* — steg for steg fra støy til et ferdig bilde.",
        en: "An iterative dynamical process: the model observes how images dissolve into noise, then trains a neural network to run the process *in reverse* — step by step from noise back to structured data.",
      },
      universitet: {
        nb: "Kontinuerlig-tid generative modeller formulert via stokastiske differensialligninger (score-basert diffusjon) eller sannsynlighetsstrøm-ODE-er (Flow Matching $\\dot{\\mathbf{x}} = v_\\theta(\\mathbf{x}, t)$), brukt både i bildegenerering og betinget 3D MR-segmentering (BMED365).",
        en: "Continuous-time generative frameworks formulated via score-based SDEs or probability-flow ODEs (Flow Matching $\\dot{\\mathbf{x}} = v_\\theta(\\mathbf{x}, t)$), applied to both image synthesis and conditional 3D MRI segmentation.",
      },
    },
  },
];
