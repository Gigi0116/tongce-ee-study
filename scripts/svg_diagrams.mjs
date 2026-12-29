/**
 * High-contrast Black & White Vector Circuit & Waveform Diagrams (SVG)
 * Engineered specifically for A4 grayscale photocopying & pen annotations.
 */

const ARROW_DEFS = `
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="arr-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <pattern id="hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#94a3b8" stroke-width="1.2"/>
    </pattern>
  </defs>
`;

function resH(x, y, label = '', top = true) {
  return `
    <polyline points="${x},${y} ${x+6},${y} ${x+9},${y-5} ${x+15},${y+5} ${x+21},${y-5} ${x+27},${y+5} ${x+30},${y} ${x+36},${y}"
      fill="none" stroke="#0f172a" stroke-width="1.6"/>
    ${label ? `<text x="${x+18}" y="${top ? y-9 : y+16}" text-anchor="middle" font-size="9.5" font-weight="700">${label}</text>` : ''}
  `;
}

function resV(x, y, label = '', right = true) {
  return `
    <polyline points="${x},${y} ${x},${y+6} ${x-5},${y+9} ${x+5},${y+15} ${x-5},${y+21} ${x+5},${y+27} ${x},${y+30} ${x},${y+36}"
      fill="none" stroke="#0f172a" stroke-width="1.6"/>
    ${label ? `<text x="${right ? x+9 : x-9}" y="${y+21}" text-anchor="${right ? 'start' : 'end'}" font-size="9.5" font-weight="700">${label}</text>` : ''}
  `;
}

function vsrcV(x, y, label = '', plusTop = true) {
  const cy = y + 16;
  return `
    <line x1="${x}" y1="${y}" x2="${x}" y2="${cy-11}" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="${x}" cy="${cy}" r="11" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="${x}" y="${plusTop ? cy-2 : cy+8}" text-anchor="middle" font-size="10" font-weight="800">+</text>
    <text x="${x}" y="${plusTop ? cy+9 : cy-1}" text-anchor="middle" font-size="11" font-weight="800">−</text>
    <line x1="${x}" y1="${cy+11}" x2="${x}" y2="${y+32}" stroke="#0f172a" stroke-width="1.6"/>
    ${label ? `<text x="${x-14}" y="${cy+4}" text-anchor="end" font-size="9.5" font-weight="700">${label}</text>` : ''}
  `;
}

function isrcV(x, y, label = '', up = true) {
  const cy = y + 16;
  return `
    <line x1="${x}" y1="${y}" x2="${x}" y2="${cy-11}" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="${x}" cy="${cy}" r="11" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="${x}" y1="${up ? cy+6 : cy-6}" x2="${x}" y2="${up ? cy-5 : cy+5}" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
    <line x1="${x}" y1="${cy+11}" x2="${x}" y2="${y+32}" stroke="#0f172a" stroke-width="1.6"/>
    ${label ? `<text x="${x-14}" y="${cy+4}" text-anchor="end" font-size="9.5" font-weight="700">${label}</text>` : ''}
  `;
}

function gnd(x, y) {
  return `
    <line x1="${x}" y1="${y}" x2="${x}" y2="${y+7}" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="${x-9}" y1="${y+7}" x2="${x+9}" y2="${y+7}" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="${x-6}" y1="${y+11}" x2="${x+6}" y2="${y+11}" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="${x-3}" y1="${y+15}" x2="${x+3}" y2="${y+15}" stroke="#0f172a" stroke-width="1.3"/>
  `;
}

/* =========================================================
   1. 12/22 基電2 第 15 題：最大功率轉移（3 格變形連環圖）
   ========================================================= */
export const svgMaxPowerSteps = `
<svg viewBox="0 0 680 170" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- Box 1: Original -->
  <rect x="4" y="4" width="212" height="162" rx="6" fill="#fff" stroke="#64748b" stroke-width="1"/>
  <text x="110" y="19" text-anchor="middle" font-size="10" font-weight="800">① 原始電路（兩組並聯電流源）</text>
  <line x1="36" y1="38" x2="54" y2="38" stroke="#0f172a" stroke-width="1.6"/>
  ${resH(54, 38, '6Ω')}
  <line x1="90" y1="38" x2="150" y2="38" stroke="#0f172a" stroke-width="1.6"/>
  ${resH(150, 38, '7Ω')}
  <line x1="186" y1="38" x2="202" y2="38" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="202" cy="38" r="2.5" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <!-- 36V left -->
  <line x1="36" y1="38" x2="36" y2="64" stroke="#0f172a" stroke-width="1.6"/>
  ${vsrcV(36, 64, '36V', true)}
  <line x1="36" y1="96" x2="36" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Top parallel 3A // 4Ω -->
  ${isrcV(96, 44, '3A', true)}
  <line x1="96" y1="38" x2="96" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="96" y1="76" x2="96" y2="90" stroke="#0f172a" stroke-width="1.6"/>
  ${resV(136, 44, '4Ω', true)}
  <line x1="136" y1="38" x2="136" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="136" y1="80" x2="136" y2="90" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="96" y1="90" x2="136" y2="90" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Bottom parallel 6A // 8Ω -->
  ${isrcV(96, 98, '6A', true)}
  <line x1="96" y1="90" x2="96" y2="98" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="96" y1="130" x2="96" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  ${resV(136, 98, '8Ω', true)}
  <line x1="136" y1="90" x2="136" y2="98" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="136" y1="134" x2="136" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Bottom rail -->
  <line x1="36" y1="146" x2="202" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="202" cy="146" r="2.5" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="198" y="96" text-anchor="end" font-size="9" font-weight="700" fill="#334155">RL</text>

  <!-- Arrow 1->2 -->
  <line x1="220" y1="85" x2="240" y2="85" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>

  <!-- Box 2: Source transformation -->
  <rect x="246" y="4" width="208" height="162" rx="6" fill="#fff" stroke="#64748b" stroke-width="1"/>
  <text x="350" y="19" text-anchor="middle" font-size="10" font-weight="800">② 並化串 → 標準匯流排</text>
  <!-- Left branch: 6Ω + 36V -->
  <line x1="280" y1="38" x2="394" y2="38" stroke="#0f172a" stroke-width="1.6"/>
  ${resV(280, 42, '6Ω', false)}
  ${vsrcV(280, 88, '36V', true)}
  <line x1="280" y1="38" x2="280" y2="42" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="280" y1="78" x2="280" y2="88" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="280" y1="120" x2="280" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Right branch merged: 4+8=12Ω + 12+48=60V -->
  ${resV(356, 42, '4+8=12Ω', true)}
  ${vsrcV(356, 88, '', true)}
  <text x="372" y="106" font-size="9" font-weight="700">12+48</text>
  <text x="372" y="117" font-size="9" font-weight="800">=60V</text>
  <line x1="356" y1="38" x2="356" y2="42" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="356" y1="78" x2="356" y2="88" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="356" y1="120" x2="356" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  <!-- 7Ω out -->
  ${resH(394, 38, '7Ω')}
  <line x1="430" y1="38" x2="444" y2="38" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="280" y1="146" x2="444" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  <text x="350" y="160" text-anchor="middle" font-size="8.5" fill="#334155">密爾門：(36/6 + 60/12)×(6//12) = 44V</text>

  <!-- Arrow 2->3 -->
  <line x1="458" y1="85" x2="478" y2="85" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>

  <!-- Box 3: Final Thevenin -->
  <rect x="484" y="4" width="192" height="162" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
  <text x="580" y="19" text-anchor="middle" font-size="10" font-weight="800">③ 戴維寧等效 → 最大功率</text>
  <line x1="518" y1="42" x2="534" y2="42" stroke="#0f172a" stroke-width="1.6"/>
  ${resH(534, 42, '4+7=11Ω')}
  <line x1="570" y1="42" x2="634" y2="42" stroke="#0f172a" stroke-width="1.6"/>
  ${vsrcV(518, 66, '44V', true)}
  <line x1="518" y1="42" x2="518" y2="66" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="518" y1="98" x2="518" y2="128" stroke="#0f172a" stroke-width="1.6"/>
  ${resV(634, 62, 'RL=11Ω', false)}
  <line x1="634" y1="42" x2="634" y2="62" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="634" y1="98" x2="634" y2="128" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="518" y1="128" x2="634" y2="128" stroke="#0f172a" stroke-width="1.6"/>
  <text x="580" y="148" text-anchor="middle" font-size="9.5" font-weight="800">VL = 22V → Pmax = 22²/11 = 44W</text>
</svg>
`;

/* =========================================================
   2. 12/22 基電2 第 13 題：環遊世界法（3 格連環圖）
   ========================================================= */
export const svgAroundTheWorld = `
<svg viewBox="0 0 680 172" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- Step 1: Original tangled current sources -->
  <rect x="4" y="4" width="210" height="164" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="109" y="19" text-anchor="middle" font-size="10" font-weight="800">① 原圖（跨節點電流源很難算）</text>
  <!-- Core rectangle -->
  <line x1="48" y1="68" x2="72" y2="68" stroke="#0f172a" stroke-width="1.6"/>
  ${resH(72, 68, '1Ω')}
  <line x1="108" y1="68" x2="152" y2="68" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="115" y1="76" x2="136" y2="76" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
  <text x="125" y="88" text-anchor="middle" font-size="8.5" font-weight="700">Ix</text>
  ${resV(48, 80, '1Ω', false)}
  <line x1="48" y1="68" x2="48" y2="80" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="48" y1="116" x2="48" y2="140" stroke="#0f172a" stroke-width="1.6"/>
  ${resV(152, 80, '2Ω', true)}
  <line x1="152" y1="68" x2="152" y2="80" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="152" y1="116" x2="152" y2="140" stroke="#0f172a" stroke-width="1.6"/>
  <text x="142" y="86" text-anchor="end" font-size="8.5" font-weight="700">+Vx−</text>
  <line x1="48" y1="140" x2="152" y2="140" stroke="#0f172a" stroke-width="2"/>
  <!-- Top arc 2A -->
  <path d="M 48 68 Q 100 30 152 68" fill="none" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="4 2"/>
  <circle cx="100" cy="49" r="9" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
  <text x="100" y="52" text-anchor="middle" font-size="8" font-weight="800">←2A</text>
  <!-- Diagonal 2A -->
  <line x1="48" y1="140" x2="152" y2="68" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="4 2"/>
  <circle cx="100" cy="104" r="9" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
  <text x="100" y="107" text-anchor="middle" font-size="8" font-weight="800">↙2A</text>
  <!-- Outer arc 3A -->
  <path d="M 48 140 C 8 100, 22 22, 152 68" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="3 2"/>
  <text x="26" y="42" font-size="8.5" font-weight="700">3A↙</text>
  <text x="109" y="158" text-anchor="middle" font-size="8.5" fill="#475569">底線當參考地（0V）</text>

  <line x1="218" y1="86" x2="238" y2="86" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>

  <!-- Step 2: Around the world principle -->
  <rect x="244" y="4" width="198" height="164" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="343" y="19" text-anchor="middle" font-size="10" font-weight="800">② 環遊世界法拆解原理</text>
  <!-- Before -->
  <circle cx="272" cy="54" r="3.5" fill="#0f172a"/>
  <text x="272" y="44" text-anchor="middle" font-size="9" font-weight="700">A</text>
  <circle cx="414" cy="54" r="3.5" fill="#0f172a"/>
  <text x="414" y="44" text-anchor="middle" font-size="9" font-weight="700">B</text>
  <line x1="272" y1="54" x2="414" y2="54" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="343" cy="54" r="11" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="343" y="57" text-anchor="middle" font-size="8.5" font-weight="800">←2A</text>
  <text x="343" y="79" text-anchor="middle" font-size="9" font-weight="700">⬇ 等效拆成兩路過地 ⬇</text>
  <!-- After -->
  <circle cx="272" cy="96" r="3.5" fill="#0f172a"/>
  <text x="260" y="99" text-anchor="end" font-size="9" font-weight="700">A</text>
  <circle cx="414" cy="96" r="3.5" fill="#0f172a"/>
  <text x="426" y="99" text-anchor="start" font-size="9" font-weight="700">B</text>
  ${isrcV(272, 102, '2A', true)}
  ${isrcV(414, 102, '2A', false)}
  <line x1="272" y1="96" x2="272" y2="102" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="414" y1="96" x2="414" y2="102" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="272" y1="134" x2="414" y2="134" stroke="#0f172a" stroke-width="2"/>
  ${gnd(343, 134)}
  <text x="343" y="160" text-anchor="middle" font-size="8.2" fill="#334155">B 流出 2A 到地 ＋ 地流入 2A 到 A（KCL不變）</text>

  <line x1="446" y1="86" x2="466" y2="86" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>

  <!-- Step 3: Clean Millman Bus -->
  <rect x="472" y="4" width="204" height="164" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
  <text x="574" y="19" text-anchor="middle" font-size="10" font-weight="800">③ 化為匯流排 → 密爾門秒殺</text>
  <line x1="496" y1="42" x2="652" y2="42" stroke="#0f172a" stroke-width="2"/>
  <circle cx="574" cy="42" r="3" fill="#0f172a"/>
  <text x="574" y="34" text-anchor="middle" font-size="9.5" font-weight="800">Vx = −4V</text>
  <!-- Branch 1: 2Ω + -8V (converted) -->
  ${resV(504, 48, '2Ω', true)}
  ${vsrcV(504, 92, '−8V', true)}
  <line x1="504" y1="42" x2="504" y2="48" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="504" y1="84" x2="504" y2="92" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="504" y1="124" x2="504" y2="136" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Branch 2: 2Ω (Vx) -->
  ${resV(566, 64, '2Ω', true)}
  <line x1="566" y1="42" x2="566" y2="64" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="566" y1="100" x2="566" y2="136" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Branch 3: -2A & +2A cancel -->
  ${isrcV(614, 68, '−2A', false)}
  <line x1="614" y1="42" x2="614" y2="68" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="614" y1="100" x2="614" y2="136" stroke="#0f172a" stroke-width="1.5"/>
  ${isrcV(648, 68, '+2A', true)}
  <line x1="648" y1="42" x2="648" y2="68" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="648" y1="100" x2="648" y2="136" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="496" y1="136" x2="652" y2="136" stroke="#0f172a" stroke-width="2"/>
  <text x="574" y="156" text-anchor="middle" font-size="8.5" font-weight="700">Vx = (−8/2 − 2 + 2)×(2//2) = −4V</text>
</svg>
`;

/* =========================================================
   3. 12/22 基電2 第 12 題：彩虹筆節點染色法（黑白線型強化版）
   ========================================================= */
export const svgRainbowBridge = `
<svg viewBox="0 0 680 182" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- Left: Original X-crossed bridge with B&W node coding -->
  <rect x="4" y="4" width="290" height="174" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="149" y="19" text-anchor="middle" font-size="10" font-weight="800">① 原圖染色：●粗實線 = 節點A ｜ ▲雙虛線 = 節點B</text>
  <!-- Source E -->
  ${vsrcV(36, 74, 'E', true)}
  <line x1="36" y1="46" x2="36" y2="74" stroke="#0f172a" stroke-width="2.6"/>
  <line x1="36" y1="46" x2="96" y2="46" stroke="#0f172a" stroke-width="2.6"/>
  <line x1="52" y1="39" x2="76" y2="39" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
  <text x="64" y="34" text-anchor="middle" font-size="9" font-weight="800">I = ?</text>
  <line x1="36" y1="106" x2="36" y2="144" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5 3"/>
  <line x1="36" y1="144" x2="96" y2="144" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5 3"/>

  <!-- X-diagonals (short wires!) -->
  <line x1="96" y1="46" x2="226" y2="144" stroke="#0f172a" stroke-width="2.6"/>
  <line x1="96" y1="144" x2="226" y2="46" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5 3"/>

  <!-- 4 outer sides -->
  <!-- Left vertical 36Ω -->
  ${resV(96, 76, '36Ω', false)}
  <line x1="96" y1="46" x2="96" y2="76" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="96" y1="112" x2="96" y2="144" stroke="#0f172a" stroke-width="1.4"/>
  <!-- Top 6Ω & 18Ω -->
  <line x1="96" y1="46" x2="142" y2="46" stroke="#0f172a" stroke-width="1.4"/>
  ${resH(142, 46, '6Ω', false)}
  <line x1="178" y1="46" x2="226" y2="46" stroke="#0f172a" stroke-width="1.4"/>
  <path d="M 96 46 L 96 30 L 142 30" fill="none" stroke="#0f172a" stroke-width="1.4"/>
  ${resH(142, 30, '18Ω', true)}
  <path d="M 178 30 L 226 30 L 226 46" fill="none" stroke="#0f172a" stroke-width="1.4"/>
  <!-- Right vertical 2Ω (-18A) -->
  ${resV(226, 76, '2Ω', true)}
  <line x1="226" y1="46" x2="226" y2="76" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="226" y1="112" x2="226" y2="144" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="252" y1="80" x2="252" y2="108" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
  <text x="257" y="98" font-size="8.5" font-weight="700">−18A</text>
  <!-- Bottom 6Ω & 12Ω (3A) -->
  <line x1="96" y1="144" x2="142" y2="144" stroke="#0f172a" stroke-width="1.4"/>
  ${resH(142, 144, '6Ω', true)}
  <line x1="178" y1="144" x2="226" y2="144" stroke="#0f172a" stroke-width="1.4"/>
  <path d="M 96 144 L 96 164 L 142 164" fill="none" stroke="#0f172a" stroke-width="1.4"/>
  ${resH(142, 164, '12Ω', true)}
  <path d="M 178 164 L 226 164 L 226 144" fill="none" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="214" y1="158" x2="190" y2="158" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
  <text x="204" y="173" text-anchor="middle" font-size="8.5" font-weight="800">3A</text>

  <!-- Node markers A (●) and B (▲) -->
  <circle cx="96" cy="46" r="4.5" fill="#0f172a"/>
  <text x="87" y="42" text-anchor="end" font-size="9" font-weight="800">A</text>
  <circle cx="226" cy="144" r="4.5" fill="#0f172a"/>
  <text x="236" y="148" font-size="9" font-weight="800">A</text>
  <polygon points="226,41 221,50 231,50" fill="#0f172a"/>
  <text x="235" y="46" font-size="9" font-weight="800">B</text>
  <polygon points="96,139 91,148 101,148" fill="#0f172a"/>
  <text x="86" y="152" text-anchor="end" font-size="9" font-weight="800">B</text>

  <!-- Arrow -->
  <line x1="300" y1="91" x2="322" y2="91" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>

  <!-- Right: Unfolded pure parallel! -->
  <rect x="328" y="4" width="348" height="174" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
  <text x="502" y="19" text-anchor="middle" font-size="10" font-weight="800">② 攤開瞬間變純並聯！（全部 6 顆電阻皆跨在 A● 與 B▲ 間）</text>
  <!-- Top rail A (thick solid) -->
  <line x1="358" y1="44" x2="652" y2="44" stroke="#0f172a" stroke-width="2.6"/>
  <circle cx="358" cy="44" r="4" fill="#0f172a"/>
  <text x="350" y="40" text-anchor="end" font-size="9" font-weight="800">A</text>
  <!-- Bottom rail B (dashed) -->
  <line x1="358" y1="140" x2="652" y2="140" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="358,135 353,144 363,144" fill="#0f172a"/>
  <text x="350" y="146" text-anchor="end" font-size="9" font-weight="800">B</text>
  <!-- Source E=36V -->
  ${vsrcV(358, 76, 'E=36V', true)}
  <line x1="358" y1="44" x2="358" y2="76" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="358" y1="108" x2="358" y2="140" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="372" y1="36" x2="404" y2="36" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
  <text x="388" y="32" text-anchor="middle" font-size="8.5" font-weight="800">I=36A</text>
  <!-- 6 parallel branches -->
  ${[
    { x: 418, r: '36Ω', i: '1A' },
    { x: 462, r: '6Ω', i: '6A' },
    { x: 506, r: '18Ω', i: '2A' },
    { x: 550, r: '2Ω', i: '18A' },
    { x: 594, r: '6Ω', i: '6A' },
    { x: 638, r: '12Ω', i: '3A★' },
  ]
    .map(
      (b) => `
    <line x1="${b.x}" y1="44" x2="${b.x}" y2="72" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="${b.x+7}" y1="50" x2="${b.x+7}" y2="66" stroke="#475569" stroke-width="1.1" marker-end="url(#arr-gray)"/>
    <text x="${b.x+10}" y="61" font-size="8" font-weight="700">${b.i}</text>
    ${resV(b.x, 72, b.r, true)}
    <line x1="${b.x}" y1="108" x2="${b.x}" y2="140" stroke="#0f172a" stroke-width="1.4"/>
  `
    )
    .join('')}
  <text x="502" y="164" text-anchor="middle" font-size="9" font-weight="800">由 12Ω(3A) 反推 E = 3×12 = 36V → 總電流 I = 1+6+2+18+6+3 = 36A</text>
</svg>
`;

/* =========================================================
   4. 12/21 基電1 第 8 題：不平衡電橋「雙戴維寧拆解」（3 格連環圖）
   ========================================================= */
export const svgDoubleThevenin = `
<svg viewBox="0 0 680 165" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- Step 1: Original Bridge -->
  <rect x="4" y="4" width="202" height="157" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="105" y="19" text-anchor="middle" font-size="10" font-weight="800">① 原始不平衡電橋</text>
  ${vsrcV(34, 68, '36V', true)}
  <line x1="34" y1="36" x2="34" y2="68" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="34" y1="100" x2="34" y2="142" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="34" y1="36" x2="124" y2="36" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="34" y1="142" x2="124" y2="142" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Diamond -->
  <line x1="124" y1="36" x2="76" y2="88" stroke="#0f172a" stroke-width="1.6"/>
  <text x="86" y="58" font-size="9" font-weight="700">6Ω</text>
  <line x1="124" y1="36" x2="172" y2="88" stroke="#0f172a" stroke-width="1.6"/>
  <text x="155" y="58" font-size="9" font-weight="700">12Ω</text>
  <line x1="76" y1="88" x2="124" y2="142" stroke="#0f172a" stroke-width="1.6"/>
  <text x="74" y="124" font-size="9" font-weight="700">12Ω</text>
  <line x1="172" y1="88" x2="124" y2="142" stroke="#0f172a" stroke-width="1.6"/>
  <text x="160" y="124" font-size="9" font-weight="700">6Ω</text>
  <!-- Middle 4Ω -->
  <line x1="76" y1="88" x2="106" y2="88" stroke="#0f172a" stroke-width="1.6"/>
  ${resH(106, 88, '4Ω')}
  <line x1="142" y1="88" x2="172" y2="88" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="112" y1="100" x2="138" y2="100" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <text x="125" y="112" text-anchor="middle" font-size="8.5" font-weight="800">I = ?</text>

  <line x1="210" y1="82" x2="230" y2="82" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>

  <!-- Step 2: Split 36V into left & right -->
  <rect x="236" y="4" width="210" height="157" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="341" y="19" text-anchor="middle" font-size="10" font-weight="800">② 捏開頂端 → 左右各接 36V</text>
  <!-- Left divider -->
  ${vsrcV(264, 68, '36V', true)}
  <line x1="264" y1="42" x2="264" y2="68" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="264" y1="100" x2="264" y2="136" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="264" y1="42" x2="274" y2="42" stroke="#0f172a" stroke-width="1.5"/>
  ${resH(274, 42, '6Ω')}
  <line x1="310" y1="42" x2="322" y2="42" stroke="#0f172a" stroke-width="1.5"/>
  ${resV(316, 74, '12Ω', false)}
  <line x1="316" y1="42" x2="316" y2="74" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="316" y1="110" x2="316" y2="136" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Middle 4Ω -->
  ${resH(322, 42, '4Ω')}
  <!-- Right divider -->
  <line x1="358" y1="42" x2="372" y2="42" stroke="#0f172a" stroke-width="1.5"/>
  ${resV(366, 74, '6Ω', true)}
  <line x1="366" y1="42" x2="366" y2="74" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="366" y1="110" x2="366" y2="136" stroke="#0f172a" stroke-width="1.5"/>
  ${resH(372, 42, '12Ω')}
  <line x1="408" y1="42" x2="420" y2="42" stroke="#0f172a" stroke-width="1.5"/>
  ${vsrcV(420, 68, '', true)}
  <text x="434" y="88" font-size="8.5" font-weight="700">36V</text>
  <line x1="420" y1="42" x2="420" y2="68" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="420" y1="100" x2="420" y2="136" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="264" y1="136" x2="420" y2="136" stroke="#0f172a" stroke-width="1.8"/>
  ${gnd(341, 136)}

  <line x1="450" y1="82" x2="470" y2="82" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>

  <!-- Step 3: Dual Thevenin single loop -->
  <rect x="476" y="4" width="200" height="157" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
  <text x="576" y="19" text-anchor="middle" font-size="10" font-weight="800">③ 雙戴維寧 → 單迴路秒殺</text>
  ${vsrcV(508, 70, '24V', true)}
  <line x1="508" y1="44" x2="508" y2="70" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="508" y1="102" x2="508" y2="128" stroke="#0f172a" stroke-width="1.6"/>
  ${resH(514, 44, '4Ω')}
  ${resH(558, 44, '4Ω(中)')}
  ${resH(602, 44, '4Ω')}
  <line x1="508" y1="44" x2="514" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="550" y1="44" x2="558" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="594" y1="44" x2="602" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="638" y1="44" x2="646" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  ${vsrcV(646, 70, '', true)}
  <text x="660" y="90" font-size="8.5" font-weight="700">12V</text>
  <line x1="646" y1="44" x2="646" y2="70" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="646" y1="102" x2="646" y2="128" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="508" y1="128" x2="646" y2="128" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="556" y1="66" x2="598" y2="66" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
  <text x="577" y="80" text-anchor="middle" font-size="9" font-weight="800">I = (24−12)/(4+4+4) = 1A</text>
  <text x="576" y="148" text-anchor="middle" font-size="8.2" fill="#334155">左 6//12=4Ω, 24V ｜ 右 12//6=4Ω, 12V</text>
</svg>
`;

/* =========================================================
   5. 12/22 基電2 第 17 題：達松發電錶多段電壓擴充
   ========================================================= */
export const svgMeterExpand = `
<svg viewBox="0 0 640 132" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <rect x="4" y="4" width="632" height="124" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="320" y="20" text-anchor="middle" font-size="10" font-weight="800">達松發（D'Arsonval）串聯共用式三段直流電壓錶擴充圖</text>
  <!-- Ground left -->
  ${gnd(46, 56)}
  <line x1="46" y1="56" x2="88" y2="56" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Meter circle -->
  <circle cx="106" cy="56" r="18" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
  <text x="106" y="54" text-anchor="middle" font-size="10" font-weight="800">表頭</text>
  <text x="106" y="66" text-anchor="middle" font-size="8">rm=100Ω</text>
  <text x="106" y="90" text-anchor="middle" font-size="8.5" font-weight="700">100mV / 1mA</text>
  <!-- Current arrow -->
  <line x1="132" y1="42" x2="170" y2="42" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <text x="151" y="37" text-anchor="middle" font-size="8.5" font-weight="800">Im = 1mA</text>

  <!-- R1 -->
  <line x1="124" y1="56" x2="178" y2="56" stroke="#0f172a" stroke-width="1.8"/>
  ${resH(178, 56, 'R1 = 9.9kΩ')}
  <line x1="214" y1="56" x2="278" y2="56" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Tap 10V -->
  <circle cx="246" cy="56" r="3.5" fill="#0f172a"/>
  <line x1="246" y1="56" x2="246" y2="94" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="246" cy="96" r="4" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
  <text x="246" y="114" text-anchor="middle" font-size="9.5" font-weight="800">10V 檔</text>

  <!-- R2 -->
  ${resH(278, 56, 'R2 = 90kΩ')}
  <line x1="314" y1="56" x2="404" y2="56" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Tap 100V -->
  <circle cx="372" cy="56" r="3.5" fill="#0f172a"/>
  <line x1="372" y1="56" x2="372" y2="94" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="372" cy="96" r="4" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
  <text x="372" y="114" text-anchor="middle" font-size="9.5" font-weight="800">100V 檔</text>
  <text x="310" y="84" text-anchor="middle" font-size="8" fill="#334155">補扛 90V</text>

  <!-- R3 -->
  ${resH(404, 56, 'R3 = 150kΩ')}
  <line x1="440" y1="56" x2="512" y2="56" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Tap 250V -->
  <circle cx="512" cy="56" r="3.5" fill="#0f172a"/>
  <line x1="512" y1="56" x2="512" y2="94" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="512" cy="96" r="4" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
  <text x="512" y="114" text-anchor="middle" font-size="9.5" font-weight="800">250V 檔</text>
  <text x="442" y="84" text-anchor="middle" font-size="8" fill="#334155">補扛 150V</text>

  <!-- Formula summary box on right -->
  <rect x="536" y="34" width="90" height="78" rx="4" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="581" y="50" text-anchor="middle" font-size="8.5" font-weight="800">速算口訣</text>
  <text x="581" y="66" text-anchor="middle" font-size="8">R1=10k−0.1k</text>
  <text x="581" y="81" text-anchor="middle" font-size="8">R2=(100−10)/1m</text>
  <text x="581" y="96" text-anchor="middle" font-size="8">R3=(250−100)/1m</text>
</svg>
`;

/* =========================================================
   6. 12/21 基電1 第 23 題：示波器 10×8 網格判讀圖
   ========================================================= */
export const svgScopeGrid = `
<svg viewBox="0 0 640 154" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <rect x="4" y="4" width="632" height="146" rx="6" fill="#fff" stroke="#64748b"/>
  <!-- 10x8 Grid: x=26..266 (24px per div), y=24..136 (14px per div) -->
  <rect x="26" y="24" width="240" height="112" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
  ${Array.from({ length: 9 }, (_, i) => `<line x1="${26 + (i + 1) * 24}" y1="24" x2="${26 + (i + 1) * 24}" y2="136" stroke="#cbd5e1" stroke-width="0.9"/>`).join('')}
  ${Array.from({ length: 7 }, (_, i) => `<line x1="26" y1="${24 + (i + 1) * 14}" x2="266" y2="${24 + (i + 1) * 14}" stroke="#cbd5e1" stroke-width="0.9"/>`).join('')}
  <!-- Center axes -->
  <line x1="26" y1="80" x2="266" y2="80" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="146" y1="24" x2="146" y2="136" stroke="#0f172a" stroke-width="1.4"/>
  <!-- Sine wave: Vm=14.14V at 5V/DIV -> 2.83 divs = 39.6px; T=16.67ms at 5ms/DIV -> 3.33 divs = 80px -->
  <path d="M 26 80 Q 46 20 66 80 T 106 80 T 146 80 T 186 80 T 226 80 T 266 80" fill="none" stroke="#0f172a" stroke-width="2.2"/>
  <text x="146" y="18" text-anchor="middle" font-size="9" font-weight="800">水平 10 格（5ms/DIV → 一週期 3.33 格）</text>
  <text x="14" y="80" text-anchor="middle" font-size="8.5" font-weight="800" transform="rotate(-90 14 80)">垂直 8 格 (上下各4格)</text>

  <!-- Right explanations -->
  <text x="292" y="34" font-size="10" font-weight="800">示波器檔位選擇兩大黃金法則：</text>
  <text x="292" y="54" font-size="9">1. <tspan font-weight="700">水平軸（Time/DIV）管週期</tspan>：60Hz ⇒ T = 1/60 ≈ 16.7ms</text>
  <text x="304" y="69" font-size="8.5" fill="#334155">選 5ms/DIV，一個完整波形占 3.33 格（清晰且看得到 3 個週期）</text>
  <text x="292" y="90" font-size="9">2. <tspan font-weight="700">垂直軸（Volts/DIV）管振幅</tspan>：110Vrms 經 11:1 ⇒ Vm = 10√2 ≈ 14.14V</text>
  <text x="304" y="105" font-size="8.5" fill="#334155">正半週共 4 格：5V/DIV 上限 20V（占 2.83 格最滿版！）</text>
  <text x="304" y="120" font-size="8.5" fill="#334155">若選 2V/DIV 上限僅 8V（會爆框截頂）；選 10V/DIV 則波形過小。</text>
  <rect x="292" y="128" width="330" height="17" rx="3" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="457" y="140" text-anchor="middle" font-size="8.8" font-weight="800">結論：選 5V/DIV ＆ 5ms/DIV（波形清晰滿版不切頂）</text>
</svg>
`;

/* =========================================================
   7. 12/21 基電2：第 8 章三大實戰波形圖（梯形＋方波＋分段組合）
   ========================================================= */
export const svgAcWaveforms = `
<svg viewBox="0 0 680 156" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- Wave 1: Trapezoid -->
  <rect x="4" y="4" width="210" height="148" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="109" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 梯形波（T = 4ms）</text>
  <line x1="22" y1="108" x2="198" y2="108" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <line x1="30" y1="120" x2="30" y2="34" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <polygon points="30,108 58,52 100,52 100,108" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
  <polyline points="100,108 160,108 184,52 196,52" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="3 2"/>
  <text x="24" y="55" text-anchor="end" font-size="8.5" font-weight="700">10</text>
  <text x="58" y="120" text-anchor="middle" font-size="8">0.8</text>
  <text x="100" y="120" text-anchor="middle" font-size="8">2</text>
  <text x="160" y="120" text-anchor="middle" font-size="8" font-weight="800">4(T)</text>
  <text x="109" y="140" text-anchor="middle" font-size="8.5" font-weight="700">Vav = [(1.2+2)×10/2] ÷ 4 = 4V</text>

  <!-- Wave 2: Pos/Neg Square -->
  <rect x="222" y="4" width="210" height="148" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="327" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 正負方波（正負面積抵消！）</text>
  <line x1="240" y1="92" x2="418" y2="92" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <line x1="250" y1="122" x2="250" y2="34" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <rect x="250" y="48" width="60" height="44" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="310" y="92" width="60" height="16" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
  <text x="245" y="52" text-anchor="end" font-size="8.5" font-weight="700">+10</text>
  <text x="245" y="110" text-anchor="end" font-size="8.5" font-weight="700">−2</text>
  <text x="310" y="120" text-anchor="middle" font-size="8">2</text>
  <text x="370" y="120" text-anchor="middle" font-size="8" font-weight="800">4(T)</text>
  <text x="280" y="74" text-anchor="middle" font-size="8.5" font-weight="800">+20</text>
  <text x="340" y="103" text-anchor="middle" font-size="8" font-weight="800">−4</text>
  <text x="327" y="140" text-anchor="middle" font-size="8.5" font-weight="700">Vav = (20 − 4) ÷ 4 = 4V</text>

  <!-- Wave 3: Piecewise combo (Ex1 on blackboard) -->
  <rect x="440" y="4" width="236" height="148" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
  <text x="558" y="19" text-anchor="middle" font-size="9.5" font-weight="800">③ 分段組合波（三角＋負方＋半正弦）</text>
  <line x1="458" y1="90" x2="662" y2="90" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <line x1="468" y1="122" x2="468" y2="34" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <!-- Triangle 0..2, peak 10 -->
  <polygon points="468,90 498,42 528,90" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
  <text x="498" y="39" text-anchor="middle" font-size="8" font-weight="800">10V(÷√3)</text>
  <!-- Neg square 2..4, -4V -->
  <rect x="528" y="90" width="60" height="22" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
  <text x="558" y="105" text-anchor="middle" font-size="8" font-weight="800">−4V(÷1)</text>
  <!-- Half sine 4..6, peak 8 -->
  <path d="M 588 90 Q 618 22 648 90 Z" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
  <text x="618" y="50" text-anchor="middle" font-size="8" font-weight="800">8V(÷√2)</text>
  <text x="528" y="124" text-anchor="middle" font-size="8">2</text>
  <text x="588" y="124" text-anchor="middle" font-size="8">4</text>
  <text x="648" y="124" text-anchor="middle" font-size="8" font-weight="800">6(T)</text>
  <text x="558" y="142" text-anchor="middle" font-size="8.2" font-weight="700">Vrms = √[(200/3 + 32 + 64) ÷ 6] ≈ 5.21V</text>
</svg>
`;

/* =========================================================
   8. 12/23 電學2：CMOS 三大基礎邏輯閘（NOT / NOR / NAND）
   ========================================================= */
function mosBox(x, y, label, isPmos) {
  return `
    <rect x="${x-22}" y="${y-11}" width="44" height="22" rx="4" fill="${isPmos ? '#f1f5f9' : '#fff'}" stroke="#0f172a" stroke-width="1.5"/>
    <text x="${x}" y="${y+3}" text-anchor="middle" font-size="8.5" font-weight="800">${label}</text>
  `;
}

export const svgCmosBasic = `
<svg viewBox="0 0 680 185" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- 1. CMOS NOT -->
  <rect x="4" y="4" width="206" height="177" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="107" y="19" text-anchor="middle" font-size="10" font-weight="800">① CMOS 反相器 (NOT)</text>
  <text x="107" y="34" text-anchor="middle" font-size="8.5" font-weight="700">+VDD</text>
  <line x1="107" y1="38" x2="107" y2="52" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(107, 63, 'PMOS (A)', true)}
  <line x1="107" y1="74" x2="107" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Output line -->
  <line x1="36" y1="93" x2="178" y2="93" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <circle cx="107" cy="93" r="3.5" fill="#0f172a"/>
  <line x1="107" y1="93" x2="164" y2="93" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="166" cy="93" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="174" y="96" font-size="9" font-weight="800">Y=Ā</text>
  ${mosBox(107, 123, 'NMOS (A)', false)}
  <line x1="107" y1="134" x2="107" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  ${gnd(107, 146)}
  <text x="107" y="174" text-anchor="middle" font-size="8.2" fill="#334155">A=1→下導通(0) ｜ A=0→上導通(1)</text>

  <!-- 2. CMOS NOR (上串下並) -->
  <rect x="218" y="4" width="224" height="177" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.3"/>
  <text x="330" y="19" text-anchor="middle" font-size="10" font-weight="800">② CMOS 反或閘 NOR（上串下並）</text>
  <text x="330" y="33" text-anchor="middle" font-size="8.5" font-weight="700">+VDD</text>
  <line x1="330" y1="36" x2="330" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(330, 55, 'PMOS A', true)}
  <line x1="330" y1="66" x2="330" y2="74" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(330, 85, 'PMOS B', true)}
  <line x1="330" y1="96" x2="330" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Cut line -->
  <line x1="230" y1="105" x2="430" y2="105" stroke="#0f172a" stroke-width="1" stroke-dasharray="4 3"/>
  <circle cx="330" cy="105" r="3.5" fill="#0f172a"/>
  <line x1="330" y1="105" x2="404" y2="105" stroke="#0f172a" stroke-width="1.8"/>
  <text x="418" y="108" text-anchor="middle" font-size="9" font-weight="800">Y</text>
  <!-- Bottom parallel NMOS -->
  <line x1="294" y1="112" x2="366" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="294" y1="112" x2="294" y2="120" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="366" y1="112" x2="366" y2="120" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(294, 131, 'NMOS A', false)}
  ${mosBox(366, 131, 'NMOS B', false)}
  <line x1="294" y1="142" x2="294" y2="150" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="366" y1="142" x2="366" y2="150" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="294" y1="150" x2="366" y2="150" stroke="#0f172a" stroke-width="1.6"/>
  ${gnd(330, 150)}
  <text x="330" y="175" text-anchor="middle" font-size="8.2" font-weight="700">下方 NMOS 並聯(A+B) → 反相 = (A+B)̄</text>

  <!-- 3. CMOS NAND (上並下串) -->
  <rect x="450" y="4" width="226" height="177" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.3"/>
  <text x="563" y="19" text-anchor="middle" font-size="10" font-weight="800">③ CMOS 反及閘 NAND（上並下串）</text>
  <text x="563" y="33" text-anchor="middle" font-size="8.5" font-weight="700">+VDD</text>
  <line x1="563" y1="36" x2="563" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Top parallel PMOS -->
  <line x1="526" y1="44" x2="600" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="526" y1="44" x2="526" y2="52" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="600" y1="44" x2="600" y2="52" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(526, 63, 'PMOS A', true)}
  ${mosBox(600, 63, 'PMOS B', true)}
  <line x1="526" y1="74" x2="526" y2="82" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="600" y1="74" x2="600" y2="82" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="526" y1="82" x2="600" y2="82" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="563" y1="82" x2="563" y2="96" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Cut line -->
  <line x1="462" y1="90" x2="664" y2="90" stroke="#0f172a" stroke-width="1" stroke-dasharray="4 3"/>
  <circle cx="563" cy="90" r="3.5" fill="#0f172a"/>
  <line x1="563" y1="90" x2="638" y2="90" stroke="#0f172a" stroke-width="1.8"/>
  <text x="652" y="93" text-anchor="middle" font-size="9" font-weight="800">Y</text>
  <!-- Bottom series NMOS -->
  ${mosBox(563, 107, 'NMOS A', false)}
  <line x1="563" y1="118" x2="563" y2="124" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(563, 135, 'NMOS B', false)}
  <line x1="563" y1="146" x2="563" y2="152" stroke="#0f172a" stroke-width="1.6"/>
  ${gnd(563, 152)}
  <text x="563" y="175" text-anchor="middle" font-size="8.2" font-weight="700">下方 NMOS 串聯(A·B) → 反相 = (A·B)̄</text>
</svg>
`;

/* =========================================================
   9. 12/23 電學2 壓軸例題：三級複合 CMOS 秒殺判讀圖
   ========================================================= */
export const svgCmosCompound = `
<svg viewBox="0 0 680 180" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <rect x="4" y="4" width="672" height="172" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.3"/>
  <text x="340" y="20" text-anchor="middle" font-size="10" font-weight="800">課堂壓軸大題：三級複合 CMOS 電路（虛線切開 → 上半部 PMOS 可直接忽略！）</text>

  <!-- Top VDD rail -->
  <line x1="70" y1="34" x2="560" y2="34" stroke="#94a3b8" stroke-width="1.4"/>
  <text x="54" y="37" text-anchor="end" font-size="8.5" font-weight="700" fill="#475569">+VDD</text>

  <!-- Upper PMOS shaded "ignore" region -->
  <rect x="58" y="38" width="522" height="44" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <text x="626" y="63" text-anchor="middle" font-size="8.5" font-weight="700" fill="#64748b">上半部 PMOS</text>
  <text x="626" y="75" text-anchor="middle" font-size="8" fill="#64748b">(判讀可略)</text>
  <text x="140" y="63" text-anchor="middle" font-size="8.5" fill="#64748b">[PMOS A // PMOS B]</text>
  <text x="340" y="63" text-anchor="middle" font-size="8.5" fill="#64748b">[PMOS C 串 PMOS Y1]</text>
  <text x="520" y="63" text-anchor="middle" font-size="8.5" fill="#64748b">[PMOS Y2]</text>

  <!-- Horizontal cut line -->
  <line x1="24" y1="88" x2="660" y2="88" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="6 3"/>
  <text x="32" y="84" font-size="8.5" font-weight="800">✂ 水平切線（只看下方 NMOS！）</text>

  <!-- Stage 1: NMOS A, B in series -->
  <line x1="140" y1="82" x2="140" y2="96" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(140, 107, 'NMOS A', false)}
  <line x1="140" y1="118" x2="140" y2="124" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(140, 135, 'NMOS B', false)}
  ${gnd(140, 146)}
  <!-- Stage 1 -> Stage 2 wire -->
  <circle cx="140" cy="88" r="3.5" fill="#0f172a"/>
  <line x1="140" y1="88" x2="296" y2="88" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
  <rect x="180" y="93" width="90" height="17" rx="3" fill="#f1f5f9" stroke="#0f172a"/>
  <text x="225" y="105" text-anchor="middle" font-size="8.5" font-weight="800">Y1 = (A · B)̄</text>

  <!-- Stage 2: NMOS Y1 // NMOS C -->
  <line x1="340" y1="82" x2="340" y2="104" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="306" y1="104" x2="374" y2="104" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="306" y1="104" x2="306" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="374" y1="104" x2="374" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(306, 123, 'NMOS Y1', false)}
  ${mosBox(374, 123, 'NMOS C', false)}
  <line x1="306" y1="134" x2="306" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="374" y1="134" x2="374" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="306" y1="146" x2="374" y2="146" stroke="#0f172a" stroke-width="1.6"/>
  ${gnd(340, 146)}
  <!-- Stage 2 -> Stage 3 wire -->
  <circle cx="340" cy="88" r="3.5" fill="#0f172a"/>
  <line x1="340" y1="88" x2="492" y2="88" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
  <rect x="386" y="93" width="96" height="17" rx="3" fill="#f1f5f9" stroke="#0f172a"/>
  <text x="434" y="105" text-anchor="middle" font-size="8.5" font-weight="800">Y2 = (Y1 + C)̄</text>

  <!-- Stage 3: Inverter -->
  <line x1="520" y1="82" x2="520" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  ${mosBox(520, 123, 'NMOS Y2', false)}
  ${gnd(520, 134)}
  <circle cx="520" cy="88" r="3.5" fill="#0f172a"/>
  <line x1="520" y1="88" x2="588" y2="88" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
  <rect x="592" y="76" width="76" height="24" rx="4" fill="#0f172a"/>
  <text x="630" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">Y = (A·B)̄+C</text>
</svg>
`;

/* =========================================================
   10. 12/23 電學1 第 35 題：橋式整流三用電錶紅負黑正檢測圖
   ========================================================= */
export const svgBridgeTest = `
<svg viewBox="0 0 640 156" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <rect x="4" y="4" width="632" height="148" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="320" y="20" text-anchor="middle" font-size="10" font-weight="800">橋式整流封裝內部四顆二極體 ＆ 歐姆檔「紅棒負、黑棒正」檢測法</text>

  <!-- Bridge diamond: Left(-), Top(~1), Bottom(~2), Right(+) -->
  <!-- Wait: standard flow from (-) -> (~) -> (+) -->
  <circle cx="66" cy="84" r="10" fill="#0f172a"/>
  <text x="66" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−</text>
  <circle cx="246" cy="84" r="10" fill="#fff" stroke="#0f172a" stroke-width="2"/>
  <text x="246" y="88" text-anchor="middle" font-size="12" font-weight="800">+</text>
  <circle cx="156" cy="38" r="10" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6"/>
  <text x="156" y="42" text-anchor="middle" font-size="11" font-weight="800">~</text>
  <circle cx="156" cy="130" r="10" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6"/>
  <text x="156" y="134" text-anchor="middle" font-size="11" font-weight="800">~</text>

  <!-- 4 diode arrows from (-) -> (~) -> (+) -->
  <line x1="76" y1="79" x2="144" y2="44" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
  <line x1="76" y1="89" x2="144" y2="124" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
  <line x1="166" y1="43" x2="234" y2="78" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
  <line x1="166" y1="125" x2="234" y2="90" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
  <text x="104" y="54" font-size="8.5" font-weight="700">D1</text>
  <text x="104" y="122" font-size="8.5" font-weight="700">D2</text>
  <text x="200" y="54" font-size="8.5" font-weight="700">D3</text>
  <text x="200" y="122" font-size="8.5" font-weight="700">D4</text>

  <!-- Explanation table on right -->
  <rect x="284" y="32" width="336" height="108" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="296" y="49" font-size="9.5" font-weight="800">指針歐姆檔鐵律：黑棒＝內部電池(＋)、紅棒＝內部電池(−)</text>
  <text x="296" y="69" font-size="8.8">• <tspan font-weight="700">正常順偏（應偏轉）</tspan>：黑棒(＋)接「−腳」、紅棒(−)接「~腳」</text>
  <text x="306" y="83" font-size="8.4" fill="#334155">→ 電流順著二極體箭頭流過；若「沒偏轉」代表二極體開路壞掉！</text>
  <text x="296" y="103" font-size="8.8">• <tspan font-weight="700">正常逆偏（不應偏轉）</tspan>：紅棒(−)接「−腳」、黑棒(＋)接「~腳」</text>
  <text x="306" y="117" font-size="8.4" fill="#334155">→ 逆向截止應不動；若「發生偏轉」代表二極體擊穿短路壞掉！</text>
</svg>
`;

/* =========================================================
   11. 12/23 電學1 第 44 題：稽納最大消耗功率電路圖
   ========================================================= */
export const svgZenerPmax = `
<svg viewBox="0 0 640 144" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <rect x="4" y="4" width="632" height="136" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="320" y="20" text-anchor="middle" font-size="10" font-weight="800">稽納穩壓器最大消耗功率 PZ(max) — 電流分岔流向圖（雙大條件）</text>

  <!-- Circuit -->
  ${vsrcV(54, 62, '', true)}
  <text x="38" y="75" text-anchor="end" font-size="9" font-weight="800">VS(max)</text>
  <text x="38" y="88" text-anchor="end" font-size="8.5" font-weight="700">= 15V</text>
  <line x1="54" y1="42" x2="96" y2="42" stroke="#0f172a" stroke-width="1.8"/>
  ${resH(96, 42, 'RS = 100Ω')}
  <line x1="132" y1="42" x2="296" y2="42" stroke="#0f172a" stroke-width="1.8"/>
  <!-- IS arrow -->
  <line x1="146" y1="32" x2="188" y2="32" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
  <text x="167" y="28" text-anchor="middle" font-size="8.5" font-weight="800">IS(max)=50mA</text>

  <!-- Zener branch -->
  <circle cx="206" cy="42" r="3" fill="#0f172a"/>
  <line x1="206" y1="42" x2="206" y2="122" stroke="#0f172a" stroke-width="1.6"/>
  <polygon points="198,90 214,90 206,74" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <polyline points="196,78 199,74 213,74 216,70" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <text x="220" y="80" font-size="8.8" font-weight="800">VZ = 10V</text>
  <text x="220" y="93" font-size="8.5" font-weight="700">IZ(max)=40mA</text>
  <line x1="196" y1="50" x2="196" y2="66" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>

  <!-- RL branch -->
  ${resV(296, 62, '', true)}
  <line x1="296" y1="42" x2="296" y2="62" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="296" y1="98" x2="296" y2="122" stroke="#0f172a" stroke-width="1.6"/>
  <text x="308" y="75" font-size="8.8" font-weight="800">RL(max)=1kΩ</text>
  <text x="308" y="88" font-size="8.5" font-weight="700">IL(min)=10mA</text>
  <line x1="286" y1="50" x2="286" y2="66" stroke="#475569" stroke-width="1.3" marker-end="url(#arr-gray)"/>

  <!-- Bottom rail -->
  <line x1="54" y1="42" x2="54" y2="62" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="54" y1="94" x2="54" y2="122" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="54" y1="122" x2="296" y2="122" stroke="#0f172a" stroke-width="1.8"/>

  <!-- Callout box right -->
  <rect x="394" y="34" width="228" height="94" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <text x="508" y="51" text-anchor="middle" font-size="9.5" font-weight="800">為何要選「雙大」才最熱？</text>
  <text x="404" y="69" font-size="8.5">1. VS 取最大(15V) ⇒ 灌進總電流 IS 最大(50mA)</text>
  <text x="404" y="85" font-size="8.5">2. RL 取最大(1kΩ) ⇒ 負載吃最少電流 IL(10mA)</text>
  <text x="404" y="101" font-size="8.5">3. 剩下 50−10 = 40mA 全灌進稽納！</text>
  <text x="508" y="119" text-anchor="middle" font-size="9.2" font-weight="800">PZ(max) = 10V × 40mA = 400mW</text>
</svg>
`;

/* =========================================================
   12. 12/16 電學2 壓軸雙題：二極體密爾門 ＋ 全波濾波電路圖
   ========================================================= */
export const svgDiodeAndRipple = `
<svg viewBox="0 0 680 156" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- Left: Diode Millman -->
  <rect x="4" y="4" width="330" height="148" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="169" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 含內阻二極體密爾門（Vγ=0.7V, rf=0.2kΩ）</text>
  <!-- Left branch: 5V -> 1.8k -> D1 -> Vo -->
  <text x="20" y="86" font-size="9" font-weight="800">5V</text>
  <line x1="36" y1="83" x2="48" y2="83" stroke="#0f172a" stroke-width="1.6"/>
  ${resH(48, 83, '1.8kΩ')}
  <line x1="84" y1="83" x2="108" y2="83" stroke="#0f172a" stroke-width="1.6"/>
  <polygon points="108,76 108,90 120,83" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="120" y1="76" x2="120" y2="90" stroke="#0f172a" stroke-width="1.8"/>
  <text x="114" y="71" text-anchor="middle" font-size="8" font-weight="700">D1</text>
  <line x1="120" y1="83" x2="236" y2="83" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="238" cy="83" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="246" y="86" font-size="9.5" font-weight="800">Vo=2.46V</text>

  <!-- Top branch: -1V -> 1k -> Vo -->
  <text x="196" y="34" text-anchor="middle" font-size="8.5" font-weight="800">−1V</text>
  <line x1="196" y1="38" x2="196" y2="44" stroke="#0f172a" stroke-width="1.6"/>
  ${resV(196, 44, '1kΩ', true)}
  <line x1="196" y1="80" x2="196" y2="83" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="196" cy="83" r="3" fill="#0f172a"/>

  <!-- Bottom branch: 5V -> 1k -> D2 -> Vo -->
  <circle cx="152" cy="83" r="3" fill="#0f172a"/>
  ${resV(152, 88, '1kΩ', true)}
  <line x1="152" y1="83" x2="152" y2="88" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="152" y1="124" x2="152" y2="132" stroke="#0f172a" stroke-width="1.6"/>
  <text x="152" y="144" text-anchor="middle" font-size="8.5" font-weight="800">5V（支路2）</text>
  <text x="286" y="136" text-anchor="middle" font-size="8" fill="#334155">算完必驗：I1, I2 皆＞0！</text>

  <!-- Right: Full-wave Capacitor Filter -->
  <rect x="342" y="4" width="334" height="148" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <text x="509" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 橋式全波電容濾波求漣波峰對峰值 Vr(p-p)</text>
  <text x="378" y="64" text-anchor="middle" font-size="8.5" font-weight="800">120Vrms</text>
  <text x="378" y="77" text-anchor="middle" font-size="8.5" font-weight="700">60Hz</text>
  <rect x="410" y="50" width="38" height="44" rx="4" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="429" y="75" text-anchor="middle" font-size="8.5" font-weight="800">1 : 1</text>
  <line x1="448" y1="62" x2="466" y2="62" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="448" y1="82" x2="466" y2="82" stroke="#0f172a" stroke-width="1.5"/>
  <polygon points="494,42 522,72 494,102 466,72" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="494" y="75" text-anchor="middle" font-size="8.5" font-weight="800">橋式</text>
  <line x1="522" y1="72" x2="624" y2="72" stroke="#0f172a" stroke-width="1.6"/>
  <!-- RL = 0.5kΩ -->
  ${resV(556, 78, '0.5k', false)}
  <line x1="556" y1="72" x2="556" y2="78" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="556" y1="114" x2="556" y2="122" stroke="#0f172a" stroke-width="1.5"/>
  ${gnd(556, 122)}
  <!-- C = 2000uF -->
  <line x1="604" y1="72" x2="604" y2="92" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="594" y1="92" x2="614" y2="92" stroke="#0f172a" stroke-width="2"/>
  <line x1="594" y1="98" x2="614" y2="98" stroke="#0f172a" stroke-width="2"/>
  <line x1="604" y1="98" x2="604" y2="122" stroke="#0f172a" stroke-width="1.5"/>
  ${gnd(604, 122)}
  <text x="618" y="98" font-size="8.5" font-weight="800">2000μF</text>
  <text x="632" y="75" font-size="9" font-weight="800">Vo</text>
  <text x="509" y="143" text-anchor="middle" font-size="8.5" font-weight="800">Vm=120√2, 2f=120Hz, RLC=1s ⇒ Vr(p-p) = √2 ≈ 1.414V</text>
</svg>
`;

/* =========================================================
   13. 12/16 電學1 & 12/23 電學1：BJT 三括號法 ＋ 無β分壓偏壓圖
   ========================================================= */
export const svgBjtDiagrams = `
<svg viewBox="0 0 680 162" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- Left: CE 3-Parentheses look-in / look-out -->
  <rect x="4" y="4" width="330" height="154" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="169" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① BJT 三括號法看入／看出阻抗示意（CE 組態）</text>
  <text x="176" y="34" text-anchor="middle" font-size="8.5" font-weight="700">+VCC</text>
  ${resV(176, 38, 'RC=3kΩ', true)}
  <!-- BJT symbol -->
  <circle cx="164" cy="90" r="14" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="158" y1="80" x2="158" y2="100" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="158" y1="85" x2="176" y2="74" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="158" y1="95" x2="176" y2="106" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
  <!-- Input Vi -->
  <line x1="68" y1="90" x2="158" y2="90" stroke="#0f172a" stroke-width="1.6"/>
  <text x="58" y="93" text-anchor="end" font-size="9" font-weight="800">Vi</text>
  <line x1="88" y1="103" x2="136" y2="103" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <text x="112" y="116" text-anchor="middle" font-size="8" font-weight="800">輸入看入 Ri</text>
  <text x="112" y="127" text-anchor="middle" font-size="7.8" fill="#334155">rπ+(1+β)RE</text>
  <!-- Output Vo -->
  <line x1="176" y1="74" x2="254" y2="74" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="256" cy="74" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="266" y="77" font-size="9" font-weight="800">Vo</text>
  <text x="266" y="92" font-size="8" font-weight="800">輸出看出 Ro</text>
  <text x="266" y="103" font-size="7.8" fill="#334155">RC // RL (// rπ2)</text>
  <!-- RE -->
  ${resV(176, 106, 'RE=180Ω', true)}
  ${gnd(176, 142)}
  <text x="169" y="152" text-anchor="middle" font-size="8.2" font-weight="700">Av = (−) × (β) × (Ro / Ri)</text>

  <!-- Right: Voltage Divider Bias (No Beta needed) -->
  <rect x="342" y="4" width="334" height="154" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <text x="509" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 分壓式偏壓「無 β」逆推 R1（12/23 電學1 第41題）</text>
  <line x1="408" y1="34" x2="516" y2="34" stroke="#0f172a" stroke-width="1.8"/>
  <text x="462" y="31" text-anchor="middle" font-size="8.5" font-weight="800">+VCC = 18V</text>
  <!-- R1, R2 -->
  ${resV(408, 38, 'R1 = ?', false)}
  <circle cx="408" cy="84" r="3" fill="#0f172a"/>
  <text x="420" y="80" font-size="8.2" font-weight="800">VB=2.24V</text>
  <line x1="408" y1="74" x2="408" y2="96" stroke="#0f172a" stroke-width="1.5"/>
  ${resV(408, 96, 'R2=5.6k', false)}
  ${gnd(408, 132)}
  <!-- RC, BJT, RE -->
  ${resV(516, 38, 'RC=4.7k', true)}
  <circle cx="516" cy="76" r="3" fill="#0f172a"/>
  <text x="528" y="79" font-size="8.2" font-weight="800">VC=12V</text>
  <line x1="408" y1="84" x2="496" y2="84" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="504" cy="84" r="12" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="498" y1="76" x2="498" y2="92" stroke="#0f172a" stroke-width="2"/>
  <line x1="498" y1="80" x2="516" y2="74" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="498" y1="88" x2="516" y2="96" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
  ${resV(516, 98, 'RE=1.2k', true)}
  ${gnd(516, 134)}
  <!-- Steps box -->
  <text x="576" y="64" font-size="8.2" font-weight="800">逆推三步驟：</text>
  <text x="576" y="79" font-size="8">1. IC=(18−12)/4.7k</text>
  <text x="576" y="92" font-size="8">   ≈ 1.28mA ≈ IE</text>
  <text x="576" y="106" font-size="8">2. VE=1.54V→VB=2.24V</text>
  <text x="576" y="120" font-size="8">3. 分壓反解 R1≈39.4kΩ</text>
</svg>
`;

/* =========================================================
   14. 12/08 基電1 & 2：第 7 章直流暫態曲線 ＋ 雙 E-MOSFET 串聯圖
   ========================================================= */
export const svgTransientAndMos = `
<svg viewBox="0 0 680 164" width="100%" class="diagram-svg">
  ${ARROW_DEFS}
  <!-- Left: RC / RL 1-tau Charge & Discharge Curve -->
  <rect x="4" y="4" width="336" height="156" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="172" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 第 7 章直流暫態：1τ (63.2% / 36.8%) 與 5τ 穩態曲線</text>
  <!-- Axes -->
  <line x1="36" y1="126" x2="318" y2="126" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
  <line x1="42" y1="132" x2="42" y2="34" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
  <line x1="42" y1="46" x2="300" y2="46" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="36" y="49" text-anchor="end" font-size="8" font-weight="700">100%</text>
  <!-- Charge curve (solid) -->
  <path d="M 42 126 Q 74 66 112 58 T 296 47" fill="none" stroke="#0f172a" stroke-width="2"/>
  <!-- Discharge curve (dashed) -->
  <path d="M 42 46 Q 74 106 112 114 T 296 125" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5 3"/>
  <!-- 1 tau vertical marker -->
  <line x1="92" y1="46" x2="92" y2="126" stroke="#64748b" stroke-width="1" stroke-dasharray="3 2"/>
  <circle cx="92" cy="75" r="3.5" fill="#0f172a"/>
  <circle cx="92" cy="97" r="3.5" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="92" y="138" text-anchor="middle" font-size="8.5" font-weight="800">1τ</text>
  <text x="278" y="138" text-anchor="middle" font-size="8.5" font-weight="800">5τ(穩態)</text>
  <text x="102" y="73" font-size="8.2" font-weight="800">充電達 63.2%</text>
  <text x="102" y="102" font-size="8.2" font-weight="700">放電剩 36.8%</text>
  <text x="172" y="153" text-anchor="middle" font-size="8.2" fill="#334155">實線：充電 y=y∞(1−e⁻ᵗ/ᵟ) ｜ 虛線：放電 y=y₀e⁻ᵗ/ᵟ</text>

  <!-- Right: Dual E-MOSFET Drain-Feedback Series -->
  <rect x="348" y="4" width="328" height="156" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <text x="512" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 雙增強型 MOSFET 汲極回授串聯（12/8 基電2 第48題）</text>
  <text x="424" y="34" text-anchor="middle" font-size="8.8" font-weight="800">+VDD = 12V</text>
  <line x1="424" y1="38" x2="424" y2="48" stroke="#0f172a" stroke-width="1.6"/>
  <!-- M1 box -->
  <rect x="394" y="48" width="60" height="28" rx="4" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="424" y="61" text-anchor="middle" font-size="8.5" font-weight="800">M1 (k1=2)</text>
  <text x="424" y="72" text-anchor="middle" font-size="7.8">VT1=1V</text>
  <!-- G-D short loop 1 -->
  <path d="M 424 42 L 380 42 L 380 62 L 394 62" fill="none" stroke="#0f172a" stroke-width="1.3"/>
  <text x="376" y="55" text-anchor="end" font-size="7.8" font-weight="700">G=D</text>
  <!-- Series wire -->
  <line x1="424" y1="76" x2="424" y2="96" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="436" y1="78" x2="436" y2="93" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
  <text x="442" y="89" font-size="8.2" font-weight="800">ID1=ID2</text>
  <!-- M2 box -->
  <rect x="394" y="96" width="60" height="28" rx="4" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
  <text x="424" y="109" text-anchor="middle" font-size="8.5" font-weight="800">M2 (k2=8)</text>
  <text x="424" y="120" text-anchor="middle" font-size="7.8">VT2=2V</text>
  <!-- G-D short loop 2 -->
  <path d="M 424 90 L 380 90 L 380 110 L 394 110" fill="none" stroke="#0f172a" stroke-width="1.3"/>
  <text x="376" y="103" text-anchor="end" font-size="7.8" font-weight="700">G=D</text>
  <line x1="424" y1="124" x2="424" y2="134" stroke="#0f172a" stroke-width="1.6"/>
  ${gnd(424, 134)}

  <!-- Key steps right -->
  <rect x="490" y="34" width="176" height="114" rx="5" fill="#fff" stroke="#94a3b8"/>
  <text x="578" y="49" text-anchor="middle" font-size="8.8" font-weight="800">兩大關鍵（開根號秒殺！）</text>
  <text x="498" y="66" font-size="8.1">1. IG=0 ⇒ VGS = VDS</text>
  <text x="498" y="81" font-size="8.1">2. VGS1 + VGS2 = 12V</text>
  <text x="498" y="96" font-size="8.1">3. 2(VGS1−1)² = 8(VGS2−2)²</text>
  <text x="498" y="111" font-size="8.1">   開根號→ VGS2=5V, VGS1=7V</text>
  <text x="578" y="132" text-anchor="middle" font-size="9" font-weight="800">ID = 8(5−2)² = 72 mA</text>
</svg>
`;
