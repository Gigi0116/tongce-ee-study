import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import katex from 'katex';

const ROOT = path.resolve('C:/Users/Gigi/.gemini/antigravity/scratch/tongce-ee-study');
const PRINT_DIR = path.join(ROOT, 'print');
fs.mkdirSync(PRINT_DIR, { recursive: true });

// Load lessonsPart1.ts & lessonsPart2.ts cleanly by stripping TS-only syntax
function loadLessonsFromTs(relPath) {
  const full = path.join(ROOT, relPath);
  const src = fs.readFileSync(full, 'utf8');
  const js = src
    .replace(/^import\s+type\s+.*?;\s*$/gm, '')
    .replace(/export\s+const\s+\w+\s*:\s*Lesson\[\]\s*=\s*/, 'return ');
  const fn = new Function(js);
  return fn();
}

const part1 = loadLessonsFromTs('src/data/lessonsPart1.ts');
const part2 = loadLessonsFromTs('src/data/lessonsPart2.ts');
const allLessons = [...part1, ...part2];

// Sort by priorityRank (latest / active courses first!) while clearly showing dates
const orderedLessons = [...allLessons].sort((a, b) => a.priorityRank - b.priorityRank);

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderRichProse(text) {
  let s = escapeHtml(text);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  return s;
}

function renderMathText(text) {
  if (!text) return '';
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let out = '';
  let last = 0;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) {
      out += escapeHtml(text.slice(last, m.index));
    }
    const raw = m[0];
    const isDisplay = raw.startsWith('$$') && raw.endsWith('$$');
    const latex = isDisplay ? raw.slice(2, -2).trim() : raw.slice(1, -1).trim();
    try {
      out += katex.renderToString(latex, {
        displayMode: isDisplay,
        throwOnError: false,
        strict: false,
      });
    } catch {
      out += `<code>${escapeHtml(latex)}</code>`;
    }
    last = regex.lastIndex;
  }
  if (last < text.length) {
    out += escapeHtml(text.slice(last));
  }
  // Apply **bold** and `code` AFTER KaTeX substitution so bold spans wrapping $...$ render cleanly!
  out = out.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  return out;
}

function renderFormula(latex) {
  try {
    return katex.renderToString(latex, { displayMode: true, throwOnError: false, strict: false });
  } catch {
    return `<code>${escapeHtml(latex)}</code>`;
  }
}

const katexCssPath = 'file:///' + path.join(ROOT, 'node_modules/katex/dist/katex.min.css').replace(/\\/g, '/');

const coverHtml = `
<section class="cover-page">
  <div class="doc-header">
    <div class="doc-kicker">鎰嘉家教班 · 統測專一（基本電學 ＆ 電子學）</div>
    <h1>補課影片完整精華講義（A4 列印專攻版）</h1>
    <p class="doc-subtitle">涵蓋 12/16 ～ 12/23 共 8 部課程（約 9.4 小時）｜已濾除閒聊並按「最新正課優先 → 依日期補齊」編排</p>
  </div>

  <div class="toc-box">
    <h2>📋 8 堂補課優先閱讀清單（影印後照順序打勾讀完！）</h2>
    <table class="clean-table">
      <thead>
        <tr>
          <th style="width:28px;">讀</th>
          <th style="width:68px;">順序</th>
          <th style="width:74px;">日期</th>
          <th style="width:94px;">科目 / 堂次</th>
          <th>核心單元與重點內容</th>
          <th style="width:52px;">原片長</th>
        </tr>
      </thead>
      <tbody>
        ${orderedLessons
          .map(
            (l, idx) => `
          <tr class="${l.isCurrentPriority ? 'row-priority' : ''}">
            <td style="text-align:center;">☐</td>
            <td><strong>${l.isCurrentPriority ? '★ 優先 ' + (idx + 1) : '補齊 ' + (idx + 1)}</strong></td>
            <td>${l.displayDate}</td>
            <td>${l.subjectLabel} · ${l.partLabel}</td>
            <td>${renderMathText(l.chapterTag)}${l.dateNote ? ` <span class="note-tag">(${escapeHtml(l.dateNote)})</span>` : ''}</td>
            <td style="text-align:right;">${l.durationMinutes}分</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  </div>

  <div class="cheat-grid">
    <div class="cheat-card">
      <h3>⚡ 第 8 章必背：老大／老二／老三對照表</h3>
      <table class="clean-table compact">
        <thead>
          <tr><th>波形</th><th>最大值 $V_m$</th><th>有效值 $V_{rms}$</th><th>半波平均 $V_{av}$</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>方波</strong></td><td>1</td><td>$V_m / 1 = 1.000$</td><td>$1.000\\,V_m$</td></tr>
          <tr><td><strong>正弦波</strong></td><td>1</td><td>$V_m / \\sqrt{2} \\approx 0.707$</td><td>$\\frac{2}{\\pi}V_m \\approx 0.636$</td></tr>
          <tr><td><strong>三角波</strong></td><td>1</td><td>$V_m / \\sqrt{3} \\approx 0.577$</td><td>$\\frac{1}{2}V_m = 0.500$</td></tr>
        </tbody>
      </table>
      <div class="mini-formula">混合波：$V_{rms} = \\sqrt{V_0^2 + (V_{m1}/\\sqrt{2})^2 + (V_{m2}/\\sqrt{2})^2}$</div>
    </div>

    <div class="cheat-card">
      <h3>🔌 最新正課必背：CMOS 數位邏輯口訣</h3>
      <ul class="compact-list">
        <li><strong>迪摩根</strong>：長 bar 拆短 bar，乘加互換（$\\overline{A\\cdot B}=\\overline{A}+\\overline{B}$）。</li>
        <li><strong>CMOS NOT</strong>：上 PMOS、下 NMOS；輸入 1 輸出 0、輸入 0 輸出 1。</li>
        <li><strong>CMOS NOR</strong>：<strong>上串下並</strong>（下方 NMOS 並聯 → $\\overline{A+B}$）。</li>
        <li><strong>CMOS NAND</strong>：<strong>上並下串</strong>（下方 NMOS 串聯 → $\\overline{A\\cdot B}$）。</li>
        <li><strong>複合電路秒殺</strong>：只看下方 NMOS（串＝乘、並＝加），每級加一條反相 bar！</li>
      </ul>
    </div>

    <div class="cheat-card">
      <h3>🔥 統測高頻避坑五大口訣</h3>
      <ul class="compact-list">
        <li><strong>重疊定理功率</strong>：絕不可直接相加！公式 $P = (\\sqrt{P_1} \\pm \\sqrt{P_2})^2$。</li>
        <li><strong>BJT 飽和檢查</strong>：算完 $\\beta I_B$ 必與 $I_{C(sat)} = \\frac{V_{CC}-0.2}{R_C}$ 比大小！</li>
        <li><strong>稽納最熱條件</strong>：求 $P_{Z(\\max)}$ 取「$V_S$ 最大、$R_L$ 最大（雙大）」。</li>
        <li><strong>指針歐姆檔</strong>：<strong>紅棒負、黑棒正</strong>（測橋式整流器必用）。</li>
        <li><strong>濾波電容加大</strong>：漣波↓、導通時間↓、充電峰值電流↑。</li>
      </ul>
    </div>

    <div class="cheat-card">
      <h3>📐 BJT 三組態 ＆ 放大器必背公式</h3>
      <ul class="compact-list">
        <li><strong>唯一反相</strong>：CE（共射極）；<strong>高輸入阻抗緩衝</strong>：CC（射極隨耦器）；<strong>高頻無米勒</strong>：CB。</li>
        <li><strong>三括號法</strong>：$A_v = (\\pm) \\times (\\beta/\\alpha/\\gamma) \\times \\frac{R_{o(\\text{total})}}{R_{i(\\text{total})}}$。</li>
        <li><strong>分貝換算</strong>：$A_v(\\text{dB}) = 20\\log|A_v|$，$A_P(\\text{dB}) = 10\\log A_P$。</li>
        <li><strong>最大功率轉移</strong>：$R_L = R_{TH} \\Rightarrow P_{\\max} = \\frac{V_{TH}^2}{4 R_{TH}}$。</li>
        <li><strong>全波電容濾波漣波</strong>：$V_{r(p-p)} = \\frac{V_m}{2 f R_L C}$。</li>
      </ul>
    </div>
  </div>
</section>
`;

// Process math inside coverHtml
const renderedCover = renderMathText(coverHtml);
// Wait — renderMathText escapes HTML tags! Let's NOT pass HTML through renderMathText; instead render only text nodes or replace $...$ directly in coverHtml!
function renderInlineMathInHtml(html) {
  return html.replace(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g, (raw) => {
    const isDisplay = raw.startsWith('$$') && raw.endsWith('$$');
    const latex = isDisplay ? raw.slice(2, -2).trim() : raw.slice(1, -1).trim();
    try {
      return katex.renderToString(latex, {
        displayMode: isDisplay,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return raw;
    }
  });
}

const lessonsHtml = orderedLessons
  .map((lesson, lIdx) => {
    const conceptsHtml = lesson.concepts
      .map(
        (c, cIdx) => `
      <div class="concept-block">
        <div class="concept-title-row">
          <span class="step-num">觀念 ${cIdx + 1}</span>
          <h3>${renderMathText(c.title)}</h3>
          <span class="ts-tag">影片 ${escapeHtml(c.timestamp)}</span>
        </div>
        <div class="intuition-strip">
          <strong>💡 白話直覺：</strong>${renderMathText(c.intuition)}
        </div>
        <ul class="bullet-list">
          ${c.details.map((d) => `<li>${renderMathText(d)}</li>`).join('')}
        </ul>
        ${
          c.formulas && c.formulas.length > 0
            ? `<div class="formula-row">
                ${c.formulas
                  .map(
                    (f) => `
                  <div class="formula-box">
                    <div class="formula-lbl">${escapeHtml(f.label)}</div>
                    <div class="formula-math">${renderFormula(f.latex)}</div>
                    ${f.note ? `<div class="formula-note">${renderMathText(f.note)}</div>` : ''}
                  </div>
                `
                  )
                  .join('')}
              </div>`
            : ''
        }
        ${
          c.teacherTip
            ? `<div class="tip-strip"><strong>⚠️ 老師口訣／避坑提醒：</strong>${renderMathText(c.teacherTip)}</div>`
            : ''
        }
      </div>
    `
      )
      .join('');

    const examplesHtml =
      lesson.examples && lesson.examples.length > 0
        ? `
      <div class="section-heading">✏️ 課堂必考例題逐步詳解</div>
      ${lesson.examples
        .map(
          (ex, eIdx) => `
        <div class="example-block">
          <div class="example-head">
            <span class="diff-tag">${escapeHtml(ex.difficulty)}</span>
            <strong>例題 ${eIdx + 1}：${renderMathText(ex.title)}</strong>
            <span class="ts-tag">影片 ${escapeHtml(ex.timestamp)}</span>
          </div>
          <p class="ex-problem"><strong>【題目】</strong>${renderMathText(ex.problem)}</p>
          ${
            ex.given && ex.given.length > 0
              ? `<div class="given-row"><strong>已知：</strong>${ex.given
                  .map((g) => `<span class="given-chip">${renderMathText(g)}</span>`)
                  .join(' ')}</div>`
              : ''
          }
          <ol class="step-list">
            ${ex.steps
              .map(
                (st) => `
              <li>
                <div class="st-hint"><strong>思考引導：</strong>${renderMathText(st.hint)}</div>
                <div class="st-deriv">${renderMathText(st.derivation)}</div>
              </li>
            `
              )
              .join('')}
          </ol>
          <div class="ex-ans">
            <strong>✅ 最終答案：</strong>${renderMathText(ex.finalAnswer)}
            ${ex.shortcut ? `<div class="ex-shortcut"><strong>⚡ 速解／檢查心法：</strong>${renderMathText(ex.shortcut)}</div>` : ''}
          </div>
        </div>
      `
        )
        .join('')}
    `
        : '';

    const quizHtml =
      lesson.quiz && lesson.quiz.length > 0
        ? `
      <div class="section-heading">✅ 隨堂自我檢核（影印後先自己寫，對下方解答欄！）</div>
      <div class="quiz-list">
        ${lesson.quiz
          .map(
            (q, qIdx) => `
          <div class="quiz-item">
            <div class="q-stem"><strong>( &nbsp;&nbsp;&nbsp; ) ${qIdx + 1}.</strong> ${renderMathText(q.question)}</div>
            <div class="q-opts">
              ${q.options
                .map((opt, oi) => `<span>(${String.fromCharCode(65 + oi)}) ${renderMathText(opt)}</span>`)
                .join('')}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="answer-key">
        <strong>🔑 本堂解答與解析：</strong>
        ${lesson.quiz
          .map(
            (q, qIdx) =>
              `<div class="ak-row"><strong>${qIdx + 1}. (${String.fromCharCode(65 + q.answerIndex)})</strong> ${renderMathText(q.explanation)}</div>`
          )
          .join('')}
      </div>
    `
        : '';

    return `
    <article class="lesson-section">
      <header class="lesson-banner">
        <div class="banner-meta">
          <span class="pill-order">${lesson.isCurrentPriority ? '★ 優先進度 #' + (lIdx + 1) : '補課進度 #' + (lIdx + 1)}</span>
          <span class="pill-date">📅 ${escapeHtml(lesson.displayDate)}</span>
          <span class="pill-subj">${escapeHtml(lesson.subjectLabel)} · ${escapeHtml(lesson.partLabel)}</span>
          ${lesson.dateNote ? `<span class="pill-note">${escapeHtml(lesson.dateNote)}</span>` : ''}
          <span class="pill-dur">原片長 ${lesson.durationMinutes} 分</span>
        </div>
        <h2>${renderMathText(lesson.chapterTag)}</h2>
        <p class="banner-summary">${renderMathText(lesson.oneLineSummary)}</p>
      </header>

      <div class="takeaway-box">
        <div class="takeaway-head">📌 本堂必帶走的核心結論（讀懂就打勾）</div>
        <ul class="check-list">
          ${lesson.keyTakeaways.map((t) => `<li><span class="chk">☐</span><span>${renderMathText(t)}</span></li>`).join('')}
        </ul>
      </div>

      ${conceptsHtml}
      ${examplesHtml}
      ${quizHtml}
    </article>
    `;
  })
  .join('\n');

const fullHtml = `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <title>統測基電與電子學 補課總整理（A4列印版）</title>
  <link rel="stylesheet" href="${katexCssPath}" />
  <style>
    @page {
      size: A4 portrait;
      margin: 13mm 14mm 15mm 14mm;
      @bottom-center {
        content: "統測基本電學 ＆ 電子學 補課精華總整理（鎰嘉家教班 12/16～12/23）  —  第 " counter(page) " 頁 / 共 " counter(pages) " 頁";
        font-family: "Microsoft JhengHei", "Noto Sans TC", sans-serif;
        font-size: 8pt;
        color: #475569;
      }
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      padding: 0;
      font-family: "Microsoft JhengHei", "Noto Sans TC", "PingFang TC", sans-serif;
      font-size: 9.6pt;
      line-height: 1.55;
      color: #0f172a;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .inline-code {
      font-family: "Consolas", "JetBrains Mono", monospace;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      padding: 0 4px;
      border-radius: 3px;
      font-size: 0.88em;
    }

    /* Cover Page */
    .cover-page {
      page-break-after: always;
    }

    .doc-header {
      border-bottom: 2.5px solid #0f172a;
      padding-bottom: 10px;
      margin-bottom: 12px;
    }

    .doc-kicker {
      font-size: 9pt;
      font-weight: 700;
      color: #334155;
      letter-spacing: 0.04em;
    }

    .doc-header h1 {
      margin: 3px 0 4px;
      font-size: 18pt;
      font-weight: 800;
      color: #0f172a;
    }

    .doc-subtitle {
      margin: 0;
      font-size: 9pt;
      color: #475569;
    }

    .toc-box {
      margin-bottom: 12px;
    }

    .toc-box h2 {
      font-size: 10.5pt;
      margin: 0 0 6px;
      color: #0f172a;
    }

    .clean-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.6pt;
    }

    .clean-table th, .clean-table td {
      border: 1px solid #94a3b8;
      padding: 4px 6px;
      vertical-align: middle;
    }

    .clean-table th {
      background: #e2e8f0;
      font-weight: 700;
      text-align: left;
    }

    .clean-table.compact th, .clean-table.compact td {
      padding: 3px 5px;
      font-size: 8.2pt;
    }

    .row-priority {
      background: #f8fafc;
    }

    .note-tag {
      font-size: 7.8pt;
      color: #475569;
    }

    .cheat-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
      margin-top: 10px;
    }

    .cheat-card {
      border: 1.2px solid #64748b;
      border-radius: 6px;
      padding: 8px 10px;
      background: #ffffff;
      break-inside: avoid;
    }

    .cheat-card h3 {
      margin: 0 0 5px;
      font-size: 9.5pt;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 3px;
    }

    .compact-list {
      margin: 0;
      padding-left: 15px;
      font-size: 8.3pt;
      line-height: 1.48;
    }

    .compact-list li {
      margin-bottom: 3px;
    }

    .mini-formula {
      margin-top: 5px;
      padding: 4px 6px;
      background: #f1f5f9;
      border-radius: 4px;
      font-size: 8.2pt;
      text-align: center;
    }

    /* Lesson Sections */
    .lesson-section {
      page-break-before: always;
    }

    .lesson-banner {
      border: 1.8px solid #0f172a;
      border-radius: 7px;
      padding: 9px 12px;
      background: #f8fafc;
      margin-bottom: 10px;
      break-inside: avoid;
    }

    .banner-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
      font-size: 8.2pt;
      margin-bottom: 5px;
    }

    .pill-order {
      background: #0f172a;
      color: #ffffff;
      padding: 1px 7px;
      border-radius: 3px;
      font-weight: 700;
    }

    .pill-date, .pill-subj, .pill-note, .pill-dur {
      border: 1px solid #64748b;
      background: #ffffff;
      padding: 1px 6px;
      border-radius: 3px;
      font-weight: 700;
    }

    .lesson-banner h2 {
      margin: 2px 0 4px;
      font-size: 13pt;
      font-weight: 800;
      line-height: 1.3;
    }

    .banner-summary {
      margin: 0;
      font-size: 8.8pt;
      color: #334155;
    }

    /* Takeaways */
    .takeaway-box {
      border: 1px solid #64748b;
      border-left: 4px solid #0f172a;
      border-radius: 5px;
      padding: 7px 10px;
      margin-bottom: 10px;
      background: #ffffff;
      break-inside: avoid;
    }

    .takeaway-head {
      font-weight: 800;
      font-size: 9pt;
      margin-bottom: 4px;
    }

    .check-list {
      list-style: none;
      margin: 0;
      padding: 0;
      font-size: 8.8pt;
    }

    .check-list li {
      display: flex;
      gap: 6px;
      margin-bottom: 3px;
      align-items: flex-start;
    }

    .chk {
      font-weight: 700;
      flex-shrink: 0;
    }

    /* Concept Blocks */
    .concept-block {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 8px 11px;
      margin-bottom: 9px;
      break-inside: avoid;
    }

    .concept-title-row {
      display: flex;
      align-items: center;
      gap: 7px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
      margin-bottom: 6px;
    }

    .step-num {
      background: #334155;
      color: #ffffff;
      font-size: 7.8pt;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 3px;
      flex-shrink: 0;
    }

    .concept-title-row h3 {
      margin: 0;
      font-size: 10.4pt;
      font-weight: 800;
      flex: 1;
    }

    .ts-tag {
      font-family: "Consolas", monospace;
      font-size: 7.8pt;
      color: #475569;
      border: 1px solid #cbd5e1;
      padding: 0 5px;
      border-radius: 3px;
    }

    .intuition-strip {
      background: #f1f5f9;
      border-left: 3px solid #334155;
      padding: 5px 8px;
      border-radius: 3px;
      font-size: 8.9pt;
      margin-bottom: 6px;
    }

    .bullet-list {
      margin: 0 0 6px;
      padding-left: 17px;
      font-size: 9pt;
    }

    .bullet-list li {
      margin-bottom: 3px;
    }

    .formula-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 7px;
      margin: 6px 0;
    }

    .formula-box {
      border: 1.2px solid #475569;
      border-radius: 5px;
      padding: 5px 8px;
      background: #f8fafc;
      text-align: center;
    }

    .formula-lbl {
      font-size: 7.8pt;
      font-weight: 700;
      color: #334155;
      text-align: left;
      margin-bottom: 2px;
    }

    .formula-math .katex-display {
      margin: 3px 0;
    }

    .formula-note {
      font-size: 7.9pt;
      color: #475569;
      text-align: left;
      margin-top: 2px;
    }

    .tip-strip {
      margin-top: 5px;
      padding: 5px 8px;
      border: 1px dashed #475569;
      background: #f8fafc;
      border-radius: 4px;
      font-size: 8.7pt;
    }

    /* Section Heading */
    .section-heading {
      font-size: 10.5pt;
      font-weight: 800;
      margin: 10px 0 6px;
      padding-bottom: 3px;
      border-bottom: 1.5px solid #334155;
      break-after: avoid;
    }

    /* Worked Examples */
    .example-block {
      border: 1px solid #94a3b8;
      border-radius: 6px;
      padding: 8px 11px;
      margin-bottom: 8px;
      break-inside: avoid;
    }

    .example-head {
      display: flex;
      align-items: center;
      gap: 7px;
      margin-bottom: 5px;
      font-size: 9.6pt;
    }

    .diff-tag {
      border: 1px solid #0f172a;
      font-size: 7.6pt;
      font-weight: 700;
      padding: 0 5px;
      border-radius: 3px;
    }

    .ex-problem {
      margin: 0 0 5px;
      font-size: 9pt;
    }

    .given-row {
      font-size: 8.4pt;
      margin-bottom: 5px;
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      align-items: center;
    }

    .given-chip {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      padding: 1px 6px;
      border-radius: 3px;
    }

    .step-list {
      margin: 0 0 6px;
      padding-left: 18px;
      font-size: 8.8pt;
    }

    .step-list li {
      margin-bottom: 4px;
    }

    .st-hint {
      color: #334155;
    }

    .st-deriv {
      margin-top: 2px;
      padding-left: 6px;
      border-left: 2px solid #cbd5e1;
    }

    .ex-ans {
      background: #f1f5f9;
      border: 1px solid #64748b;
      border-radius: 4px;
      padding: 5px 8px;
      font-size: 8.9pt;
    }

    .ex-shortcut {
      margin-top: 3px;
      font-size: 8.5pt;
      color: #334155;
    }

    /* Quiz */
    .quiz-list {
      display: grid;
      gap: 6px;
      margin-bottom: 7px;
    }

    .quiz-item {
      border: 1px solid #cbd5e1;
      border-radius: 5px;
      padding: 6px 9px;
      font-size: 8.8pt;
      break-inside: avoid;
    }

    .q-opts {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3px 12px;
      margin-top: 4px;
      padding-left: 14px;
    }

    .answer-key {
      border: 1px solid #64748b;
      background: #f8fafc;
      border-radius: 5px;
      padding: 6px 9px;
      font-size: 8.2pt;
      color: #334155;
      break-inside: avoid;
    }

    .ak-row {
      margin-top: 2px;
    }

    .katex { font-size: 1.02em; }
  </style>
</head>
<body>
  ${renderInlineMathInHtml(coverHtml)}
  ${lessonsHtml}
</body>
</html>
`;

const htmlOut = path.join(PRINT_DIR, 'tongce-ee-a4.html');
const pdfOut = path.join(PRINT_DIR, '統測基電與電子學_補課總整理_A4列印版.pdf');

fs.writeFileSync(htmlOut, fullHtml, 'utf8');
console.log('Wrote HTML:', htmlOut);

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const fileUrl = 'file:///' + htmlOut.replace(/\\/g, '/');

execFileSync(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--print-to-pdf=${pdfOut}`,
    '--no-pdf-header-footer',
    fileUrl,
  ],
  { stdio: 'inherit' }
);

const stat = fs.statSync(pdfOut);
console.log(`Generated PDF: ${pdfOut} (${(stat.size / 1024).toFixed(1)} KB)`);
