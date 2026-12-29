/**
 * 8 Zero-Prerequisite Beginner Foundation Circuit Diagrams (B&W High-Contrast SVG)
 * Designed assuming the student is learning each topic for the VERY FIRST TIME.
 */

const DEFS = `
  <defs>
    <marker id="fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="fa-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
`;

function rH(x, y, lbl = '', top = true) {
  return `<polyline points="${x},${y} ${x+5},${y} ${x+8},${y-5} ${x+14},${y+5} ${x+20},${y-5} ${x+26},${y+5} ${x+29},${y} ${x+34},${y}" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  ${lbl ? `<text x="${x+17}" y="${top ? y-8 : y+15}" text-anchor="middle" font-size="8.8" font-weight="700">${lbl}</text>` : ''}`;
}
function rV(x, y, lbl = '', right = true) {
  return `<polyline points="${x},${y} ${x},${y+5} ${x-5},${y+8} ${x+5},${y+14} ${x-5},${y+20} ${x+5},${y+26} ${x},${y+29} ${x},${y+34}" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  ${lbl ? `<text x="${right ? x+8 : x-8}" y="${y+20}" text-anchor="${right ? 'start' : 'end'}" font-size="8.8" font-weight="700">${lbl}</text>` : ''}`;
}
function vV(x, y, lbl = '', plusTop = true) {
  const c = y + 15;
  return `<line x1="${x}" y1="${y}" x2="${x}" y2="${c-10}" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="${x}" cy="${c}" r="10" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="${x}" y="${plusTop ? c-2 : c+7}" text-anchor="middle" font-size="9.5" font-weight="800">+</text>
  <text x="${x}" y="${plusTop ? c+8 : c-1}" text-anchor="middle" font-size="10.5" font-weight="800">−</text>
  <line x1="${x}" y1="${c+10}" x2="${x}" y2="${y+30}" stroke="#0f172a" stroke-width="1.5"/>
  ${lbl ? `<text x="${x-13}" y="${c+3}" text-anchor="end" font-size="8.8" font-weight="700">${lbl}</text>` : ''}`;
}
function iV(x, y, lbl = '', up = true) {
  const c = y + 15;
  return `<line x1="${x}" y1="${y}" x2="${x}" y2="${c-10}" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="${x}" cy="${c}" r="10" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="${x}" y1="${up ? c+5 : c-5}" x2="${x}" y2="${up ? c-5 : c+5}" stroke="#0f172a" stroke-width="1.4" marker-end="url(#fa)"/>
  <line x1="${x}" y1="${c+10}" x2="${x}" y2="${y+30}" stroke="#0f172a" stroke-width="1.5"/>
  ${lbl ? `<text x="${x-13}" y="${c+3}" text-anchor="end" font-size="8.8" font-weight="700">${lbl}</text>` : ''}`;
}
function gnd(x, y) {
  return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+6}" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="${x-8}" y1="${y+6}" x2="${x+8}" y2="${y+6}" stroke="#0f172a" stroke-width="1.7"/>
  <line x1="${x-5}" y1="${y+10}" x2="${x+5}" y2="${y+10}" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="${x-2.5}" y1="${y+14}" x2="${x+2.5}" y2="${y+14}" stroke="#0f172a" stroke-width="1.2"/>`;
}

/* =========================================================
   F1. 零基礎：密爾門標準匯流排電路 ＋ 電源轉換（並化串 ⇄ 串化並）
   ========================================================= */
export const svgFoundMillmanAndTransform = `
<svg viewBox="0 0 680 170" width="100%" class="diagram-svg">
  ${DEFS}
  <!-- Left: Standard Millman Bus -->
  <rect x="4" y="4" width="356" height="162" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="182" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 密爾門定理標準匯流排（長這樣就能直接套老師公式！）</text>
  <line x1="38" y1="38" x2="334" y2="38" stroke="#0f172a" stroke-width="2.2"/>
  <circle cx="182" cy="38" r="3.5" fill="#0f172a"/>
  <text x="182" y="32" text-anchor="middle" font-size="9" font-weight="800">目標節點 Vx</text>
  <!-- Branch 1: +V1 / R1 -->
  ${rV(56, 44, 'R1', true)}
  ${vV(56, 86, 'V1', true)}
  <line x1="56" y1="38" x2="56" y2="44" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="56" y1="78" x2="56" y2="86" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="56" y1="116" x2="56" y2="128" stroke="#0f172a" stroke-width="1.5"/>
  <text x="56" y="142" text-anchor="middle" font-size="8" font-weight="800">+V1/R1 (正朝上)</text>
  <!-- Branch 2: -V2 / R2 -->
  ${rV(144, 44, 'R2', true)}
  ${vV(144, 86, 'V2', false)}
  <line x1="144" y1="38" x2="144" y2="44" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="144" y1="78" x2="144" y2="86" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="144" y1="116" x2="144" y2="128" stroke="#0f172a" stroke-width="1.5"/>
  <text x="144" y="142" text-anchor="middle" font-size="8" font-weight="800">−V2/R2 (負朝上)</text>
  <!-- Branch 3: Pure R3 -->
  ${rV(228, 62, 'R3', true)}
  <line x1="228" y1="38" x2="228" y2="62" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="228" y1="96" x2="228" y2="128" stroke="#0f172a" stroke-width="1.5"/>
  <text x="228" y="142" text-anchor="middle" font-size="8" font-weight="700">0 (只參與並聯)</text>
  <!-- Branch 4: Current source I4 (no R!) -->
  ${iV(310, 62, 'I4', true)}
  <line x1="310" y1="38" x2="310" y2="62" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="310" y1="92" x2="310" y2="128" stroke="#0f172a" stroke-width="1.5"/>
  <text x="310" y="142" text-anchor="middle" font-size="8" font-weight="800">+I4 (不參與並聯!)</text>
  <!-- Ground rail -->
  <line x1="38" y1="128" x2="334" y2="128" stroke="#0f172a" stroke-width="2"/>
  <text x="182" y="158" text-anchor="middle" font-size="8.4" font-weight="800">Vx = (+V1/R1 − V2/R2 + I4) × (R1 // R2 // R3)</text>

  <!-- Right: Source Transformation -->
  <rect x="368" y="4" width="308" height="162" rx="6" fill="#f8fafc" stroke="#64748b"/>
  <text x="522" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 電源互換（並化串 ⇄ 串化並：正極對齊箭頭！）</text>
  <!-- Current source // R -->
  <line x1="404" y1="42" x2="480" y2="42" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="404" y1="124" x2="480" y2="124" stroke="#0f172a" stroke-width="1.6"/>
  ${iV(416, 66, 'I', true)}
  <line x1="416" y1="42" x2="416" y2="66" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="416" y1="96" x2="416" y2="124" stroke="#0f172a" stroke-width="1.5"/>
  ${rV(460, 64, 'R', true)}
  <line x1="460" y1="42" x2="460" y2="64" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="460" y1="98" x2="460" y2="124" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="480" cy="42" r="2.8" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="480" cy="124" r="2.8" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>

  <!-- Double arrow -->
  <line x1="496" y1="82" x2="536" y2="82" stroke="#0f172a" stroke-width="1.8" marker-start="url(#fa)" marker-end="url(#fa)"/>
  <text x="516" y="74" text-anchor="middle" font-size="8.5" font-weight="800">V = I·R</text>
  <text x="516" y="96" text-anchor="middle" font-size="8" font-weight="700">I = V/R</text>

  <!-- Voltage source series R -->
  <line x1="564" y1="42" x2="588" y2="42" stroke="#0f172a" stroke-width="1.6"/>
  ${rH(588, 42, 'R（不變）')}
  <line x1="622" y1="42" x2="646" y2="42" stroke="#0f172a" stroke-width="1.6"/>
  ${vV(564, 68, 'V=IR', true)}
  <line x1="564" y1="42" x2="564" y2="68" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="564" y1="98" x2="564" y2="124" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="564" y1="124" x2="646" y2="124" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="646" cy="42" r="2.8" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="646" cy="124" r="2.8" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="522" y="152" text-anchor="middle" font-size="8.2" fill="#334155">口訣：箭頭指哪裡，電壓源的「＋」就朝哪裡；電阻值 R 完全不變！</text>
</svg>
`;

/* =========================================================
   F2. 零基礎：重疊定理去電源規則（電壓源短路／電流源開路）
   ========================================================= */
export const svgFoundSuperposition = `
<svg viewBox="0 0 680 144" width="100%" class="diagram-svg">
  ${DEFS}
  <!-- Rule 1: Voltage source -> Short -->
  <rect x="4" y="4" width="214" height="136" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="111" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 不考慮「電壓源」→ 變短路！</text>
  ${vV(56, 52, 'Vs', true)}
  <line x1="56" y1="38" x2="56" y2="52" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="56" y1="82" x2="56" y2="104" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="82" y1="68" x2="126" y2="68" stroke="#0f172a" stroke-width="1.8" marker-end="url(#fa)"/>
  <text x="104" y="61" text-anchor="middle" font-size="8" font-weight="700">令 Vs=0V</text>
  <line x1="154" y1="38" x2="154" y2="104" stroke="#0f172a" stroke-width="2.6"/>
  <circle cx="154" cy="38" r="3" fill="#0f172a"/>
  <circle cx="154" cy="104" r="3" fill="#0f172a"/>
  <text x="172" y="72" font-size="8.5" font-weight="800">直接畫</text>
  <text x="172" y="84" font-size="8.5" font-weight="800">一條線</text>
  <text x="111" y="126" text-anchor="middle" font-size="8.2" fill="#334155">0V = 沒電位差 = 導線短路</text>

  <!-- Rule 2: Current source -> Open -->
  <rect x="226" y="4" width="214" height="136" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="333" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 不考慮「電流源」→ 變開路！</text>
  ${iV(278, 52, 'Is', true)}
  <line x1="278" y1="38" x2="278" y2="52" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="278" y1="82" x2="278" y2="104" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="304" y1="68" x2="348" y2="68" stroke="#0f172a" stroke-width="1.8" marker-end="url(#fa)"/>
  <text x="326" y="61" text-anchor="middle" font-size="8" font-weight="700">令 Is=0A</text>
  <line x1="376" y1="38" x2="376" y2="54" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="376" cy="56" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="376" cy="86" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="376" y1="88" x2="376" y2="104" stroke="#0f172a" stroke-width="1.8"/>
  <text x="394" y="72" font-size="8.5" font-weight="800">整條拔掉</text>
  <text x="394" y="84" font-size="8.5" font-weight="800">斷開開路</text>
  <text x="333" y="126" text-anchor="middle" font-size="8.2" fill="#334155">0A = 沒有電流 = 斷開開路</text>

  <!-- Rule 3: Power cannot add -->
  <rect x="448" y="4" width="228" height="136" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <text x="562" y="19" text-anchor="middle" font-size="9.5" font-weight="800">③ 為什麼功率不能直接 4W + 16W？</text>
  <text x="460" y="42" font-size="8.5">• 電源1單獨：產生電壓 V1（例：P1=4W）</text>
  <text x="460" y="58" font-size="8.5">• 電源2單獨：產生電壓 V2（例：P2=16W）</text>
  <text x="460" y="74" font-size="8.5" font-weight="800">• 同時開啟：電壓可以加 → V總 = V1 + V2</text>
  <rect x="460" y="84" width="204" height="44" rx="4" fill="#fff" stroke="#0f172a"/>
  <text x="562" y="100" text-anchor="middle" font-size="8.6" font-weight="800">P總 = (V1+V2)²/R = (√P1 ± √P2)²</text>
  <text x="562" y="117" text-anchor="middle" font-size="8.5" font-weight="800">= (√4 + √16)² = (2 + 4)² = 36W !</text>
</svg>
`;

/* =========================================================
   F3. 零基礎：第 7 章電容／電感直流暫態 2×2 短路開路圖解
   ========================================================= */
export const svgFoundTransient2x2 = `
<svg viewBox="0 0 680 156" width="100%" class="diagram-svg">
  ${DEFS}
  <rect x="4" y="4" width="672" height="148" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="340" y="19" text-anchor="middle" font-size="9.8" font-weight="800">零基礎必背 2×2 圖解：電容 C 與電感 L 在「剛接通瞬間 t=0⁺」vs「充飽穩態 t=∞」長怎樣？</text>
  <!-- Grid dividers -->
  <line x1="12" y1="26" x2="668" y2="26" stroke="#94a3b8"/>
  <line x1="12" y1="88" x2="668" y2="88" stroke="#94a3b8"/>
  <line x1="340" y1="26" x2="340" y2="148" stroke="#94a3b8"/>

  <!-- Top-left: Capacitor t=0+ -> SHORT -->
  <text x="20" y="42" font-size="9" font-weight="800">⚡ 電容 C — 剛接通瞬間 (t = 0⁺)：視為「短路」！</text>
  <!-- Cap symbol -->
  <line x1="34" y1="64" x2="62" y2="64" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="62" y1="53" x2="62" y2="75" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="69" y1="53" x2="69" y2="75" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="69" y1="64" x2="96" y2="64" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="108" y1="64" x2="140" y2="64" stroke="#0f172a" stroke-width="1.6" marker-end="url(#fa)"/>
  <!-- Short wire -->
  <line x1="154" y1="64" x2="226" y2="64" stroke="#0f172a" stroke-width="3"/>
  <circle cx="154" cy="64" r="3" fill="#0f172a"/>
  <circle cx="226" cy="64" r="3" fill="#0f172a"/>
  <text x="190" y="57" text-anchor="middle" font-size="8.5" font-weight="800">畫一條黑線 (VC=0)</text>
  <text x="236" y="68" font-size="8" fill="#334155">並聯電阻直接被短路！</text>

  <!-- Top-right: Capacitor t=inf -> OPEN -->
  <text x="352" y="42" font-size="9" font-weight="800">⚡ 電容 C — 充飽穩態 (t = ∞)：視為「開路」！</text>
  <line x1="366" y1="64" x2="394" y2="64" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="394" y1="53" x2="394" y2="75" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="401" y1="53" x2="401" y2="75" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="401" y1="64" x2="428" y2="64" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="440" y1="64" x2="472" y2="64" stroke="#0f172a" stroke-width="1.6" marker-end="url(#fa)"/>
  <!-- Open -->
  <line x1="486" y1="64" x2="508" y2="64" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="510" cy="64" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="524" y="68" text-anchor="middle" font-size="11" font-weight="800">✕</text>
  <circle cx="538" cy="64" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="540" y1="64" x2="562" y2="64" stroke="#0f172a" stroke-width="1.8"/>
  <text x="572" y="62" font-size="8" font-weight="800">打叉斷開 (IC=0)</text>
  <text x="572" y="74" font-size="7.8" fill="#334155">注意：VC ≠ 0V！</text>

  <!-- Bottom-left: Inductor t=0+ -> OPEN -->
  <text x="20" y="104" font-size="9" font-weight="800">🧲 電感 L — 剛接通瞬間 (t = 0⁺)：視為「開路」！</text>
  <path d="M 34 126 L 46 126 Q 51 114 56 126 Q 61 114 66 126 Q 71 114 76 126 Q 81 114 86 126 L 96 126" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="108" y1="126" x2="140" y2="126" stroke="#0f172a" stroke-width="1.6" marker-end="url(#fa)"/>
  <line x1="154" y1="126" x2="176" y2="126" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="178" cy="126" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="192" y="130" text-anchor="middle" font-size="11" font-weight="800">✕</text>
  <circle cx="206" cy="126" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="208" y1="126" x2="230" y2="126" stroke="#0f172a" stroke-width="1.8"/>
  <text x="238" y="124" font-size="8" font-weight="800">冷次定律反抗 (IL=0)</text>
  <text x="238" y="136" font-size="7.8" fill="#334155">此時 VL = VTH！</text>

  <!-- Bottom-right: Inductor t=inf -> SHORT -->
  <text x="352" y="104" font-size="9" font-weight="800">🧲 電感 L — 充飽穩態 (t = ∞)：視為「短路」！</text>
  <path d="M 366 126 L 378 126 Q 383 114 388 126 Q 393 114 398 126 Q 403 114 408 126 Q 413 114 418 126 L 428 126" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="440" y1="126" x2="472" y2="126" stroke="#0f172a" stroke-width="1.6" marker-end="url(#fa)"/>
  <line x1="486" y1="126" x2="558" y2="126" stroke="#0f172a" stroke-width="3"/>
  <circle cx="486" cy="126" r="3" fill="#0f172a"/>
  <circle cx="558" cy="126" r="3" fill="#0f172a"/>
  <text x="522" y="119" text-anchor="middle" font-size="8.5" font-weight="800">畫一條黑線 (VL=0)</text>
  <text x="568" y="130" font-size="8" fill="#334155">IL = VTH / RTH</text>
</svg>
`;

/* =========================================================
   F4. 零基礎：二極體等效模型 ＋ 橋式 vs 中心抽頭整流 PIV 對照圖
   ========================================================= */
export const svgFoundDiodeRectifier = `
<svg viewBox="0 0 680 162" width="100%" class="diagram-svg">
  ${DEFS}
  <!-- Left: Diode forward/reverse & real model -->
  <rect x="4" y="4" width="212" height="154" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="110" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 二極體導通模型（矽 Vγ=0.7V）</text>
  <!-- Diode symbol -->
  <line x1="22" y1="54" x2="50" y2="54" stroke="#0f172a" stroke-width="1.6"/>
  <polygon points="50,45 50,63 66,54" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="66" y1="45" x2="66" y2="63" stroke="#0f172a" stroke-width="2"/>
  <line x1="66" y1="54" x2="88" y2="54" stroke="#0f172a" stroke-width="1.6"/>
  <text x="36" y="44" text-anchor="middle" font-size="8" font-weight="800">P(+)</text>
  <text x="78" y="44" text-anchor="middle" font-size="8" font-weight="800">N(−)</text>
  <line x1="94" y1="54" x2="112" y2="54" stroke="#0f172a" stroke-width="1.5" marker-end="url(#fa)"/>
  <!-- Equivalent: 0.7V battery + rf -->
  <line x1="118" y1="54" x2="130" y2="54" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="130" y1="44" x2="130" y2="64" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="136" y1="49" x2="136" y2="59" stroke="#0f172a" stroke-width="1.5"/>
  <text x="133" y="76" text-anchor="middle" font-size="8" font-weight="800">0.7V</text>
  <line x1="136" y1="54" x2="148" y2="54" stroke="#0f172a" stroke-width="1.5"/>
  ${rH(148, 54, 'rf', true)}
  <line x1="182" y1="54" x2="202" y2="54" stroke="#0f172a" stroke-width="1.5"/>
  <rect x="14" y="88" width="192" height="60" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="22" y="103" font-size="8.2" font-weight="700">• 順偏 (P＞N)：過 0.7V 過路費導通</text>
  <text x="22" y="118" font-size="8.2" font-weight="700">• 逆偏 (P＜N)：直接開路斷開 (I=0)</text>
  <text x="22" y="133" font-size="8.2" fill="#334155">• 溫度↑10°C → 逆向漏電 IS 翻 2 倍</text>

  <!-- Middle: Bridge Rectifier PIV = Vm -->
  <rect x="224" y="4" width="222" height="154" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="335" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 橋式全波整流（4顆，PIV = Vm）</text>
  <polygon points="335,34 385,78 335,122 285,78" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
  <text x="272" y="81" text-anchor="end" font-size="8.5" font-weight="800">AC</text>
  <text x="335" y="82" text-anchor="middle" font-size="8.5" font-weight="800">每次2顆導通</text>
  <line x1="385" y1="78" x2="432" y2="78" stroke="#0f172a" stroke-width="1.6"/>
  <text x="418" y="72" text-anchor="middle" font-size="8.5" font-weight="800">RL</text>
  <text x="335" y="138" text-anchor="middle" font-size="8.3" font-weight="800">不需中心抽頭｜斷1顆全波變半波(60Hz)</text>
  <text x="335" y="151" text-anchor="middle" font-size="8.2" fill="#334155">每顆逆向耐壓僅需承受 1 倍 Vm</text>

  <!-- Right: Center-Tap Full Wave PIV = 2Vm -->
  <rect x="454" y="4" width="222" height="154" rx="6" fill="#f8fafc" stroke="#64748b"/>
  <text x="565" y="19" text-anchor="middle" font-size="9.5" font-weight="800">③ 中心抽頭全波（2顆，PIV = 2Vm）</text>
  <!-- Transformer secondary with center tap -->
  <rect x="472" y="40" width="28" height="74" rx="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="486" y="62" text-anchor="middle" font-size="8" font-weight="700">Vm</text>
  <text x="486" y="98" text-anchor="middle" font-size="8" font-weight="700">Vm</text>
  <!-- Top D1 -->
  <line x1="500" y1="46" x2="532" y2="46" stroke="#0f172a" stroke-width="1.5"/>
  <polygon points="532,39 532,53 545,46" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="545" y1="39" x2="545" y2="53" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="545" y1="46" x2="588" y2="46" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Bottom D2 -->
  <line x1="500" y1="108" x2="532" y2="108" stroke="#0f172a" stroke-width="1.5"/>
  <polygon points="532,101 532,115 545,108" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="545" y1="101" x2="545" y2="115" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="545" y1="108" x2="588" y2="108" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Center tap ground & RL -->
  <line x1="500" y1="77" x2="554" y2="77" stroke="#0f172a" stroke-width="1.5"/>
  ${gnd(554, 77)}
  <line x1="588" y1="46" x2="588" y2="108" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="588" y1="77" x2="628" y2="77" stroke="#0f172a" stroke-width="1.5"/>
  ${rV(628, 77, 'RL', true)}
  ${gnd(628, 111)}
  <text x="565" y="138" text-anchor="middle" font-size="8.3" font-weight="800">導通那顆拉到 +Vm，另端為 −Vm</text>
  <text x="565" y="151" text-anchor="middle" font-size="8.2" font-weight="800">⇒ 截止二極體承受壓差 = 2Vm !</text>
</svg>
`;

/* =========================================================
   F5. 零基礎：π 型濾波器電路圖（隔交流、通直流原理）
   ========================================================= */
export const svgFoundPiFilter = `
<svg viewBox="0 0 640 132" width="100%" class="diagram-svg">
  ${DEFS}
  <rect x="4" y="4" width="632" height="124" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="320" y="19" text-anchor="middle" font-size="9.5" font-weight="800">π 型濾波器（C1 − L − C2）原理圖：為何加電感 L 能大幅降低漣波？</text>
  <!-- Input -->
  <text x="52" y="54" text-anchor="middle" font-size="8.5" font-weight="800">整流輸出</text>
  <text x="52" y="66" text-anchor="middle" font-size="8">(DC+AC漣波)</text>
  <line x1="90" y1="56" x2="178" y2="56" stroke="#0f172a" stroke-width="1.8"/>
  <!-- C1 -->
  <circle cx="134" cy="56" r="3" fill="#0f172a"/>
  <line x1="134" y1="56" x2="134" y2="76" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="124" y1="76" x2="144" y2="76" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="124" y1="82" x2="144" y2="82" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="134" y1="82" x2="134" y2="104" stroke="#0f172a" stroke-width="1.6"/>
  <text x="148" y="83" font-size="8.5" font-weight="800">C1</text>
  <!-- L (choke) -->
  <path d="M 178 56 Q 186 42 194 56 Q 202 42 210 56 Q 218 42 226 56 Q 234 42 242 56" fill="none" stroke="#0f172a" stroke-width="2"/>
  <text x="210" y="38" text-anchor="middle" font-size="8.8" font-weight="800">電感 L (阻擋交流!)</text>
  <line x1="242" y1="56" x2="364" y2="56" stroke="#0f172a" stroke-width="1.8"/>
  <!-- DC pass arrow -->
  <line x1="184" y1="68" x2="236" y2="68" stroke="#0f172a" stroke-width="1.4" marker-end="url(#fa)"/>
  <text x="210" y="80" text-anchor="middle" font-size="7.8" font-weight="700">直流直通(XL=0)</text>
  <!-- C2 -->
  <circle cx="284" cy="56" r="3" fill="#0f172a"/>
  <line x1="284" y1="56" x2="284" y2="76" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="274" y1="76" x2="294" y2="76" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="274" y1="82" x2="294" y2="82" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="284" y1="82" x2="284" y2="104" stroke="#0f172a" stroke-width="1.6"/>
  <text x="298" y="83" font-size="8.5" font-weight="800">C2</text>
  <!-- RL -->
  ${rV(348, 62, 'RL', true)}
  <line x1="348" y1="56" x2="348" y2="62" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="348" y1="96" x2="348" y2="104" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="90" y1="104" x2="364" y2="104" stroke="#0f172a" stroke-width="1.8"/>

  <!-- Explanation box right -->
  <rect x="394" y="32" width="230" height="84" rx="5" fill="#f8fafc" stroke="#0f172a"/>
  <text x="509" y="48" text-anchor="middle" font-size="9" font-weight="800">雙重夾殺交流漣波原理</text>
  <text x="404" y="65" font-size="8.3">• <tspan font-weight="800">串聯電感 L</tspan>：對交流 XL=2πfL 很大</text>
  <text x="412" y="78" font-size="8.1" fill="#334155">→ 擋住交流漣波、只放直流通過！</text>
  <text x="404" y="94" font-size="8.3">• <tspan font-weight="800">並聯電容 C</tspan>：對交流 XC 很小</text>
  <text x="412" y="107" font-size="8.1" fill="#334155">→ 把漏網的交流雜訊直接旁路到地！</text>
</svg>
`;

/* =========================================================
   F6. 零基礎：BJT 雙接面結構 ＋ CE / CB / CC 三組態基礎電路對照圖
   ========================================================= */
export const svgFoundBjtConfigs = `
<svg viewBox="0 0 680 164" width="100%" class="diagram-svg">
  ${DEFS}
  <!-- 1. NPN = 2 back-to-back diodes -->
  <rect x="4" y="4" width="166" height="156" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <text x="87" y="19" text-anchor="middle" font-size="9.2" font-weight="800">① NPN 雙接面直覺圖</text>
  <rect x="30" y="36" width="114" height="28" rx="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="87" y="54" text-anchor="middle" font-size="9" font-weight="800">C (N型集極)</text>
  <rect x="30" y="64" width="114" height="28" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
  <text x="87" y="82" text-anchor="middle" font-size="9" font-weight="800">B (P型基極)</text>
  <rect x="30" y="92" width="114" height="28" rx="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="87" y="110" text-anchor="middle" font-size="9" font-weight="800">E (N型射極)</text>
  <text x="150" y="68" font-size="8" font-weight="800">JC</text>
  <text x="150" y="96" font-size="8" font-weight="800">JE</text>
  <text x="87" y="136" text-anchor="middle" font-size="8" font-weight="700">主動：JE順(VB＞VE) JC逆</text>
  <text x="87" y="149" text-anchor="middle" font-size="8" font-weight="700">飽和：JE順 ＋ JC順</text>

  <!-- 2. CE (Common Emitter) -->
  <rect x="176" y="4" width="162" height="156" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="257" y="19" text-anchor="middle" font-size="9.2" font-weight="800">② CE 共射極（唯一反相）</text>
  <circle cx="257" cy="78" r="14" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="251" y1="68" x2="251" y2="88" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="251" y1="73" x2="269" y2="62" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="251" y1="83" x2="269" y2="94" stroke="#0f172a" stroke-width="1.5" marker-end="url(#fa)"/>
  <!-- Input at B -->
  <line x1="210" y1="78" x2="251" y2="78" stroke="#0f172a" stroke-width="1.6"/>
  <text x="206" y="81" text-anchor="end" font-size="8.5" font-weight="800">Vi(進B)</text>
  <!-- Output at C -->
  <line x1="269" y1="42" x2="269" y2="62" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="269" y1="54" x2="302" y2="54" stroke="#0f172a" stroke-width="1.6"/>
  <text x="305" y="57" font-size="8.5" font-weight="800">Vo(出C)</text>
  <!-- Ground at E -->
  <line x1="269" y1="94" x2="269" y2="108" stroke="#0f172a" stroke-width="1.6"/>
  ${gnd(269, 108)}
  <text x="257" y="138" text-anchor="middle" font-size="8.2" font-weight="800">E 接地共用｜最常用放大器</text>
  <text x="257" y="151" text-anchor="middle" font-size="8" fill="#334155">增益 β、反相(−)</text>

  <!-- 3. CC (Common Collector) -->
  <rect x="344" y="4" width="162" height="156" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="425" y="19" text-anchor="middle" font-size="9.2" font-weight="800">③ CC 共集極（射極隨耦）</text>
  <circle cx="425" cy="78" r="14" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="419" y1="68" x2="419" y2="88" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="419" y1="73" x2="437" y2="62" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="419" y1="83" x2="437" y2="94" stroke="#0f172a" stroke-width="1.5" marker-end="url(#fa)"/>
  <!-- Input at B -->
  <line x1="378" y1="78" x2="419" y2="78" stroke="#0f172a" stroke-width="1.6"/>
  <text x="374" y="81" text-anchor="end" font-size="8.5" font-weight="800">Vi(進B)</text>
  <!-- C to VCC (AC GND) -->
  <line x1="437" y1="42" x2="437" y2="62" stroke="#0f172a" stroke-width="1.6"/>
  <text x="437" y="38" text-anchor="middle" font-size="8" font-weight="700">+VCC(交流地)</text>
  <!-- Output at E -->
  <line x1="437" y1="94" x2="437" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="437" y1="102" x2="468" y2="102" stroke="#0f172a" stroke-width="1.6"/>
  <text x="470" y="105" font-size="8.5" font-weight="800">Vo(出E)</text>
  <text x="425" y="138" text-anchor="middle" font-size="8.2" font-weight="800">C 共用｜高Zi、低Zo阻抗匹配</text>
  <text x="425" y="151" text-anchor="middle" font-size="8" fill="#334155">Av ≈ 1、同相(+)</text>

  <!-- 4. CB (Common Base) -->
  <rect x="512" y="4" width="164" height="156" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="594" y="19" text-anchor="middle" font-size="9.2" font-weight="800">④ CB 共基極（高頻無米勒）</text>
  <circle cx="594" cy="78" r="14" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="584" y1="84" x2="604" y2="84" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="589" y1="84" x2="576" y2="68" stroke="#0f172a" stroke-width="1.5" marker-end="url(#fa)"/>
  <line x1="599" y1="84" x2="612" y2="68" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Input at E (left) -->
  <line x1="548" y1="68" x2="576" y2="68" stroke="#0f172a" stroke-width="1.6"/>
  <text x="546" y="71" text-anchor="end" font-size="8.5" font-weight="800">Vi(進E)</text>
  <!-- Output at C (right) -->
  <line x1="612" y1="68" x2="640" y2="68" stroke="#0f172a" stroke-width="1.6"/>
  <text x="642" y="71" font-size="8.5" font-weight="800">Vo(出C)</text>
  <!-- Ground at B -->
  <line x1="594" y1="84" x2="594" y2="108" stroke="#0f172a" stroke-width="1.6"/>
  ${gnd(594, 108)}
  <text x="594" y="138" text-anchor="middle" font-size="8.2" font-weight="800">B 接地共用｜低Zi、高Zo</text>
  <text x="594" y="151" text-anchor="middle" font-size="8" fill="#334155">增益 α、同相(+)</text>
</svg>
`;

/* =========================================================
   F7. 零基礎：MOSFET 符號辨認（增強虛線／空乏實線、NMOS vs PMOS）
   ========================================================= */
export const svgFoundMosfetSymbols = `
<svg viewBox="0 0 680 154" width="100%" class="diagram-svg">
  ${DEFS}
  <!-- 1. E-NMOS (dashed channel, arrow in) -->
  <rect x="4" y="4" width="164" height="146" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="86" y="19" text-anchor="middle" font-size="9" font-weight="800">① 增強型 NMOS（虛線）</text>
  <!-- Gate -->
  <line x1="34" y1="68" x2="64" y2="68" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="64" y1="46" x2="64" y2="90" stroke="#0f172a" stroke-width="2"/>
  <text x="28" y="71" text-anchor="end" font-size="8.5" font-weight="800">G</text>
  <!-- Dashed channel (3 segments) -->
  <line x1="72" y1="46" x2="72" y2="56" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="72" y1="63" x2="72" y2="73" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="72" y1="80" x2="72" y2="90" stroke="#0f172a" stroke-width="2.2"/>
  <!-- D & S -->
  <polyline points="72,51 102,51 102,36" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <polyline points="72,85 102,85 102,102" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="94" y1="68" x2="76" y2="68" stroke="#0f172a" stroke-width="1.5" marker-end="url(#fa)"/>
  <line x1="94" y1="68" x2="94" y2="85" stroke="#0f172a" stroke-width="1.4"/>
  <text x="110" y="42" font-size="8.5" font-weight="800">D</text>
  <text x="110" y="100" font-size="8.5" font-weight="800">S</text>
  <text x="86" y="122" text-anchor="middle" font-size="8" font-weight="800">天生沒通道 → 虛線</text>
  <text x="86" y="136" text-anchor="middle" font-size="7.8" fill="#334155">需 VGS ＞ VT 才導通</text>

  <!-- 2. D-NMOS (solid channel) -->
  <rect x="174" y="4" width="164" height="146" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="256" y="19" text-anchor="middle" font-size="9" font-weight="800">② 空乏型 NMOS（實線）</text>
  <line x1="204" y1="68" x2="234" y2="68" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="234" y1="46" x2="234" y2="90" stroke="#0f172a" stroke-width="2"/>
  <text x="198" y="71" text-anchor="end" font-size="8.5" font-weight="800">G</text>
  <!-- Solid channel -->
  <line x1="242" y1="46" x2="242" y2="90" stroke="#0f172a" stroke-width="2.6"/>
  <polyline points="242,51 272,51 272,36" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <polyline points="242,85 272,85 272,102" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="264" y1="68" x2="246" y2="68" stroke="#0f172a" stroke-width="1.5" marker-end="url(#fa)"/>
  <line x1="264" y1="68" x2="264" y2="85" stroke="#0f172a" stroke-width="1.4"/>
  <text x="280" y="42" font-size="8.5" font-weight="800">D</text>
  <text x="280" y="100" font-size="8.5" font-weight="800">S</text>
  <text x="256" y="122" text-anchor="middle" font-size="8" font-weight="800">天生有通道 → 實線</text>
  <text x="256" y="136" text-anchor="middle" font-size="7.8" fill="#334155">VGS=0 有 IDSS｜可增強/空乏</text>

  <!-- 3. PMOS (circle on gate / arrow out) -->
  <rect x="344" y="4" width="164" height="146" rx="6" fill="#f8fafc" stroke="#64748b"/>
  <text x="426" y="19" text-anchor="middle" font-size="9" font-weight="800">③ PMOS（輸入 0 導通！）</text>
  <line x1="372" y1="68" x2="394" y2="68" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="399" cy="68" r="4.5" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="406" y1="46" x2="406" y2="90" stroke="#0f172a" stroke-width="2"/>
  <line x1="414" y1="46" x2="414" y2="90" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="10 5"/>
  <polyline points="414,51 444,51 444,36" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <polyline points="414,85 444,85 444,102" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <text x="452" y="42" font-size="8.5" font-weight="800">S(接VDD)</text>
  <text x="452" y="100" font-size="8.5" font-weight="800">D</text>
  <text x="426" y="122" text-anchor="middle" font-size="8" font-weight="800">CMOS 上半部專用（泡泡=0通）</text>
  <text x="426" y="136" text-anchor="middle" font-size="7.8" fill="#334155">與 NMOS 永遠一開一關！</text>

  <!-- 4. Active load NMOS -->
  <rect x="514" y="4" width="162" height="146" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="595" y="19" text-anchor="middle" font-size="9" font-weight="800">④ 主動負載（G-D 相接）</text>
  <line x1="595" y1="36" x2="595" y2="52" stroke="#0f172a" stroke-width="1.6"/>
  <rect x="572" y="52" width="46" height="32" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
  <text x="595" y="72" text-anchor="middle" font-size="8.5" font-weight="800">MOS</text>
  <path d="M 595 44 L 556 44 L 556 68 L 572 68" fill="none" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="595" y1="84" x2="595" y2="102" stroke="#0f172a" stroke-width="1.6"/>
  <text x="626" y="71" font-size="8.5" font-weight="800">≈ 電阻</text>
  <text x="595" y="122" text-anchor="middle" font-size="8" font-weight="800">自己接自己 = 當負載電阻</text>
  <text x="595" y="136" text-anchor="middle" font-size="7.8" fill="#334155">IC 裡省面積、必在飽和區</text>
</svg>
`;

/* =========================================================
   F8. 零基礎：電阻串聯安全耐壓上限 ＋ 串聯燈泡亮度比較電路圖
   ========================================================= */
export const svgFoundSeriesSafetyAndBulb = `
<svg viewBox="0 0 680 138" width="100%" class="diagram-svg">
  ${DEFS}
  <!-- Left: Series resistors max voltage -->
  <rect x="4" y="4" width="332" height="130" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="170" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 電阻串聯耐壓上限（12/23 電學2：取較小安全電流！）</text>
  <line x1="36" y1="58" x2="72" y2="58" stroke="#0f172a" stroke-width="1.6"/>
  ${rH(72, 58, '100Ω, 100W')}
  <line x1="106" y1="58" x2="188" y2="58" stroke="#0f172a" stroke-width="1.6"/>
  ${rH(188, 58, '100Ω, 400W')}
  <line x1="222" y1="58" x2="296" y2="58" stroke="#0f172a" stroke-width="1.6"/>
  <text x="89" y="76" text-anchor="middle" font-size="8.2" font-weight="800">I1(max) = 1A ★</text>
  <text x="205" y="76" text-anchor="middle" font-size="8.2" font-weight="700">I2(max) = 2A</text>
  <line x1="126" y1="46" x2="168" y2="46" stroke="#0f172a" stroke-width="1.5" marker-end="url(#fa)"/>
  <text x="147" y="41" text-anchor="middle" font-size="8.2" font-weight="800">只能取 1A!</text>
  <text x="170" y="102" text-anchor="middle" font-size="8.4" fill="#334155">串聯電流相同：若通 2A，左邊 100W 會立刻燒毀！</text>
  <text x="170" y="119" text-anchor="middle" font-size="8.8" font-weight="800">安全總電壓上限 = 1A × (100Ω + 100Ω) = 200V</text>

  <!-- Right: Series bulbs brightness -->
  <rect x="344" y="4" width="332" height="130" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <text x="510" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 燈泡串聯比亮度（12/23 電學2：串聯看 P = I²R！）</text>
  <line x1="380" y1="58" x2="430" y2="58" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="448" cy="58" r="16" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="448" y="61" text-anchor="middle" font-size="8.5" font-weight="800">100W</text>
  <text x="448" y="86" text-anchor="middle" font-size="8" font-weight="700">R1 = 121Ω</text>
  <line x1="464" y1="58" x2="554" y2="58" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="490" y1="48" x2="530" y2="48" stroke="#0f172a" stroke-width="1.4" marker-end="url(#fa)"/>
  <text x="510" y="43" text-anchor="middle" font-size="8" font-weight="800">I 相同</text>
  <circle cx="572" cy="58" r="16" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2"/>
  <text x="572" y="61" text-anchor="middle" font-size="8.5" font-weight="800">50W★</text>
  <text x="572" y="86" text-anchor="middle" font-size="8" font-weight="800">R2 = 242Ω(亮!)</text>
  <line x1="588" y1="58" x2="640" y2="58" stroke="#0f172a" stroke-width="1.6"/>
  <text x="510" y="106" text-anchor="middle" font-size="8.3" fill="#334155">由 R = V²/P 算出額定瓦數越小、電阻越大！</text>
  <text x="510" y="121" text-anchor="middle" font-size="8.6" font-weight="800">串聯電流 I 相同 ⇒ R 越大、P=I²R 越大 ⇒ 50W 比較亮！</text>
</svg>
`;
