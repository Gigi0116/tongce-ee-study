/**
 * 統測專一（基本電學 ＆ 電子學）A4 黑白影印專攻版 PDF 生成器 v2
 * 特色：
 *  1. 純黑白高對比影印最佳化（白底、深墨線、淺灰網底、無色彩依賴）
 *  2. 頁尾僅顯示「第 X 頁 / 共 Y 頁」；頁首依章節顯示「日期 ｜ 科目 ｜ 章節主題」
 *  3. 三大分區：第一區 基本電學正課與核心技法 / 第二區 電子學正課與核心觀念 / 第三區 模擬考題完整詳解專區
 *  4. 完整嵌入全部 13 張向量電路圖與波形圖（scripts/svg_diagrams.mjs）
 *  5. 預留 EXTRA_BASIC_SECTIONS ＆ EXTRA_READING_LIST 方便無縫插入 12/8 基電 1 & 2
 *  6. 密爾門定理全面統一採老師專屬寫法：Vx = (Σ I支路) × (R1 // R2 // ...)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import katex from 'katex';

import {
  svgMaxPowerSteps,
  svgAroundTheWorld,
  svgRainbowBridge,
  svgDoubleThevenin,
  svgMeterExpand,
  svgScopeGrid,
  svgAcWaveforms,
  svgCmosBasic,
  svgCmosCompound,
  svgBridgeTest,
  svgZenerPmax,
  svgDiodeAndRipple,
  svgBjtDiagrams,
  svgTransientAndMos,
} from './svg_diagrams.mjs';

import {
  svgFoundMillmanAndTransform,
  svgFoundSuperposition,
  svgFoundTransient2x2,
  svgFoundDiodeRectifier,
  svgFoundPiFilter,
  svgFoundBjtConfigs,
  svgFoundMosfetSymbols,
  svgFoundSeriesSafetyAndBulb,
} from './svg_foundations.mjs';

import {
  svg1229ComplexMap,
  svg1229PhasorFlow,
  svg1229RlcTugOfWar,
} from './svg_1229.mjs';

const ROOT = path.resolve('C:/Users/Gigi/.gemini/antigravity/scratch/tongce-ee-study');
const PRINT_DIR = path.join(ROOT, 'print');
fs.mkdirSync(PRINT_DIR, { recursive: true });

/* =========================================================
   預留擴充區：日後可直接插入 12/8 基電 1 & 2！
   ========================================================= */

/**
 * 封面閱讀清單擴充項目（格式同 READING_LIST_ITEMS）
 * 範例：
 * { order: '補齊 9', priority: false, date: '12月8日', subj: '基本電學 · 第 1 堂', topic: '...', duration: '80分' }
 */
export const EXTRA_READING_LIST_ITEMS = [
  {
    order: '★ 最新 1',
    priority: true,
    date: '12月29日',
    subj: '基本電學 · 第 1 堂',
    topic: '🔥 最新正課：複數 $j$ ／直角式 ⇄ 極式／3-4-5 神奇三角形／相量加減（零數學基礎版）',
    duration: '78分',
  },
  {
    order: '★ 最新 2',
    priority: true,
    date: '12月29日',
    subj: '基本電學 · 第 2 堂',
    topic: '🔥 最新正課：R/L/C 交流阻抗（$+jX_L$ vs $-jX_C$）＆ RLC 串聯拔河超前落後',
    duration: '77分',
  },
  {
    order: '補齊 10',
    priority: false,
    date: '12月8日',
    subj: '基本電學 · 第 1 堂',
    topic: '第 7 章正課：直流暫態（電容／電感瞬間短路開路＋儲能公式＋時間常數）',
    duration: '86分',
  },
  {
    order: '補齊 11',
    priority: false,
    date: '12月8日',
    subj: '基本電學 · 第 2 堂',
    topic: '暫態指數式 $1\\tau$ 放電／RL 充電／理想 A 類隱藏條件／雙 MOSFET 串聯／超節點 vs 戴維寧',
    duration: '79分',
  },
];

export const EXTRA_BASIC_SECTIONS = [
  {
    pageClass: 'sec-basic-1229',
    dateLabel: '12月29日',
    subjectLabel: '基本電學 · 第 1 ＆ 2 堂',
    chapterTitle: '🔥 最新正課：複數相量（零數學基礎地圖法）＆ RLC 交流阻抗拔河',
    summary: '完全依照老師 12/29 黑板寫法整理！把 $j$ 當成地圖方向、只背 3-4-5 與 1-1-$\\sqrt{2}$ 兩組三角形，4 步驟打通交流相加減與 RLC 串聯超前／落後判斷！',
    takeaways: [
      '**把 $j$ 當轉彎方向**：沒 $j$＝往右（$0^\\circ$）、$+j$＝往上（$+90^\\circ$）、$-j$＝往下（$-90^\\circ$）；**直角式專做加減、極式專做乘除（大小乘除、角度加減）**！',
      '**統測只考兩組神奇三角形**：`3–4–5`（短邊 3 對 **`37°`**、長邊 4 對 **`53°`**）；`1–1–√2`（兩股一樣長必為 **`45°`**）。',
      '**一般式 ↔ 相量式進出門票**：瞬間式進相量**先除以 $\\sqrt{2}$**（變有效值），算完要回寫一般式再**乘回 $\\sqrt{2}$**！',
      '**R/L/C 交流阻抗**：$R\\angle 0^\\circ$；電感抗 **$+jX_L = +j2\\pi f L$**（$+90^\\circ$）；電容抗 **$-jX_C = -j\\frac{1}{2\\pi f C}$**（$-90^\\circ$）。',
      '**RLC 串聯拔河（以電壓 $V$ 為基準）**：$X_L > X_C$（電感贏）→ **落後電路（$I$ 落後 $V$）**；$X_C > X_L$（電容贏）→ **超前電路（$I$ 超前 $V$）**；$X_L = X_C$ → 純電阻同相！',
    ],
    concepts: [
      {
        title: '複數「地圖走步數」vs「直接斜飛」＆ 兩大神奇三角形（零數學基礎版）',
        timestamp: '12/29 基電1 · 00:14:02 ～ 00:57:40',
        intuition: '不要害怕 $\\sqrt{-1}$！直角式 $3+j4$ 只是「往右走 3 步、往上走 4 步」，極式 $5\\angle 53^\\circ$ 只是「仰角 $53^\\circ$ 直接斜飛 5 步」——到達同一點！',
        details: [
          '**分工鐵律**：加減用**直角式**（實部加實部、虛部加虛部）；乘除用**極式**（長度直接相乘除、角度直接相加減！）。',
          '**怎麼秒判 $37^\\circ$ 還是 $53^\\circ$？** 看往上的高度（虛部）是長邊 4 還是短邊 3：高是長邊 4 對大角 $53^\\circ$（如 $3+j4=5\\angle 53^\\circ$）；高是短邊 3 對小角 $37^\\circ$（如 $4+j3=5\\angle 37^\\circ$）。',
          '**課堂例題（$v_1 + v_2$）**：$100\\sqrt{2}\\sin(377t+37^\\circ) + 100\\sqrt{2}\\sin(377t+53^\\circ)$ → 除 $\\sqrt{2}$ 得 $100\\angle 37^\\circ + 100\\angle 53^\\circ$ → 拆直角 $(80+j60)+(60+j80) = 140+j140 = 140\\sqrt{2}\\angle 45^\\circ$ → 乘回 $\\sqrt{2}$ 得 **$280\\sin(377t+45^\\circ)\\text{ V}$**！',
          '**課堂練習（$i_1 - i_2$）**：$4\\angle 0^\\circ - 3\\angle 90^\\circ = 4 - j3 = 5\\angle -37^\\circ \\Rightarrow 5\\sin(\\omega t - 37^\\circ)\\text{ A}$！',
        ],
        formulas: [
          { label: '三大黃金組合（直接背！）', latex: '3+j4 = 5\\angle 53^\\circ \\quad|\\quad 4+j3 = 5\\angle 37^\\circ \\quad|\\quad 1+j1 = \\sqrt{2}\\angle 45^\\circ' },
          { label: '極式乘除秒殺公式', latex: '(r_1\\angle\\theta_1)(r_2\\angle\\theta_2) = (r_1 r_2)\\angle(\\theta_1+\\theta_2) \\quad,\\quad \\frac{r_1\\angle\\theta_1}{r_2\\angle\\theta_2} = \\frac{r_1}{r_2}\\angle(\\theta_1-\\theta_2)' },
        ],
        svg: svg1229ComplexMap + '<div style="height:6px;"></div>' + svg1229PhasorFlow,
        teacherTip: '老師現場故意寫錯考大家：極式算完 $140\\sqrt{2}\\angle 45^\\circ$ 是「有效值」，要回寫「一般式（瞬間式）」時務必乘回 $\\sqrt{2}$ 變 $280$！',
      },
      {
        title: 'R、L、C 交流阻抗 ＆ RLC 串聯拔河（超前／落後 ＋ 頻率倍增暗黑陷阱）',
        timestamp: '12/29 基電2 · 00:15:46 ～ 01:14:12',
        intuition: '把 $+jX_L$ 想成往上拉的氣球、$-jX_C$ 想成往下墜的鉛球，兩者先拔河相減，誰贏就決定整個電路是電感性（落後）還是電容性（超前）！',
        details: [
          '**為什麼 $Z$ 往上（$+\\theta$），電流 $I$ 反而變負角（落後 $V$）？** 由歐姆定律 $\\bar{I} = \\frac{V\\angle 0^\\circ}{Z\\angle +\\theta} = \\frac{V}{Z}\\angle (0^\\circ - \\theta) = \\frac{V}{Z}\\angle -\\theta$！極式相除角度相減，正角一除就變負角！',
          '**三種拔河結果（老師黑板結論）**：① $X_L > X_C \\Rightarrow \\bar{Z}=|Z|\\angle +\\theta$（電感性、**$I$ 落後 $V$**、落後電路）；② $X_L < X_C \\Rightarrow \\bar{Z}=|Z|\\angle -\\theta$（電容性、**$I$ 超前 $V$**、超前電路）；③ $X_L = X_C \\Rightarrow Z_T = R$（純電阻、同相）。',
          '**老師警告暗黑陷阱（00:28:43）**：只有明確告知「單純 $R$ 串 $L$」才能在頻率加倍時直接把 $+j4$ 乘 2 變 $+j8$；若只給未知網路等效 $Z=3+j4$，它可能是 $X_L - X_C$ 抵消後的淨值，絕不能直接乘 2！',
        ],
        formulas: [
          { label: '感抗／容抗與 RLC 串聯總阻抗', latex: 'X_L = 2\\pi f L\\;(+jX_L) \\quad,\\quad X_C = \\frac{1}{2\\pi f C}\\;(-jX_C) \\quad,\\quad \\bar{Z} = R + j(X_L - X_C)' },
        ],
        svg: svg1229RlcTugOfWar,
        teacherTip: '記號口訣：電感 L 往上豎 → `+j`（落後電路）；電容 C 往下彎 → `-j`（超前電路）！',
      },
    ],
    notesLines: 4,
  },
  {
    pageClass: 'sec-basic-extra',
    dateLabel: '12月8日',
    subjectLabel: '基本電學 · 第 1 ＆ 2 堂',
    chapterTitle: '第 7 章正課：直流暫態（瞬間 $t=0^+$ vs 穩態 $t=\\infty$）＆ 綜合高難題',
    summary: '完整收錄 12/8 兩堂基本電學：電容／電感充電瞬間與穩態口訣、儲能公式、RC/RL 時間常數與 $1\\tau$ 指數充放電、開路不等於 0V 觀念破解，以及同場加映的理想 A 類與雙增強型 MOSFET 汲極回授串聯！',
    takeaways: [
      '**電容 $C$（充電）**：$t=0^+$ 瞬間沒電位差 → **短路（畫黑線）**；$t=\\infty$ 充飽穩態 → **開路（打叉）**。',
      '**電感 $L$（充電）**：$t=0^+$ 瞬間冷次定律反抗 → **開路（$I_L=0, V_L=V_{TH}$）**；$t=\\infty$ 穩態 → **短路（$V_L=0$）**。',
      '**切換不突變鐵律**：開關動作前後 **$i_L(0^-)=i_L(0^+)$**、**$v_C(0^-)=v_C(0^+)$** 不可突變；電感斷開分流務必看清正負極性！',
      '**儲能與時間常數**：$W_C=\\frac{1}{2}CV^2$、$W_L=\\frac{1}{2}LI^2$；$\\tau_{RC}=R_{TH}C$、$\\tau_{RL}=L/R_{TH}$；$1\\tau$ 充電達 $63.2\\%$、放電剩 $36.8\\%$。',
      '**同場高難題口訣**：理想 A 類必藏 **$V_{CEQ}=\\frac{1}{2}V_{CC}$**；雙 E-MOSFET 汲極回授串聯抓 **$V_{GS}=V_{DS}$** 與 **$I_{D1}=I_{D2}$** 兩邊開根號 10 秒解出！',
    ],
    concepts: [
      {
        title: '電容／電感直流暫態對照 ＆ $1\\tau$ 指數充放電曲線',
        timestamp: '12/8 基電1 00:28:48 ＆ 基電2 00:13:33',
        intuition: '老師超好記比喻：電感像傲嬌對象，剛接觸（$t=0^+$）依冷次定律全力排斥（開路 $I=0$），久了（$t=\\infty$）沒防備心讓你直通（短路 $V=0$）；電容剛好相反！',
        details: [
          '**破解大陷阱（12/8 基電1 01:03:17）**：「開路 $\\neq 0\\text{V}$」！開路是沒有電流，但兩端有電位差（去追開路兩端接在哪顆電阻上）；短路才是電位差為 0！',
          '**統測新題（電感斷開負電壓，基電1 00:07:38）**：穩態先用老師密爾門算出 $V_{TH}=9\\text{V}, I_L=6\\text{A}$；斷開瞬間帶 $6\\text{A}$ 進並聯支路，分流進 $9\\Omega$ 得 $2\\text{A}$，因由下往上流（下正上負）故 $V_{9\\Omega} = -18\\text{V}$！',
          '**萬用暫態指數公式（基電2 00:55:02）**：$y(t) = y(\\infty) - [y(\\infty) - y(0^+)]e^{-t/\\tau}$；例：RL 充電 $V_{TH}=16\\text{V}, R_{TH}=2\\Omega, \\tau=2.5\\text{ms} \\Rightarrow i_L(t) = 8(1 - e^{-400t})\\text{ A}$。',
          '**RC 放電 $1\\tau$ 設計（基電2 00:13:33）**：$C=2000\\,\\mu\\text{F}$ 要在 $1$ 秒內降到 $40\\%$ 以下 → 因 $1\\tau$ 剩 $36.8\\% < 40\\%$，故需 $\\tau = RC \\le 1\\text{s} \\Rightarrow R \\le 500\\Omega$！',
        ],
        formulas: [
          { label: '儲能雙公式（焦耳 J）', latex: 'W_C = \\frac{1}{2}CV^2 \\quad , \\quad W_L = \\frac{1}{2}LI^2' },
          { label: '萬用暫態指數方程式', latex: 'y(t) = y(\\infty) - \\big[y(\\infty) - y(0^+)\\big]e^{-t/\\tau}', note: '充電 $1\\tau$ 達 $63.2\\%$；放電 $1\\tau$ 剩 $36.8\\%$；$5\\tau$ 視同穩態。' },
        ],
        svg: svgTransientAndMos,
        teacherTip: '只要看到電路同時有電感又有電容，統測一定只問「$t=0^+$ 瞬間」或「$t=\\infty$ 穩態」，直接畫黑線（短路）與打叉（開路）即可口算秒殺！',
      },
      {
        title: '12/8 基電 2 穿插高難題：理想 A 類放大器 ＆ 雙 E-MOSFET 串聯 ＆ 戴維寧破超節點',
        timestamp: '12/8 基電2 00:35:32 ～ 01:17:09',
        intuition: '這三題都是模擬考最容易全軍覆沒的鑑別題：只要記住各自唯一的一句「破題鑰匙」，難題立刻變送分題！',
        details: [
          '**理想 A 類放大器隱藏條件（00:35:32）**：題目寫「理想 A 類」就等於偷偷告訴你 **$V_{CEQ} = \\frac{1}{2}V_{CC}$**！以 $V_{CC}=9\\text{V}$ 為例：$V_{CEQ}=4.5\\text{V} \\Rightarrow I_C=7.5\\text{mA} \\Rightarrow r_e=\\frac{25\\text{m}}{7.5\\text{m}}=\\frac{10}{3}\\Omega \\Rightarrow r_\\pi=1\\text{k}\\Omega \\Rightarrow A_v=-90 \\Rightarrow V_o=0.9\\text{V} \\Rightarrow P_o=1.35\\text{mW}$。',
          '**雙 E-MOSFET 汲極回授串聯（00:43:23）**：(1) $I_G=0 \\Rightarrow V_{GS}=V_{DS}$；(2) $I_{D1}=I_{D2}$ 且 $V_{GS1}+V_{GS2}=12\\text{V}$。兩邊同除後**直接開根號**得 $V_{GS1}-1 = 2(V_{GS2}-2)$，10 秒解出 $V_{GS2}=5\\text{V}, V_{GS1}=7\\text{V}, I_D=72\\text{mA}$！',
          '**超節點複雜網路速殺（01:14:19）**：遇到橫跨電壓源的複雜網路，與其硬列三元節點聯立方程式，直接把所求電阻拔掉做戴維寧（$R_{TH}=(3//9)+(9//27)=9\\Omega$，$I=30/(6+9)=2\\text{A}$）快五倍！',
        ],
        formulas: [
          { label: '雙 E-MOSFET 串聯聯立式', latex: 'k_1(V_{GS1}-V_{T1})^2 = k_2(V_{GS2}-V_{T2})^2 \\quad \\& \\quad V_{GS1}+V_{GS2}=V_{DD}' },
        ],
        teacherTip: '雙 MOSFET 串聯切記「兩邊同時開根號」變成一次方程式，絕對不要傻傻展開成一元二次！',
      },
    ],
    notesLines: 4,
  },
];

/* =========================================================
   工具函式：KaTeX 數學排版 ＆ 安全 HTML 渲染
   ========================================================= */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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

function notesBox(title = '📝 手寫筆記 / 驗算空白區', lines = 3) {
  const rows = Array.from({ length: lines }, () => '<div class="note-line"></div>').join('');
  return `
    <div class="notes-box">
      <div class="notes-head">${escapeHtml(title)}</div>
      <div class="notes-lines">${rows}</div>
    </div>
  `;
}

function renderDiagram(svgMarkup, caption) {
  return `
    <figure class="diagram-box">
      ${svgMarkup}
      ${caption ? `<figcaption class="diagram-cap">${renderMathText(caption)}</figcaption>` : ''}
    </figure>
  `;
}

function renderFormulas(formulas) {
  if (!formulas || formulas.length === 0) return '';
  return `
    <div class="formula-row">
      ${formulas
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
    </div>
  `;
}

function renderConcept(c, idx) {
  return `
    <div class="concept-block">
      <div class="concept-title-row">
        <span class="step-num">觀念 ${idx + 1}</span>
        <h3>${renderMathText(c.title)}</h3>
        ${c.timestamp ? `<span class="ts-tag">${escapeHtml(c.timestamp)}</span>` : ''}
      </div>
      ${c.intuition ? `<div class="intuition-strip"><strong>白話直覺：</strong>${renderMathText(c.intuition)}</div>` : ''}
      ${
        c.details && c.details.length > 0
          ? `<ul class="bullet-list">${c.details.map((d) => `<li>${renderMathText(d)}</li>`).join('')}</ul>`
          : ''
      }
      ${renderFormulas(c.formulas)}
      ${c.svg ? renderDiagram(c.svg, c.svgCaption) : ''}
      ${c.tableHtml ? renderInlineMathInHtml(c.tableHtml) : ''}
      ${c.teacherTip ? `<div class="tip-strip"><strong>老師口訣／避坑提醒：</strong>${renderMathText(c.teacherTip)}</div>` : ''}
    </div>
  `;
}

function renderExample(ex, idx) {
  return `
    <div class="example-block">
      <div class="example-head">
        <span class="diff-tag">${escapeHtml(ex.difficulty || '統測必考')}</span>
        <strong>例題 ${idx + 1}：${renderMathText(ex.title)}</strong>
        <span class="ts-tag">${escapeHtml(ex.dateTag)} ｜ 影片 ${escapeHtml(ex.timestamp)}</span>
      </div>
      <p class="ex-problem"><strong>【題目】</strong>${renderMathText(ex.problem)}</p>
      ${
        ex.given && ex.given.length > 0
          ? `<div class="given-row"><strong>已知：</strong>${ex.given
              .map((g) => `<span class="given-chip">${renderMathText(g)}</span>`)
              .join(' ')}</div>`
          : ''
      }
      ${ex.svg ? renderDiagram(ex.svg, ex.svgCaption) : ''}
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
        <strong>最終答案：</strong>${renderMathText(ex.finalAnswer)}
        ${ex.shortcut ? `<div class="ex-shortcut"><strong>速解／檢查心法：</strong>${renderMathText(ex.shortcut)}</div>` : ''}
      </div>
      ${ex.notesLines ? notesBox('📝 本題驗算 / 訂正手寫區', ex.notesLines) : ''}
    </div>
  `;
}

function renderQuizBlock(title, items) {
  if (!items || items.length === 0) return '';
  return `
    <div class="quiz-section">
      <div class="section-heading">${escapeHtml(title)}</div>
      <div class="quiz-list">
        ${items
          .map(
            (q, i) => `
          <div class="quiz-item">
            <div class="q-stem"><strong>( &nbsp;&nbsp;&nbsp; ) ${i + 1}.</strong> ${renderMathText(q.question)} ${q.source ? `<span class="q-src">[${escapeHtml(q.source)}]</span>` : ''}</div>
            <div class="q-opts">
              ${q.options.map((opt, oi) => `<span>(${String.fromCharCode(65 + oi)}) ${renderMathText(opt)}</span>`).join('')}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="answer-key">
        <strong>🔑 獨立解答與解析欄（做完再對答案！）：</strong>
        ${items
          .map(
            (q, i) =>
              `<div class="ak-row"><strong>${i + 1}. (${String.fromCharCode(65 + q.answerIndex)})</strong> ${renderMathText(q.explanation)}</div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderUnitHeader(dateLabel, subjectLabel, chapterTitle, summary, takeaways, extraTag = '') {
  return `
    <header class="unit-banner">
      <div class="banner-meta">
        <span class="pill-solid">${escapeHtml(dateLabel)}</span>
        <span class="pill-outline">${escapeHtml(subjectLabel)}</span>
        ${extraTag ? `<span class="pill-outline">${escapeHtml(extraTag)}</span>` : ''}
      </div>
      <h2>${renderMathText(chapterTitle)}</h2>
      ${summary ? `<p class="banner-summary">${renderMathText(summary)}</p>` : ''}
    </header>
    ${
      takeaways && takeaways.length > 0
        ? `
      <div class="takeaway-box">
        <div class="takeaway-head">📌 本單元必帶走的核心結論（讀懂就打勾）</div>
        <ul class="check-list">
          ${takeaways.map((t) => `<li><span class="chk">☐</span><span>${renderMathText(t)}</span></li>`).join('')}
        </ul>
      </div>
    `
        : ''
    }
  `;
}

function renderPartDivider(partNum, partTitle, partDesc, scopeTags) {
  return `
    <div class="part-divider">
      <div class="part-kicker">${escapeHtml(partNum)}</div>
      <h1 class="part-title">${escapeHtml(partTitle)}</h1>
      <p class="part-desc">${renderMathText(partDesc)}</p>
      <div class="part-tags">
        ${scopeTags.map((t) => `<span class="part-tag">${escapeHtml(t)}</span>`).join('')}
      </div>
    </div>
  `;
}

/* =========================================================
   封面資料：優先閱讀清單（已預留 EXTRA_READING_LIST_ITEMS）
   ========================================================= */

const READING_LIST_ITEMS = [
  { order: '★ 優先 1', priority: true, date: '12月23日', subj: '電子學 · 第 2 堂', topic: '最新正課：CMOS 數位邏輯閘設計（反相器／NOR／NAND／複合電路秒殺）', duration: '72分' },
  { order: '★ 優先 2', priority: true, date: '12月23日', subj: '電子學 · 第 1 堂', topic: '最新電子學模擬考 26~45 題精解（漣波／橋式檢測／稽納極值／分壓偏壓）', duration: '76分' },
  { order: '★ 優先 3', priority: true, date: '12月22日', subj: '基本電學 · 第 2 堂', topic: '最新基電模擬考五大技法（最大功率／環遊世界／彩虹筆／迴路矩陣／電錶擴充）', duration: '79分' },
  { order: '★ 優先 4', priority: true, date: '12月21日', subj: '基本電學 · 第 2 堂', topic: '第 8 章正課：交流波形平均值 $V_{av}$ 與有效值 $V_{rms}$ 全攻略', duration: '85分' },
  { order: '補齊 5', priority: false, date: '12月21日', subj: '基本電學 · 第 1 堂', topic: '重疊功率陷阱／不平衡電橋雙戴維寧拆解／示波器判讀／電感暫態（補 12/1）', duration: '85分' },
  { order: '補齊 6', priority: false, date: '12月16日', subj: '電子學 · 第 1 堂', topic: '電子學模擬考總檢討（二極體溫度與 PIV／BJT 三括號與 dB／MOSFET）', duration: '89分' },
  { order: '補齊 7', priority: false, date: '12月16日', subj: '電子學 · 第 2 堂', topic: '達靈頓阻抗／耦合高低頻響應／D-MOSFET／含內阻二極體＆全波漣波壓', duration: '63分' },
  { order: '速覽 8', priority: false, date: '12月22日', subj: '基本電學 · 第 1 堂', topic: '考前叮嚀與 80 分鐘測驗（無新進度，已濃縮於下方「考場作答黃金提醒」）', duration: '13分' },
  ...EXTRA_READING_LIST_ITEMS,
];

/* =========================================================
   封面頁（Page 1）
   ========================================================= */

const coverHtml = `
<section class="cover-page">
  <div class="doc-header">
    <div class="doc-kicker">統測專一（基本電學 ＆ 電子學）｜ 黑白影印圖解專攻版</div>
    <h1>補課精華總整理 ＆ 模擬考詳解講義（A4 列印版）</h1>
    <p class="doc-subtitle">三大分區編排：〔一〕基本電學正課與核心技法 → 〔二〕電子學正課與核心觀念 → 〔三〕模擬考題完整詳解專區（含 13 張手繪級向量電路與波形圖）</p>
  </div>

  <div class="toc-box">
    <h2>📋 補課優先閱讀清單（影印後照順序打勾讀完！）</h2>
    <table class="clean-table">
      <thead>
        <tr>
          <th style="width:26px;text-align:center;">讀</th>
          <th style="width:66px;">順序</th>
          <th style="width:66px;">日期</th>
          <th style="width:94px;">科目 / 堂次</th>
          <th>核心單元與重點內容</th>
          <th style="width:46px;text-align:right;">片長</th>
        </tr>
      </thead>
      <tbody>
        ${READING_LIST_ITEMS.map(
          (item) => `
          <tr class="${item.priority ? 'row-priority' : ''}">
            <td style="text-align:center;font-weight:700;">☐</td>
            <td><strong>${escapeHtml(item.order)}</strong></td>
            <td>${escapeHtml(item.date)}</td>
            <td>${escapeHtml(item.subj)}</td>
            <td>${renderMathText(item.topic)}</td>
            <td style="text-align:right;">${escapeHtml(item.duration)}</td>
          </tr>
        `
        ).join('')}
      </tbody>
    </table>
  </div>

  <div class="golden-strip">
    <div class="golden-title">⚡ 考場作答黃金提醒（濃縮 12/22 基電第 1 堂 13 分鐘重點，省下看影片時間！）</div>
    <ul class="golden-list">
      <li><strong>以週排進度不拖延：</strong>按章節目錄把「每天／每週要讀完哪幾節」具體切小，避免範圍太大而拖延。</li>
      <li><strong>算式一律寫整齊在空白紙上：</strong>千萬別只用心算或亂塗，寫下完整步驟才能立刻抓出是觀念錯還是計算粗心。</li>
      <li><strong>遇到怪題果斷先跳過：</strong>考場卡關別硬撐耗時間，先把會寫的基本題分數穩穩入袋再回頭處理。</li>
    </ul>
  </div>

  <div class="cheat-grid">
    <div class="cheat-card">
      <h3>① 第 8 章交流電：老大／老二／老三速背表</h3>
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
      <h3>② 基本電學核心必殺公式（含老師密爾門寫法）</h3>
      <ul class="compact-list">
        <li><strong>密爾門定理（老師專屬寫法）</strong>：<br/>$V_x = \\left(\\sum I_{\\text{支路}}\\right) \\times (R_1 // R_2 // \\cdots) = \\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + I_3\\right) \\times (R_1 // R_2 // \\cdots)$</li>
        <li><strong>重疊定理總功率</strong>：絕不可直接相加！$P = (\\sqrt{P_1} \\pm \\sqrt{P_2})^2$。</li>
        <li><strong>最大功率轉移</strong>：$R_L = R_{TH} \\Rightarrow P_{\\max} = \\frac{(V_{TH}/2)^2}{R_L} = \\frac{V_{TH}^2}{4 R_{TH}}$。</li>
        <li><strong>達松發電壓擴充</strong>：$r_m = \\frac{V_m}{I_m}$；串聯多段 $R_k = \\frac{V_k - V_{k-1}}{I_m}$。</li>
      </ul>
    </div>

    <div class="cheat-card">
      <h3>③ 最新正課必背：CMOS 數位邏輯秒殺口訣</h3>
      <ul class="compact-list">
        <li><strong>迪摩根定理</strong>：長 bar 拆短 bar，乘加互換（$\\overline{A\\cdot B}=\\overline{A}+\\overline{B}$）。</li>
        <li><strong>CMOS NOT</strong>：上 PMOS、下 NMOS；輸入 1 輸出 0、輸入 0 輸出 1。</li>
        <li><strong>CMOS NOR</strong>：<strong>上串下並</strong>（下方 NMOS 並聯 → $\\overline{A+B}$）。</li>
        <li><strong>CMOS NAND</strong>：<strong>上並下串</strong>（下方 NMOS 串聯 → $\\overline{A\\cdot B}$）。</li>
        <li><strong>複合電路秒殺</strong>：水平切開只看下方 NMOS（串＝乘、並＝加），每級加一條反相 bar！</li>
      </ul>
    </div>

    <div class="cheat-card">
      <h3>④ 電子學高頻必背公式 ＆ 避坑鐵律</h3>
      <ul class="compact-list">
        <li><strong>三括號法</strong>：$A_v = (\\pm) \\times (\\beta / \\alpha / 1+\\beta) \\times \\frac{R_{o(\\text{total})}}{R_{i(\\text{total})}}$；分貝 $20\\log|A_v|$、$10\\log A_P$。</li>
        <li><strong>BJT 飽和檢查</strong>：算完 $\\beta I_B$ 必與 $I_{C(sat)} = \\frac{V_{CC}-0.2}{R_C}$ 比大小！</li>
        <li><strong>稽納最熱條件</strong>：求 $P_{Z(\\max)}$ 取「$V_S$ 最大、$R_L$ 最大（雙大）」。</li>
        <li><strong>全波電容濾波</strong>：$V_{r(p-p)} = \\frac{V_m}{2 f R_L C}$；電容加大→漣波↓、導通角↓、峰值電流↑。</li>
        <li><strong>指針歐姆檔</strong>：<strong>紅棒負、黑棒正</strong>（測橋式整流封裝必用）。</li>
      </ul>
    </div>
  </div>
</section>
`;

/* =========================================================
   第一區：基本電學正課 ＆ 核心解題技法
   ========================================================= */

const part1AcConcepts = [
  {
    title: '平均值 $V_{av}$：面積除以總週期（正負互相抵消！）',
    timestamp: '12/21 基電2 · 00:00:33',
    intuition: '平均值就是「把波形面積全部壓平，均勻鋪在整個週期 $T$ 上的高度」。橫軸以下（負電壓）代表挖坑，會把上面的土填掉！',
    details: [
      '梯形波面積：$\\frac{(\\text{上底} + \\text{下底}) \\times \\text{高}}{2}$，最後務必除以**完整週期 $T$**（包含 $0\\text{V}$ 空白段！）。',
      '對稱正弦波全週期正負面積完全抵消 $= 0$，因此用三用電錶「直流檔」量 $110\\text{V}$ 插座會顯示 $0\\text{V}$（千萬別以為沒電去摸！）。',
      '考試所稱的正弦波與三角波平均值，皆指**半波（或全波整流後）平均值**：正弦波 $\\frac{2}{\\pi}V_m \\approx 0.636V_m$，三角波 $\\frac{1}{2}V_m = 0.5V_m$。',
    ],
    formulas: [
      { latex: 'V_{av} = \\frac{\\sum \\text{正面積} - \\sum \\text{負面積}}{T}', label: '萬用平均值公式' },
      { latex: 'V_{av(\\text{正弦半波})} = \\frac{2}{\\pi}V_m \\approx 0.636 V_m', label: '正弦波平均值（必背）' },
    ],
  },
  {
    title: '有效值 $V_{rms}$：煮開水等熱效應與「老大／老二／老三」口訣',
    timestamp: '12/21 基電2 · 00:29:37',
    intuition: '把交流電拿去煮開水，看它 5 分鐘產生的熱量跟「幾伏特的直流電」一模一樣，那個等效直流電就是有效值（RMS＝均方根：先平方 → 再平均 → 最後開根號）！',
    details: [
      '永遠滿足大小關係：**老大（最大值 $V_m$）$\\ge$ 老二（有效值 $V_{rms}$）$\\ge$ 老三（半波平均值 $V_{av}$）**。',
      '**方波**：$V_{rms} = V_m / 1 = V_m$，$V_{av} = V_m$。',
      '**正弦波**：$V_{rms} = V_m / \\sqrt{2} \\approx 0.707 V_m$，$V_{av} = \\frac{2}{\\pi}V_m \\approx 0.636 V_m$。',
      '**三角波／鋸齒波**：$V_{rms} = V_m / \\sqrt{3} \\approx 0.577 V_m$，$V_{av} = 0.5 V_m$。',
    ],
    formulas: [
      { latex: '\\text{方波 } \\div 1 \\quad | \\quad \\text{正弦波 } \\div \\sqrt{2} \\quad | \\quad \\text{三角波 } \\div \\sqrt{3}', label: '由最大值求有效值「除 1、根號 2、根號 3」口訣' },
    ],
    svg: svgAcWaveforms,
    svgCaption: '圖 1-1：第 8 章三大實戰波形圖（①梯形波平均值 ②正負方波面積抵消 ③分段組合波有效值）',
  },
  {
    title: '分段組合波 ＆ 混合訊號（直流＋多諧波）有效值大招',
    timestamp: '12/21 基電2 · 00:49:56',
    intuition: '不管波形是「時間分段拼起來」還是「直流＋不同頻率正弦波重疊起來」，核心都只有同一招：個別有效值平方做平均，再整體開根號！',
    details: [
      '**分段組合波**：$V_{rms} = \\sqrt{\\frac{V_{rms1}^2 t_1 + V_{rms2}^2 t_2 + V_{rms3}^2 t_3}{T}}$（注意：負電壓平方後變正，**絕對不能減掉**！）。',
      '**重疊混合波** $v(t) = V_0 + V_{m1}\\sin(\\omega t + \\theta_1) + V_{m2}\\cos(2\\omega t + \\theta_2)$：平均值直接看**直流項 $V_0$**；有效值為直流項平方加上各交流項 $(V_{mi}/\\sqrt{2})^2$ 後開根號。',
      '式子寫 $\\sin$ 或 $\\cos$、相位角加幾度或減幾度，對有效值都**完全不影響**！',
    ],
    formulas: [
      { latex: 'V_{rms(\\text{混合})} = \\sqrt{V_0^2 + \\left(\\frac{V_{m1}}{\\sqrt{2}}\\right)^2 + \\left(\\frac{V_{m2}}{\\sqrt{2}}\\right)^2 + \\cdots}', label: '直流＋多諧波混合訊號有效值公式' },
      { latex: 'V_{rms(\\text{分段})} = \\sqrt{\\frac{\\sum (V_{rms,i}^2 \\cdot t_i)}{T}}', label: '分段組合波形萬用公式' },
    ],
    teacherTip: '看到不同頻率的諧波混合式求平均值 → 全部正弦項全週期平均為 0，直接寫常數項 $V_0$ 一秒拿分！',
  },
];

const part1Basic1Concepts = [
  {
    title: '重疊定理的「功率不可相加」鐵律 ＆ 去電源規則',
    timestamp: '12/21 基電1 · 00:18:52',
    intuition: '功率與電壓／電流成「平方」關係，$(a+b)^2 = a^2 + 2ab + b^2$，少算中間交叉項 $2ab$ 就會掉進陷阱！',
    details: [
      '去電源規則：獨立電壓源改為**短路（$0\\text{V}$）**，獨立電流源改為**開路（$0\\text{A}$）**。',
      '重疊定理只適用線性量（電壓 $V$、電流 $I$），**功率 $P$ 絕不可直接相加**！',
      '速解公式：由 $P \\propto V^2$ 反推電壓比，同方向取加號、反方向取減號，先開根號加減再平方。',
    ],
    formulas: [
      { latex: 'P_{\\text{total}} = \\left(\\sqrt{P_1} \\pm \\sqrt{P_2}\\right)^2', label: '重疊定理總功率速解公式', note: '例：$P_1=4\\text{W}, P_2=16\\text{W}$ 同向時，$(\\sqrt{4}+\\sqrt{16})^2 = 36\\text{W}$（絕非 $20\\text{W}$！）。' },
    ],
    svg: svgFoundSuperposition,
    svgCaption: '零基礎圖解：獨立電壓源改短路、獨立電流源改開路，以及為何功率不能直接相加',
    teacherTip: '選項一定會放 $4+16=20\\text{W}$ 釣魚！牢記口訣：「開根號 → 同向加、反向減 → 再平方」。',
  },
  {
    title: '示波器（Oscilloscope）10×8 網格判讀與檔位選擇',
    timestamp: '12/21 基電1 · 01:04:23',
    intuition: '示波器螢幕是一張水平 10 格、垂直 8 格（上下各 4 格）的方格紙：目標是選到「波形盡量滿版、又不會爆框截頂」的檔位！',
    details: [
      '水平軸（`Time/DIV`）管週期 $T = 1/f$：$60\\text{Hz} \\Rightarrow T \\approx 16.67\\text{ms}$，選 `5ms/DIV` 一個週期占 $3.33$ 格最清晰。',
      '垂直軸（`Volts/DIV`）管振幅 $V_m$：正半週只有 4 格，滿版上限 $= 4 \\times (\\text{Volts/DIV})$。',
      '交流 $110\\text{V}_{rms}$ 經 $11:1$ 變壓器降為 $10\\text{V}_{rms}$，峰值 $V_m = 10\\sqrt{2} \\approx 14.14\\text{V}$ → 選 `5V/DIV`（上限 $20\\text{V}$，占 $2.83$ 格最剛好！）。',
    ],
    svg: svgScopeGrid,
    svgCaption: '圖 1-2：示波器 10×8 網格與水平／垂直檔位選擇黃金法則',
  },
  {
    title: '電場強度平方反比 ＆ 電感直流暫態雙鐵律',
    timestamp: '12/21 基電1 · 00:37:46 / 01:20:40',
    intuition: '直流穩態時頻率為 0，電感沒感抗就像一根導線（短路）；但開關切換瞬間，電感最討厭電流突然改變，會死守原本的電流值！',
    details: [
      '**點電荷電場強度**：$E = \\frac{kQ}{d^2}$ 與距離平方成反比（距離從 $2\\text{m} \\to 3\\text{m}$，$E$ 變為原本的 $(2/3)^2 = 4/9$ 倍）。',
      '**電感直流穩態（接通很久）**：電感視為**短路**（$V_L = 0$，與電感並聯的電阻會被短路、電流為 0）。',
      '**電感開關切換瞬間**：電感電流**不可突變**，$i_L(0^+) = i_L(0^-)$。',
    ],
    svg: svgFoundTransient2x2,
    svgCaption: '零基礎 2×2 圖解：電容 C 與電感 L 在瞬間 t=0⁺ 與穩態 t=∞ 的短路／開路畫法',
  },
];

const part1Basic2Concepts = [
  {
    title: '密爾門定理（老師專屬寫法）＆ 最大功率轉移 SOP',
    timestamp: '12/22 基電2 · 00:17:29',
    intuition: '老師特別交代：密爾門不要寫成又醜又容易算錯的「繁分數（分數上面疊分數）」！一律寫成「各支路電流和 × 各支路電阻並聯」，清爽又秒殺！',
    details: [
      '**老師專屬密爾門寫法**：先算每條支路貢獻的電流（電壓源支路寫 $V_k/R_k$、電流源支路直接寫 $\\pm I_k$），全部加總後，再乘上「所有支路電阻的並聯值」（注意：純電流源支路內阻無窮大，不參與電阻並聯！）。',
      '**電源並化串**：遇到電流源 $I$ 並聯 $R$，先換成電壓源 $V = I \\cdot R$ 串聯 $R$，整理成標準匯流排就能直接套密爾門求 $V_{TH}$。',
      '**最大功率轉移條件**：當負載 $R_L = R_{TH}$ 時，負載分得一半電壓 $V_{TH}/2$，獲得最大功率 $P_{L(\\max)} = \\frac{(V_{TH}/2)^2}{R_L} = \\frac{V_{TH}^2}{4 R_{TH}}$。',
    ],
    formulas: [
      {
        latex: 'V_x = \\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + I_3\\right) \\times (R_1 // R_2 // \\cdots)',
        label: '密爾門定理（老師專屬寫法，嚴禁繁分數！）',
        note: '電壓源正極朝上取正、朝下取負；電流源朝上流進節點取正、朝下流出取負。',
      },
      {
        latex: 'R_L = R_{TH} \\implies P_{L(\\max)} = \\frac{V_{TH}^2}{4 R_{TH}} = \\frac{(V_{TH}/2)^2}{R_L}',
        label: '最大功率轉移公式',
      },
    ],
    svg: svgFoundMillmanAndTransform,
    svgCaption: '零基礎圖解：密爾門標準匯流排正負號判斷 ＆ 電源互換（並化串 ⇄ 串化並）',
  },
  {
    title: '三大怪電路破解神技：環遊世界法 / 彩虹筆染色法 / 雙戴維寧拆解法',
    timestamp: '12/22 基電2 · 00:25:55 / 00:39:34',
    intuition: '統測很愛把簡單電路畫得像外星人或綁鞋帶！學會這三招，10 秒內把任何怪電路還原成國中生都會算的串並聯或匯流排。',
    details: [
      '**① 環遊世界法（跨節點電流源移位）**：橫跨在 A、B 兩非接地節點間的電流源 $I$，拆成「從起點流出 $I$ 到參考地」＋「從參考地流入 $I$ 到終點」，對三個節點的 KCL 完全等效，立刻變標準密爾門匯流排！',
      '**② 彩虹筆節點染色法**：沒經過元件的純導線都是等電位！在黑白試卷上用「●實心粗線（節點 A）」與「▲虛線（節點 B）」標記；若整張圖只有 A、B 兩個節點，代表所有元件全都是**純並聯**！',
      '**③ 不平衡電橋雙戴維寧拆解法**：把電橋頂端共用電源「捏開成左右各接一顆相同電源」，左右各做最簡單的戴維寧分壓，中間電阻接回去瞬間變單迴路串聯！',
      '**求電流鐵律**：永遠只用「歐姆定律 $I = \\Delta V / R$」或「KCL 流入＝流出」，含電源的支路千萬別亂套純電阻分流公式！',
    ],
    teacherTip: '這三招的完整圖解與老師一步步板書算式，已全數收錄於「第三區：模擬考題完整詳解專區」！',
  },
  {
    title: '達松發（D\'Arsonval）電錶多段直流電壓擴充',
    timestamp: '12/22 基電2 · 01:10:53',
    intuition: '表頭非常嬌貴，滿刻度只能吃極小的電流 $I_m$（如 $1\\text{mA}$）與電壓 $V_m$（如 $100\\text{mV}$）。要量高電壓，就在外面「串聯」大電阻幫忙分擔多出來的電壓！',
    details: [
      '**步驟 1（算表頭內阻）**：$r_m = \\frac{V_m}{I_m}$（例：$100\\text{mV} / 1\\text{mA} = 100\\Omega = 0.1\\text{k}\\Omega$）。',
      '**步驟 2（第一段電阻）**：$R_1 = \\frac{V_1}{I_m} - r_m$（例：$10\\text{V}/1\\text{mA} - 0.1\\text{k}\\Omega = 9.9\\text{k}\\Omega$）。',
      '**步驟 3（串聯共用式後續各段）**：每一新段只需補扛「新增的電壓差 $\\Delta V$」：$R_k = \\frac{V_k - V_{k-1}}{I_m}$！',
    ],
    formulas: [
      { latex: 'r_m = \\frac{V_m}{I_m} \\quad , \\quad R_1 = \\frac{V_1}{I_m} - r_m \\quad , \\quad R_k = \\frac{V_k - V_{k-1}}{I_m}', label: '串聯共用式多段電壓錶倍增電阻公式' },
    ],
    svg: svgMeterExpand,
    svgCaption: '圖 1-3：達松發串聯共用式三段直流電壓錶擴充圖（10V / 100V / 250V）',
  },
];

const extraBasicHtml = EXTRA_BASIC_SECTIONS.map(
  (sec) => `
  <article class="content-unit ${escapeHtml(sec.pageClass || 'sec-basic-extra')}">
    ${renderUnitHeader(sec.dateLabel, sec.subjectLabel, sec.chapterTitle, sec.summary, sec.takeaways, sec.extraTag || '補充單元')}
    ${(sec.concepts || []).map((c, i) => renderConcept(c, i)).join('')}
    ${notesBox('📝 本單元手寫筆記 / 補充算式區', sec.notesLines || 4)}
  </article>
`
).join('\n');

const part1Html = `
<section class="part-wrapper page-sec-ac">
  ${renderPartDivider(
    'PART 1 ｜ 第一區',
    '基本電學正課 ＆ 核心解題技法',
    '涵蓋第 8 章交流平均值／有效值正課、重疊功率與示波器／電感暫態，以及 12/22 基電核心五大解題神技（老師密爾門寫法、環遊世界、彩虹筆、雙戴維寧、電錶擴充）。',
    ['12/21 基電 2（第 8 章正課）', '12/21 基電 1（基礎＆暫態）', '12/22 基電 2（五大解題技法）']
  )}

  <article class="content-unit">
    ${renderUnitHeader(
      '12月21日',
      '基本電學 · 第 2 堂',
      '第 8 章正課：交流波形平均值 $V_{av}$ 與有效值 $V_{rms}$ 全攻略',
      '從面積除以週期、等熱效應「老大／老二／老三」表，一路打通到分段組合波與直流＋多諧波混合訊號 RMS 計算。',
      [
        '平均值 $V_{av} = (\\text{正面積} - \\text{負面積}) \\div T$；對稱波全週期平均為 $0$，課本平均值指「半波」平均。',
        '老大 $V_m$ / 老二 $V_{rms}$ / 老三 $V_{av}$：方波 $(1,1,1)$、正弦波 $(1, \\frac{1}{\\sqrt{2}}, \\frac{2}{\\pi})$、三角波 $(1, \\frac{1}{\\sqrt{3}}, 0.5)$。',
        '混合波平均值直接取直流項 $V_0$；有效值為各成分有效值平方和開根號（與 $\\sin/\\cos$ 及相位角無關）。',
      ],
      '★ 正課優先進度'
    )}
    ${part1AcConcepts.map((c, i) => renderConcept(c, i)).join('')}
    ${notesBox('📝 第 8 章交流波形手寫筆記 / 公式默寫區', 3)}
  </article>
</section>

<section class="part-wrapper page-sec-basic1">
  <article class="content-unit">
    ${renderUnitHeader(
      '12月21日',
      '基本電學 · 第 1 堂',
      '重疊定理功率陷阱 ／ 示波器判讀 ／ 電感直流暫態',
      '補 12/1 基本電學精華：掌握重疊定理必考陷阱、示波器 10×8 網格選檔原則與電感穩態／切換瞬間雙鐵律。',
      [
        '重疊定理只能疊加電壓與電流，功率必用 $P = (\\sqrt{P_1} \\pm \\sqrt{P_2})^2$。',
        '示波器水平 10 格管週期 $T$、垂直 8 格（上下各 4 格）管峰值 $V_m$，選檔原則為「滿版不切頂」。',
        '直流穩態電感視為短路（$V_L=0$）；開關切換瞬間電感電流不可突變（$i_L(0^+)=i_L(0^-)$）。',
      ],
      '補 12/1 基電進度'
    )}
    ${part1Basic1Concepts.map((c, i) => renderConcept(c, i)).join('')}
    ${notesBox('📝 重疊功率＆示波器手寫筆記區', 2)}
  </article>
</section>

<section class="part-wrapper page-sec-basic2">
  <article class="content-unit">
    ${renderUnitHeader(
      '12月22日',
      '基本電學 · 第 2 堂',
      '核心解題技法總整理：密爾門寫法 ／ 環遊世界 ／ 彩虹筆 ／ 電錶擴充',
      '把模擬考反覆出現的五大解題大招提煉成標準作業程序（SOP），徹底擺脫雜亂電路的恐懼。',
      [
        '密爾門永遠寫成「各支路電流和 × 各支路電阻並聯」：$V_x = (\\sum I_{\\text{支路}}) \\times (R_1 // R_2 // \\cdots)$。',
        '最大功率轉移先做「並化串＋密爾門」求 $V_{TH}, R_{TH}$，再令 $R_L = R_{TH} \\Rightarrow P_{\\max} = V_{TH}^2 / (4R_{TH})$。',
        '怪電路先用「環遊世界法」拆跨接電流源，或用「彩虹筆節點染色」辨認純並聯。',
        '達松發電錶串聯多段電壓擴充：先算 $r_m = V_m/I_m$，後續每段 $R_k = (V_k - V_{k-1})/I_m$。',
      ],
      '★ 核心解題技法'
    )}
    ${part1Basic2Concepts.map((c, i) => renderConcept(c, i)).join('')}
    ${notesBox('📝 五大解題技法口訣手寫筆記區', 3)}
  </article>
</section>

${extraBasicHtml}
`;

/* =========================================================
   第二區：電子學正課 ＆ 核心觀念
   ========================================================= */

const part2CmosConcepts = [
  {
    title: '基礎邏輯閘開關直覺 ＆ 迪摩根定理',
    timestamp: '12/23 電學2 · 00:24:17',
    intuition: 'OR 閘＝並聯開關（通一條就亮）、AND 閘＝串聯開關（全通才亮）、XOR＝輸入不同才輸出 1；迪摩根定理是拆解複合 CMOS 輸出式的必備工具！',
    details: [
      '**NOT（反相器）**：輸入 $A$，輸出 $\\overline{A}$；NOR／NAND 即在 OR／AND 輸出加一顆反相圓圈。',
      '**迪摩根定理口訣**：「**長 bar 拆開變短 bar，乘變加、加變乘**」。',
    ],
    formulas: [
      { latex: '\\overline{A \\cdot B} = \\overline{A} + \\overline{B} \\quad , \\quad \\overline{A + B} = \\overline{A} \\cdot \\overline{B}', label: '迪摩根定理（De Morgan\'s Law）' },
    ],
  },
  {
    title: 'CMOS 三大基礎邏輯閘：NOT ／ NOR（上串下並）／ NAND（上並下串）',
    timestamp: '12/23 電學2 · 00:35:00 ～ 00:58:18',
    intuition: 'CMOS 由「上方 PMOS 網路 ＋ 下方 NMOS 網路」互補組成，靜態幾乎不耗電。永遠先看下方 NMOS 網路決定核心邏輯（因把輸出拉到 0 天生帶反相），上方 PMOS 接法直接與下方相反！',
    details: [
      '**CMOS 反相器（NOT）**：輸入 $1$（$V_{DD}$）→ 下 NMOS 導通飽和拉到 $0$、上 PMOS 截止；輸入 $0$ → 上 PMOS 導通拉到 $1$、下 NMOS 截止。',
      '**CMOS 反或閘（NOR，$Y = \\overline{A+B}$）**：口訣 **「上串下並」** → 下方 NMOS **並聯**（A 或 B 為 1 就拉 0），上方 PMOS **串聯**（A=0 且 B=0 才拉 1）。',
      '**CMOS 反及閘（NAND，$Y = \\overline{A\\cdot B}$）**：口訣 **「上並下串」** → 下方 NMOS **串聯**（A=1 且 B=1 才拉 0），上方 PMOS **並聯**（其一為 0 就拉 1）。',
      '想做出正邏輯 OR / AND？只要在 NOR / NAND 後面再串接一級 CMOS 反相器即可！',
    ],
    formulas: [
      { latex: '\\text{NOR（上串下並）}: Y = \\overline{A + B} \\quad | \\quad \\text{NAND（上並下串）}: Y = \\overline{A \\cdot B}', label: 'CMOS 雙輸入邏輯閘終極口訣' },
    ],
    svg: svgCmosBasic,
    svgCaption: '圖 2-1：CMOS 三大基礎邏輯閘結構對照（NOT 反相器 ／ NOR 上串下並 ／ NAND 上並下串）',
  },
  {
    title: '多級複合 CMOS 電路 10 秒秒殺判讀法',
    timestamp: '12/23 電學2 · 01:09:06',
    intuition: '考題畫出 10 顆 MOS 串在一起別慌！老師大絕：「從輸出線水平切開，上半部 PMOS 全部遮住不看，只看下半部 NMOS 就直接寫出答案！」',
    details: [
      '步驟 1：從每一級的輸出端往左劃水平切線，**只看下方 NMOS 網路**。',
      '步驟 2：下方 NMOS 看到**串聯寫乘（$\\cdot$）**、看到**並聯寫加（$+$）**。',
      '步驟 3：每經過一級輸出就在整串式子頭頂蓋一條**反相 bar（$\\overline{\\quad}$）**，雙重否定 $\\overline{\\overline{X}} = X$ 直接消掉！',
    ],
    teacherTip: '三級複合 CMOS 壓軸例題的完整切線圖解與推導，請直接翻到「第三區：模擬考題完整詳解專區」對照練習！',
  },
];

const part2CoreConcepts = [
  {
    title: '二極體溫度特性 ／ 全波整流 PIV ／ 漣波與濾波電容三效應',
    timestamp: '12/16 電學1&2 · 12/23 電學1',
    intuition: '溫度升高讓半導體載子變多，過路費（障壁電壓）變便宜、漏水（逆向電流）指數暴增；濾波電容就像蓄水池，水池越大水位越穩，但補水時間越短、瞬間水柱越猛！',
    details: [
      '**溫度特性**：障壁電壓矽每升 $1^\\circ\\text{C}$ 降 $2.5\\text{ mV}$（鍺降 $1\\text{ mV}$）；逆向飽和電流 $I_S$ **每升 $10^\\circ\\text{C}$ 翻 2 倍**（$I_{S2} = I_{S1} \\cdot 2^{\\Delta T / 10}$）。',
      '**整流器 PIV 比較**：橋式整流 $\\text{PIV} = V_m$；中心抽頭全波整流 $\\text{PIV} = 2V_m$。若橋式四顆中斷掉一顆，全波變半波，輸出漣波頻率由 $120\\text{Hz}$ 掉成 $60\\text{Hz}$！',
      '**漣波百分比**（給最高 $V_{\\max}$、最低 $V_{\\min}$ 一律近似三角波）：$V_{dc} = \\frac{V_{\\max}+V_{\\min}}{2}$，$V_{r(rms)} = \\frac{V_{\\max}-V_{\\min}}{2\\sqrt{3}}$，$r\\% = \\frac{V_{r(rms)}}{V_{dc}} \\times 100\\%$。',
      '**濾波電容 $C$ 加大三效應**：(1) 漣波百分比**下降**；(2) 二極體導通時間（導通角）**變短**；(3) 充電瞬間峰值電流**變大**！',
      '**$\\pi$ 型濾波加電感 $L$**：利用電感「隔交流、通直流」壓低分子 $V_{r(rms)}$，有效降低漣波百分比。',
    ],
    formulas: [
      { latex: 'I_{S2} = I_{S1} \\times 2^{\\frac{T_2 - T_1}{10}} \\quad , \\quad V_{r(p-p)} = \\frac{V_m}{2 f R_L C}\\;(\\text{全波})', label: '漏電流溫度公式 ＆ 全波電容濾波漣波壓' },
    ],
    svg: svgFoundDiodeRectifier + '<div style="height:6px;"></div>' + svgFoundPiFilter,
    svgCaption: '零基礎圖解：二極體 0.7V 等效模型、橋式 vs 中心抽頭 PIV 差異、以及 π 型濾波器（C-L-C）隔交流通直流電路',
  },
  {
    title: '橋式整流器封裝：指針三用電錶歐姆檔「紅負黑正」檢測法',
    timestamp: '12/23 電學1 · 00:25:22',
    intuition: '指針三用電錶切到歐姆檔（$\\Omega$）時，內部電池極性與表棒顏色相反：**黑棒＝內部電池（＋）、紅棒＝內部電池（−）**！',
    details: [
      '橋式整流封裝四支腳內部四顆二極體箭頭方向：一律由 `−` 指向 `~`，再由 `~` 指向 `+`。',
      '黑棒（正）接 `−`、紅棒（負）接 `~` 為順向導通（**應偏轉**）；反接則為逆向截止（**不應偏轉**，若偏轉代表擊穿短路故障！）。',
    ],
    svg: svgBridgeTest,
    svgCaption: '圖 2-2：橋式整流封裝內部結構與指針歐姆檔「紅負黑正」檢測判讀圖',
  },
  {
    title: 'BJT 四大工作區 ／ CE-CB-CC 三組態總表 ／ 三括號法 ＆ 分貝 dB',
    timestamp: '12/16 電學1&2 · 00:23:28 ～ 00:44:13',
    intuition: '把 NPN 電晶體看成兩個背靠背二極體（JE＝B到E、JC＝B到C），看順逆偏立刻判工作區；交流電壓增益用老師「三括號法」一招通殺！',
    details: [
      '**四大工作區**：JE順JC逆＝**主動區**（線性放大）；順順＝**飽和區**（閉合開關，$V_{CE(sat)}\\approx 0.2\\text{V}$）；逆逆＝**截止區**（斷開開關）；逆順＝**反向主動區**（增益大降、耐壓變差）。',
      '**三括號法求 $A_v$**：$(\\text{相位 }\\pm) \\times (\\beta / \\alpha / 1+\\beta) \\times \\frac{R_{o(\\text{total})}}{R_{i(\\text{total})}}$。兩級串級直接寫六個括號，注意第 1 級輸出端**務必並聯**第 2 級輸入阻抗 $r_{\\pi 2}$！',
      '**分貝（dB）換算**：電壓／電流增益用 $20\\log|A|$（負號代表反相，取絕對值），功率增益用 $10\\log A_P$；串級總增益換成 dB 直接「相加」。',
      '**達靈頓輸入阻抗**：從最遠端 $R_E$ 往回逐層乘 $(1+\\beta)$ 反射回基極。',
      '**耦合高低頻響應**：外部**耦合／旁路電容管低頻**（直接耦合低頻響應最佳，可放大直流）；電晶體內部**極間雜散電容與米勒效應才管高頻**！',
    ],
    tableHtml: `
      <table class="clean-table compact" style="margin:6px 0;">
        <thead>
          <tr><th>BJT 組態</th><th>輸入端 → 輸出端</th><th>輸入阻抗 $R_i$</th><th>輸出阻抗 $R_o$</th><th>相位關係</th><th>統測必背核心特色</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>CE（共射極）</strong></td><td>B → C</td><td>中</td><td>中</td><td><strong>反相（唯一！）</strong></td><td>電壓、電流、功率增益皆大，最常用放大器</td></tr>
          <tr><td><strong>CB（共基極）</strong></td><td>E → C</td><td>低</td><td>高</td><td>同相</td><td><strong>無米勒效應</strong>，高頻響應最佳</td></tr>
          <tr><td><strong>CC（共集極）</strong></td><td>B → E</td><td><strong>極高</strong></td><td><strong>極低</strong></td><td>同相</td><td><strong>射極隨耦器</strong>（$A_v \\approx 1$），用於緩衝與阻抗匹配</td></tr>
        </tbody>
      </table>
    `,
    formulas: [
      { latex: 'A_v = (\\pm) \\times (\\beta \\text{ 或 } \\alpha \\text{ 或 } 1+\\beta) \\times \\frac{R_{o(\\text{total})}}{R_{i(\\text{total})}}', label: '老師必殺「三括號法」' },
      { latex: 'A_v(\\text{dB}) = 20\\log_{10}|A_v| \\quad , \\quad A_P(\\text{dB}) = 10\\log_{10}A_P', label: '分貝增益換算公式' },
    ],
    svg: svgFoundBjtConfigs,
    svgCaption: '零基礎圖解：NPN 雙接面結構（JE/JC）與 CE / CC / CB 三種放大器基礎接法對照',
  },
  {
    title: 'MOSFET 空乏型（D-MOSFET）與增強型（E-MOSFET）$I_D$ 與 $g_m$',
    timestamp: '12/16 電學1 · 00:58:06 / 電學2 · 00:30:39',
    intuition: 'MOSFET 閘極幾乎不吃電流（$I_G = 0$）。增強型需加正電壓造通道；空乏型出廠就鋪好通道，$V_{GS}=0$ 時就有 $I_{DSS}$，加正變增強、加負變空乏，直到 $V_{GS} \\le V_P$ 才截止！',
    details: [
      '**空乏型 D-MOSFET ＆ JFET**：蕭克萊式 $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$；N 通道 $V_P < 0$，$V_{GS}>0$ 為增強模式，$V_P < V_{GS} < 0$ 為空乏模式，$V_{GS} \\le V_P$ 才截止。',
      '**增強型 E-MOSFET**：飽和區 $I_D = k(V_{GS} - V_T)^2$，互導（轉導）$g_m = 2k(V_{GS} - V_T)$。',
      '**FET 小訊號增益**：共源極（CS）$A_v = -\\frac{g_m(R_D // R_L)}{1 + g_m R_S}$（$R_S$ 有旁路時分母為 1）；源極隨耦器（CD）$A_v = \\frac{g_m(R_S // R_L)}{1 + g_m(R_S // R_L)} \\approx 1$（同相）。',
    ],
    formulas: [
      { latex: 'I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2 \\quad | \\quad I_D = k(V_{GS} - V_T)^2 \\; , \\; g_m = 2k(V_{GS} - V_T)', label: 'D-MOSFET 與 E-MOSFET 必背公式' },
    ],
    svg: svgFoundMosfetSymbols,
    svgCaption: '零基礎圖解：增強型（虛線）vs 空乏型（實線）、PMOS（泡泡=0導通）與主動負載符號辨認',
  },
  {
    title: '實習安全滅火器分類 ＆ SMT 表面黏著技術（統測必考常識）',
    timestamp: '12/23 電學1 · 00:00:43',
    intuition: '電子實習前幾題常考送分常識題，背熟火災分類與 SMT 特色就能 5 秒拿分！',
    details: [
      '**火災與滅火器分類**：A 類（普通固體）、B 類（油類／易燃液體）、C 類（**電器火災**，嚴禁使用水或水性泡沫以免感電！）。',
      '**乾粉滅火器**：適用範圍最廣（A、B、C 類皆適用）；二氧化碳（$\\text{CO}_2$）滅火器不留殘渣適合精密電器，但密閉空間須防窒息。',
      '**SMT（Surface Mount Technology 表面黏著技術）**：元件直接焊在 PCB 表面不需鑽孔，核心優勢為**輕、薄、短、小**，適合高密度自動化生產。',
    ],
  },
];

const part2Html = `
<section class="part-wrapper page-sec-cmos">
  ${renderPartDivider(
    'PART 2 ｜ 第二區',
    '電子學正課 ＆ 核心觀念總整理',
    '最優先攻克 12/23 最新正課「CMOS 數位邏輯電路」，並系統整合二極體、濾波、橋式歐姆檔檢測、BJT 三組態／三括號法／dB、MOSFET 與實習安全高頻考點。',
    ['12/23 電學 2（🔥 最新 CMOS 正課）', '12/16 & 12/23 核心觀念總整理']
  )}

  <article class="content-unit">
    ${renderUnitHeader(
      '12月23日',
      '電子學 · 第 2 堂',
      '最新正課：CMOS 數位邏輯電路（NOT ／ NOR ／ NAND ／ 複合電路秒殺）',
      '本堂已濾除約 25 分鐘課堂閒聊，保留 100% 純乾貨！搞懂「上串下並（NOR）、上並下串（NAND）」與水平切線只看下方 NMOS 大招。',
      [
        '迪摩根定理：長 bar 拆短 bar，乘加互換（$\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$、$\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$）。',
        'CMOS 反相器：上 PMOS、下 NMOS 互補工作，靜態幾乎不耗電。',
        'CMOS 設計口訣：**NOR 上串下並**（下並 $= A+B$ 加 bar）；**NAND 上並下串**（下串 $= A\\cdot B$ 加 bar）。',
        '複合電路秒殺：水平切開只看下方 NMOS（串＝乘、並＝加），每經過一級輸出頭頂蓋一條 bar！',
      ],
      '★ 最高優先正課'
    )}
    ${part2CmosConcepts.map((c, i) => renderConcept(c, i)).join('')}
    ${notesBox('📝 CMOS 真值表驗證 / 迪摩根練習區', 3)}
  </article>
</section>

<section class="part-wrapper page-sec-elec">
  <article class="content-unit">
    ${renderUnitHeader(
      '12/16 ＆ 12/23',
      '電子學 · 核心統整',
      '電子學五大必考核心觀念（二極體／橋式檢測／BJT／MOSFET／實習安全）',
      '將 12/16 與 12/23 三堂電子學課程的高頻考點一次系統化，搭配三組態總表與檢測圖解，考前翻這幾頁就夠！',
      [
        '二極體 $I_S$ 每升 $10^\\circ\\text{C}$ 翻 2 倍；橋式 $\\text{PIV}=V_m$、中心抽頭 $\\text{PIV}=2V_m$。',
        '濾波電容加大：漣波↓、導通時間↓、充電峰值電流↑；指針歐姆檔「紅負黑正」。',
        'BJT 唯一反相是 CE、緩衝高輸入阻抗是 CC、高頻無米勒是 CB；交流增益用「三括號法」。',
        '增強型 $I_D=k(V_{GS}-V_T)^2, g_m=2k(V_{GS}-V_T)$；空乏型 $I_D=I_{DSS}(1-V_{GS}/V_P)^2$。',
      ],
      '高頻必背統整'
    )}
    ${part2CoreConcepts.map((c, i) => renderConcept(c, i)).join('')}
    ${notesBox('📝 電子學易錯觀念手寫整理區', 3)}
  </article>
</section>
`;

/* =========================================================
   第三區：模擬考題完整詳解專區（依科目與日期完整收錄）
   ========================================================= */

const mockBasicExamples = [
  {
    difficulty: '統測必考',
    title: '第 15 題：電源並化串＋密爾門秒殺最大功率轉移',
    dateTag: '12/22 基電2',
    timestamp: '00:17:29',
    problem: '電路左側為 $36\\text{V}$ 串聯 $6\\Omega$；中間有兩組串接的並聯電流源（上 $3\\text{A}//4\\Omega$、下 $6\\text{A}//8\\Omega$）；匯流排輸出端再串聯 $7\\Omega$ 後接可變負載 $R_L$。求 $R_L$ 調為多少時可得最大功率，及最大功率 $P_{L(\\max)}$？',
    given: ['左支路：$36\\text{V}$ 串 $6\\Omega$', '中支路：$3\\text{A}//4\\Omega$ 串 $6\\text{A}//8\\Omega$', '輸出串聯電阻：$7\\Omega$'],
    svg: svgMaxPowerSteps,
    svgCaption: '圖 3-1：第 15 題三格變形連環圖（①原圖 → ②並化串匯流排 → ③戴維寧最大功率）',
    steps: [
      { hint: '先將兩組電流源並聯電阻「並化串」，合併成單一右支路', derivation: '$3\\text{A}//4\\Omega \\to 12\\text{V}$ 串 $4\\Omega$；$6\\text{A}//8\\Omega \\to 48\\text{V}$ 串 $8\\Omega$；同向串聯得 $60\\text{V}$ 串 $12\\Omega$。' },
      { hint: '套用老師密爾門寫法（各支路電流和 × 各支路電阻並聯）求匯流排電壓 $V_{TH}$', derivation: '$R_{\\text{bus}} = 6 // 12 = 4\\Omega$；$V_{TH} = \\left(\\frac{36}{6} + \\frac{60}{12}\\right) \\times (6 // 12) = (6 + 5) \\times 4 = 44\\text{ V}$' },
      { hint: '加上輸出串聯的 $7\\Omega$ 得 $R_{TH}$，令 $R_L = R_{TH}$ 求最大功率', derivation: '$R_{TH} = 4 + 7 = 11\\Omega = R_L \\Rightarrow P_{L(\\max)} = \\frac{(44/2)^2}{11} = \\frac{22^2}{11} = 44\\text{ W}$' },
    ],
    finalAnswer: '$R_L = 11\\Omega$，最大功率 $P_{L(\\max)} = 44\\text{ W}$',
    shortcut: '務必動筆重畫出②的匯流排圖，就能一眼看出 $6\\Omega$ 與 $12\\Omega$ 並聯，算式乾脆俐落！',
    notesLines: 2,
  },
  {
    difficulty: '進階必殺',
    title: '第 13 題：「環遊世界法」拆解跨節點電流源＋密爾門求 $V_x, I_x$',
    dateTag: '12/22 基電2',
    timestamp: '00:25:55',
    problem: '一電路含 $1\\Omega$、$1\\Omega$、$2\\Omega$ 電阻及多組跨接電流源（含橫跨左右上節點的 $2\\text{A}$ 電流源與斜跨電流源），以底線為參考地，試利用「環遊世界法」求右節點電壓 $V_x$ 與流經中間 $1\\Omega$ 電阻的電流 $I_x$。',
    given: ['跨接 $2\\text{A}$ 電流源拆解過地', '化簡後匯流排含 $2\\Omega$ 串 $-8\\text{V}$、$2\\Omega$ 接地、$-2\\text{A}$ 與 $+2\\text{A}$'],
    svg: svgAroundTheWorld,
    svgCaption: '圖 3-2：第 13 題「環遊世界法」三格拆解圖（①原圖 → ②拆兩路過地原理 → ③標準密爾門匯流排）',
    steps: [
      { hint: '將跨在 A、B 間的 $2\\text{A}$ 電流源拆成「B 流出 $2\\text{A}$ 到地」＋「地流入 $2\\text{A}$ 到 A」', derivation: '拆完後所有電源都乖乖接地，整理左側 $1\\Omega$ 並聯電流源轉串聯並與中間 $1\\Omega$ 合併為「$-8\\text{V}$ 串 $2\\Omega$」。' },
      { hint: '對匯流排節點 $V_x$ 套用老師密爾門寫法', derivation: '$V_x = \\left(\\frac{-8}{2} - 2 + 2\\right) \\times (2 // 2) = (-4) \\times 1 = -4\\text{ V}$' },
      { hint: '回到原圖用歐姆定律與 KCL 算出支路電流 $I_x$', derivation: '由節點電位差與 KCL（流入＝流出），得 $I_x = 1\\text{ A}$（注意：含電源支路絕不亂套分流公式！）。' },
    ],
    finalAnswer: '$V_x = -4\\text{ V}$，$I_x = 1\\text{ A}$',
    shortcut: '口訣：「電流源懸空跨兩點？一拆為二過參考地，KCL 完全不變立刻套密爾門！」',
    notesLines: 2,
  },
  {
    difficulty: '統測歷屆',
    title: '第 12 題：「彩虹筆節點染色法」秒殺交叉橋式電路',
    dateTag: '12/22 基電2',
    timestamp: '00:39:34',
    problem: '一交叉短路線連接的 6 電阻網路（$36\\Omega, 6\\Omega, 18\\Omega, 2\\Omega, 6\\Omega, 12\\Omega$）接於直流電壓源 $E$。已知流經 $12\\Omega$ 電阻之電流為 $3\\text{A}$，試求電源輸出總電流 $I$。',
    given: ['6 顆電阻以對角純導線交叉連接', '已知 $I_{12\\Omega} = 3\\text{A}$'],
    svg: svgRainbowBridge,
    svgCaption: '圖 3-3：第 12 題彩虹筆染色法黑白強化版（① ●粗實線=A、▲虛線=B → ② 展開成 6 支路純並聯！）',
    steps: [
      { hint: '從電源正極出發，純導線全標為節點 A（●）；負極出發標為節點 B（▲）', derivation: '染色後發現整張恐怖電路**只有 A、B 兩個節點**，6 顆電阻兩端全部跨在 A 與 B 之間 → 其實是純並聯！' },
      { hint: '由已知 $12\\Omega$ 電流反推並聯匯流排電壓 $E$', derivation: '$E = V_{AB} = 3\\text{A} \\times 12\\Omega = 36\\text{ V}$' },
      { hint: '分別算出 6 條並聯支路電流並相加得總電流 $I$', derivation: '$I = \\frac{36}{36} + \\frac{36}{6} + \\frac{36}{18} + \\frac{36}{2} + \\frac{36}{6} + \\frac{36}{12} = 1 + 6 + 2 + 18 + 6 + 3 = 36\\text{ A}$' },
    ],
    finalAnswer: '總電流 $I = 36\\text{ A}$（同理，第 11 題開關 ON/OFF 夾在同兩節點間，$V_{AB}$ 恆為 $60\\text{V}$！）',
    shortcut: '看到交叉導線別傻傻做 $\\Delta-Y$ 轉換！先標 A、B 兩點，常常一秒變純並聯！',
  },
  {
    difficulty: '統測必考',
    title: '第 8 題：不平衡電橋「雙戴維寧」拆解求中間電流',
    dateTag: '12/21 基電1',
    timestamp: '00:46:16',
    problem: '一不平衡電橋頂端接 $36\\text{V}$、底端接地。左臂上 $6\\Omega$、下 $12\\Omega$；右臂上 $12\\Omega$、下 $6\\Omega$；中間橫跨電阻 $4\\Omega$。求流經中間 $4\\Omega$ 的電流 $I$。',
    given: ['$V_S = 36\\text{V}$', '左臂 $6\\Omega / 12\\Omega$', '右臂 $12\\Omega / 6\\Omega$', '中間 $4\\Omega$'],
    svg: svgDoubleThevenin,
    svgCaption: '圖 3-4：第 8 題不平衡電橋雙戴維寧三格拆解圖（①原圖 → ②捏開頂端各接 36V → ③單迴路秒殺）',
    steps: [
      { hint: '把頂端 $36\\text{V}$ 捏開分成左右兩個獨立電源，分別求左、右半部戴維寧', derivation: '左：$R_{TH1} = 6//12 = 4\\Omega$，$V_{TH1} = 36 \\times \\frac{12}{6+12} = 24\\text{V}$；右：$R_{TH2} = 12//6 = 4\\Omega$，$V_{TH2} = 36 \\times \\frac{6}{12+6} = 12\\text{V}$' },
      { hint: '接回中間 $4\\Omega$ 電阻，單迴路歐姆定律一秒算出 $I$', derivation: '$I = \\frac{V_{TH1} - V_{TH2}}{R_{TH1} + 4 + R_{TH2}} = \\frac{24 - 12}{4 + 4 + 4} = \\frac{12}{12} = 1\\text{ A}$' },
    ],
    finalAnswer: '$I = 1\\text{ A}$（由左向右流）',
    shortcut: '比做 $\\Delta-Y$ 轉換快 3 倍且完全不易算錯！',
  },
  {
    difficulty: '進階陷阱',
    title: '第 8 章壓軸例題：分段組合波（三角＋負方＋半正弦）求 $V_{rms}$',
    dateTag: '12/21 基電2',
    timestamp: '01:01:08',
    problem: '一週期 $T = 6\\text{s}$ 之波形（見第一區圖 1-1 ③）：$0\\sim 2\\text{s}$ 為峰值 $10\\text{V}$ 三角波；$2\\sim 4\\text{s}$ 為 $-4\\text{V}$ 負方波；$4\\sim 6\\text{s}$ 為峰值 $8\\text{V}$ 半正弦波。求有效值 $V_{rms}$。',
    given: ['$T = 6\\text{s}$', '三角波 $V_m=10, t_1=2$', '方波 $-4, t_2=2$', '半正弦波 $V_m=8, t_3=2$'],
    steps: [
      { hint: '分別將三段換成各自的有效值平方 $\\times$ 經過時間（注意負號平方變正！）', derivation: '三角：$(10/\\sqrt{3})^2 \\times 2 = \\frac{200}{3}$；方波：$(-4/1)^2 \\times 2 = 32$；正弦：$(8/\\sqrt{2})^2 \\times 2 = 64$' },
      { hint: '加總除以總週期 $T=6$，最後整體開根號', derivation: '$V_{rms} = \\sqrt{\\frac{\\frac{200}{3} + 32 + 64}{6}} = \\sqrt{\\frac{66.67 + 96}{6}} = \\sqrt{27.11} \\approx 5.21\\text{ V}$' },
    ],
    finalAnswer: '$V_{rms} \\approx 5.21\\text{ V}$',
    shortcut: '切記：算平均值時負波要「減」，算有效值時負波平方變正要「加」！',
  },
];

const mockBasicQuiz = [
  {
    source: '12/21 基電1',
    question: '某電阻在 $V_1$ 單獨作用時消耗 $4\\text{W}$，在 $V_2$ 單獨作用時消耗 $16\\text{W}$（電流同方向）。兩電源同時作用時總功率為何？',
    options: ['$20\\text{W}$', '$12\\text{W}$', '$36\\text{W}$', '$64\\text{W}$'],
    answerIndex: 2,
    explanation: '同向疊加：$P = (\\sqrt{4} + \\sqrt{16})^2 = (2 + 4)^2 = 36\\text{W}$。',
  },
  {
    source: '12/22 基電2',
    question: '一達松發表頭滿刻度為 $1\\text{mA}$、$100\\text{mV}$，採用「串聯共用式」擴充為 $10\\text{V}$、$100\\text{V}$、$250\\text{V}$ 三段電壓錶，則 $R_1, R_2, R_3$ 為何？',
    options: ['$10\\text{k}, 100\\text{k}, 250\\text{k}\\Omega$', '$9.9\\text{k}, 90\\text{k}, 150\\text{k}\\Omega$', '$9.9\\text{k}, 99.9\\text{k}, 249.9\\text{k}\\Omega$', '$100, 10\\text{k}, 100\\text{k}\\Omega$'],
    answerIndex: 1,
    explanation: '$r_m=0.1\\text{k}\\Omega$；$R_1=10\\text{k}-0.1\\text{k}=9.9\\text{k}\\Omega$；$R_2=(100-10)/1\\text{m}=90\\text{k}\\Omega$；$R_3=(250-100)/1\\text{m}=150\\text{k}\\Omega$。',
  },
  {
    source: '12/21 基電2',
    question: '已知 $v(t) = 5 + 10\\sqrt{2}\\sin(\\omega t + 30^\\circ) + 10\\cos(2\\omega t - 45^\\circ)\\text{ V}$，其平均值與有效值分別為何？',
    options: ['$5\\text{V}$；$\\sqrt{175}\\text{V}$', '$0\\text{V}$；$\\sqrt{175}\\text{V}$', '$5\\text{V}$；$25\\text{V}$', '$15\\text{V}$；$\\sqrt{125}\\text{V}$'],
    answerIndex: 0,
    explanation: '平均值直接取直流項 $5\\text{V}$；有效值 $= \\sqrt{5^2 + (10\\sqrt{2}/\\sqrt{2})^2 + (10/\\sqrt{2})^2} = \\sqrt{25+100+50} = \\sqrt{175}\\text{V}$。',
  },
  {
    source: '12/22 基電2',
    question: '迴路電流法（KVL）列三階方程組並與題目矩陣比較係數時，老師提醒最須先確認對齊的是哪一項？',
    options: ['第一個未知數的符號', '每一列等號右邊的常數項（電源壓升）是否對應同一條迴路', '把所有負號改成正號', '把所有電阻直接相加'],
    answerIndex: 1,
    explanation: '先對齊等號右邊常數項（如 $15, 10, -10$）對應到正確迴路，再比較主對角線與互阻係數（該題 $a_{11}+a_{22}+a_{33}=21+20+20=61$）。',
  },
];

const mockElecExamples = [
  {
    difficulty: '最新必考',
    title: '課堂壓軸大題：三級複合 CMOS 電路秒殺寫出輸出布林式 $Y$',
    dateTag: '12/23 電學2',
    timestamp: '01:09:06',
    problem: '一個三級串接的 CMOS 數位邏輯電路：第 1 級下方 NMOS 為 A、B 串聯；其輸出 $Y_1$ 接到第 2 級與輸入 C 的 NMOS 並聯；第 2 級輸出 $Y_2$ 再接到第 3 級 CMOS 反相器。試求最終輸出 $Y$。',
    given: ['第 1 級：A、B 下串（NAND）', '第 2 級：$Y_1$ 與 C 下並（NOR）', '第 3 級：CMOS 反相器（NOT）'],
    svg: svgCmosCompound,
    svgCaption: '圖 3-5：三級複合 CMOS 電路水平切線判讀圖（虛線以上 PMOS 直接略過，只看下方 NMOS！）',
    steps: [
      { hint: '水平切開只看第 1 級下方 NMOS：A 與 B 串聯並加一條反相 bar', derivation: '$Y_1 = \\overline{A \\cdot B}$' },
      { hint: '看第 2 級下方 NMOS：$Y_1$ 與 $C$ 並聯（寫加號）並整體加一條 bar', derivation: '$Y_2 = \\overline{Y_1 + C} = \\overline{\\overline{A \\cdot B} + C}$' },
      { hint: '經過第 3 級反相器再蓋一條 bar，雙重否定消掉！', derivation: '$Y = \\overline{Y_2} = \\overline{\\overline{\\overline{A \\cdot B} + C}} = \\overline{A \\cdot B} + C$（依迪摩根亦等價於 $\\overline{A} + \\overline{B} + C$）' },
    ],
    finalAnswer: '$Y = \\overline{A \\cdot B} + C$（或 $\\overline{A} + \\overline{B} + C$）',
    shortcut: '只看下方 NMOS：串寫乘、並寫加，過一級蓋一條 bar，10 秒寫完零失誤！',
    notesLines: 2,
  },
  {
    difficulty: '統測必考',
    title: '第 44 題：稽納穩壓器最大消耗功率 $P_{Z(\\max)}$ 雙大條件實戰',
    dateTag: '12/23 電學1',
    timestamp: '01:05:09',
    problem: '稽納穩壓電路中，$V_Z = 10\\text{V}$，$R_S = 100\\Omega$，輸入電源 $V_S$ 變動範圍 $12\\text{V} \\sim 15\\text{V}$，負載電阻 $R_L$ 變動範圍 $200\\Omega \\sim 1\\text{k}\\Omega$。求稽納二極體可能承受的最大消耗功率 $P_{Z(\\max)}$。',
    given: ['$V_Z = 10\\text{V}, R_S = 0.1\\text{k}\\Omega$', '$V_{S(\\max)} = 15\\text{V}$', '$R_{L(\\max)} = 1\\text{k}\\Omega$'],
    svg: svgZenerPmax,
    svgCaption: '圖 3-6：稽納穩壓器最大消耗功率電流分岔流向圖（雙大條件：VS 最大、RL 最大）',
    steps: [
      { hint: '取 $V_S$ 最大值使輸入總電流 $I_S$ 衝到最大', derivation: '$I_{S(\\max)} = \\frac{15 - 10}{0.1\\text{k}\\Omega} = 50\\text{ mA}$' },
      { hint: '取 $R_L$ 最大值使負載吃最少電流 $I_{L(\\min)}$（把最多電流擠給稽納！）', derivation: '$I_{L(\\min)} = \\frac{10}{1\\text{k}\\Omega} = 10\\text{ mA}$' },
      { hint: '由 KCL 相減求 $I_{Z(\\max)}$，再乘 $V_Z$ 得最大消耗功率', derivation: '$I_{Z(\\max)} = 50 - 10 = 40\\text{ mA} \\Rightarrow P_{Z(\\max)} = 10\\text{V} \\times 40\\text{mA} = 400\\text{ mW}$' },
    ],
    finalAnswer: '$P_{Z(\\max)} = 400\\text{ mW}$',
    shortcut: '避坑口訣：「電源取最大、負載取最大（雙大求稽納最熱）」！',
  },
  {
    difficulty: '統測必考',
    title: '第 41 題：沒給 $\\beta$ 的 BJT 分壓式偏壓逆推 $R_1$（附三括號法圖解）',
    dateTag: '12/23 電學1',
    timestamp: '00:46:58',
    problem: '分壓式偏壓電路 $V_{CC} = 18\\text{V}$，$R_C = 4.7\\text{k}\\Omega$，$R_E = 1.2\\text{k}\\Omega$，$R_2 = 5.6\\text{k}\\Omega$。已知 $V_C = 12\\text{V}$ 且題目未給 $\\beta$，求上分壓電阻 $R_1$ 約為何？',
    given: ['$V_{CC}=18\\text{V}, V_C=12\\text{V}$', '$R_C=4.7\\text{k}\\Omega, R_E=1.2\\text{k}\\Omega$', '$R_2=5.6\\text{k}\\Omega$'],
    svg: svgBjtDiagrams,
    svgCaption: '圖 3-7：① BJT 三括號法看入／看出阻抗示意（12/16 電學1） ｜ ② 分壓偏壓無 β 逆推 R1（12/23 電學1 第41題）',
    steps: [
      { hint: '由集極電阻跨壓求出 $I_C$，並利用分壓式近似 $I_E \\approx I_C$', derivation: '$I_C = \\frac{18 - 12}{4.7\\text{k}} \\approx 1.28\\text{ mA} \\approx I_E$' },
      { hint: '由 $I_E$ 算 $V_E$，再加上 $V_{BE} = 0.7\\text{V}$ 得 $V_B$', derivation: '$V_E = 1.28\\text{mA} \\times 1.2\\text{k}\\Omega \\approx 1.54\\text{V} \\Rightarrow V_B = 1.54 + 0.7 = 2.24\\text{V}$' },
      { hint: '代入分壓公式反解 $R_1$', derivation: '$2.24 = 18 \\times \\frac{5.6}{R_1 + 5.6} \\Rightarrow R_1 + 5.6 \\approx 45 \\Rightarrow R_1 \\approx 39.4\\text{ k}\\Omega$（選最接近 $40\\text{k}\\Omega$）' },
    ],
    finalAnswer: '$R_1 \\approx 39.4\\text{ k}\\Omega$（選擇題選 $40\\text{k}\\Omega$）',
    shortcut: '看到分壓式偏壓沒給 $\\beta$ 別懷疑漏印，直接走「$V_C \\to I_C \\approx I_E \\to V_E \\to V_B \\to$ 分壓反解 $R_1$」！',
  },
  {
    difficulty: '壓軸雙題',
    title: '含內阻二極體密爾門驗證 ＆ 全波電容濾波求漣波峰對峰值 $V_{r(p-p)}$',
    dateTag: '12/16 電學2',
    timestamp: '00:57:47 / 01:00:36',
    problem: '（題①）多支路含內阻二極體（$V_\\gamma=0.7\\text{V}, r_f=0.2\\text{k}\\Omega$）求輸出 $V_o$ 並驗證導通。（題②）橋式全波電容濾波輸入 $120\\text{V}_{rms}/60\\text{Hz}$，$R_L=0.5\\text{k}\\Omega, C=2000\\mu\\text{F}$，求漣波峰對峰值 $V_{r(p-p)}$。',
    given: ['題①：假設導通代 $0.7\\text{V}$ 串 $0.2\\text{k}\\Omega$，套老師密爾門寫法', '題②：全波 $2f=120\\text{Hz}$，$R_L C = 0.5\\text{k}\\times 2000\\mu = 1\\text{s}$'],
    svg: svgDiodeAndRipple,
    svgCaption: '圖 3-8：12/16 電學2 壓軸雙題電路圖（①含內阻二極體密爾門與驗證 ②全波電容濾波漣波壓）',
    steps: [
      { hint: '題①：將每條導通二極體代換成 $0.7\\text{V}$ 電池串內阻 $0.2\\text{k}\\Omega$，套用老師密爾門寫法', derivation: '左支路等效電壓 $5 - 0.7 = 4.3\\text{V}$、總阻 $1.8+0.2 = 2\\text{k}\\Omega$；由 $V_o = (\\sum I_{\\text{支路}}) \\times (R_1 // R_2 // R_3)$ 算出 $V_o = 2.46\\text{V}$，回頭驗算各假設導通二極體順向電流皆 $>0$，假設成立！' },
      { hint: '題②：交流有效值先乘 $\\sqrt{2}$ 變最大值 $V_m$，再代全波公式 $V_{r(p-p)} = \\frac{V_m}{2fR_LC}$', derivation: '$V_m = 120\\sqrt{2}\\text{ V}$，$2f = 120\\text{Hz}$，$R_L C = 1\\text{s} \\Rightarrow V_{r(p-p)} = \\frac{120\\sqrt{2}}{120 \\times 1} = \\sqrt{2} \\approx 1.414\\text{ V}$' },
    ],
    finalAnswer: '題① $V_o = 2.46\\text{ V}$（皆正向導通成立）；題② $V_{r(p-p)} = \\sqrt{2} \\approx 1.414\\text{ V}$',
    shortcut: '口訣：「kΩ × μF ＝ 10⁻³（毫秒）」，$0.5\\text{k} \\times 2000\\mu = 1\\text{s}$，計算超快不怕少寫零！',
    notesLines: 2,
  },
  {
    difficulty: '統測必考',
    title: '增強型 MOSFET 逆推 $k$ 值求 $I_D$ ＆ 串聯燈泡亮度比較',
    dateTag: '12/16 電學1 · 12/23 電學2',
    timestamp: '01:00:04 / 00:13:08',
    problem: '（A）增強型 MOSFET 之 $V_T = 2\\text{V}$，$V_{GS}=4\\text{V}$ 時 $I_D=8\\text{mA}$，求 $V_{GS}=5\\text{V}$ 飽和區之 $I_D$。（B）兩顆額定 $110\\text{V}$ 燈泡，甲 $100\\text{W}$、乙 $50\\text{W}$，串聯使用哪顆較亮？',
    given: ['（A）$I_D = k(V_{GS} - V_T)^2$', '（B）$R = V^2/P$，串聯電流相同比 $P = I^2 R$'],
    steps: [
      { hint: '（A）先代第一組條件求 $k$（或直接用平方比值法），再算新 $I_D$', derivation: '$8\\text{mA} = k(4-2)^2 \\Rightarrow k = 2\\text{ mA/V}^2 \\Rightarrow I_{D2} = 2 \\times (5-2)^2 = 18\\text{ mA}$' },
      { hint: '（B）由 $R = V^2/P$ 知瓦數越小電阻越大，串聯時 $P = I^2 R$ 與電阻成正比', derivation: '$R_甲 = 121\\Omega < R_乙 = 242\\Omega$，串聯電流相等故 $P_乙 > P_甲$，額定 $50\\text{W}$ 的乙燈泡較亮！' },
    ],
    finalAnswer: '（A）$I_D = 18\\text{ mA}$；（B）額定 $50\\text{W}$ 之乙燈泡比較亮！',
    svg: svgFoundSeriesSafetyAndBulb,
    svgCaption: '零基礎圖解：電阻串聯安全耐壓上限（取較小電流）＆ 串聯燈泡亮度比較（瓦數小電阻大反較亮）',
    shortcut: '燈泡口訣：「並聯看標稱（瓦數大亮），串聯反過來（瓦數小電阻大反而亮）」！',
  },
];

const mockElecQuiz = [
  {
    source: '12/23 電學2',
    question: '在標準雙輸入 CMOS 反或閘（NOR Gate）中，上方 PMOS 與下方 NMOS 的接法分別為何？',
    options: ['上並下並', '上串下串', '上串下並', '上並下串'],
    answerIndex: 2,
    explanation: 'NOR 閘下方 NMOS 並聯（OR＋反相），上方 PMOS 串聯，即「上串下並」。',
  },
  {
    source: '12/23 電學1',
    question: '某 BJT 共基極電流增益 $\\alpha = 0.995$，若 $I_B = 0.04\\text{mA}$ 且集極飽和上限 $I_{C(sat)} = 6\\text{mA}$，則實際 $I_C$ 為何？',
    options: ['$7.96\\text{ mA}$', '$6\\text{ mA}$', '$4\\text{ mA}$', '$0\\text{ mA}$'],
    answerIndex: 1,
    explanation: '$\\beta = \\frac{0.995}{1-0.995}=199$；$\\beta I_B = 7.96\\text{mA} > 6\\text{mA}$，已進入飽和區，故實際 $I_C$ 鎖定在 $6\\text{mA}$！',
  },
  {
    source: '12/16 電學1',
    question: '三級串級放大器電壓增益分別為 $100$ 倍、$20\\text{ dB}$ 與 $-2$ 倍，則總電壓增益約為多少 dB？',
    options: ['$46\\text{ dB}$', '$66\\text{ dB}$', '$54\\text{ dB}$', '$60\\text{ dB}$'],
    answerIndex: 1,
    explanation: '$100$ 倍 $= 40\\text{dB}$；$20\\text{dB}$；$|-2|$ 倍 $= 20\\log 2 \\approx 6\\text{dB}$；總增益 $= 40 + 20 + 6 = 66\\text{ dB}$。',
  },
  {
    source: '12/23 電學1',
    question: '在電容濾波整流電路中，將濾波電容 $C$ 加大後，下列何者變化正確？',
    options: ['漣波變小、導通時間變長、峰值電流變小', '漣波變小、導通時間變短、峰值電流變大', '漣波變大、導通時間變短、峰值電流變大', '漣波不變、僅直流電壓上升'],
    answerIndex: 1,
    explanation: '電容加大讓放電變慢（漣波變小），因此只在波峰極短時間內補水充電（導通角變短、瞬間峰值電流變大）。',
  },
  {
    source: '12/16 電學2',
    question: '關於 N 通道空乏型 MOSFET（D-MOSFET），下列敘述何者錯誤？',
    options: ['$V_{GS}=0$ 時仍有 $I_{DSS}$', '$V_{GS}>0$ 為增強模式', '$V_{GS}>0$ 且大於 $V_P$ 時進入截止模式', '$V_P < V_{GS} < 0$ 為空乏模式'],
    answerIndex: 2,
    explanation: 'N 通道空乏型 $V_P$ 為負值，必須 $V_{GS} \\le V_P$（更負）才會進入截止模式。',
  },
  {
    source: '12/23 電學2',
    question: '將「100Ω, 100W」與「100Ω, 400W」兩電阻串聯，最多可承受多大總電壓而不燒毀？',
    options: ['$400\\text{V}$', '$300\\text{V}$', '$200\\text{V}$', '$100\\text{V}$'],
    answerIndex: 2,
    explanation: '容許電流分別為 $1\\text{A}$ 與 $2\\text{A}$；串聯須遷就較小的 $1\\text{A}$，總耐壓 $= 1\\text{A} \\times 200\\Omega = 200\\text{V}$。',
  },
];

const part3Html = `
<section class="part-wrapper page-sec-mock-basic">
  ${renderPartDivider(
    'PART 3 ｜ 第三區',
    '模擬考題完整詳解專區（附原題圖解 ＆ 隨堂練習）',
    '集中收錄 12/16 ～ 12/23 老師講解過的所有高頻模擬考經典例題、完整三格變形電路圖、老師專屬算式，以及附獨立解答欄的隨堂檢核題！',
    ['12/22 基電 2', '12/21 基電 1 & 2', '12/23 電學 1 & 2', '12/16 電學 1 & 2']
  )}

  <div class="sub-banner">
    <span class="pill-solid">第三區 · 上篇</span>
    <strong>基本電學模擬考詳解專區（12/22 基電 2 ＆ 12/21 基電 1、2）</strong>
  </div>
  ${mockBasicExamples.map((ex, i) => renderExample(ex, i)).join('')}
  ${renderQuizBlock('✅ 基本電學模擬考隨堂檢核（先自己寫，再對下方解答欄！）', mockBasicQuiz)}
</section>

<section class="part-wrapper page-sec-mock-elec">
  <div class="sub-banner">
    <span class="pill-solid">第三區 · 下篇</span>
    <strong>電子學模擬考詳解專區（12/23 電學 1、2 ＆ 12/16 電學 1、2）</strong>
  </div>
  ${mockElecExamples.map((ex, i) => renderExample(ex, i)).join('')}
  ${renderQuizBlock('✅ 電子學模擬考隨堂檢核（先自己寫，再對下方解答欄！）', mockElecQuiz)}
  ${notesBox('📝 考前總錯題本 / 模擬考訂正專屬筆記區', 5)}
</section>
`;

/* =========================================================
   完整 HTML ＆ 黑白影印專用 CSS（含分區頁首 ＆ 極簡頁尾）
   ========================================================= */

const katexCssPath = 'file:///' + path.join(ROOT, 'node_modules/katex/dist/katex.min.css').replace(/\\/g, '/');

const fullHtml = `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <title>統測基電與電子學 圖解專攻版（A4黑白列印）</title>
  <link rel="stylesheet" href="${katexCssPath}" />
  <style>
    /* ========= 全域 A4 頁面設定：純淨頁尾 ＋ 分區頁首 ========= */
    @page {
      size: A4 portrait;
      margin: 15mm 13mm 14mm 13mm;
      @top-left {
        font-family: "Microsoft JhengHei", "Noto Sans TC", sans-serif;
        font-size: 7.8pt;
        font-weight: 700;
        color: #334155;
        border-bottom: 0.75pt solid #94a3b8;
        padding-bottom: 2.5pt;
        margin-bottom: 4pt;
      }
      @top-right {
        font-family: "Microsoft JhengHei", "Noto Sans TC", sans-serif;
        font-size: 7.8pt;
        color: #475569;
        border-bottom: 0.75pt solid #94a3b8;
        padding-bottom: 2.5pt;
        margin-bottom: 4pt;
      }
      @bottom-center {
        content: "第 " counter(page) " 頁 / 共 " counter(pages) " 頁";
        font-family: "Microsoft JhengHei", "Noto Sans TC", sans-serif;
        font-size: 8.2pt;
        color: #334155;
      }
    }

    /* 封面頁不顯示頁首 */
    @page :first {
      margin-top: 12mm;
      @top-left { content: none; border-bottom: none; }
      @top-right { content: none; border-bottom: none; }
    }

    /* 各章節專屬頁首：日期 ｜ 科目 ｜ 章節主題 */
    @page p-ac {
      @top-left { content: "12月21日 ｜ 基本電學 · 第 2 堂"; }
      @top-right { content: "第一區：第 8 章交流平均值與有效值正課"; }
    }
    @page p-basic1 {
      @top-left { content: "12月21日（補12/1）｜ 基本電學 · 第 1 堂"; }
      @top-right { content: "第一區：重疊功率 ／ 示波器 ／ 電感暫態"; }
    }
    @page p-basic2 {
      @top-left { content: "12月22日 ｜ 基本電學 · 第 2 堂"; }
      @top-right { content: "第一區：密爾門 ／ 環遊世界 ／ 彩虹筆 ／ 電錶擴充"; }
    }
    @page p-basic-extra {
      @top-left { content: "12月8日 ｜ 基本電學 · 第 1 ＆ 2 堂"; }
      @top-right { content: "第一區：第 7 章直流暫態與儲能 ＆ 綜合高難題"; }
    }
    @page p-basic-1229 {
      @top-left { content: "12月29日 ｜ 基本電學 · 第 1 ＆ 2 堂"; }
      @top-right { content: "第一區：🔥 最新正課 複數相量 ＆ RLC 交流阻抗拔河"; }
    }
    @page p-cmos {
      @top-left { content: "12月23日 ｜ 電子學 · 第 2 堂（最新正課）"; }
      @top-right { content: "第二區：CMOS 數位邏輯電路"; }
    }
    @page p-elec {
      @top-left { content: "12/16 ＆ 12/23 ｜ 電子學核心觀念統整"; }
      @top-right { content: "第二區：二極體 ／ 橋式檢測 ／ BJT ／ MOSFET ／ 安全常識"; }
    }
    @page p-mock-basic {
      @top-left { content: "12/21 ＆ 12/22 ｜ 基本電學模擬考"; }
      @top-right { content: "第三區：模擬考題完整詳解專區（基電篇）"; }
    }
    @page p-mock-elec {
      @top-left { content: "12/16 ＆ 12/23 ｜ 電子學模擬考"; }
      @top-right { content: "第三區：模擬考題完整詳解專區（電子學篇）"; }
    }

    .page-sec-ac { page: p-ac; }
    .page-sec-basic1 { page: p-basic1; }
    .page-sec-basic2 { page: p-basic2; }
    .sec-basic-extra { page: p-basic-extra; }
    .sec-basic-1229 { page: p-basic-1229; }
    .page-sec-cmos { page: p-cmos; }
    .page-sec-elec { page: p-elec; }
    .page-sec-mock-basic { page: p-mock-basic; }
    .page-sec-mock-elec { page: p-mock-elec; }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      padding: 0;
      font-family: "Microsoft JhengHei", "Noto Sans TC", "PingFang TC", sans-serif;
      font-size: 9.2pt;
      line-height: 1.5;
      color: #0f172a;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .inline-code {
      font-family: "Consolas", "JetBrains Mono", monospace;
      background: #f1f5f9;
      border: 1px solid #94a3b8;
      padding: 0 3px;
      border-radius: 2px;
      font-size: 0.86em;
    }

    /* ========= 封面頁 ========= */
    .cover-page {
      page-break-after: always;
    }

    .doc-header {
      border-bottom: 2.5px solid #0f172a;
      padding-bottom: 7px;
      margin-bottom: 9px;
    }

    .doc-kicker {
      font-size: 8.6pt;
      font-weight: 700;
      color: #334155;
      letter-spacing: 0.04em;
    }

    .doc-header h1 {
      margin: 2px 0 3px;
      font-size: 16.5pt;
      font-weight: 800;
      color: #0f172a;
    }

    .doc-subtitle {
      margin: 0;
      font-size: 8.4pt;
      color: #334155;
    }

    .toc-box {
      margin-bottom: 8px;
    }

    .toc-box h2 {
      font-size: 9.8pt;
      margin: 0 0 4px;
      color: #0f172a;
    }

    .clean-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.1pt;
    }

    .clean-table th, .clean-table td {
      border: 1px solid #64748b;
      padding: 3.5px 5px;
      vertical-align: middle;
    }

    .clean-table th {
      background: #e2e8f0;
      font-weight: 800;
      text-align: left;
      color: #0f172a;
    }

    .clean-table.compact th, .clean-table.compact td {
      padding: 2.5px 4.5px;
      font-size: 7.9pt;
    }

    .row-priority {
      background: #f8fafc;
    }

    /* 12/22 基電1 濃縮黃金提醒條 */
    .golden-strip {
      border: 1.4px solid #0f172a;
      border-left: 5px solid #0f172a;
      border-radius: 5px;
      padding: 6px 9px;
      background: #f8fafc;
      margin-bottom: 9px;
    }

    .golden-title {
      font-size: 8.8pt;
      font-weight: 800;
      margin-bottom: 3px;
    }

    .golden-list {
      margin: 0;
      padding-left: 16px;
      font-size: 8pt;
      line-height: 1.42;
    }

    .golden-list li {
      margin-bottom: 1.5px;
    }

    /* 4 大公式總表 */
    .cheat-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .cheat-card {
      border: 1.3px solid #334155;
      border-radius: 5px;
      padding: 7px 9px;
      background: #ffffff;
      break-inside: avoid;
    }

    .cheat-card h3 {
      margin: 0 0 4px;
      font-size: 9pt;
      font-weight: 800;
      border-bottom: 1px solid #94a3b8;
      padding-bottom: 2.5px;
    }

    .compact-list {
      margin: 0;
      padding-left: 14px;
      font-size: 7.9pt;
      line-height: 1.44;
    }

    .compact-list li {
      margin-bottom: 2.5px;
    }

    .mini-formula {
      margin-top: 4px;
      padding: 3px 5px;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 3px;
      font-size: 7.8pt;
      text-align: center;
    }

    /* ========= 三大分區橫幅 ========= */
    .part-divider {
      border: 2px solid #0f172a;
      border-top: 6px solid #0f172a;
      border-radius: 6px;
      padding: 10px 14px;
      background: #f8fafc;
      margin-bottom: 10px;
      break-inside: avoid;
    }

    .part-kicker {
      font-size: 8.2pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #334155;
    }

    .part-title {
      margin: 2px 0 4px;
      font-size: 14.5pt;
      font-weight: 800;
      color: #0f172a;
    }

    .part-desc {
      margin: 0 0 6px;
      font-size: 8.5pt;
      color: #334155;
    }

    .part-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .part-tag {
      border: 1px solid #334155;
      background: #ffffff;
      padding: 1px 7px;
      border-radius: 3px;
      font-size: 7.8pt;
      font-weight: 700;
    }

    /* ========= 單元頁首與結論框 ========= */
    .unit-banner {
      border: 1.6px solid #0f172a;
      border-radius: 6px;
      padding: 8px 11px;
      background: #ffffff;
      margin-bottom: 8px;
      break-inside: avoid;
    }

    .banner-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      align-items: center;
      font-size: 8pt;
      margin-bottom: 4px;
    }

    .pill-solid {
      background: #0f172a;
      color: #ffffff;
      padding: 1px 7px;
      border-radius: 3px;
      font-weight: 700;
    }

    .pill-outline {
      border: 1px solid #334155;
      background: #f8fafc;
      color: #0f172a;
      padding: 1px 6px;
      border-radius: 3px;
      font-weight: 700;
    }

    .unit-banner h2 {
      margin: 2px 0 3px;
      font-size: 12pt;
      font-weight: 800;
      line-height: 1.3;
    }

    .banner-summary {
      margin: 0;
      font-size: 8.4pt;
      color: #334155;
    }

    .sub-banner {
      display: flex;
      align-items: center;
      gap: 8px;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 4px;
      margin: 4px 0 9px;
      font-size: 10.5pt;
      break-after: avoid;
    }

    .takeaway-box {
      border: 1px solid #475569;
      border-left: 4px solid #0f172a;
      border-radius: 4px;
      padding: 6px 9px;
      margin-bottom: 9px;
      background: #f8fafc;
      break-inside: avoid;
    }

    .takeaway-head {
      font-weight: 800;
      font-size: 8.8pt;
      margin-bottom: 3px;
    }

    .check-list {
      list-style: none;
      margin: 0;
      padding: 0;
      font-size: 8.5pt;
    }

    .check-list li {
      display: flex;
      gap: 5px;
      margin-bottom: 2.5px;
      align-items: flex-start;
    }

    .chk {
      font-weight: 700;
      flex-shrink: 0;
    }

    /* ========= 觀念區塊 ========= */
    .concept-block {
      border: 1px solid #94a3b8;
      border-radius: 5px;
      padding: 7px 10px;
      margin-bottom: 8px;
      background: #ffffff;
      break-inside: avoid;
    }

    .concept-title-row {
      display: flex;
      align-items: center;
      gap: 6px;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 3.5px;
      margin-bottom: 5px;
    }

    .step-num {
      background: #0f172a;
      color: #ffffff;
      font-size: 7.6pt;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 3px;
      flex-shrink: 0;
    }

    .concept-title-row h3 {
      margin: 0;
      font-size: 10pt;
      font-weight: 800;
      flex: 1;
    }

    .ts-tag {
      font-family: "Consolas", "Microsoft JhengHei", monospace;
      font-size: 7.5pt;
      color: #334155;
      border: 1px solid #94a3b8;
      background: #f8fafc;
      padding: 0 5px;
      border-radius: 3px;
      flex-shrink: 0;
    }

    .intuition-strip {
      background: #f1f5f9;
      border-left: 3px solid #0f172a;
      padding: 4.5px 8px;
      border-radius: 3px;
      font-size: 8.6pt;
      margin-bottom: 5px;
    }

    .bullet-list {
      margin: 0 0 5px;
      padding-left: 16px;
      font-size: 8.7pt;
    }

    .bullet-list li {
      margin-bottom: 2.5px;
    }

    .formula-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 6px;
      margin: 5px 0;
    }

    .formula-box {
      border: 1.2px solid #0f172a;
      border-radius: 4px;
      padding: 4.5px 7px;
      background: #f8fafc;
      text-align: center;
    }

    .formula-lbl {
      font-size: 7.6pt;
      font-weight: 800;
      color: #0f172a;
      text-align: left;
      margin-bottom: 1.5px;
    }

    .formula-math .katex-display {
      margin: 2px 0;
    }

    .formula-note {
      font-size: 7.7pt;
      color: #334155;
      text-align: left;
      margin-top: 2px;
    }

    .tip-strip {
      margin-top: 5px;
      padding: 4.5px 8px;
      border: 1px dashed #0f172a;
      background: #f8fafc;
      border-radius: 4px;
      font-size: 8.4pt;
    }

    /* ========= SVG 圖解區塊 ========= */
    .diagram-box {
      margin: 6px 0;
      padding: 4px 5px 3px;
      border: 1px solid #cbd5e1;
      border-radius: 5px;
      background: #ffffff;
      break-inside: avoid;
    }

    .diagram-svg {
      display: block;
      width: 100%;
      height: auto;
      font-family: "Microsoft JhengHei", "Noto Sans TC", sans-serif;
    }

    .diagram-cap {
      margin-top: 3px;
      font-size: 7.8pt;
      font-weight: 700;
      color: #334155;
      text-align: center;
    }

    /* ========= 模擬考例題區塊 ========= */
    .example-block {
      border: 1.3px solid #334155;
      border-radius: 5px;
      padding: 7px 10px;
      margin-bottom: 8px;
      background: #ffffff;
      break-inside: avoid;
    }

    .example-head {
      display: flex;
      align-items: center;
      gap: 6px;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 3.5px;
      margin-bottom: 5px;
      font-size: 9.4pt;
    }

    .example-head strong {
      flex: 1;
    }

    .diff-tag {
      background: #0f172a;
      color: #ffffff;
      font-size: 7.4pt;
      font-weight: 700;
      padding: 1px 5px;
      border-radius: 3px;
      flex-shrink: 0;
    }

    .ex-problem {
      margin: 0 0 4.5px;
      font-size: 8.7pt;
    }

    .given-row {
      font-size: 8.1pt;
      margin-bottom: 4.5px;
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      align-items: center;
    }

    .given-chip {
      background: #f1f5f9;
      border: 1px solid #94a3b8;
      padding: 0.5px 5px;
      border-radius: 3px;
    }

    .step-list {
      margin: 4px 0 5px;
      padding-left: 17px;
      font-size: 8.5pt;
    }

    .step-list li {
      margin-bottom: 3.5px;
    }

    .st-hint {
      color: #334155;
    }

    .st-deriv {
      margin-top: 1.5px;
      padding-left: 6px;
      border-left: 2px solid #94a3b8;
    }

    .ex-ans {
      background: #f1f5f9;
      border: 1.2px solid #0f172a;
      border-radius: 4px;
      padding: 4.5px 8px;
      font-size: 8.6pt;
    }

    .ex-shortcut {
      margin-top: 2.5px;
      font-size: 8.2pt;
      color: #334155;
    }

    /* ========= 隨堂練習 ＆ 獨立解答欄 ========= */
    .section-heading {
      font-size: 9.8pt;
      font-weight: 800;
      margin: 8px 0 5px;
      padding-bottom: 2.5px;
      border-bottom: 1.5px solid #0f172a;
      break-after: avoid;
    }

    .quiz-list {
      display: grid;
      gap: 5px;
      margin-bottom: 6px;
    }

    .quiz-item {
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 5px 8px;
      font-size: 8.4pt;
      break-inside: avoid;
    }

    .q-src {
      font-size: 7.4pt;
      color: #475569;
      font-weight: 700;
    }

    .q-opts {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.5px 10px;
      margin-top: 3px;
      padding-left: 14px;
    }

    .answer-key {
      border: 1.2px solid #334155;
      background: #f8fafc;
      border-radius: 4px;
      padding: 5.5px 8px;
      font-size: 8pt;
      color: #0f172a;
      break-inside: avoid;
    }

    .ak-row {
      margin-top: 2px;
    }

    /* ========= 手寫筆記 / 驗算空白區 ========= */
    .notes-box {
      margin-top: 7px;
      border: 1px dashed #64748b;
      border-radius: 4px;
      padding: 5px 9px 7px;
      background: #ffffff;
      break-inside: avoid;
    }

    .notes-head {
      font-size: 7.8pt;
      font-weight: 700;
      color: #475569;
      margin-bottom: 3px;
    }

    .note-line {
      height: 16pt;
      border-bottom: 0.7pt dotted #94a3b8;
    }

    .katex { font-size: 1.0em; }
  </style>
</head>
<body>
  ${renderInlineMathInHtml(coverHtml)}
  ${part1Html}
  ${part2Html}
  ${part3Html}
</body>
</html>
`;

const htmlOut = path.join(PRINT_DIR, 'tongce-ee-a4-v2.html');
const pdfOut = path.join(PRINT_DIR, '統測基電與電子學_圖解專攻版_A4.pdf');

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

// Count exact PDF pages by scanning /Type /Page objects
const pdfBuf = fs.readFileSync(pdfOut);
const pdfStr = pdfBuf.toString('latin1');
const pageMatches = pdfStr.match(/\/Type\s*\/Page\b(?!s)/g);
const pageCount = pageMatches ? pageMatches.length : 'unknown';

console.log(`Generated PDF: ${pdfOut}`);
console.log(`Size: ${(stat.size / 1024).toFixed(1)} KB | Pages: ${pageCount}`);
