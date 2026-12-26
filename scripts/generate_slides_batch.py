"""Generate the batch JSON for the 13-slide 30-minute Google Slides presentation.

Usage:
    uv run python scripts/generate_slides_batch.py
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = ROOT / "slides" / "deck_batch.json"

# Palette: Nordic Science Studio (matches https://arvidl.github.io/bilder-ki-matte/)
DARK_BG = "#0F172A"
DARK_CARD = "#1E293B"
DARK_CARD_ALT = "#16243D"
LIGHT_BG = "#F8FAFC"
LIGHT_CARD = "#FFFFFF"

TEAL = "#0D9488"
TEAL_LIGHT = "#5EEAD4"
TEAL_PALE = "#F0FDFA"
INDIGO = "#4F46E5"
INDIGO_LIGHT = "#A5B4FC"
INDIGO_PALE = "#EEF2FF"
AMBER = "#D97706"
AMBER_LIGHT = "#FDE68A"
AMBER_PALE = "#FFFBEB"

TEXT_DARK = "#0F172A"
TEXT_MUTED = "#475569"
TEXT_LIGHT = "#FFFFFF"
TEXT_SOFT = "#CBD5E1"
TEXT_SLATE = "#94A3B8"

FONT_HEAD = "Montserrat"
FONT_BODY = "Roboto"


def footer(slide: str, page_num: str, dark: bool = False) -> list[dict]:
    col = "#64748B" if dark else "#64748B"
    return [
        {
            "op": "add-textbox",
            "slide": slide,
            "text": "Lærernes dag 29. jan 2027 (UiB · S10)  ·  arvidl.github.io/bilder-ki-matte",
            "x": 36,
            "y": 382,
            "width": 560,
            "height": 18,
            "font_size": 9,
            "color": col,
            "font_family": FONT_BODY,
        },
        {
            "op": "add-textbox",
            "slide": slide,
            "text": page_num,
            "x": 630,
            "y": 382,
            "width": 54,
            "height": 18,
            "font_size": 9,
            "bold": True,
            "color": col,
            "font_family": FONT_BODY,
            "alignment": "right",
        },
    ]


def kicker(slide: str, text: str, color: str, x: float = 36, y: float = 16) -> dict:
    return {
        "op": "add-textbox",
        "slide": slide,
        "text": text,
        "x": x,
        "y": y,
        "width": 648,
        "height": 18,
        "font_size": 10,
        "bold": True,
        "color": color,
        "font_family": FONT_HEAD,
    }


def build_ops() -> list[dict]:
    ops: list[dict] = []

    # =========================================================================
    # SLIDE 1 (p): DARK HERO TITLE SLIDE (00–01 min)
    # =========================================================================
    ops += [
        {"op": "delete-element", "element": "i0"},
        {"op": "delete-element", "element": "i1"},
        {"op": "set-background", "slide": "p", "color": DARK_BG},
        # Top subtle accent bar
        {"op": "add-shape", "slide": "p", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 720, "height": 6, "background_color": TEAL},
        {
            "op": "add-textbox",
            "slide": "p",
            "text": "LÆRERNES DAG 29. JANUAR 2027  ·  UNIVERSITETET I BERGEN  ·  SESJON S10",
            "x": 40,
            "y": 20,
            "width": 640,
            "height": 20,
            "font_size": 10.5,
            "bold": True,
            "color": TEAL_LIGHT,
            "font_family": FONT_HEAD,
            "alignment": "center",
        },
        {
            "op": "add-textbox",
            "slide": "p",
            "text": "Bruk av digitale bilder og KI\ni matematikkundervisningen",
            "x": 40,
            "y": 44,
            "width": 640,
            "height": 84,
            "font_size": 34,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "alignment": "center",
            "line_spacing": 112,
        },
        {
            "op": "add-textbox",
            "slide": "p",
            "text": "Der matematikk, biologi, medisin og kunstig intelligens møtes",
            "x": 60,
            "y": 130,
            "width": 600,
            "height": 26,
            "font_size": 15,
            "color": AMBER_LIGHT,
            "font_family": FONT_BODY,
            "alignment": "center",
        },
        {
            "op": "add-textbox",
            "slide": "p",
            "text": "Arvid Lundervold  ·  Institutt for biomedisin, UiB  ·  arvidl.github.io/bilder-ki-matte",
            "x": 60,
            "y": 158,
            "width": 600,
            "height": 22,
            "font_size": 11.5,
            "color": TEXT_SOFT,
            "font_family": FONT_BODY,
            "alignment": "center",
        },
        # Placeholder area y=192..374 will receive fig0_hero_triptych.png (525 x 180 pt)
        {
            "op": "set-notes",
            "slide": "p",
            "text": (
                "[00–01 min] Velkommen til sesjon S10! Målet med de neste 30 minuttene er å gi en "
                "eksempelbasert, tverrfaglig smakebit på hvordan digitale bilder i rom og tid "
                "(fra vanlige fotografier og en hel kiwifrukt i en 7 Tesla MR-skanner til menneskehjerne og "
                "levende nyrer) sammen med moderne KI kan motivere og synliggjøre matematikk på alle nivåer.\n"
                "Nevn tidlig at alt vi ser i dag finnes åpent i en interaktiv nettressurs på GitHub Pages "
                "(QR-kode kommer mot slutten)."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 2: LIGHT — WHY IMAGES + AI IN MATH? (01–03 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_2"},
        {"op": "set-background", "slide": "SLIDE_2", "color": LIGHT_BG},
        {"op": "add-shape", "slide": "SLIDE_2", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 10, "height": 405, "background_color": TEAL},
        kicker("SLIDE_2", "PERSPEKTIVSKIFTE  ·  HVORFOR DETTE TEMAET?", TEAL),
        {
            "op": "add-textbox",
            "slide": "SLIDE_2",
            "text": "Fra «svart boks» til synlig matematikk",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 42,
            "font_size": 30,
            "bold": True,
            "color": TEXT_DARK,
            "font_family": FONT_HEAD,
        },
        # Left card: Utfordringen
        {
            "op": "add-textbox",
            "slide": "SLIDE_2",
            "text": "Utfordringen i skolen i dag",
            "x": 36,
            "y": 90,
            "width": 310,
            "height": 34,
            "font_size": 16,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "background_color": "#334155",
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_2",
            "text": (
                "• Elever spør: «Hva skal vi bruke dette til?»\n"
                "• KI diskuteres mest som juks og vurdering\n"
                "• Matematikk oppleves som isolerte regler\n"
                "• Avstand mellom skolefag og forskning"
            ),
            "x": 36,
            "y": 124,
            "width": 310,
            "height": 156,
            "font_size": 14,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": LIGHT_CARD,
            "line_spacing": 150,
            "content_alignment": "MIDDLE",
        },
        # Right card: Muligheten
        {
            "op": "add-textbox",
            "slide": "SLIDE_2",
            "text": "Muligheten: Bilder, KI & Naturfag",
            "x": 374,
            "y": 90,
            "width": 310,
            "height": 34,
            "font_size": 15,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "background_color": TEAL,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_2",
            "text": (
                "• Bilder i rom og tid gjør tall og formler synlige\n"
                "• Multimodal KI er bygget på skolematematikk\n"
                "• Bro mellom matte, biologi, medisin og IT\n"
                "• Treffer kjerneelementene i LK20 (modellering)"
            ),
            "x": 374,
            "y": 124,
            "width": 310,
            "height": 156,
            "font_size": 14,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": TEAL_PALE,
            "line_spacing": 150,
            "content_alignment": "MIDDLE",
        },
        # Bottom bridge strip: 3 interdisciplinary pillars
        {
            "op": "add-textbox",
            "slide": "SLIDE_2",
            "text": "PILAR 1: Digitale bilder\nRom (2D/3D) & Tid (4D MR)",
            "x": 36,
            "y": 300,
            "width": 204,
            "height": 64,
            "font_size": 12.5,
            "bold": True,
            "color": "#0F766E",
            "font_family": FONT_BODY,
            "background_color": TEAL_PALE,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_2",
            "text": "PILAR 2: Multimodal KI\nBilde ↔ Tekst · Vektorrom",
            "x": 258,
            "y": 300,
            "width": 204,
            "height": 64,
            "font_size": 12.5,
            "bold": True,
            "color": "#3730A3",
            "font_family": FONT_BODY,
            "background_color": INDIGO_PALE,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_2",
            "text": "PILAR 3: Matematikk (Tao)\n6 søyler · Ungdomsskole → UH",
            "x": 480,
            "y": 300,
            "width": 204,
            "height": 64,
            "font_size": 12.5,
            "bold": True,
            "color": "#92400E",
            "font_family": FONT_BODY,
            "background_color": AMBER_PALE,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        *footer("SLIDE_2", "2 / 13"),
        {
            "op": "set-notes",
            "slide": "SLIDE_2",
            "text": (
                "[01–03 min] I skolen møter vi ofte KI som en utfordring for vurdering og hjemmeoppgaver. "
                "Men for matematikklærere er KI og digital bildebehandling faktisk en enorm faglig gullgruve!\n"
                "Poengter at både et medisinsk MR-bilde og en multimodal språkmodell er anvendt matematikk — "
                "fra helt enkel tallforståelse på 8. trinn til vektorer, derivasjon og differensialligninger i VGS "
                "og videre til universitetet. Vis de tre pilarene som bærer resten av foredraget."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 3: DARK — TERENCE TAO'S SIX MATH ESSENTIALS (03–06 min)
    # =========================================================================
    tao_cards = [
        ("1 · TALL", "Kvantitativ tenkning", "Piksler (0–255), voksler,\nbitdybde & KI-tokens", "#0284C7", 36, 98),
        ("2 · ALGEBRA", "Abstraksjon", "Kontrast a·I + b, matriser,\nnevrale lag σ(Wx + b)", "#7C3AED", 258, 98),
        ("3 · GEOMETRI", "Beregne utover det vi ser", "3D-snitt, volum & kosinus-\nlikhet i KI-vektorrom", "#0D9488", 480, 98),
        ("4 · SANNSYNLIGHET", "Navigere usikkerhet", "Støy, histogrammer, softmax\nP(y|x) & hallusinering", "#DB2777", 36, 224),
        ("5 · ANALYSE", "Det svært store og små", "Kanter (gradient), AUC-\nintegral & k-rom (Fourier)", "#EA580C", 258, 224),
        ("6 · DYNAMIKK", "Endringens matematikk", "4D nyre-MR i tid, Patlak-\nmodell & diffusjons-KI", "#16A34A", 480, 224),
    ]
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_3"},
        {"op": "set-background", "slide": "SLIDE_3", "color": DARK_BG},
        kicker("SLIDE_3", "ET KOMPASS FOR TVERRFAGLIGHET  ·  TERENCE TAO (2026)", AMBER_LIGHT),
        {
            "op": "add-textbox",
            "slide": "SLIDE_3",
            "text": "Six Math Essentials — How to Model the World",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 38,
            "font_size": 21,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_3",
            "text": "Terence Tao samler matematikk i seks linser for å modellere verden — alle seks lever i bilder & KI:",
            "x": 36,
            "y": 72,
            "width": 648,
            "height": 22,
            "font_size": 11.5,
            "color": TEXT_SOFT,
            "font_family": FONT_BODY,
        },
    ]
    for title, sub, body, col, cx, cy in tao_cards:
        ops += [
            {
                "op": "add-textbox",
                "slide": "SLIDE_3",
                "text": f"{title}",
                "x": cx,
                "y": cy,
                "width": 204,
                "height": 28,
                "font_size": 12.5,
                "bold": True,
                "color": TEXT_LIGHT,
                "font_family": FONT_HEAD,
                "background_color": col,
                "content_alignment": "MIDDLE",
            },
            {
                "op": "add-textbox",
                "slide": "SLIDE_3",
                "text": f"{sub}\n{body}",
                "x": cx,
                "y": cy + 28,
                "width": 204,
                "height": 82,
                "font_size": 11.5,
                "color": TEXT_SOFT,
                "font_family": FONT_BODY,
                "background_color": DARK_CARD,
                "line_spacing": 135,
                "content_alignment": "MIDDLE",
            },
        ]
    ops += [
        {
            "op": "add-textbox",
            "slide": "SLIDE_3",
            "text": "Anbefalt inngang for lærere: Terence Tao, Six Math Essentials (Quanta Books / Pelican, 2026) · teorth.github.io/tao-web",
            "x": 36,
            "y": 350,
            "width": 648,
            "height": 22,
            "font_size": 10.5,
            "italic": True,
            "color": TEAL_LIGHT,
            "font_family": FONT_BODY,
            "alignment": "center",
        },
        *footer("SLIDE_3", "3 / 13", dark=True),
        {
            "op": "set-notes",
            "slide": "SLIDE_3",
            "text": (
                "[03–06 min] Løft fram Terence Taos nye populærvitenskapelige bok «Six Math Essentials: "
                "How to Model the World» (2026). Tao viser at matematikk ikke er «magi» eller løsrevne regler, "
                "men seks sammenvevde måter å modellere verden på.\n"
                "For matematikklærere er disse seks søylene en fantastisk rød tråd: uansett om du underviser "
                "8. trinn, R2 eller universitet, kan du henge digitale bilder og KI på nøyaktig disse seks knaggene! "
                "Nå skal vi se alle seks i levende live gjennom fire konkrete eksempler."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 4: LIGHT — NATURAL SCENE RGB -> NUMBERS & ALGEBRA (06–08 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_4"},
        {"op": "set-background", "slide": "SLIDE_4", "color": LIGHT_BG},
        {"op": "add-shape", "slide": "SLIDE_4", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 10, "height": 405, "background_color": "#0284C7"},
        kicker("SLIDE_4", "STARTPUNKT  ·  ① TALL  ·  ② ALGEBRA", "#0284C7"),
        {
            "op": "add-textbox",
            "slide": "SLIDE_4",
            "text": "Et digitalt bilde er bare tall",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 40,
            "font_size": 30,
            "bold": True,
            "color": TEXT_DARK,
            "font_family": FONT_HEAD,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_4",
            "text": (
                "• Hver piksel har 3 tall (0–255):\n  Rød (R), Grønn (G) og Blå (B)\n\n"
                "• Gråtone er et vektet snitt:\n  Y = 0,299 R + 0,587 G + 0,114 B\n\n"
                "• Kontrast og lysstyrke er en rett linje:\n  I_ny = a · I + b\n\n"
                "• Klasseromstriks (8.–10. trinn):\n  Sett a = −1, b = 255 → negativbilde!"
            ),
            "x": 36,
            "y": 90,
            "width": 280,
            "height": 236,
            "font_size": 13.5,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": LIGHT_CARD,
            "line_spacing": 135,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_4",
            "text": "Bro til medisin: Bytt 3 fargekanaler med 3D-rom (x, y, z) og tid (t)!",
            "x": 36,
            "y": 334,
            "width": 648,
            "height": 34,
            "font_size": 12.5,
            "bold": True,
            "color": "#0369A1",
            "font_family": FONT_BODY,
            "background_color": "#E0F2FE",
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        # Right column receives fig1_natural_rgb.png at x=330, y=92, w=360, h=228
        *footer("SLIDE_4", "4 / 13"),
        {
            "op": "set-notes",
            "slide": "SLIDE_4",
            "text": (
                "[06–08 min] Start alltid med noe helt velkjent for elevene! Et vanlig mobilfoto (her en løpende "
                "sebra i Ngorongoro) er egentlig tre stablede talltabeller: Rød, Grønn og Blå — nesten en halv "
                "million tall bare i et lite nettbilde.\n"
                "Pek på 6×6-tallmatrisen oppe til høyre: lyse striper har høye tall, mørke striper har lave tall. "
                "Når elevene skrur på kontrast og lysstyrke, bruker de rett og slett lineære funksjoner I_ny = a·I + b! "
                "Spør gjerne klassen: Hva skjer hvis a = -1 og b = 255?"
            ),
        },
    ]

    # =========================================================================
    # SLIDE 5: DARK — CASE 1: KIWI-CHALLENGE 7T 3D MRI (08–12 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_5"},
        {"op": "set-background", "slide": "SLIDE_5", "color": DARK_BG},
        {"op": "add-shape", "slide": "SLIDE_5", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 10, "height": 405, "background_color": "#22C55E"},
        kicker("SLIDE_5", "CASE 1 · BIOLOGI ↔ MEDISIN  ·  ① TALL · ③ GEOMETRI · ④ SANNSYNLIGHET", "#4ADE80"),
        {
            "op": "add-textbox",
            "slide": "SLIDE_5",
            "text": "Kiwi-challenge: Telle frø uten kniv",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 40,
            "font_size": 29,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_5",
            "text": (
                "• 7T 3D-MR fra UiB (2005):\n  256 × 256 × 128 = 8,39 mill. voksler\n\n"
                "• Oppgave: Tell ~1 100–1 650 frø &\n  mål volumandel (V_frø / V_kiwi)\n\n"
                "• Hvorfor feiler én tallterskel?\n  Kjerne & skall er også mørke →\n  tall må kobles med geometri!"
            ),
            "x": 36,
            "y": 84,
            "width": 272,
            "height": 182,
            "font_size": 11.2,
            "color": TEXT_SOFT,
            "font_family": FONT_BODY,
            "background_color": DARK_CARD,
            "line_spacing": 135,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_5",
            "text": (
                "Klinisk analogi («lesjonsbyrde»):\n"
                "Bytt kiwien med en menneskehjerne og frøene med MS-lesjoner eller mikroblødninger — matematikken er identisk!"
            ),
            "x": 36,
            "y": 276,
            "width": 272,
            "height": 84,
            "font_size": 12,
            "bold": True,
            "color": AMBER_LIGHT,
            "font_family": FONT_BODY,
            "background_color": "#1E3A2F",
            "line_spacing": 135,
            "content_alignment": "MIDDLE",
        },
        # Right column receives fig2_kiwi_7t.png at x=320, y=82, w=370, h=249
        {
            "op": "add-textbox",
            "slide": "SLIDE_5",
            "text": "LIVE-DEMO (1 min): Flytur gjennom 3D-kiwien, tallmatrise & Dice mot 98 fasit-frø",
            "x": 320,
            "y": 338,
            "width": 370,
            "height": 26,
            "font_size": 10.5,
            "bold": True,
            "color": TEAL_LIGHT,
            "font_family": FONT_BODY,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        *footer("SLIDE_5", "5 / 13", dark=True),
        {
            "op": "set-notes",
            "slide": "SLIDE_5",
            "text": (
                "[08–12 min] Dette er et fantastisk inngangseksempel for både ungdomsskole og VGS: "
                "Vi skannet en hel kiwifrukt i en 7 Tesla forsknings-MR ved UiB! Ingen pasientdata, "
                "alle kjenner frukten, men 3D-utfordringen er akkurat den samme som i klinisk hjerneforskning.\n"
                "Pek på histogrammet: mørke frø har lave tall, lys vannrik gel har høye tall — men fordi kjernen "
                "og skallet også er mørke, gir en ren tallterskel falske positiver! "
                "LIVE-DEMO (1 min): Bytt kort over til Kiwi-laben i webappen, dra i snitt-slideren og slå av/på «Geometrisk ring-prior»."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 6: LIGHT — CASE 2: 3D BRAIN MRI (12–15 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_6"},
        {"op": "set-background", "slide": "SLIDE_6", "color": LIGHT_BG},
        {"op": "add-shape", "slide": "SLIDE_6", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 10, "height": 405, "background_color": TEAL},
        kicker("SLIDE_6", "CASE 2 · ROMMET (x, y, z)  ·  ③ GEOMETRI · ④ SANNSYNLIGHET · ⑤ ANALYSE", TEAL),
        {
            "op": "add-textbox",
            "slide": "SLIDE_6",
            "text": "3D Hjerne-MR: Utover det vi kan se",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 40,
            "font_size": 29,
            "bold": True,
            "color": TEXT_DARK,
            "font_family": FONT_HEAD,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_6",
            "text": (
                "• 3D-koordinatsystem i millimeter:\n  Aksialt (z), koronalt (y), sagittalt (x)\n  møtes i nøyaktig samme voksel\n\n"
                "• Sannsynlighet & vevsklasser:\n  Histogrammet skiller CSF, grå og\n  hvit substans\n\n"
                "• Derivasjon finner kanter (Sobel):\n  ||∇I|| = √(Gx² + Gy²) lyser opp\n  hjernebarken automatisk!\n\n"
                "• MR-fysikk: Måler i k-rom → Fourier!"
            ),
            "x": 36,
            "y": 82,
            "width": 316,
            "height": 280,
            "font_size": 11.8,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": LIGHT_CARD,
            "line_spacing": 135,
        },
        # Right column receives fig3_brain_3d_sobel.png at x=368, y=74, w=316, h=287
        *footer("SLIDE_6", "6 / 13"),
        {
            "op": "set-notes",
            "slide": "SLIDE_6",
            "text": (
                "[12–15 min] Fra kiwifrukten tar vi steget til menneskehjernen (her den åpne, anonymiserte "
                "MNI ICBM152-malen). Samme 3D-matematikk!\n"
                "• På ungdomsskolen: 3D-koordinater (x, y, z), symmetriplanet midt i hjernen og romforståelse.\n"
                "• På VGS (R1/R2): se bildet nede til høyre — Sobel-kantfilteret bruker tilnærmede deriverte "
                "i x- og y-retning og Pytagoras/vektorlengde ||∇I|| for å finne hjernebarkens konturer! "
                "Der lysstyrken er jevn, er den deriverte 0 (mørk); langs grensene lyser den opp.\n"
                "• På universitetet: MR-skanneren måler faktisk i frekvensrommet (k-rom) og bruker invers Fourier-transformasjon."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 7: DARK — CASE 3: 4D RENAL DCE-MRI (15–19 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_7"},
        {"op": "set-background", "slide": "SLIDE_7", "color": DARK_BG},
        {"op": "add-shape", "slide": "SLIDE_7", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 10, "height": 405, "background_color": AMBER},
        kicker("SLIDE_7", "CASE 3 · ROM OG TID (4D)  ·  ⑤ ANALYSE  ·  ⑥ DYNAMIKK", AMBER_LIGHT),
        {
            "op": "add-textbox",
            "slide": "SLIDE_7",
            "text": "DCE-MRI Nyre: Når vi skrur på tiden",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 40,
            "font_size": 29,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_7",
            "text": (
                "• 20 opptak over 48 sek (Δt = 2,5 s):\n  Kontrastbølge gjennom aorta →\n  nyrebark → nyremarg\n\n"
                "• Derivasjon (dS/dt):\n  Måler opptakshastighet & toppunkt\n\n"
                "• Integrasjon (AUC = ∫ΔS dt):\n  Trapesmetoden måler total eksponering\n\n"
                "• Patlak-modell & K-means i ℝ²⁰:\n  Rett linje estimerer nyrefiltrasjon (GFR)!"
            ),
            "x": 36,
            "y": 84,
            "width": 258,
            "height": 248,
            "font_size": 12.5,
            "color": TEXT_SOFT,
            "font_family": FONT_BODY,
            "background_color": DARK_CARD,
            "line_spacing": 132,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_7",
            "text": "LIVE-DEMO (1,5 min): Spill av kontrastbølgen, klikk i nyren & slå på Patlak / K-means",
            "x": 36,
            "y": 340,
            "width": 654,
            "height": 26,
            "font_size": 11,
            "bold": True,
            "color": AMBER_LIGHT,
            "font_family": FONT_BODY,
            "background_color": "#292012",
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        # Right column receives fig4_kidney_dce.png at x=305, y=84, w=385, h=244
        *footer("SLIDE_7", "7 / 13", dark=True),
        {
            "op": "set-notes",
            "slide": "SLIDE_7",
            "text": (
                "[15–19 min] Dette er ofte høydepunktet for VGS-lærere (R1/R2)! Nå legger vi til den fjerde "
                "dimensjonen: tid. Et ekte nyreopptak fra BMED360 ved UiB.\n"
                "Kontrastvæsken ankommer først i hovedpulsåren (rød), strømmer ut i den blodrike nyrebarken "
                "(oransje) og filtreres videre inn i nyremargen (turkis). Leveren (grå) holder seg flat.\n"
                "Her møter vi R1/R2-pensumet i levende vev: derivasjon gir opptakshastighet, trapesintegrasjon "
                "gir arealet under kurven (AUC), og Patlak-plottet nede til høyre forvandler den krumme kurven "
                "til en rett linje der stigningstallet estimerer nyrens filtrasjonshastighet (GFR)!\n"
                "LIVE-DEMO (1,5 min): Spill av bolus i DCE-MRI Nyre-laben og klikk et eget punkt."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 8: LIGHT — MULTIMODAL AI UNDER THE HOOD (19–22 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_8"},
        {"op": "set-background", "slide": "SLIDE_8", "color": LIGHT_BG},
        {"op": "add-shape", "slide": "SLIDE_8", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 10, "height": 405, "background_color": INDIGO},
        kicker("SLIDE_8", "PILAR 2 · MULTIMODAL KI  ·  ② ALGEBRA · ③ GEOMETRI · ④ SANNSYNLIGHET", INDIGO),
        {
            "op": "add-textbox",
            "slide": "SLIDE_8",
            "text": "Slik kobler KI bilder og tekst — med skolematematikk",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 38,
            "font_size": 20.5,
            "bold": True,
            "color": TEXT_DARK,
            "font_family": FONT_HEAD,
        },
        # Upper wide figure fig5_multimodal_math.png at x=36, y=78, w=648, h=221
        # Bottom 3 crisp takeaway cards
        {
            "op": "add-textbox",
            "slide": "SLIDE_8",
            "text": "① Lapper (Patches) & Matriser\nBilder klippes i ruter og regnes om med σ(Wx + b) og Attention.",
            "x": 36,
            "y": 308,
            "width": 206,
            "height": 64,
            "font_size": 11.2,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": LIGHT_CARD,
            "line_spacing": 130,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_8",
            "text": "② Vektorer & Skalarprodukt\nLikhet mellom bilde og tekst er rett og slett cos(θ) fra R1/R2!",
            "x": 257,
            "y": 308,
            "width": 206,
            "height": 64,
            "font_size": 11.2,
            "color": "#3730A3",
            "font_family": FONT_BODY,
            "background_color": INDIGO_PALE,
            "line_spacing": 130,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_8",
            "text": "③ Softmax & Hallusinering\nKI trekker neste ord med sannsynlighet — høy T gir feilaktige påstander!",
            "x": 478,
            "y": 308,
            "width": 206,
            "height": 64,
            "font_size": 11.2,
            "color": "#9A3412",
            "font_family": FONT_BODY,
            "background_color": AMBER_PALE,
            "line_spacing": 130,
            "content_alignment": "MIDDLE",
        },
        *footer("SLIDE_8", "8 / 13"),
        {
            "op": "set-notes",
            "slide": "SLIDE_8",
            "text": (
                "[19–22 min] Hvordan «ser» egentlig en multimodal KI-modell (som Gemini, Gemma 3 eller Qwen-VL) "
                "et bilde og beskriver det med ord? Ikke ved magi — men med nøyaktig de samme matematiske søylene!\n"
                "1) Bildet deles i små ruter (patches), som blir tallvektorer.\n"
                "2) Bildevektor u og tekstvektor v plasseres i et felles rom der likhet måles med kosinuslikhet "
                "cos(θ) = (u·v)/(||u|| ||v||) — den eksakte R1/R2-formelen!\n"
                "3) Svaret skrives ord for ord fra en sannsynlighetsfordeling (softmax). Skrur vi opp temperaturen T, "
                "øker sannsynligheten for feil (hallusinering) — her at en 7T kiwifrukt blir kalt «hjernesnitt» eller «svulst»."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 9: DARK — LIVE LOCAL MULTIMODAL AI DEMO (22–24 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_9"},
        {"op": "set-background", "slide": "SLIDE_9", "color": DARK_BG},
        {"op": "add-shape", "slide": "SLIDE_9", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 720, "height": 5, "background_color": INDIGO},
        kicker("SLIDE_9", "LIVE-DEMO  ·  MULTIMODAL KI UTEN SKY (OFFLINE PÅ MAC)", INDIGO_LIGHT),
        {
            "op": "add-textbox",
            "slide": "SLIDE_9",
            "text": "Hva «ser» en lokal KI-modell i et MR-bilde?",
            "x": 36,
            "y": 36,
            "width": 648,
            "height": 42,
            "font_size": 28,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
        },
        # 3-step demo flow cards
        {
            "op": "add-textbox",
            "slide": "SLIDE_9",
            "text": "STEG 1 · Bilde inn",
            "x": 36,
            "y": 102,
            "width": 204,
            "height": 32,
            "font_size": 14,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "background_color": TEAL,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_9",
            "text": "Vi sender det aktive 7T Kiwi- eller MR-snittet direkte fra nettleseren til lokal VLM (Ollama på Mac).",
            "x": 36,
            "y": 134,
            "width": 204,
            "height": 118,
            "font_size": 13,
            "color": TEXT_SOFT,
            "font_family": FONT_BODY,
            "background_color": DARK_CARD,
            "line_spacing": 145,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_9",
            "text": "STEG 2 · Styrker & feil",
            "x": 258,
            "y": 102,
            "width": 204,
            "height": 32,
            "font_size": 14,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "background_color": INDIGO,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_9",
            "text": "Kjenner den igjen kiwifrukten, eller lar den seg lure av MR-stilen og gjetter et menneskelig organ?",
            "x": 258,
            "y": 134,
            "width": 204,
            "height": 118,
            "font_size": 13,
            "color": TEXT_SOFT,
            "font_family": FONT_BODY,
            "background_color": DARK_CARD,
            "line_spacing": 145,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_9",
            "text": "STEG 3 · Didaktisk gull",
            "x": 480,
            "y": 102,
            "width": 204,
            "height": 32,
            "font_size": 14,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "background_color": AMBER,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_9",
            "text": "Kritisk KI-kompetanse i praksis: Elevene sjekker KI-svaret mot faktiske tall, grafer og geometri!",
            "x": 480,
            "y": 134,
            "width": 204,
            "height": 118,
            "font_size": 13,
            "color": TEXT_SOFT,
            "font_family": FONT_BODY,
            "background_color": DARK_CARD,
            "line_spacing": 145,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_9",
            "text": "«KI regner sannsynlighet — ikke medisinsk sannhet. Matematikk er verktøyet som avslører forskjellen.»",
            "x": 56,
            "y": 284,
            "width": 608,
            "height": 58,
            "font_size": 15.5,
            "italic": True,
            "bold": True,
            "color": TEAL_LIGHT,
            "font_family": FONT_BODY,
            "background_color": DARK_CARD_ALT,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        *footer("SLIDE_9", "9 / 13", dark=True),
        {
            "op": "set-notes",
            "slide": "SLIDE_9",
            "text": (
                "[22–24 min] LIVE-DEMO (2 min): I webappen, velg «Lokal VLM (Mac / Ollama)» i KI-assistenten til høyre "
                "(forhåndskjørt med `OLLAMA_ORIGINS=\"*\" ollama serve` og f.eks. `gemma3:27b`), kryss av for "
                "«Legg ved aktivt bilde», og send inn 7T Kiwi-MR-snittet uten å røpe at det er en kiwi!\n"
                "Enten modellen treffer eller hallusinerer et organ, blir det et uforglemmelig pedagogisk øyeblikk "
                "som viser hvorfor kritisk tenkning og verifisering er kjernen i god matematikk- og KI-undervisning."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 10: LIGHT — 3 EDUCATIONAL LEVELS TABLE (LK20 -> UNI) (24–25.5 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_10"},
        {"op": "set-background", "slide": "SLIDE_10", "color": LIGHT_BG},
        {"op": "add-shape", "slide": "SLIDE_10", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 10, "height": 405, "background_color": AMBER},
        kicker("SLIDE_10", "BREDDE OG DYBDE  ·  FORANKRING I LK20 OG HØYERE UTDANNING", AMBER),
        {
            "op": "add-textbox",
            "slide": "SLIDE_10",
            "text": "Samme bilder — tre utdanningsnivåer",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 40,
            "font_size": 29,
            "bold": True,
            "color": TEXT_DARK,
            "font_family": FONT_HEAD,
        },
        {
            "op": "add-table",
            "slide": "SLIDE_10",
            "rows": 4,
            "cols": 4,
            "id": "TBL_LEVELS",
            "x": 36,
            "y": 86,
            "width": 648,
            "height": 248,
        },
        # Table header
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 0, "col": 0, "text": "Nivå", "bold": True, "font_size": 12, "color": TEXT_LIGHT, "background_color": DARK_BG, "font_family": FONT_HEAD},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 0, "col": 1, "text": "Bilder & MR", "bold": True, "font_size": 12, "color": TEXT_LIGHT, "background_color": TEAL, "font_family": FONT_HEAD},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 0, "col": 2, "text": "Multimodal KI", "bold": True, "font_size": 12, "color": TEXT_LIGHT, "background_color": INDIGO, "font_family": FONT_HEAD},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 0, "col": 3, "text": "Klasseromsaktivitet", "bold": True, "font_size": 12, "color": TEXT_LIGHT, "background_color": AMBER, "font_family": FONT_HEAD},
        # Row 1: Ungdomsskole
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 1, "col": 0, "text": "Ungdomsskole\n(8.–10. trinn)", "bold": True, "font_size": 11.5, "color": TEXT_DARK, "background_color": "#F1F5F9", "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 1, "col": 1, "text": "Piksler (0–255), 2⁸,\n3D-koordinater, areal,\nvolum & grafer i tid", "font_size": 11, "color": TEXT_DARK, "background_color": LIGHT_CARD, "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 1, "col": 2, "text": "Bildebiter, piler på\n«betydningskart» &\nsannsynlighet for ord", "font_size": 11, "color": TEXT_DARK, "background_color": LIGHT_CARD, "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 1, "col": 3, "text": "Lag negativbilde med\na·I + b; tell kiwifrø i\n7×7-tallmatrisen", "font_size": 11, "color": TEXT_DARK, "background_color": LIGHT_CARD, "font_family": FONT_BODY},
        # Row 2: Videregående
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 2, "col": 0, "text": "Videregående\n(1T · R1/R2 · S1/S2)", "bold": True, "font_size": 11.5, "color": TEXT_DARK, "background_color": "#F1F5F9", "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 2, "col": 1, "text": "Sobel-derivasjon,\ntrapesintegral (AUC),\nPatlak & Dice-skår", "font_size": 11, "color": TEXT_DARK, "background_color": "#F8FAFC", "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 2, "col": 2, "text": "Skalarprodukt cos(θ),\nmatriser σ(Wx + b) &\nsoftmax med temp. T", "font_size": 11, "color": TEXT_DARK, "background_color": "#F8FAFC", "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 2, "col": 3, "text": "Finn toppunkt via dS/dt\ni nyre-MR; regn ut cos(θ)\nfor bilde vs. tekst", "font_size": 11, "color": TEXT_DARK, "background_color": "#F8FAFC", "font_family": FONT_BODY},
        # Row 3: Universitet
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 3, "col": 0, "text": "Universitet /\nHøyskole", "bold": True, "font_size": 11.5, "color": TEXT_DARK, "background_color": "#F1F5F9", "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 3, "col": 1, "text": "k-rom/Fourier, K-means\ni ℝ²⁰, farmakokinetiske\nODE-er & 3D U-Net", "font_size": 11, "color": TEXT_DARK, "background_color": LIGHT_CARD, "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 3, "col": 2, "text": "ViT, Attention, InfoNCE,\nFlow Matching & semi-\nverifiability", "font_size": 11, "color": TEXT_DARK, "background_color": LIGHT_CARD, "font_family": FONT_BODY},
        {"op": "set-table-cell", "table": "TBL_LEVELS", "row": 3, "col": 3, "text": "Reproduser analysene\ni Python/uv-notebooks\n& test lokal VLM", "font_size": 11, "color": TEXT_DARK, "background_color": LIGHT_CARD, "font_family": FONT_BODY},
        {
            "op": "add-textbox",
            "slide": "SLIDE_10",
            "text": "I den interaktive ressursen bytter du nivå (og norsk/engelsk) med ett klikk — inkl. 3-nivås begrepsbank!",
            "x": 36,
            "y": 344,
            "width": 648,
            "height": 26,
            "font_size": 11.5,
            "bold": True,
            "color": "#92400E",
            "font_family": FONT_BODY,
            "background_color": AMBER_PALE,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        *footer("SLIDE_10", "10 / 13"),
        {
            "op": "set-notes",
            "slide": "SLIDE_10",
            "text": (
                "[24–25,5 min] Denne tabellen oppsummerer det didaktiske poenget: Vi trenger ikke ulike eksempler "
                "for hvert trinn! De nøyaktig samme bildene skalerer fra 8. trinn (tall, koordinater, areal) "
                "via VGS (skalarprodukt, derivasjon, integrasjon, sannsynlighet) helt opp til forskningsfronten.\n"
                "Fremhev også begrepsbanken i nettressursen, der 20 nøkkelbegreper kan sammenlignes side om side "
                "på tvers av alle tre nivåene."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 11: LIGHT — THE INTERACTIVE DIGITAL ARTIFACT (25.5–27 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_11"},
        {"op": "set-background", "slide": "SLIDE_11", "color": LIGHT_BG},
        {"op": "add-shape", "slide": "SLIDE_11", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 10, "height": 405, "background_color": TEAL},
        kicker("SLIDE_11", "ÅPEN NETTRESSURS  ·  GITHUB PAGES (INGEN INSTALLASJON)", TEAL),
        {
            "op": "add-textbox",
            "slide": "SLIDE_11",
            "text": "Ta med deg hele laboratoriet hjem",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 40,
            "font_size": 29,
            "bold": True,
            "color": TEXT_DARK,
            "font_family": FONT_HEAD,
        },
        # Left side receives fig6_webapp_preview.png at x=36, y=88, w=392, h=245
        # Right feature cards
        {
            "op": "add-textbox",
            "slide": "SLIDE_11",
            "text": "5 interaktive laber (ekte data)\nSebra RGB · Kiwi 7T · Hjerne 3D · Nyre 4D · Multimodal KI",
            "x": 444,
            "y": 88,
            "width": 240,
            "height": 54,
            "font_size": 11.2,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": TEAL_PALE,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_11",
            "text": "3 nivåer & 2 språk (NB / EN)\nTilpasset ungdomsskole, VGS og UH + 20-begreps ordliste",
            "x": 444,
            "y": 150,
            "width": 240,
            "height": 54,
            "font_size": 11.2,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": LIGHT_CARD,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_11",
            "text": "NotebookLM-inspirert studio\nStudieguide, quiz, kildebasert KI-chat & .md-eksport til NotebookLM",
            "x": 444,
            "y": 212,
            "width": 240,
            "height": 54,
            "font_size": 11.2,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": INDIGO_PALE,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_11",
            "text": "Reproduserbart Python-verksted\nÅpne Jupyter-notebooks (uv) + 2-siders LaTeX-følgeark",
            "x": 444,
            "y": 274,
            "width": 240,
            "height": 58,
            "font_size": 11.2,
            "color": TEXT_DARK,
            "font_family": FONT_BODY,
            "background_color": AMBER_PALE,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_11",
            "text": "Kjører 100 % i nettleseren på skole-PC, Chromebook, iPad og mobil — helt uten innlogging eller API-kostnad!",
            "x": 36,
            "y": 344,
            "width": 648,
            "height": 26,
            "font_size": 11.5,
            "bold": True,
            "color": "#0F766E",
            "font_family": FONT_BODY,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        *footer("SLIDE_11", "11 / 13"),
        {
            "op": "set-notes",
            "slide": "SLIDE_11",
            "text": (
                "[25,5–27 min] Fordi vi bare har 30 minutter i dag, har jeg bygget en åpen nettressurs som "
                "rommer langt mer enn vi rekker å klikke gjennom her — laget for inspirasjon, fordypning og "
                "klasseromsbruk.\n"
                "Løft fram den NotebookLM-inspirerte tredelingen: kilder til venstre, ekte interaktive bilder i "
                "midten, og nivåtilpasset studieguide, quiz og KI-assistent til høyre — samt ett-klikks eksport "
                "til Google NotebookLM hvis du vil jobbe videre med dine egne spørsmål."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 12: DARK INDIGO — BUILT WITH AI -> YOU CAN BUILD YOUR OWN! (27–28.5 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_12"},
        {"op": "set-background", "slide": "SLIDE_12", "color": "#1E1B4B"},
        {"op": "add-shape", "slide": "SLIDE_12", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 720, "height": 5, "background_color": TEAL_LIGHT},
        kicker("SLIDE_12", "ÅPENHET & SKAPERKRAFT  ·  LÆREREN SOM VERKTØYBYGGER", TEAL_LIGHT),
        {
            "op": "add-textbox",
            "slide": "SLIDE_12",
            "text": "Bygget med KI — lag dine egne matte-verktøy!",
            "x": 36,
            "y": 34,
            "width": 648,
            "height": 42,
            "font_size": 21.5,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
        },
        # Left card: Slik ble ressursen laget
        {
            "op": "add-textbox",
            "slide": "SLIDE_12",
            "text": "Slik ble denne GitHub Pages-siden til",
            "x": 36,
            "y": 88,
            "width": 310,
            "height": 32,
            "font_size": 14,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "background_color": TEAL,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_12",
            "text": (
                "Faglærerens rolle:\n"
                "• Didaktisk idé, LK20 & Taos 6 søyler\n"
                "• Ekte, anonymiserte UiB-datasett\n"
                "• Faglig kontroll av alle formler & grafer\n\n"
                "KI-partnerens rolle (f.eks. Antigravity / Gemini):\n"
                "• Rask koding av Python, Canvas & GitHub Pages"
            ),
            "x": 36,
            "y": 120,
            "width": 310,
            "height": 182,
            "font_size": 12.5,
            "color": "#E2E8F0",
            "font_family": FONT_BODY,
            "background_color": "#26235E",
            "line_spacing": 135,
            "content_alignment": "MIDDLE",
        },
        # Right card: Slik lager DU ditt eget hjelpemiddel
        {
            "op": "add-textbox",
            "slide": "SLIDE_12",
            "text": "Du kan gjøre det samme for din klasse!",
            "x": 374,
            "y": 88,
            "width": 310,
            "height": 32,
            "font_size": 14,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "background_color": AMBER,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_12",
            "text": (
                "1. Velg ett konkret læringsmål (8. trinn → R2)\n"
                "2. Be KI om én frittstående HTML-fil eller\n    gratis GitHub Pages uten server\n"
                "3. Test randtilfeller og sjekk matematikken selv\n"
                "4. Del via QR-kode eller Teams/Canvas\n\n"
                "→ 3 kopierbare start-prompter ligger på nettsiden!"
            ),
            "x": 374,
            "y": 120,
            "width": 310,
            "height": 182,
            "font_size": 12.5,
            "color": "#E2E8F0",
            "font_family": FONT_BODY,
            "background_color": "#26235E",
            "line_spacing": 135,
            "content_alignment": "MIDDLE",
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_12",
            "text": "Husk: Aldri last opp elevdata eller pasientdata · Verifiser alltid formler · Vær åpen om KI-bruk",
            "x": 36,
            "y": 322,
            "width": 648,
            "height": 36,
            "font_size": 12,
            "bold": True,
            "color": AMBER_LIGHT,
            "font_family": FONT_BODY,
            "background_color": "#312E81",
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        *footer("SLIDE_12", "12 / 13", dark=True),
        {
            "op": "set-notes",
            "slide": "SLIDE_12",
            "text": (
                "[27–28,5 min] Et helt avgjørende meta-poeng før vi runder av: Selve denne interaktive "
                "nettressursen ble utviklet i samspill mellom meg som fagperson og en KI-kodeassistent!\n"
                "Det betyr at terskelen for at DU som matematikklærer kan lage dine egne skreddersydde "
                "interaktive simuleringer — tilpasset akkurat din klasse — har sunket dramatisk. "
                "Under fanen «Dokumentasjon & Bygg med KI» ligger både en 5-stegs oppskrift og tre "
                "ferdige start-prompter du kan kopiere og prøve allerede i kveld."
            ),
        },
    ]

    # =========================================================================
    # SLIDE 13: DARK CLOSING WITH REAL SCANNABLE QR CODE (28.5–30 min)
    # =========================================================================
    ops += [
        {"op": "add-slide", "layout": "BLANK", "id": "SLIDE_13"},
        {"op": "set-background", "slide": "SLIDE_13", "color": DARK_BG},
        {"op": "add-shape", "slide": "SLIDE_13", "shape_type": "RECTANGLE", "x": 0, "y": 0, "width": 720, "height": 6, "background_color": TEAL},
        kicker("SLIDE_13", "TAKK FOR OPPMERKSOMHETEN  ·  SPØRSMÅL OG SAMTALE", TEAL_LIGHT, x=40, y=28),
        {
            "op": "add-textbox",
            "slide": "SLIDE_13",
            "text": "Utforsk videre — og\nla matematikken leve!",
            "x": 40,
            "y": 56,
            "width": 415,
            "height": 88,
            "font_size": 33,
            "bold": True,
            "color": TEXT_LIGHT,
            "font_family": FONT_HEAD,
            "line_spacing": 112,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_13",
            "text": (
                "«Digitale bilder og KI gjør matematikken synlig — fra første piksel på 8. trinn til levende organer i rom og tid.»"
            ),
            "x": 40,
            "y": 154,
            "width": 415,
            "height": 62,
            "font_size": 14,
            "italic": True,
            "color": AMBER_LIGHT,
            "font_family": FONT_BODY,
            "line_spacing": 140,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_13",
            "text": (
                "Nettressurs (NB/EN):  https://arvidl.github.io/bilder-ki-matte/\n"
                "Åpent GitHub-repo:   https://github.com/arvidl/bilder-ki-matte\n"
                "Arvid Lundervold:    https://www.uib.no/finn-ansatte/Arvid.Lundervold\n"
                "Inspirasjon:         Terence Tao, Six Math Essentials (2026)"
            ),
            "x": 40,
            "y": 224,
            "width": 425,
            "height": 148,
            "font_size": 10.2,
            "color": TEXT_SOFT,
            "font_family": FONT_BODY,
            "line_spacing": 132,
        },
        # Right QR card container (fig7_qr_pages.png placed at x=492, y=82, w=184, h=184)
        {
            "op": "add-shape",
            "slide": "SLIDE_13",
            "shape_type": "ROUND_RECTANGLE",
            "x": 478,
            "y": 68,
            "width": 212,
            "height": 268,
            "background_color": DARK_CARD,
        },
        {
            "op": "add-textbox",
            "slide": "SLIDE_13",
            "text": "Skann for interaktiv ressurs\narvidl.github.io/bilder-ki-matte",
            "x": 484,
            "y": 276,
            "width": 200,
            "height": 48,
            "font_size": 9.8,
            "bold": True,
            "color": TEAL_LIGHT,
            "font_family": FONT_HEAD,
            "alignment": "center",
            "content_alignment": "MIDDLE",
        },
        *footer("SLIDE_13", "13 / 13", dark=True),
        {
            "op": "set-notes",
            "slide": "SLIDE_13",
            "text": (
                "[28,5–30 min] La denne sliden stå oppe under spørsmålsrunden slik at alle i salen rekker å "
                "skanne QR-koden til https://arvidl.github.io/bilder-ki-matte/ på mobilen!\n"
                "Oppfordre deltakerne til å prøve nivåvelgeren, begrepsbanken, de ekte MR-labene og "
                "start-promptene — og ta gjerne kontakt via UiB-hjemmesiden eller GitHub med innspill."
            ),
        },
    ]

    return ops


def main() -> None:
    ops = build_ops()
    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(ops, ensure_ascii=False, indent=2))
    print(f"[ok] Wrote {len(ops)} batch operations to {OUT_JSON.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
