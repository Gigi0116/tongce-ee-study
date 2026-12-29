import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders plain text with inline **bold** and `code` formatting.
 */
function renderRichProse(text: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;

  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) {
      parts.push(<React.Fragment key={`${keyPrefix}-t-${idx++}`}>{text.slice(last, m.index)}</React.Fragment>);
    }
    const raw = m[0];
    if (raw.startsWith('**') && raw.endsWith('**')) {
      parts.push(<strong key={`${keyPrefix}-b-${idx++}`}>{raw.slice(2, -2)}</strong>);
    } else if (raw.startsWith('`') && raw.endsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${idx++}`}
          style={{
            background: 'var(--surface-hover)',
            padding: '1px 5px',
            borderRadius: 5,
            fontSize: '0.88em',
          }}
        >
          {raw.slice(1, -1)}
        </code>
      );
    }
    last = regex.lastIndex;
  }

  if (last < text.length) {
    parts.push(<React.Fragment key={`${keyPrefix}-t-${idx++}`}>{text.slice(last)}</React.Fragment>);
  }
  return parts;
}

/**
 * Renders mixed Traditional Chinese prose (**bold**, `code`) with inline $...$ and display $$...$$ LaTeX math via KaTeX.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  if (!text) return null;

  const tokens: { type: 'text' | 'inline' | 'display'; content: string }[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', content: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({ type: 'display', content: raw.slice(2, -2).trim() });
    } else {
      tokens.push({ type: 'inline', content: raw.slice(1, -1).trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', content: text.slice(lastIndex) });
  }

  return (
    <span className={className}>
      {tokens.map((tok, i) => {
        if (tok.type === 'text') {
          return <React.Fragment key={i}>{renderRichProse(tok.content, `p${i}`)}</React.Fragment>;
        }
        try {
          const html = katex.renderToString(tok.content, {
            displayMode: tok.type === 'display',
            throwOnError: false,
            strict: false,
          });
          if (tok.type === 'display') {
            return (
              <span
                key={i}
                className="math-display-block"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          }
          return (
            <span
              key={i}
              className="math-inline"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          return <code key={i}>{tok.content}</code>;
        }
      })}
    </span>
  );
};

export const FormulaBlock: React.FC<{ latex: string }> = ({ latex }) => {
  try {
    const html = katex.renderToString(latex, {
      displayMode: true,
      throwOnError: false,
      strict: false,
    });
    return <div className="formula-katex" dangerouslySetInnerHTML={{ __html: html }} />;
  } catch {
    return <code className="formula-fallback">{latex}</code>;
  }
};
