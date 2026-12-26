import { CURATED_SOURCES, LAB_GUIDES, TAO_PILLARS } from "../content/knowledgeBase";
import { GLOSSARY_TERMS } from "../content/glossaryData";
import { LEVEL_META } from "../content/i18n";
import type {
  ActiveImageContext,
  AiBackendMode,
  Lang,
  Level,
  SourceId,
} from "../types";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: SourceId[];
  modeUsed?: AiBackendMode;
  attachedImage?: boolean;
}

export interface AiQueryOptions {
  question: string;
  lang: Lang;
  level: Level;
  mode: AiBackendMode;
  activeSources: SourceId[];
  imageContext: ActiveImageContext | null;
  attachImage: boolean;
  localEndpoint: string;
  localModel: string;
  geminiApiKey: string;
  geminiModel: string;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-zæøå0-9\s]/gi, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

/**
 * Deterministic, instant client-side source-grounded RAG engine (NotebookLM style).
 * Works 100% offline on GitHub Pages, phones, and locked school Chromebooks.
 */
export function runClientRag(opts: AiQueryOptions): {
  content: string;
  citations: SourceId[];
} {
  const { question, lang, level, activeSources, imageContext } = opts;
  const qTokens = tokenize(question);

  // Special helpful shortcuts for setup/demo questions
  const qLower = question.toLowerCase();
  if (
    qLower.includes("ollama") ||
    qLower.includes("mlx") ||
    qLower.includes("lokal") && (qLower.includes("demo") || qLower.includes("mac") || qLower.includes("server"))
  ) {
    return {
      citations: ["K6"],
      content:
        lang === "nb"
          ? `**Slik kjører du live lokal multimodal KI-demo fra Mac-en din (M4 Max):**\n\n1. Start Ollama med CORS aktivert i terminalen:\n\`OLLAMA_ORIGINS="*" ollama serve\`\n2. Last ned en sterk lokal VLM:\n\`ollama pull gemma3:27b\` *(eller \`qwen2.5vl\`)*\n3. Bytt modus øverst i dette panelet til **Lokal VLM (Mac / Ollama)**, kryss av for **Legg ved aktivt bilde**, og still et spørsmål — da sendes selve Kiwi-, hjerne- eller nyresnittet rett inn i din lokale modell, helt uavhengig av auditoriums-Wi-Fi! [K6]`
          : `**How to run a live offline multimodal AI demo from your Mac (M4 Max):**\n\n1. Start Ollama with CORS enabled:\n\`OLLAMA_ORIGINS="*" ollama serve\`\n2. Pull a strong local VLM:\n\`ollama pull gemma3:27b\` *(or \`qwen2.5vl\`)*\n3. Switch mode above to **Local VLM (Mac / Ollama)**, tick **Attach active image**, and ask any question — your active Kiwi, Brain, or Kidney slice is sent straight to your local model, 100% independent of auditorium Wi-Fi! [K6]`,
    };
  }

  // Build searchable corpus from checked curated sources + Tao pillars + Lab guides
  const hits: Array<{
    score: number;
    sourceId: SourceId;
    title: string;
    snippet: string;
  }> = [];

  const allowedSet = new Set(activeSources);

  for (const src of CURATED_SOURCES) {
    if (!allowedSet.has(src.id)) continue;
    const text = [
      src.shortTitle[lang],
      src.fullTitle[lang],
      src.summary[lang],
      ...src.keyFacts[lang],
    ].join(" ");
    const tokens = new Set(tokenize(text));
    let score = 0;
    for (const qt of qTokens) {
      if (tokens.has(qt)) score += 3;
      else if (text.toLowerCase().includes(qt)) score += 1.5;
    }
    if (imageContext && src.linkedView === imageContext.labId) {
      score += 2.0; // mild boost for active lab context
    }
    if (score > 0) {
      hits.push({
        score,
        sourceId: src.id,
        title: src.shortTitle[lang],
        snippet: `${src.summary[lang]} ${src.keyFacts[lang][0] ?? ""}`,
      });
    }
  }

  for (const tao of TAO_PILLARS) {
    const srcId = tao.relatedSources.find((s) => allowedSet.has(s));
    if (!srcId) continue;
    const lv = tao.levels[level];
    const text = [
      tao.name[lang],
      tao.taoSubtitle[lang],
      tao.imageBridge[lang],
      tao.aiBridge[lang],
      lv.summary[lang],
      lv.mathDetail[lang],
      lv.classroomTask[lang],
    ].join(" ");
    const tokens = new Set(tokenize(text));
    let score = 0;
    for (const qt of qTokens) {
      if (tokens.has(qt)) score += 3.5;
      else if (text.toLowerCase().includes(qt)) score += 1.2;
    }
    if (qLower.includes("oppgave") || qLower.includes("time") || qLower.includes("task") || qLower.includes("lesson")) {
      score += 1.5;
    }
    if (score > 2) {
      hits.push({
        score,
        sourceId: srcId,
        title: `${tao.number}. ${tao.name[lang]} (${LEVEL_META[level].label[lang]})`,
        snippet: `${lv.summary[lang]}\n\n**${lang === "nb" ? "Matematikk" : "Mathematics"}:** ${lv.mathDetail[lang]}\n\n**${lang === "nb" ? "Klasseromstips" : "Classroom idea"}:** ${lv.classroomTask[lang]}`,
      });
    }
  }

  // Also check level-adapted glossary terms directly!
  for (const term of GLOSSARY_TERMS) {
    if (!allowedSet.has(term.sourceRef)) continue;
    const titleStr = `${term.term.nb} ${term.term.en}`.toLowerCase();
    const defText = term.definitions[level][lang];
    let score = 0;
    for (const qt of qTokens) {
      if (titleStr.includes(qt)) score += 5.0;
      else if (defText.toLowerCase().includes(qt)) score += 1.2;
    }
    if (
      qLower.includes("definer") ||
      qLower.includes("hva er") ||
      qLower.includes("hva betyr") ||
      qLower.includes("define") ||
      qLower.includes("what is")
    ) {
      score *= 1.25;
    }
    if (score >= 4.5) {
      hits.push({
        score,
        sourceId: term.sourceRef,
        title: `${lang === "nb" ? "Definisjon" : "Definition"}: ${term.term[lang]} (${LEVEL_META[level].label[lang]})`,
        snippet: term.formulaLatex
          ? `${defText}\n\n$$${term.formulaLatex}$$`
          : defText,
      });
    }
  }

  // Also check active lab guide directly
  if (imageContext && imageContext.labId in LAB_GUIDES) {
    const guide = LAB_GUIDES[imageContext.labId as keyof typeof LAB_GUIDES];
    const srcId = guide.sourceIds.find((s) => allowedSet.has(s)) ?? guide.sourceIds[0];
    const lv = guide.levels[level];
    const text = [
      guide.title[lang],
      lv.summary[lang],
      lv.mathDetail[lang],
      lv.classroomTask[lang],
    ].join(" ");
    let score = 2.5;
    for (const qt of qTokens) {
      if (text.toLowerCase().includes(qt)) score += 2.5;
    }
    hits.push({
      score,
      sourceId: srcId,
      title: guide.title[lang],
      snippet: `${lv.summary[lang]}\n\n${lv.mathDetail[lang]}\n\n**${lang === "nb" ? "Klasseromsaktivitet" : "Classroom activity"}:** ${lv.classroomTask[lang]}`,
    });
  }

  hits.sort((a, b) => b.score - a.score);
  const top = hits.slice(0, 2);

  if (top.length === 0) {
    return {
      citations: activeSources.slice(0, 2),
      content:
        lang === "nb"
          ? `Jeg fant ingen direkte treff i de avkryssede kildene for «${question}». Kryss gjerne av flere kilder til venstre (K1–K7), eller bytt til **Lokal VLM (Mac / Ollama)** eller **Gemini API** for helt fri samtale.`
          : `No direct match was found in the checked sources for "${question}". Enable more sources on the left (K1–K7), or switch to **Local VLM (Mac / Ollama)** or **Gemini API** for open-ended generation.`,
    };
  }

  const citations = Array.from(new Set(top.map((t) => t.sourceId)));
  const header =
    lang === "nb"
      ? `Svar tilpasset **${LEVEL_META[level].label.nb}** (basert på ${citations.map((c) => `[${c}]`).join(", ")}):`
      : `Answer tailored for **${LEVEL_META[level].label.en}** (grounded in ${citations.map((c) => `[${c}]`).join(", ")}):`;

  const body = top
    .map((h) => `### ${h.title} [${h.sourceId}]\n${h.snippet}`)
    .join("\n\n");

  const imgNote =
    imageContext && imageContext.statsSummary
      ? `\n\n_${lang === "nb" ? "Aktiv visning" : "Active view"}: ${lang === "nb" ? imageContext.captionNb : imageContext.captionEn} (${imageContext.statsSummary})_`
      : "";

  return {
    content: `${header}\n\n${body}${imgNote}`,
    citations,
  };
}

function buildSystemPrompt(opts: AiQueryOptions): string {
  const { lang, level, activeSources, imageContext } = opts;
  const sourceBlocks = CURATED_SOURCES.filter((s) => activeSources.includes(s.id))
    .map((s) => `[${s.id}] ${s.fullTitle[lang]}: ${s.summary[lang]} ${s.keyFacts[lang].join(" ")}`)
    .join("\n");

  const levelDesc = LEVEL_META[level].subtitle[lang];
  const imgLine = imageContext
    ? `Active lab view: ${lang === "nb" ? imageContext.captionNb : imageContext.captionEn}. Live metrics: ${imageContext.statsSummary}`
    : "Active view: Overview hub.";

  return lang === "nb"
    ? `Du er en faglig og didaktisk KI-assistent for matematikklærere (Lærernes dag 29. januar 2027, Universitetet i Bergen).
Svar alltid på klart, presist norsk (bokmål). Tilpass forklaringen til nivået: ${LEVEL_META[level].label.nb} (${levelDesc}).
Bruk kildene under og henvis gjerne til kildekoder som [K1], [K3], [K5], [K6]. Vær ærlig om usikkerhet og unngå å finne på medisinske diagnoser.
${imgLine}

KILDER:
${sourceBlocks}`
    : `You are an expert mathematics education AI assistant (Teachers' Day 29 Jan 2027, University of Bergen).
Answer in clear, concise English. Adapt mathematical depth to level: ${LEVEL_META[level].label.en} (${levelDesc}).
Ground answers in the sources below and cite codes like [K1], [K3], [K5], [K6]. Be transparent about uncertainty and do not fabricate medical diagnoses.
${imgLine}

SOURCES:
${sourceBlocks}`;
}

export async function queryAiAssistant(
  opts: AiQueryOptions
): Promise<{ content: string; citations: SourceId[]; attachedImage: boolean }> {
  if (opts.mode === "rag") {
    const res = runClientRag(opts);
    return { ...res, attachedImage: false };
  }

  const systemPrompt = buildSystemPrompt(opts);
  const snapshotUrl =
    opts.attachImage && opts.imageContext?.getSnapshotDataUrl
      ? opts.imageContext.getSnapshotDataUrl()
      : null;
  const base64Data = snapshotUrl ? snapshotUrl.split(",")[1] ?? null : null;

  if (opts.mode === "local") {
    const endpoint = opts.localEndpoint.trim().replace(/\/$/, "");
    // Support Ollama native /api/chat AND OpenAI-compatible /v1/chat/completions (LM Studio / mlx-vlm)
    const isOpenAiCompat = endpoint.includes("/v1");
    if (isOpenAiCompat) {
      const userContent: unknown = snapshotUrl
        ? [
            { type: "text", text: opts.question },
            { type: "image_url", image_url: { url: snapshotUrl } },
          ]
        : opts.question;
      const resp = await fetch(`${endpoint}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: opts.localModel,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userContent },
          ],
          temperature: 0.3,
        }),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${await resp.text()}`);
      const json = await resp.json();
      const text = json.choices?.[0]?.message?.content ?? "(Tomt svar)";
      return {
        content: text,
        citations: opts.activeSources.slice(0, 3),
        attachedImage: Boolean(snapshotUrl),
      };
    } else {
      // Ollama /api/chat
      const userMsg: Record<string, unknown> = {
        role: "user",
        content: opts.question,
      };
      if (base64Data) {
        userMsg.images = [base64Data];
      }
      const resp = await fetch(`${endpoint}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: opts.localModel,
          stream: false,
          messages: [
            { role: "system", content: systemPrompt },
            userMsg,
          ],
        }),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${await resp.text()}`);
      const json = await resp.json();
      const text = json.message?.content ?? "(Tomt svar)";
      return {
        content: text,
        citations: opts.activeSources.slice(0, 3),
        attachedImage: Boolean(base64Data),
      };
    }
  }

  // Gemini API (BYOK — key kept only in user's browser sessionStorage)
  if (!opts.geminiApiKey.trim()) {
    throw new Error(
      opts.lang === "nb"
        ? "Lim inn din egen Gemini API-nøkkel i innstillingene over, eller bytt til innebygd Kilde-RAG."
        : "Paste your own Gemini API key above, or switch to built-in Source RAG."
    );
  }
  const parts: Array<Record<string, unknown>> = [{ text: opts.question }];
  if (base64Data) {
    parts.push({
      inline_data: {
        mime_type: "image/png",
        data: base64Data,
      },
    });
  }
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    opts.geminiModel
  )}:generateContent?key=${encodeURIComponent(opts.geminiApiKey.trim())}`;
  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts }],
    }),
  });
  if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}: ${await resp.text()}`);
  const json = await resp.json();
  const text =
    json.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ||
    "(Tomt svar)";
  return {
    content: text,
    citations: opts.activeSources.slice(0, 3),
    attachedImage: Boolean(base64Data),
  };
}

/**
 * Generates a clean, self-contained Markdown source packet for Google NotebookLM.
 */
export function buildNotebookLmExportMarkdown(
  lang: Lang,
  level: Level,
  activeSources: SourceId[]
): string {
  const lines: string[] = [];
  lines.push(
    lang === "nb"
      ? `# Bruk av digitale bilder og KI i matematikkundervisningen`
      : `# Using Digital Images and AI in Mathematics Education`
  );
  lines.push(
    lang === "nb"
      ? `> Kildepakke eksportert for Google NotebookLM · Lærernes dag 29. januar 2027 (UiB, sesjon S10) · Nivå: ${LEVEL_META[level].label.nb}\n`
      : `> Source packet exported for Google NotebookLM · Teachers' Day 29 Jan 2027 (UiB, Session S10) · Level: ${LEVEL_META[level].label.en}\n`
  );

  lines.push(lang === "nb" ? `## 1. Utvalgte kilder\n` : `## 1. Curated Sources\n`);
  for (const s of CURATED_SOURCES) {
    if (!activeSources.includes(s.id)) continue;
    lines.push(`### ${s.fullTitle[lang]}`);
    lines.push(`- **${lang === "nb" ? "Opprinnelse" : "Origin"}:** ${s.origin}`);
    lines.push(`\n${s.summary[lang]}\n`);
    for (const f of s.keyFacts[lang]) {
      lines.push(`- ${f}`);
    }
    lines.push("");
  }

  lines.push(
    lang === "nb"
      ? `## 2. Terence Tao — Six Math Essentials (${LEVEL_META[level].label.nb})\n`
      : `## 2. Terence Tao — Six Math Essentials (${LEVEL_META[level].label.en})\n`
  );
  for (const t of TAO_PILLARS) {
    const lv = t.levels[level];
    lines.push(`### ${t.number}. ${t.name[lang]} — *${t.taoSubtitle[lang]}*`);
    lines.push(`- **${lang === "nb" ? "Digitale bilder" : "Digital images"}:** ${t.imageBridge[lang]}`);
    lines.push(`- **${lang === "nb" ? "Multimodal KI" : "Multimodal AI"}:** ${t.aiBridge[lang]}`);
    lines.push(`- **${lang === "nb" ? "Forklaring" : "Explanation"}:** ${lv.summary[lang]} ${lv.mathDetail[lang]}`);
    if (lv.formulaLatex) lines.push(`- **LaTeX:** \`${lv.formulaLatex}\``);
    lines.push(`- **${lang === "nb" ? "Klasseromsaktivitet" : "Classroom task"}:** ${lv.classroomTask[lang]}`);
    lines.push(`- **${lang === "nb" ? "Faglig forankring" : "Curriculum"}:** ${lv.curriculumTag[lang]}\n`);
  }

  lines.push(
    lang === "nb"
      ? `## 3. Begreper og definisjoner (${LEVEL_META[level].label.nb})\n`
      : `## 3. Glossary and Definitions (${LEVEL_META[level].label.en})\n`
  );
  for (const item of GLOSSARY_TERMS) {
    lines.push(`### ${item.term[lang]} [${item.sourceRef}]`);
    lines.push(item.definitions[level][lang]);
    if (item.formulaLatex) lines.push(`- **LaTeX:** \`${item.formulaLatex}\``);
    lines.push("");
  }

  return lines.join("\n");
}
