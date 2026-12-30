/**
 * 12/29 基本電學 1 & 2 零數學基礎專屬黑白向量圖解（SVG）
 * 1. svg1229ComplexMap: 複數地圖方向 (+j/-j/0°) ＋ 統測兩大神奇三角形（3-4-5 與 1-1-√2）
 * 2. svg1229PhasorFlow: 交流瞬間式 ⇄ 相量極式 4 步通關流程（含課堂例題 V1+V2）
 * 3. svg1229RlcTugOfWar: RLC 串聯拔河相量圖（XL>XC 落後 ／ XC>XL 超前 ／ XL=XC 同相）
 */

const D1229 = `
  <defs>
    <marker id="a29" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="a29g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
`;

/* =========================================================
   1. 複數「地圖走步數」＋ 兩大神奇三角形（3-4-5、1-1-√2）
   ========================================================= */
export const svg1229ComplexMap = `
<svg viewBox="0 0 680 172" width="100%" class="diagram-svg">
  ${D1229}
  <!-- Left: Complex Compass -->
  <rect x="4" y="4" width="218" height="164" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="113" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 把 j 當「地圖方向」就秒懂！</text>
  <!-- Axes -->
  <line x1="28" y1="92" x2="198" y2="92" stroke="#0f172a" stroke-width="1.5" marker-end="url(#a29)"/>
  <line x1="113" y1="154" x2="113" y2="32" stroke="#0f172a" stroke-width="1.5" marker-end="url(#a29)"/>
  <text x="113" y="29" text-anchor="middle" font-size="8.5" font-weight="800">+j (+90° 往上)</text>
  <text x="113" y="164" text-anchor="middle" font-size="8.5" font-weight="800">−j (−90° 往下)</text>
  <text x="196" y="106" text-anchor="end" font-size="8.2" font-weight="800">實部(0°)</text>
  <text x="30" y="106" font-size="8.2" font-weight="700">−實(180°)</text>
  <!-- Example 3+j4 -->
  <line x1="113" y1="92" x2="152" y2="92" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="152" y1="92" x2="152" y2="46" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="3 2"/>
  <line x1="113" y1="92" x2="151" y2="48" stroke="#0f172a" stroke-width="2" marker-end="url(#a29)"/>
  <text x="160" y="50" font-size="8.2" font-weight="800">3+j4</text>
  <text x="160" y="61" font-size="8" font-weight="700">=5∠53°</text>
  <!-- Example -2-j2 -->
  <line x1="113" y1="92" x2="75" y2="130" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#a29g)"/>
  <text x="68" y="138" text-anchor="end" font-size="8" font-weight="700">−2−j2</text>
  <text x="68" y="149" text-anchor="end" font-size="7.8">2√2∠−135°</text>

  <!-- Middle: 3-4-5 Magic Triangle -->
  <rect x="230" y="4" width="224" height="164" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <text x="342" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 神奇三角形 A：3 − 4 − 5（統測最常考！）</text>
  <polygon points="262,126 376,126 376,46" fill="#fff" stroke="#0f172a" stroke-width="2"/>
  <rect x="366" y="116" width="10" height="10" fill="none" stroke="#0f172a" stroke-width="1.2"/>
  <text x="319" y="141" text-anchor="middle" font-size="9.5" font-weight="800">底邊 4（或 3）</text>
  <text x="383" y="90" font-size="9.5" font-weight="800">高 3（或 4）</text>
  <text x="306" y="78" text-anchor="end" font-size="10" font-weight="800">斜邊 5</text>
  <text x="292" y="120" font-size="8.8" font-weight="800">37°(對短邊3)</text>
  <text x="358" y="68" text-anchor="end" font-size="8.5" font-weight="800">53°</text>
  <text x="342" y="159" text-anchor="middle" font-size="8.2" font-weight="800">口訣：短邊 3 對 37° ｜ 長邊 4 對 53° ｜ 斜邊 5 對 90°</text>

  <!-- Right: 1-1-sqrt(2) Magic Triangle -->
  <rect x="462" y="4" width="214" height="164" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="569" y="19" text-anchor="middle" font-size="9.5" font-weight="800">③ 神奇三角形 B：1 − 1 − √2</text>
  <polygon points="502,126 592,126 592,46" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
  <rect x="582" y="116" width="10" height="10" fill="none" stroke="#0f172a" stroke-width="1.2"/>
  <text x="547" y="141" text-anchor="middle" font-size="9.5" font-weight="800">底邊 1</text>
  <text x="600" y="90" font-size="9.5" font-weight="800">高 1</text>
  <text x="536" y="78" text-anchor="end" font-size="10" font-weight="800">斜邊 √2</text>
  <text x="528" y="120" font-size="9" font-weight="800">45°</text>
  <text x="569" y="159" text-anchor="middle" font-size="8.2" font-weight="800">兩股一樣長 → 角度必為 45°、斜邊×√2！</text>
</svg>
`;

/* =========================================================
   2. 交流瞬間式 ⇄ 相量極式 4 步通關流程（老師課堂例題 V1+V2）
   ========================================================= */
export const svg1229PhasorFlow = `
<svg viewBox="0 0 680 144" width="100%" class="diagram-svg">
  ${D1229}
  <rect x="4" y="4" width="672" height="136" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="340" y="19" text-anchor="middle" font-size="9.8" font-weight="800">交流波形相加減 4 步通關流程（12/29 基電1 課堂例題：v1 + v2）</text>

  <!-- Step 1 -->
  <rect x="14" y="30" width="146" height="96" rx="5" fill="#f8fafc" stroke="#64748b"/>
  <text x="87" y="45" text-anchor="middle" font-size="8.8" font-weight="800">① 進相量世界（÷√2）</text>
  <text x="22" y="64" font-size="8">v1=100√2 sin(377t+37°)</text>
  <text x="22" y="78" font-size="8.5" font-weight="800">⇒ V1 = 100∠37°</text>
  <text x="22" y="96" font-size="8">v2=100√2 sin(377t+53°)</text>
  <text x="22" y="110" font-size="8.5" font-weight="800">⇒ V2 = 100∠53°</text>

  <line x1="162" y1="78" x2="176" y2="78" stroke="#0f172a" stroke-width="1.8" marker-end="url(#a29)"/>

  <!-- Step 2 -->
  <rect x="180" y="30" width="152" height="96" rx="5" fill="#fff" stroke="#64748b"/>
  <text x="256" y="45" text-anchor="middle" font-size="8.8" font-weight="800">② 極式拆直角（3-4-5）</text>
  <text x="188" y="64" font-size="8">100 是斜邊 5 的 20 倍！</text>
  <text x="188" y="80" font-size="8.4" font-weight="800">V1(37°) = 80 + j60</text>
  <text x="188" y="96" font-size="8.4" font-weight="800">V2(53°) = 60 + j80</text>
  <text x="188" y="114" font-size="7.8" fill="#334155">（37°高短3、53°高長4）</text>

  <line x1="334" y1="78" x2="348" y2="78" stroke="#0f172a" stroke-width="1.8" marker-end="url(#a29)"/>

  <!-- Step 3 -->
  <rect x="352" y="30" width="144" height="96" rx="5" fill="#f8fafc" stroke="#64748b"/>
  <text x="424" y="45" text-anchor="middle" font-size="8.8" font-weight="800">③ 實加實、虛加虛</text>
  <text x="362" y="68" font-size="8.4">實部：80 + 60 = <tspan font-weight="800">140</tspan></text>
  <text x="362" y="86" font-size="8.4">虛部：j60 + j80 = <tspan font-weight="800">j140</tspan></text>
  <text x="362" y="106" font-size="8.8" font-weight="800">⇒ V總 = 140 + j140</text>
  <text x="362" y="119" font-size="7.8" fill="#334155">（兩邊一樣長→45°！）</text>

  <line x1="498" y1="78" x2="512" y2="78" stroke="#0f172a" stroke-width="1.8" marker-end="url(#a29)"/>

  <!-- Step 4 -->
  <rect x="516" y="30" width="150" height="96" rx="5" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.4"/>
  <text x="591" y="45" text-anchor="middle" font-size="8.8" font-weight="800">④ 轉極式再 ×√2 回瞬間式</text>
  <text x="524" y="66" font-size="8.4" font-weight="800">極式：140√2 ∠ 45°</text>
  <text x="524" y="84" font-size="8.1">乘回 √2：140√2×√2 = <tspan font-weight="800">280</tspan></text>
  <rect x="522" y="94" width="138" height="24" rx="4" fill="#0f172a"/>
  <text x="591" y="110" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fff">280 sin(377t + 45°)</text>
</svg>
`;

/* =========================================================
   3. RLC 串聯拔河相量圖（XL > XC 落後 ／ XC > XL 超前 ／ XL = XC 同相）
   ========================================================= */
export const svg1229RlcTugOfWar = `
<svg viewBox="0 0 680 176" width="100%" class="diagram-svg">
  ${D1229}
  <!-- Case 1: XL > XC (Inductive / Lagging) -->
  <rect x="4" y="4" width="218" height="168" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.3"/>
  <text x="113" y="19" text-anchor="middle" font-size="9.5" font-weight="800">① 電感贏了（XL ＞ XC）：落後電路</text>
  <!-- Vector diagram -->
  <line x1="48" y1="88" x2="146" y2="88" stroke="#0f172a" stroke-width="2" marker-end="url(#a29)"/>
  <text x="150" y="91" font-size="8.8" font-weight="800">R(0°)</text>
  <!-- XL up long -->
  <line x1="48" y1="88" x2="48" y2="34" stroke="#0f172a" stroke-width="2.2" marker-end="url(#a29)"/>
  <text x="44" y="42" text-anchor="end" font-size="8.2" font-weight="800">+jXL</text>
  <!-- XC down short -->
  <line x1="48" y1="88" x2="48" y2="112" stroke="#475569" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#a29g)"/>
  <text x="44" y="114" text-anchor="end" font-size="8">−jXC</text>
  <!-- Net Z tilted UP -->
  <line x1="48" y1="88" x2="132" y2="50" stroke="#0f172a" stroke-width="2.4" marker-end="url(#a29)"/>
  <text x="136" y="48" font-size="8.8" font-weight="800">Z (+θ)</text>
  <!-- I lags V -->
  <line x1="48" y1="88" x2="120" y2="122" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#a29)"/>
  <text x="124" y="128" font-size="8.5" font-weight="800">I (−θ 落後V!)</text>
  <text x="113" y="148" text-anchor="middle" font-size="8.2" font-weight="800">Z 往上(+θ) ⇒ I = V/Z 變負角(−θ)</text>
  <text x="113" y="162" text-anchor="middle" font-size="8.2" fill="#334155">電流 I 落後電壓 V → 電感性落後電路</text>

  <!-- Case 2: XC > XL (Capacitive / Leading) -->
  <rect x="230" y="4" width="218" height="168" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
  <text x="339" y="19" text-anchor="middle" font-size="9.5" font-weight="800">② 電容贏了（XC ＞ XL）：超前電路</text>
  <line x1="274" y1="88" x2="372" y2="88" stroke="#0f172a" stroke-width="2" marker-end="url(#a29)"/>
  <text x="376" y="91" font-size="8.8" font-weight="800">R(0°)</text>
  <!-- XL up short -->
  <line x1="274" y1="88" x2="274" y2="64" stroke="#475569" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#a29g)"/>
  <text x="270" y="68" text-anchor="end" font-size="8">+jXL</text>
  <!-- XC down long -->
  <line x1="274" y1="88" x2="274" y2="136" stroke="#0f172a" stroke-width="2.2" marker-end="url(#a29)"/>
  <text x="270" y="134" text-anchor="end" font-size="8.2" font-weight="800">−jXC</text>
  <!-- Net Z tilted DOWN -->
  <line x1="274" y1="88" x2="358" y2="124" stroke="#0f172a" stroke-width="2.4" marker-end="url(#a29)"/>
  <text x="362" y="128" font-size="8.8" font-weight="800">Z (−θ)</text>
  <!-- I leads V -->
  <line x1="274" y1="88" x2="346" y2="52" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#a29)"/>
  <text x="350" y="50" font-size="8.5" font-weight="800">I (+θ 超前V!)</text>
  <text x="339" y="148" text-anchor="middle" font-size="8.2" font-weight="800">Z 往下(−θ) ⇒ I = V/Z 變正角(+θ)</text>
  <text x="339" y="162" text-anchor="middle" font-size="8.2" fill="#334155">電流 I 超前電壓 V → 電容性超前電路</text>

  <!-- Case 3: XL = XC (Resonance / Pure R) -->
  <rect x="456" y="4" width="220" height="168" rx="6" fill="#fff" stroke="#64748b"/>
  <text x="566" y="19" text-anchor="middle" font-size="9.5" font-weight="800">③ 平手抵消（XL = XC）：純電阻同相</text>
  <line x1="504" y1="88" x2="614" y2="88" stroke="#0f172a" stroke-width="2.6" marker-end="url(#a29)"/>
  <text x="618" y="91" font-size="8.8" font-weight="800">Z=R, V, I</text>
  <line x1="504" y1="88" x2="504" y2="46" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2" marker-end="url(#a29g)"/>
  <line x1="504" y1="88" x2="504" y2="130" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2" marker-end="url(#a29g)"/>
  <text x="512" y="54" font-size="8">+jXL</text>
  <text x="512" y="128" font-size="8">−jXC（等長抵消！）</text>
  <text x="566" y="148" text-anchor="middle" font-size="8.3" font-weight="800">上下完全抵消 ⇒ Z = R（最小阻抗）</text>
  <text x="566" y="162" text-anchor="middle" font-size="8.2" fill="#334155">V 與 I 完全同相（0°）！</text>
</svg>
`;
