import React from 'react';
import { CircuitBoard } from 'lucide-react';
import {
  svgFoundMillmanAndTransform,
  svgFoundSuperposition,
  svgFoundTransient2x2,
  svgFoundDiodeRectifier,
  svgFoundPiFilter,
  svgFoundBjtConfigs,
  svgFoundMosfetSymbols,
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
  svg1229ComplexMap,
  svg1229PhasorFlow,
  svg1229RlcTugOfWar,
} from '../data/diagramSvgs';

interface DiagramItem {
  title: string;
  svg: string;
}

const CONCEPT_DIAGRAMS: Record<string, DiagramItem[]> = {
  // 12/08 基電 1 & 2
  '1208b1-c1': [
    {
      title: '零基礎圖解：電容 C 與電感 L「剛接通瞬間 vs 充飽穩態」2×2 等效電路',
      svg: svgFoundTransient2x2,
    },
  ],
  '1208b2-c1': [
    {
      title: '圖解：RC／RL 充電放電 1τ (63.2% / 36.8%) 與 5τ 穩態曲線',
      svg: svgTransientAndMos,
    },
  ],
  '1208b2-c2': [
    {
      title: '圖解：雙增強型 MOSFET 汲極回授串聯電路與解題關鍵',
      svg: svgTransientAndMos,
    },
  ],

  // 12/16 電學 1 & 2
  '1216e1-c1': [
    {
      title: '零基礎圖解：二極體導通模型 ＋ 橋式 vs 中心抽頭整流 PIV 對照',
      svg: svgFoundDiodeRectifier,
    },
  ],
  '1216e1-c2': [
    {
      title: '零基礎圖解：BJT NPN 雙接面直覺 ＋ CE / CC / CB 三組態電路對照',
      svg: svgFoundBjtConfigs,
    },
  ],
  '1216e1-c3': [
    {
      title: '圖解：BJT 三括號法看入／看出阻抗 ＋ 分壓式偏壓逆推電路',
      svg: svgBjtDiagrams,
    },
  ],
  '1216e1-c4': [
    {
      title: '零基礎圖解：MOSFET 符號辨認（增強虛線／空乏實線／PMOS／主動負載）',
      svg: svgFoundMosfetSymbols,
    },
  ],
  '1216e2-c2': [
    {
      title: '零基礎圖解：空乏型（實線通道）與增強型（虛線通道）MOSFET 符號對照',
      svg: svgFoundMosfetSymbols,
    },
  ],
  '1216e2-c3': [
    {
      title: '圖解：二極體密爾門導通驗證 ＋ 橋式全波電容濾波求漣波',
      svg: svgDiodeAndRipple,
    },
  ],

  // 12/21 基電 1 & 2
  '1221b1-c1': [
    {
      title: '零基礎圖解：重疊定理去電源規則（電壓源短路／電流源開路）＆ 功率計算',
      svg: svgFoundSuperposition,
    },
  ],
  '1221b1-c2': [
    {
      title: '圖解：不平衡電橋「分而治之」雙戴維寧拆解三步驟連環圖',
      svg: svgDoubleThevenin,
    },
  ],
  '1221b1-c3': [
    {
      title: '圖解：示波器 10×8 網格與水平／垂直檔位判讀黃金法則',
      svg: svgScopeGrid,
    },
  ],
  '1221b2-c1': [
    {
      title: '圖解：梯形波、正負方波面積抵消與分段組合波形範例',
      svg: svgAcWaveforms,
    },
  ],
  '1221b2-c2': [
    {
      title: '圖解：常見交流波形平均值與有效值實戰圖解',
      svg: svgAcWaveforms,
    },
  ],
  '1221b2-c3': [
    {
      title: '圖解：分段組合波（三角＋負方＋半正弦）有效值計算範例',
      svg: svgAcWaveforms,
    },
  ],

  // 12/22 基電 2
  '1222b2-c1': [
    {
      title: '零基礎先看：密爾門標準匯流排 ＋ 電源互換（並化串 ⇄ 串化並）',
      svg: svgFoundMillmanAndTransform,
    },
    {
      title: '實戰變形：最大功率轉移三步驟等效化簡連環圖',
      svg: svgMaxPowerSteps,
    },
  ],
  '1222b2-c2': [
    {
      title: '圖解 ①：環遊世界法拆解跨節點電流源 → 密爾門秒殺',
      svg: svgAroundTheWorld,
    },
    {
      title: '圖解 ②：彩虹筆節點染色法（X 交叉橋式瞬間攤開變純並聯）',
      svg: svgRainbowBridge,
    },
  ],
  '1222b2-c3': [
    {
      title: '圖解：達松發（D\'Arsonval）表頭串聯共用式三段直流電壓擴充',
      svg: svgMeterExpand,
    },
  ],

  // 12/23 電學 1 & 2
  '1223e1-c1': [
    {
      title: '零基礎先看：π 型濾波器（串電感阻交流、並電容旁路交流）原理圖',
      svg: svgFoundPiFilter,
    },
    {
      title: '實戰電路：橋式全波電容濾波與漣波峰對峰值 Vr(p-p) 計算',
      svg: svgDiodeAndRipple,
    },
  ],
  '1223e1-c2': [
    {
      title: '圖解：稽納穩壓器最大消耗功率 PZ(max) 電流分岔流向圖（雙大條件）',
      svg: svgZenerPmax,
    },
  ],
  '1223e1-c3': [
    {
      title: '圖解：橋式整流內部四顆二極體 ＆ 指針歐姆檔「紅棒負、黑棒正」檢測法',
      svg: svgBridgeTest,
    },
  ],
  '1223e2-c2': [
    {
      title: '圖解：CMOS 反相器（NOT）、NOR、NAND 基礎邏輯閘電路結構',
      svg: svgCmosBasic,
    },
  ],
  '1223e2-c3': [
    {
      title: '圖解：CMOS 反或閘 NOR（上串下並）＆ 反及閘 NAND（上並下串）對照',
      svg: svgCmosBasic,
    },
  ],
  '1223e2-c4': [
    {
      title: '圖解：三級複合 CMOS 電路水平切線（只看下方 NMOS）秒殺判讀圖',
      svg: svgCmosCompound,
    },
  ],

  // 12/29 基電 1 & 2
  '1229b1-c1': [
    {
      title: '零基礎圖解：複數「地圖走步數」＋ 統測兩大神奇三角形（3-4-5 與 1-1-√2）',
      svg: svg1229ComplexMap,
    },
  ],
  '1229b1-c2': [
    {
      title: '零基礎圖解：交流瞬間式 ⇄ 相量極式 4 步通關流程（v1 + v2 課堂例題）',
      svg: svg1229PhasorFlow,
    },
  ],
  '1229b2-c1': [
    {
      title: '零基礎圖解：R/L/C 交流阻抗方向（+jXL vs −jXC）＆ RLC 拔河相量圖',
      svg: svg1229RlcTugOfWar,
    },
  ],
  '1229b2-c2': [
    {
      title: '零基礎圖解：RLC 串聯拔河（電感贏落後 ／ 電容贏超前 ／ 平手同相）',
      svg: svg1229RlcTugOfWar,
    },
  ],
};

function scopeSvgIds(svg: string, suffix: string): string {
  const ids = ['arr-gray', 'arr', 'hatch', 'fa-g', 'fa', 'a29g', 'a29'];
  let scoped = svg;
  for (const id of ids) {
    const nextId = `${id}-${suffix}`;
    scoped = scoped
      .replaceAll(`id="${id}"`, `id="${nextId}"`)
      .replaceAll(`url(#${id})`, `url(#${nextId})`);
  }
  return scoped;
}

interface Props {
  conceptId: string;
}

export const ConceptDiagram: React.FC<Props> = ({ conceptId }) => {
  const diagrams = CONCEPT_DIAGRAMS[conceptId];
  if (!diagrams || diagrams.length === 0) return null;

  return (
    <div className="concept-diagrams">
      {diagrams.map((item, idx) => {
        const suffix = `${conceptId}-${idx}`.replace(/[^a-zA-Z0-9_-]/g, '');
        const scopedSvg = scopeSvgIds(item.svg, suffix);

        return (
          <figure
            key={suffix}
            style={{
              background: '#ffffff',
              color: '#0f172a',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: 12,
              margin: '14px 0',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <figcaption
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#1e293b',
                marginBottom: 8,
                paddingBottom: 6,
                borderBottom: '1px solid #e2e8f0',
              }}
            >
              <CircuitBoard size={15} color="#2563eb" style={{ flexShrink: 0 }} />
              <span>{item.title}</span>
            </figcaption>
            <div
              style={{
                width: '100%',
                overflowX: 'auto',
                lineHeight: 0,
              }}
              dangerouslySetInnerHTML={{ __html: scopedSvg }}
            />
          </figure>
        );
      })}
    </div>
  );
};
