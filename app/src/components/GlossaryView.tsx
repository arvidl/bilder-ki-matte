import React, { useMemo, useState } from "react";
import { ArrowRight, BookMarked, Columns3, Search, Layers } from "lucide-react";
import { GLOSSARY_TERMS } from "../content/glossaryData";
import { TAO_PILLARS } from "../content/knowledgeBase";
import { LEVEL_META, NAV_ITEMS } from "../content/i18n";
import { FormulaBox, MathText } from "./MathText";
import type { Lang, Level, PillarId, TaoId, ViewId } from "../types";

interface GlossaryViewProps {
  lang: Lang;
  level: Level;
  onNavigate: (view: ViewId) => void;
}

const ALL_LEVELS: Level[] = ["ungdomsskole", "vgs", "universitet"];

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  lang,
  level,
  onNavigate,
}) => {
  const [query, setQuery] = useState<string>("");
  const [catFilter, setCatFilter] = useState<PillarId | "all">("all");
  const [taoFilter, setTaoFilter] = useState<TaoId | "all">("all");
  const [compareAllLevels, setCompareAllLevels] = useState<boolean>(false);

  const isNb = lang === "nb";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (catFilter !== "all" && item.category !== catFilter) return false;
      if (taoFilter !== "all" && !item.taoIds.includes(taoFilter)) return false;
      if (!q) return true;
      const haystack = [
        item.term.nb,
        item.term.en,
        item.definitions.ungdomsskole[lang],
        item.definitions.vgs[lang],
        item.definitions.universitet[lang],
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, catFilter, taoFilter, lang]);

  const catLabel = (cat: PillarId) => {
    if (cat === "images") return isNb ? "Bilder & MR" : "Images & MRI";
    if (cat === "ai") return isNb ? "Multimodal KI" : "Multimodal AI";
    return isNb ? "Matematikk" : "Mathematics";
  };

  return (
    <div className="docs-shell">
      <section className="card-panel">
        <div className="panel-header-row">
          <div>
            <span className="lab-kicker">
              {isNb
                ? "BEGREPSBANK · DEFINISJONER PÅ TRE NIVÅER"
                : "GLOSSARY · LEVEL-ADAPTED DEFINITIONS"}
            </span>
            <h2 className="section-title" style={{ marginTop: "0.25rem" }}>
              {isNb
                ? "Sentrale begreper og definisjoner (Ungdomsskole · VGS · Universitet)"
                : "Core Concepts & Definitions (Lower Secondary · Upper Secondary · University)"}
            </h2>
            <p className="section-sub">
              {isNb
                ? "Hvert begrep har tre skreddersydde definisjoner. Bytt nivå i toppmenyen, eller slå på «Sammenlign alle 3 nivåer» for å se den faglige progresjonen side om side!"
                : "Every concept provides three tailored definitions. Switch levels in the top bar or toggle 'Compare all 3 levels' to inspect progression side by side!"}
            </p>
          </div>
          <div className="segmented-group">
            <button
              className={`seg-btn ${!compareAllLevels ? "seg-btn-active" : ""}`}
              onClick={() => setCompareAllLevels(false)}
            >
              <BookMarked size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              {LEVEL_META[level].label[lang]}
            </button>
            <button
              className={`seg-btn ${compareAllLevels ? "seg-btn-active" : ""}`}
              onClick={() => setCompareAllLevels(true)}
            >
              <Columns3 size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              {isNb ? "Sammenlign alle 3 nivåer" : "Compare all 3 levels"}
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="glossary-toolbar">
          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isNb
                  ? "Søk etter begrep (f.eks. voksel, kosinuslikhet, Patlak, softmax)..."
                  : "Search concept (e.g., voxel, cosine similarity, Patlak, softmax)..."
              }
            />
          </div>

          <div className="filter-row">
            <div className="segmented-group">
              {(
                [
                  ["all", isNb ? "Alle pilarer" : "All pillars"],
                  ["images", isNb ? "Bilder & MR" : "Images & MRI"],
                  ["ai", isNb ? "Multimodal KI" : "Multimodal AI"],
                  ["math", isNb ? "Matematikk" : "Mathematics"],
                ] as Array<[PillarId | "all", string]>
              ).map(([id, label]) => (
                <button
                  key={id}
                  className={`seg-btn ${catFilter === id ? "seg-btn-active" : ""}`}
                  onClick={() => setCatFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="tao-filter-strip">
              <button
                className={`tao-mini-pill ${taoFilter === "all" ? "tao-mini-pill-active" : ""}`}
                onClick={() => setTaoFilter("all")}
              >
                <Layers size={12} />
                <span>{isNb ? "Alle Tao" : "All Tao"}</span>
              </button>
              {TAO_PILLARS.map((t) => (
                <button
                  key={t.id}
                  className={`tao-mini-pill ${taoFilter === t.id ? "tao-mini-pill-active" : ""}`}
                  onClick={() => setTaoFilter(taoFilter === t.id ? "all" : t.id)}
                  style={{ ["--pill-c" as string]: t.color }}
                >
                  {t.number}. {t.name[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="glossary-count">
            {isNb
              ? `Viser ${filtered.length} av ${GLOSSARY_TERMS.length} begreper`
              : `Showing ${filtered.length} of ${GLOSSARY_TERMS.length} terms`}
          </div>
        </div>
      </section>

      {/* Term Cards */}
      <div className={compareAllLevels ? "glossary-stack" : "glossary-grid"}>
        {filtered.map((item) => {
          const navTarget = NAV_ITEMS.find((n) => n.id === item.linkedView);
          return (
            <article key={item.id} className="glossary-card">
              <div className="glossary-card-head">
                <div>
                  <div className="glossary-badges">
                    <span className={`cat-badge cat-${item.category}`}>
                      {catLabel(item.category)}
                    </span>
                    {item.taoIds.map((tid) => {
                      const tp = TAO_PILLARS.find((p) => p.id === tid);
                      if (!tp) return null;
                      return (
                        <span
                          key={tid}
                          className="tao-tag-tiny"
                          style={{ borderColor: tp.color, color: tp.color }}
                        >
                          {tp.number}. {tp.name[lang]}
                        </span>
                      );
                    })}
                    <code className="glossary-src-code">[{item.sourceRef}]</code>
                  </div>
                  <h3 className="glossary-term-title">{item.term[lang]}</h3>
                </div>

                {navTarget && (
                  <button
                    className="mini-jump-btn"
                    onClick={() => onNavigate(item.linkedView)}
                  >
                    <span>{navTarget.label[lang]}</span>
                    <ArrowRight size={12} />
                  </button>
                )}
              </div>

              {!compareAllLevels ? (
                <p className="glossary-def">
                  <MathText text={item.definitions[level][lang]} />
                </p>
              ) : (
                <div className="progression-grid">
                  {ALL_LEVELS.map((lv) => (
                    <div
                      key={lv}
                      className={`prog-col ${lv === level ? "prog-col-active" : ""}`}
                    >
                      <div className="prog-level-label">
                        {LEVEL_META[lv].label[lang]}
                      </div>
                      <p className="glossary-def">
                        <MathText text={item.definitions[lv][lang]} />
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {item.formulaLatex && <FormulaBox latex={item.formulaLatex} />}
            </article>
          );
        })}
      </div>
    </div>
  );
};
