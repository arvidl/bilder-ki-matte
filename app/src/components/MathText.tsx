import React, { useMemo } from "react";
import katex from "katex";

interface MathTextProps {
  text: string;
  className?: string;
}

function renderMathAndBasicInline(segment: string, keyPrefix: string): React.ReactNode[] {
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|`[^`]+`|\*[^*\n]+\*|\b_[^_\n]+_\b)/g;
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;

  while ((m = regex.exec(segment)) !== null) {
    if (m.index > last) {
      out.push(
        <React.Fragment key={`${keyPrefix}-t-${idx++}`}>
          {segment.slice(last, m.index)}
        </React.Fragment>
      );
    }
    const raw = m[0];
    if (raw.startsWith("$$") && raw.endsWith("$$")) {
      const expr = raw.slice(2, -2).trim();
      const html = katex.renderToString(expr, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
      out.push(
        <span
          key={`${keyPrefix}-kd-${idx++}`}
          className="math-display-block"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (raw.startsWith("$") && raw.endsWith("$")) {
      const expr = raw.slice(1, -1).trim();
      const html = katex.renderToString(expr, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
      out.push(
        <span key={`${keyPrefix}-ki-${idx++}`} dangerouslySetInnerHTML={{ __html: html }} />
      );
    } else if (raw.startsWith("`") && raw.endsWith("`")) {
      out.push(<code key={`${keyPrefix}-c-${idx++}`}>{raw.slice(1, -1)}</code>);
    } else if (
      (raw.startsWith("*") && raw.endsWith("*")) ||
      (raw.startsWith("_") && raw.endsWith("_"))
    ) {
      out.push(<em key={`${keyPrefix}-i-${idx++}`}>{raw.slice(1, -1)}</em>);
    } else {
      out.push(<React.Fragment key={`${keyPrefix}-r-${idx++}`}>{raw}</React.Fragment>);
    }
    last = regex.lastIndex;
  }

  if (last < segment.length) {
    out.push(
      <React.Fragment key={`${keyPrefix}-e-${idx++}`}>{segment.slice(last)}</React.Fragment>
    );
  }
  return out;
}

function renderLineWithBoldAndMath(line: string, lineKey: string): React.ReactNode[] {
  // Parse **bold** FIRST so bold spans wrapping inline $...$ KaTeX render cleanly!
  const boldRegex = /\*\*([^*\n]+)\*\*/g;
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;

  while ((m = boldRegex.exec(line)) !== null) {
    if (m.index > last) {
      out.push(...renderMathAndBasicInline(line.slice(last, m.index), `${lineKey}-p-${idx++}`));
    }
    out.push(
      <strong key={`${lineKey}-b-${idx++}`}>
        {renderMathAndBasicInline(m[1], `${lineKey}-bi-${idx}`)}
      </strong>
    );
    last = boldRegex.lastIndex;
  }

  if (last < line.length) {
    out.push(...renderMathAndBasicInline(line.slice(last), `${lineKey}-end-${idx++}`));
  }
  return out;
}

/**
 * Renders prose containing lightweight Markdown (### headings, **bold**, *italic*, `code`)
 * plus inline $...$ and display $$...$$ LaTeX math with KaTeX.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const rendered = useMemo(() => {
    const lines = text.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("### ")) {
        return (
          <div key={i} className="md-h3">
            {renderLineWithBoldAndMath(line.slice(4), `l${i}`)}
          </div>
        );
      }
      return (
        <React.Fragment key={i}>
          {renderLineWithBoldAndMath(line, `l${i}`)}
          {i < lines.length - 1 ? "\n" : null}
        </React.Fragment>
      );
    });
  }, [text]);

  return <span className={className}>{rendered}</span>;
};

interface FormulaBoxProps {
  latex: string;
  label?: string;
}

export const FormulaBox: React.FC<FormulaBoxProps> = ({ latex, label }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return (
    <div className="formula-box">
      {label && <div className="formula-label">{label}</div>}
      <div className="formula-render" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
};
