import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  HelpCircle,
  MessageSquare,
  Send,
  Settings2,
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  Sparkles,
} from "lucide-react";
import {
  CURATED_SOURCES,
  LAB_GUIDES,
  QUIZ_ITEMS,
  TAO_PILLARS,
} from "../content/knowledgeBase";
import { LEVEL_META, UI } from "../content/i18n";
import { FormulaBox, MathText } from "./MathText";
import { queryAiAssistant, type ChatMessage } from "../assistant/aiEngine";
import type {
  ActiveImageContext,
  AiBackendMode,
  Lang,
  Level,
  SourceId,
  TaoId,
  ViewId,
} from "../types";

interface StudioPaneProps {
  lang: Lang;
  level: Level;
  activeView: ViewId;
  selectedTao: TaoId;
  activeSources: SourceId[];
  imageContext: ActiveImageContext | null;
  activeTab: "study" | "quiz" | "chat";
  onTabChange: (tab: "study" | "quiz" | "chat") => void;
  queuedPrompt: string | null;
  onClearQueuedPrompt: () => void;
  onSelectSource: (sourceId: SourceId) => void;
}

export const StudioPane: React.FC<StudioPaneProps> = ({
  lang,
  level,
  activeView,
  selectedTao,
  activeSources,
  imageContext,
  activeTab,
  onTabChange,
  queuedPrompt,
  onClearQueuedPrompt,
  onSelectSource,
}) => {
  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Chat state
  const [aiMode, setAiMode] = useState<AiBackendMode>("rag");
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [attachImage, setAttachImage] = useState<boolean>(true);
  const [localEndpoint, setLocalEndpoint] = useState<string>("http://localhost:11434");
  const [localModel, setLocalModel] = useState<string>("gemma3:27b");
  const [geminiModel, setGeminiModel] = useState<string>("gemini-2.5-flash");
  const [geminiKey, setGeminiKey] = useState<string>(() => {
    try {
      return window.sessionStorage.getItem("bilder_ki_gemini_key") ?? "";
    } catch {
      return "";
    }
  });
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      modeUsed: "rag",
      citations: ["K1", "K3", "K5", "K6"],
      content: "",
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Persist BYOK Gemini key strictly in sessionStorage (never repo/localStorage)
  const updateGeminiKey = (k: string) => {
    setGeminiKey(k);
    try {
      if (k) window.sessionStorage.setItem("bilder_ki_gemini_key", k);
      else window.sessionStorage.removeItem("bilder_ki_gemini_key");
    } catch {
      // ignore storage restrictions
    }
  };

  const handleSend = async (promptOverride?: string) => {
    const q = (promptOverride ?? input).trim();
    if (!q || loading) return;
    if (!promptOverride) setInput("");

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: q,
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await queryAiAssistant({
        question: q,
        lang,
        level,
        mode: aiMode,
        activeSources,
        imageContext,
        attachImage,
        localEndpoint,
        localModel,
        geminiApiKey: geminiKey,
        geminiModel,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: res.content,
          citations: res.citations,
          modeUsed: aiMode,
          attachedImage: res.attachedImage,
        },
      ]);
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      const hint =
        aiMode === "local"
          ? lang === "nb"
            ? `\n\nTips: Start Ollama med \`OLLAMA_ORIGINS="*" ollama serve\` og sjekk at modellen \`${localModel}\` er lastet ned. Eller bytt tilbake til **Kilde-RAG (innebygd)**.`
            : `\n\nTip: Start Ollama with \`OLLAMA_ORIGINS="*" ollama serve\` and verify model \`${localModel}\` is pulled. Or switch back to **Source RAG (built-in)**.`
          : "";
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          modeUsed: aiMode,
          content: `${lang === "nb" ? "Kunne ikke kontakte KI-motoren" : "Could not reach AI backend"}: ${errMsg}${hint}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Trigger queued prompt sent from a lab button
  useEffect(() => {
    if (queuedPrompt) {
      onTabChange("chat");
      void handleSend(queuedPrompt);
      onClearQueuedPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queuedPrompt]);

  // Determine study guide content for current view
  const labGuide =
    activeView in LAB_GUIDES
      ? LAB_GUIDES[activeView as keyof typeof LAB_GUIDES]
      : null;
  const activeTao = TAO_PILLARS.find((t) => t.id === selectedTao) ?? TAO_PILLARS[0];
  const studyLevelContent = labGuide ? labGuide.levels[level] : activeTao.levels[level];
  const studyHeading = labGuide
    ? labGuide.title[lang]
    : `${activeTao.number}. ${activeTao.name[lang]} — ${activeTao.taoSubtitle[lang]}`;

  const suggestedPrompts = labGuide
    ? labGuide.suggestedPrompts[lang]
    : lang === "nb"
    ? [
        "Hvordan kobler jeg Taos 6 søyler til LK20 på ungdomsskolen?",
        "Hva er sammenhengen mellom Kiwi-MR, hjerne-MR og nyre-DCE-MRI?",
        "Hvordan kjører jeg lokal multimodal KI-demo fra Mac-en?",
      ]
    : [
        "How do Tao's 6 essentials connect to secondary school math?",
        "How do the Kiwi MRI, Brain MRI, and Kidney DCE-MRI connect?",
        "How do I run a local multimodal AI demo from my Mac?",
      ];

  // Quiz items filtered by active level (prioritizing current lab if matching)
  const levelQuizzes = QUIZ_ITEMS.filter((q) => q.level === level).sort((a, b) => {
    const aMatch = a.topicId === activeView ? -1 : 0;
    const bMatch = b.topicId === activeView ? -1 : 0;
    return aMatch - bMatch;
  });

  return (
    <aside className="studio-pane">
      {/* Studio Tabs */}
      <div className="studio-tabs">
        <button
          className={`studio-tab ${activeTab === "study" ? "studio-tab-active" : ""}`}
          onClick={() => onTabChange("study")}
        >
          <BookOpen size={15} />
          <span>{UI.studioTabStudy[lang]}</span>
        </button>
        <button
          className={`studio-tab ${activeTab === "quiz" ? "studio-tab-active" : ""}`}
          onClick={() => onTabChange("quiz")}
        >
          <HelpCircle size={15} />
          <span>{UI.studioTabQuiz[lang]}</span>
        </button>
        <button
          className={`studio-tab ${activeTab === "chat" ? "studio-tab-active" : ""}`}
          onClick={() => onTabChange("chat")}
        >
          <MessageSquare size={15} />
          <span>{UI.studioTabChat[lang]}</span>
        </button>
      </div>

      {/* TAB 1: STUDY GUIDE */}
      {activeTab === "study" && (
        <div className="studio-scroll">
          <div className="studio-level-banner">
            <span>{LEVEL_META[level].badge[lang]}</span>
          </div>

          <h3 className="studio-heading">{studyHeading}</h3>
          <p className="studio-para">
            <MathText text={studyLevelContent.summary[lang]} />
          </p>

          <div className="studio-section">
            <div className="studio-label">{UI.mathFormula[lang]}</div>
            <p className="studio-para">
              <MathText text={studyLevelContent.mathDetail[lang]} />
            </p>
            {studyLevelContent.formulaLatex && (
              <FormulaBox latex={studyLevelContent.formulaLatex} />
            )}
          </div>

          <div className="studio-section studio-task">
            <div className="studio-label">{UI.classroomActivity[lang]}</div>
            <p className="studio-para">
              <MathText text={studyLevelContent.classroomTask[lang]} />
            </p>
          </div>

          <div className="studio-section">
            <div className="studio-label">{UI.curriculumConnection[lang]}</div>
            <div className="curriculum-chip">{studyLevelContent.curriculumTag[lang]}</div>
          </div>

          <div className="studio-section studio-takeaway">
            <div className="studio-label">{UI.keyTakeaway[lang]}</div>
            <p className="studio-para">
              <strong>{studyLevelContent.keyTakeaway[lang]}</strong>
            </p>
          </div>

          {/* Grounding sources pills */}
          <div className="studio-section">
            <div className="studio-label">
              {UI.activeSourcesCount(activeSources.length, CURATED_SOURCES.length, lang)}
            </div>
            <div className="citation-row">
              {(labGuide ? labGuide.sourceIds : activeTao.relatedSources).map((sid) => {
                const src = CURATED_SOURCES.find((s) => s.id === sid);
                if (!src) return null;
                return (
                  <button
                    key={sid}
                    className="citation-pill"
                    onClick={() => onSelectSource(sid)}
                    title={src.fullTitle[lang]}
                  >
                    [{sid}] {src.shortTitle[lang]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE QUIZ */}
      {activeTab === "quiz" && (
        <div className="studio-scroll">
          <div className="studio-level-banner">
            <span>
              {LEVEL_META[level].badge[lang]} · {levelQuizzes.length}{" "}
              {lang === "nb" ? "spørsmål" : "questions"}
            </span>
          </div>

          {levelQuizzes.map((q, qIdx) => {
            const picked = answers[q.id];
            const isAnswered = picked !== undefined;
            const isRight = picked === q.correctIndex;
            return (
              <div key={q.id} className="quiz-card">
                <div className="quiz-q">
                  <span className="quiz-num">Q{qIdx + 1}</span>
                  <span>{q.question[lang]}</span>
                </div>
                <div className="quiz-options">
                  {q.options[lang].map((opt, idx) => {
                    let cls = "quiz-opt";
                    if (isAnswered) {
                      if (idx === q.correctIndex) cls += " quiz-opt-correct";
                      else if (idx === picked) cls += " quiz-opt-wrong";
                    }
                    return (
                      <button
                        key={idx}
                        className={cls}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      >
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div className={`quiz-feedback ${isRight ? "fb-ok" : "fb-err"}`}>
                    {isRight ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                    <div>
                      <strong>
                        {isRight
                          ? lang === "nb"
                            ? "Riktig!"
                            : "Correct!"
                          : lang === "nb"
                          ? "Ikke helt — se forklaringen:"
                          : "Not quite — explanation:"}
                      </strong>{" "}
                      {q.explanation[lang]} <code>[{q.sourceRef}]</code>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: MODULAR AI ASSISTANT */}
      {activeTab === "chat" && (
        <div className="chat-pane">
          {/* AI Mode bar */}
          <div className="chat-toolbar">
            <select
              className="ai-mode-select"
              value={aiMode}
              onChange={(e) => setAiMode(e.target.value as AiBackendMode)}
              aria-label="AI Engine"
            >
              <option value="rag">{UI.aiModeRag[lang]}</option>
              <option value="local">{UI.aiModeLocal[lang]}</option>
              <option value="gemini">{UI.aiModeGemini[lang]}</option>
            </select>
            <button
              className={`icon-btn ${showSettings ? "icon-btn-active" : ""}`}
              onClick={() => setShowSettings((s) => !s)}
              title={lang === "nb" ? "KI-innstillinger" : "AI Settings"}
            >
              <Settings2 size={15} />
            </button>
          </div>

          {/* Optional settings drawer for Local Ollama / BYOK Gemini */}
          {(showSettings || aiMode !== "rag") && (
            <div className="ai-settings-box">
              {aiMode === "local" && (
                <>
                  <div className="setting-row">
                    <label>Endpoint (Ollama / LM Studio):</label>
                    <input
                      value={localEndpoint}
                      onChange={(e) => setLocalEndpoint(e.target.value)}
                      placeholder="http://localhost:11434"
                    />
                  </div>
                  <div className="setting-row">
                    <label>{lang === "nb" ? "Modell (VLM):" : "Model (VLM):"}</label>
                    <input
                      value={localModel}
                      onChange={(e) => setLocalModel(e.target.value)}
                      placeholder="gemma3:27b"
                    />
                  </div>
                  <div className="setting-hint">
                    <code>OLLAMA_ORIGINS="*" ollama serve</code>
                  </div>
                </>
              )}

              {aiMode === "gemini" && (
                <>
                  <div className="setting-row">
                    <label>Gemini API Key (kun i sessionStorage):</label>
                    <input
                      type="password"
                      value={geminiKey}
                      onChange={(e) => updateGeminiKey(e.target.value)}
                      placeholder="AIza..."
                    />
                  </div>
                  <div className="setting-row">
                    <label>{lang === "nb" ? "Modell:" : "Model:"}</label>
                    <input
                      value={geminiModel}
                      onChange={(e) => setGeminiModel(e.target.value)}
                    />
                  </div>
                </>
              )}

              {aiMode !== "rag" && (
                <label className="attach-toggle">
                  <input
                    type="checkbox"
                    checked={attachImage}
                    onChange={(e) => setAttachImage(e.target.checked)}
                  />
                  <ImageIcon size={13} />
                  <span>{UI.attachImage[lang]}</span>
                </label>
              )}

              {aiMode === "rag" && (
                <div className="setting-hint">
                  {lang === "nb"
                    ? "Kjører 100 % i nettleseren mot dine avkryssede kilder (K1–K7) — ingen API-nøkkel nødvendig."
                    : "Runs 100% client-side against checked sources (K1–K7) — zero API key required."}
                </div>
              )}
            </div>
          )}

          {/* Active image context pill */}
          {imageContext && (
            <div className="context-pill">
              <Sparkles size={13} />
              <span>
                {lang === "nb" ? imageContext.captionNb : imageContext.captionEn}
              </span>
            </div>
          )}

          {/* Chat messages */}
          <div className="chat-messages">
            {messages.map((m) => (
              <div key={m.id} className={`chat-bubble chat-${m.role}`}>
                {m.role === "assistant" && (
                  <div className="chat-meta">
                    <span>
                      {m.modeUsed === "local"
                        ? "Lokal VLM"
                        : m.modeUsed === "gemini"
                        ? "Gemini API"
                        : lang === "nb"
                        ? "Kilde-RAG"
                        : "Source RAG"}
                    </span>
                    {m.attachedImage && (
                      <span className="img-badge">
                        <ImageIcon size={11} /> +img
                      </span>
                    )}
                  </div>
                )}
                <div className="chat-text">
                  <MathText
                    text={
                      m.id === "welcome"
                        ? lang === "nb"
                          ? "Velkommen til den kildebaserte KI-assistenten! Still spørsmål om Kiwi-challengen, 3D hjerne-MR, 4D DCE-MRI nyre, Taos 6 søyler eller undervisningsopplegg i LK20. For live multimodal demo fra Mac-en kan du bytte til **Lokal VLM (Mac / Ollama)** via tannhjulet over."
                          : "Welcome to the source-grounded AI assistant! Ask about the Kiwi Challenge, 3D Brain MRI, 4D Renal DCE-MRI, Tao's 6 essentials, or classroom activities. For a live offline multimodal demo on your Mac, switch to **Local VLM (Mac / Ollama)** above."
                        : m.content
                    }
                  />
                </div>
                {m.citations && m.citations.length > 0 && (
                  <div className="chat-citations">
                    {m.citations.map((cid) => (
                      <button
                        key={cid}
                        className="mini-cite"
                        onClick={() => onSelectSource(cid)}
                      >
                        [{cid}]
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="chat-bubble chat-assistant">
                <em>{lang === "nb" ? "Tenker..." : "Thinking..."}</em>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Suggested starter prompts */}
          <div className="prompt-chips">
            {suggestedPrompts.map((p) => (
              <button
                key={p}
                className="prompt-chip"
                onClick={() => void handleSend(p)}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Chat input */}
          <form
            className="chat-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={UI.askPlaceholder[lang]}
            />
            <button type="submit" disabled={loading || !input.trim()}>
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </aside>
  );
};
