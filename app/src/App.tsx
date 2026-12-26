import React, { useCallback, useState } from "react";
import {
  Compass,
  Image as ImageIcon,
  Layers,
  Brain,
  Activity,
  Cpu,
  BookOpen,
  BookMarked,
  Download,
  GraduationCap,
  Globe,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { CURATED_SOURCES } from "./content/knowledgeBase";
import { LEVEL_META, NAV_ITEMS, UI } from "./content/i18n";
import { buildNotebookLmExportMarkdown } from "./assistant/aiEngine";
import { VisualHub } from "./components/VisualHub";
import { GlossaryView } from "./components/GlossaryView";
import { DocsView } from "./components/DocsView";
import { StudioPane } from "./components/StudioPane";
import { NaturalSceneLab } from "./labs/NaturalSceneLab";
import { KiwiChallengeLab } from "./labs/KiwiChallengeLab";
import { Brain3DLab } from "./labs/Brain3DLab";
import { KidneyDceLab } from "./labs/KidneyDceLab";
import { MultimodalAiLab } from "./labs/MultimodalAiLab";
import type {
  ActiveImageContext,
  Lang,
  Level,
  SourceId,
  TaoId,
  ViewId,
} from "./types";

const ALL_SOURCE_IDS: SourceId[] = ["K1", "K2", "K3", "K4", "K5", "K6", "K7", "K8"];

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>("nb");
  const [level, setLevel] = useState<Level>("vgs");
  const [activeView, setActiveView] = useState<ViewId>("hub");
  const [selectedTao, setSelectedTao] = useState<TaoId>("numbers");
  const [activeSources, setActiveSources] = useState<SourceId[]>(ALL_SOURCE_IDS);
  const [studioTab, setStudioTab] = useState<"study" | "quiz" | "chat">("study");
  const [imageContext, setImageContext] = useState<ActiveImageContext | null>(null);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);
  const [leftOpen, setLeftOpen] = useState<boolean>(true);

  const toggleSource = (id: SourceId) => {
    setActiveSources((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((s) => s !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSelectSource = (sourceId: SourceId) => {
    const src = CURATED_SOURCES.find((s) => s.id === sourceId);
    if (!src) return;
    setActiveView(src.linkedView);
    if (src.linkedTao.length > 0) setSelectedTao(src.linkedTao[0]);
  };

  const handleImageContext = useCallback((ctx: ActiveImageContext) => {
    setImageContext(ctx);
  }, []);

  const handleOpenAiChat = useCallback((promptText: string) => {
    setStudioTab("chat");
    setQueuedPrompt(promptText);
  }, []);

  const handleExportNotebookLm = () => {
    const md = buildNotebookLmExportMarkdown(lang, level, activeSources);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bilder-ki-matte-notebooklm-${lang}-${level}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderNavIcon = (id: ViewId) => {
    switch (id) {
      case "hub":
        return <Compass size={16} />;
      case "natural":
        return <ImageIcon size={16} />;
      case "kiwi":
        return <Layers size={16} />;
      case "brain":
        return <Brain size={16} />;
      case "kidney":
        return <Activity size={16} />;
      case "multimodal":
        return <Cpu size={16} />;
      case "glossary":
        return <BookMarked size={16} />;
      case "docs":
        return <BookOpen size={16} />;
    }
  };

  return (
    <div className="app-root">
      {/* Top Studio Header */}
      <header className="top-bar">
        <div className="top-bar-left">
          <button
            className="icon-btn"
            onClick={() => setLeftOpen((o) => !o)}
            title={lang === "nb" ? "Vis/skjul kildemeny" : "Toggle sidebar"}
          >
            {leftOpen ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}
          </button>
          <div className="brand-block" onClick={() => setActiveView("hub")}>
            <div className="brand-mark">∑</div>
            <div>
              <div className="brand-title">{UI.appTitle[lang]}</div>
              <div className="brand-sub">{UI.appSubtitle[lang]}</div>
            </div>
          </div>
        </div>

        {/* 3-Level Selector */}
        <div className="level-switcher" role="group" aria-label="Educational level">
          <GraduationCap size={15} className="switcher-icon" />
          {(["ungdomsskole", "vgs", "universitet"] as Level[]).map((lv) => (
            <button
              key={lv}
              className={`level-btn ${level === lv ? "level-btn-active" : ""}`}
              onClick={() => setLevel(lv)}
              title={LEVEL_META[lv].subtitle[lang]}
            >
              {LEVEL_META[lv].label[lang]}
            </button>
          ))}
        </div>

        {/* Language Toggle + Export */}
        <div className="top-bar-right">
          <div className="lang-toggle" role="group" aria-label="Language">
            <Globe size={14} className="switcher-icon" />
            <button
              className={`lang-btn ${lang === "nb" ? "lang-btn-active" : ""}`}
              onClick={() => setLang("nb")}
            >
              NB
            </button>
            <button
              className={`lang-btn ${lang === "en" ? "lang-btn-active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Main 3-Pane NotebookLM-Inspired Workspace */}
      <div className={`workspace-grid ${leftOpen ? "" : "left-collapsed"}`}>
        {/* LEFT RAIL: Modules & Curated Sources */}
        {leftOpen && (
          <nav className="left-rail">
            <div className="rail-section">
              <div className="rail-heading">{UI.sourcesTitle[lang]}</div>
              <div className="nav-list">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    className={`nav-item ${activeView === item.id ? "nav-item-active" : ""}`}
                    onClick={() => setActiveView(item.id)}
                  >
                    <span className={`nav-icon nav-icon-${item.pillar}`}>
                      {renderNavIcon(item.id)}
                    </span>
                    <div className="nav-item-text">
                      <span className="nav-item-label">{item.label[lang]}</span>
                      <span className="nav-item-tag">{item.tag[lang]}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rail-section rail-sources">
              <div className="rail-heading">
                <span>{UI.curatedSourcesHeader[lang]}</span>
              </div>
              <div className="source-list">
                {CURATED_SOURCES.map((src) => {
                  const checked = activeSources.includes(src.id);
                  return (
                    <div key={src.id} className="source-row">
                      <label className="source-check">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSource(src.id)}
                        />
                        <span className="source-code">{src.id}</span>
                        <span className="source-title">{src.shortTitle[lang]}</span>
                      </label>
                      <button
                        className="source-jump"
                        onClick={() => handleSelectSource(src.id)}
                        title={src.fullTitle[lang]}
                      >
                        ↗
                      </button>
                    </div>
                  );
                })}
              </div>

              <button className="export-btn" onClick={handleExportNotebookLm}>
                <Download size={14} />
                <span>{UI.exportNotebookLm[lang]}</span>
              </button>
            </div>
          </nav>
        )}

        {/* CENTER STAGE: Graphical Hub, Real Imaging Labs, or Docs */}
        <main className="center-stage">
          {activeView === "hub" && (
            <VisualHub
              lang={lang}
              level={level}
              selectedTao={selectedTao}
              onSelectTao={setSelectedTao}
              onNavigate={setActiveView}
            />
          )}
          {activeView === "natural" && (
            <NaturalSceneLab
              lang={lang}
              level={level}
              onImageContext={handleImageContext}
            />
          )}
          {activeView === "kiwi" && (
            <KiwiChallengeLab
              lang={lang}
              level={level}
              onImageContext={handleImageContext}
            />
          )}
          {activeView === "brain" && (
            <Brain3DLab
              lang={lang}
              level={level}
              onImageContext={handleImageContext}
            />
          )}
          {activeView === "kidney" && (
            <KidneyDceLab
              lang={lang}
              level={level}
              onImageContext={handleImageContext}
            />
          )}
          {activeView === "multimodal" && (
            <MultimodalAiLab
              lang={lang}
              level={level}
              onImageContext={handleImageContext}
              onOpenAiChat={handleOpenAiChat}
            />
          )}
          {activeView === "glossary" && (
            <GlossaryView
              lang={lang}
              level={level}
              onNavigate={setActiveView}
            />
          )}
          {activeView === "docs" && (
            <DocsView
              lang={lang}
              level={level}
              onExportNotebookLm={handleExportNotebookLm}
            />
          )}
        </main>

        {/* RIGHT PANE: NotebookLM-inspired Studio (Study / Quiz / AI Assistant) */}
        <StudioPane
          lang={lang}
          level={level}
          activeView={activeView}
          selectedTao={selectedTao}
          activeSources={activeSources}
          imageContext={imageContext}
          activeTab={studioTab}
          onTabChange={setStudioTab}
          queuedPrompt={queuedPrompt}
          onClearQueuedPrompt={() => setQueuedPrompt(null)}
          onSelectSource={handleSelectSource}
        />
      </div>
    </div>
  );
};

export default App;
