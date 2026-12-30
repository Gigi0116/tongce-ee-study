import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MathText } from './MathText';

export type LabId =
  | 'wave-3d'
  | 'bjt-3d'
  | 'rainbow-morph'
  | 'world-morph'
  | 'bridge-thevenin'
  | 'cmos-studio'
  | 'scope-sim'
  | 'phasor-rlc';

export interface LabMeta {
  id: LabId;
  emoji: string;
  shortLabel: string;
  title: string;
  lessonTag: string;
  description: string;
}

export const LAB_CATALOG: LabMeta[] = [
  {
    id: 'wave-3d',
    emoji: '🌊',
    shortLabel: '3D 混合波分解',
    title: '3D 立體混合波形分解器',
    lessonTag: '12/21 基電2 · 第8章交流波形',
    description: '可滑鼠拖曳旋轉 3D 視角！立體拆解直流、基頻、二次諧波與合成波，並即時對照等發熱量有效值 V_rms。',
  },
  {
    id: 'bjt-3d',
    emoji: '🧲',
    shortLabel: '3D BJT 接面＆飽和',
    title: '3D 立體 BJT（NPN）雙接面模型 + 飽和判別器',
    lessonTag: '12/16 & 12/23 電子學 · BJT 工作區',
    description: '即時調整 V_B、V_C、V_E，親眼看到 JE / JC 空乏區變薄發光或變厚阻擋，一鍵切換飽和電流上限計算器。',
  },
  {
    id: 'rainbow-morph',
    emoji: '🌈',
    shortLabel: '彩虹筆染色法',
    title: '彩虹筆節點染色互動器（綁鞋帶變並聯）',
    lessonTag: '12/22 基電2 · 第12題',
    description: '一鍵把嚇人的交叉電橋「攤開成 6 條純並聯」，滑鼠懸停節點 A / B 整條等電位線亮起來，電流粒子即時流動！',
  },
  {
    id: 'world-morph',
    emoji: '🌍',
    shortLabel: '環遊世界變形器',
    title: '環遊世界法分步變形器（KCL 守恆檢核）',
    lessonTag: '12/22 基電2 · 第13題',
    description: '4 步驟拆解跨接電流源：原圖 → 雙向接地並檢核 A/B/地 淨電流守恆 → 匯流排 → 密爾門公式秒殺 -4V！',
  },
  {
    id: 'bridge-thevenin',
    emoji: '⚖️',
    shortLabel: '不平衡電橋拆解',
    title: '不平衡電橋「雙戴維寧」互動拆解器',
    lessonTag: '12/21 基電1 · 第8題',
    description: '3 步驟把不平衡電橋捏開成左右雙戴維寧單迴路！自由調整電源與 5 顆電阻，即時算出電流方向與大小。',
  },
  {
    id: 'cmos-studio',
    emoji: '🔌',
    shortLabel: 'CMOS 解剖台',
    title: 'CMOS 邏輯閘 ＆ 三級複合電路互動解剖台',
    lessonTag: '12/23 電子學2 · 最新正課',
    description: '切換 NOT / NOR / NAND / 課堂三級複合電路，內建「✂ 遮住上半部 PMOS」老師秒殺模式與即時真值表！',
  },
  {
    id: 'scope-sim',
    emoji: '📺',
    shortLabel: '虛擬示波器',
    title: '互動虛擬示波器（10×8 格 · 檔位＆探棒）',
    lessonTag: '12/21 基電1 · 第23題',
    description: '親自切換 Volts/DIV、Time/DIV 與 11:1 變壓器 / 1:10 探棒，體驗什麼時候會「爆框截頂」或「清晰滿版」！',
  },
  {
    id: 'phasor-rlc',
    emoji: '🧭',
    shortLabel: '相量地圖＆RLC拔河',
    title: '🧭 零數學基礎：相量地圖 ＆ RLC 拔河互動模擬器',
    lessonTag: '12/29 基電1 & 2 · 最新正課',
    description: '即時拖曳 R、XL、XC 看電感往上拉 (+j) 與電容往下拉 (−j) 拔河！同步顯示相量羅盤、Z/I 夾角與 v(t)/i(t) 超前落後波形。',
  },
];

const LabGuideBox: React.FC<{ steps: [string, string, string] }> = ({ steps }) => (
  <div className="lab-guide-box">
    <div className="lab-guide-title">🎯 3 步操作指南（零基礎也能馬上懂）</div>
    <div className="lab-guide-steps">
      {steps.map((text, idx) => (
        <div key={idx} className="lab-guide-step">
          <strong>步驟 {idx + 1}：</strong>
          <MathText text={text} />
        </div>
      ))}
    </div>
  </div>
);

/* ============================================================================
   Lab A (wave-3d): 3D 立體混合波形分解器（可滑鼠拖曳旋轉 3D 視角！）
   ============================================================================ */
export const Wave3DLab: React.FC = () => {
  const [vdc, setVdc] = useState(5);
  const [vm1, setVm1] = useState(10);
  const [vm2, setVm2] = useState(10);
  const [yaw, setYaw] = useState(-0.56); // radians
  const [pitch, setPitch] = useState(0.38); // radians
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ active: boolean; x: number; y: number; yaw: number; pitch: number }>({
    active: false,
    x: 0,
    y: 0,
    yaw: -0.56,
    pitch: 0.38,
  });

  const vrms = Math.sqrt(vdc * vdc + (vm1 * vm1) / 2 + (vm2 * vm2) / 2);
  const pDc = vdc * vdc;
  const p1 = (vm1 * vm1) / 2;
  const p2 = (vm2 * vm2) / 2;
  const pTotal = Math.max(pDc + p1 + p2, 0.001);

  const drawScene = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 560;
    const height = canvas.clientHeight || 340;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#070d19');
    bgGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 3D Projection helper:
    // World coordinates:
    //   x in [-1.4, 1.4] -> Time axis (0 to 2*pi)
    //   y in [-1.0, 1.0] -> Voltage amplitude
    //   z in [-1.1, 1.1] -> Frequency slice axis (front = combined, back = 2f1)
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const fov = Math.min(width, height) * 1.18;
    const camDist = 4.55;
    const cx = width * 0.5;
    const cy = height * 0.55;

    const project = (x: number, y: number, z: number) => {
      // Rotate around Y (yaw)
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // Rotate around X (pitch)
      const y2 = y * cosP - z1 * sinP;
      const z2 = y * sinP + z1 * cosP;
      const scale = fov / (camDist + z2);
      return {
        px: cx + x1 * scale,
        py: cy - y2 * scale,
        depth: z2,
      };
    };

    // Draw subtle 3D base floor grid at y = 0
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let gx = -1.3; gx <= 1.31; gx += 0.325) {
      const a = project(gx, 0, -1.05);
      const b = project(gx, 0, 1.05);
      ctx.beginPath();
      ctx.moveTo(a.px, a.py);
      ctx.lineTo(b.px, b.py);
      ctx.stroke();
    }
    for (const gz of [-0.95, -0.32, 0.32, 0.95]) {
      const a = project(-1.3, 0, gz);
      const b = project(1.3, 0, gz);
      ctx.beginPath();
      ctx.moveTo(a.px, a.py);
      ctx.lineTo(b.px, b.py);
      ctx.stroke();
    }

    // Draw 3D Axes
    const drawAxis = (
      from: [number, number, number],
      to: [number, number, number],
      color: string,
      label: string
    ) => {
      const p0 = project(from[0], from[1], from[2]);
      const p1 = project(to[0], to[1], to[2]);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(p0.px, p0.py);
      ctx.lineTo(p1.px, p1.py);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.font = '700 11px "Noto Sans TC", sans-serif';
      ctx.fillText(label, p1.px + 4, p1.py + 3);
    };

    drawAxis([-1.35, 0, 1.05], [1.45, 0, 1.05], '#94a3b8', '時間 t (0→2π)');
    drawAxis([-1.35, -0.7, 1.05], [-1.35, 1.05, 1.05], '#cbd5e1', '電壓 v(t)');
    drawAxis([-1.35, 0, 1.05], [-1.35, 0, -1.15], '#38bdf8', '頻率軸 f');

    // Scale voltage into [-1, 1] comfortably
    const vScale = 1 / 36;

    interface SliceSpec {
      z: number;
      color: string;
      fill: string;
      label: string;
      fn: (t: number) => number;
      lineWidth: number;
    }

    const slices: SliceSpec[] = [
      {
        z: -0.95,
        color: '#c084fc',
        fill: 'rgba(192, 132, 252, 0.16)',
        label: `f = 2f₁ 二次諧波 (${vm2}sin2ωt)`,
        fn: (t) => vm2 * Math.sin(2 * t),
        lineWidth: 2.2,
      },
      {
        z: -0.32,
        color: '#38bdf8',
        fill: 'rgba(56, 189, 248, 0.16)',
        label: `f = f₁ 基頻正弦 (${vm1}sinωt)`,
        fn: (t) => vm1 * Math.sin(t),
        lineWidth: 2.4,
      },
      {
        z: 0.32,
        color: '#fbbf24',
        fill: 'rgba(251, 191, 36, 0.18)',
        label: `f = 0 直流成分 (V₀ = ${vdc}V)`,
        fn: () => vdc,
        lineWidth: 2.4,
      },
      {
        z: 0.95,
        color: '#34d399',
        fill: 'rgba(52, 211, 153, 0.20)',
        label: `合成總波形 v(t)`,
        fn: (t) => vdc + vm1 * Math.sin(t) + vm2 * Math.sin(2 * t),
        lineWidth: 3.2,
      },
    ];

    // Sort slices back-to-front by center depth so painter's algorithm looks genuinely 3D
    const sortedSlices = [...slices].sort(
      (a, b) => project(0, 0, b.z).depth - project(0, 0, a.z).depth
    );

    const N = 84;
    for (const s of sortedSlices) {
      // Filled ribbon between y=0 and y=fn(t)
      ctx.beginPath();
      const firstBase = project(-1.3, 0, s.z);
      ctx.moveTo(firstBase.px, firstBase.py);
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const t = u * Math.PI * 2;
        const x = -1.3 + u * 2.6;
        const y = s.fn(t) * vScale;
        const p = project(x, y, s.z);
        ctx.lineTo(p.px, p.py);
      }
      const lastBase = project(1.3, 0, s.z);
      ctx.lineTo(lastBase.px, lastBase.py);
      ctx.closePath();
      ctx.fillStyle = s.fill;
      ctx.fill();

      // Baseline for this slice
      ctx.strokeStyle = 'rgba(148,163,184,0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(firstBase.px, firstBase.py);
      ctx.lineTo(lastBase.px, lastBase.py);
      ctx.stroke();

      // Curve stroke
      ctx.beginPath();
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const t = u * Math.PI * 2;
        const x = -1.3 + u * 2.6;
        const y = s.fn(t) * vScale;
        const p = project(x, y, s.z);
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.lineWidth;
      ctx.stroke();

      // Draw V_rms dashed reference line on the front combined slice
      if (s.z === 0.95) {
        const rmsY = vrms * vScale;
        const rL = project(-1.3, rmsY, s.z);
        const rR = project(1.3, rmsY, s.z);
        ctx.save();
        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rL.px, rL.py);
        ctx.lineTo(rR.px, rR.py);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#fb923c';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText(`Vrms=${vrms.toFixed(1)}V`, rR.px - 74, rR.py - 6);
      }

      // Slice label at right end
      const lblPos = project(1.33, s.fn(Math.PI * 2) * vScale, s.z);
      ctx.fillStyle = s.color;
      ctx.font = '700 11px "Noto Sans TC", sans-serif';
      ctx.fillText(s.label, Math.min(lblPos.px + 2, width - 165), lblPos.py + 4);
    }

    // Subtle HUD hint top-left
    ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
    ctx.font = '600 11px "Noto Sans TC", sans-serif';
    ctx.fillText('🖱️ 按住拖曳可 360° 旋轉 3D 波形視角', 12, 20);

    ctx.restore();
  }, [vdc, vm1, vm2, yaw, pitch, vrms]);

  useEffect(() => {
    drawScene();
    const onResize = () => drawScene();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [drawScene]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, x: e.clientX, y: e.clientY, yaw, pitch };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setYaw(dragRef.current.yaw + dx * 0.009);
    setPitch(Math.max(-0.95, Math.min(1.15, dragRef.current.pitch + dy * 0.008)));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>🌊 3D 立體混合波形分解器（可滑鼠拖曳旋轉 3D 視角！）</h3>
      <LabGuideBox
        steps={[
          '用滑鼠或手指在黑色 3D 畫布上「左右上下拖曳」，從不同角度看 3 個頻率切片如何疊加成前方綠色的合成波。',
          '拖動 $V_0$、$V_{m1}$、$V_{m2}$ 滑桿，觀察「直流只平移高度，不會改變波形形狀」，且平均值永遠等於 $V_0$！',
          '看下方「等發熱量有效值 $V_{rms}$ 能量條」，驗證不同頻率各自平方相加開根號：$V_{rms}=\\sqrt{V_0^2+\\frac{V_{m1}^2}{2}+\\frac{V_{m2}^2}{2}}$。',
        ]}
      />

      <div className="lab-grid" style={{ gridTemplateColumns: '1.25fr 1fr' }}>
        <div>
          <div className="canvas-3d-frame">
            <canvas
              ref={canvasRef}
              style={{ width: '100%', height: 330, display: 'block' }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            <button
              className="btn"
              style={{ padding: '6px 11px', fontSize: '0.8rem' }}
              onClick={() => {
                setYaw(-0.56);
                setPitch(0.38);
              }}
            >
              🔄 重置 3D 視角
            </button>
            <button
              className="btn"
              style={{ padding: '6px 11px', fontSize: '0.8rem' }}
              onClick={() => {
                setYaw(0);
                setPitch(0.05);
              }}
            >
              👁️ 正面看合成波
            </button>
            <button
              className="btn"
              style={{ padding: '6px 11px', fontSize: '0.8rem' }}
              onClick={() => {
                setYaw(-1.25);
                setPitch(0.22);
              }}
            >
              📊 側面看頻譜切片
            </button>
            <button
              className="btn"
              style={{ padding: '6px 11px', fontSize: '0.8rem' }}
              onClick={() => {
                setVdc(5);
                setVm1(10);
                setVm2(10);
              }}
            >
              📝 老師例題預設
            </button>
          </div>
        </div>

        <div>
          <div className="slider-group">
            <div className="slider-label">
              <span style={{ color: 'var(--amber)' }}>
                <MathText text="① 直流成分 $V_0$（就是平均值！）" />
              </span>
              <span className="mono">{vdc} V</span>
            </div>
            <input type="range" min={-10} max={20} step={1} value={vdc} onChange={(e) => setVdc(Number(e.target.value))} />
          </div>

          <div className="slider-group">
            <div className="slider-label">
              <span style={{ color: 'var(--basic-primary)' }}>
                <MathText text="② 基頻正弦波 $V_{m1}\\sin(\\omega t)$" />
              </span>
              <span className="mono">{vm1} V</span>
            </div>
            <input type="range" min={0} max={20} step={1} value={vm1} onChange={(e) => setVm1(Number(e.target.value))} />
          </div>

          <div className="slider-group">
            <div className="slider-label">
              <span style={{ color: 'var(--elec-primary)' }}>
                <MathText text="③ 二次諧波 $V_{m2}\\sin(2\\omega t)$" />
              </span>
              <span className="mono">{vm2} V</span>
            </div>
            <input type="range" min={0} max={20} step={1} value={vm2} onChange={(e) => setVm2(Number(e.target.value))} />
          </div>

          <div className="metric-grid" style={{ marginBottom: 12 }}>
            <div className="metric-card">
              <div className="metric-name">混合波平均值 V_av</div>
              <div className="metric-val" style={{ color: 'var(--amber)' }}>{vdc.toFixed(2)} V</div>
            </div>
            <div className="metric-card" style={{ borderColor: 'var(--green-border)' }}>
              <div className="metric-name">等發熱量有效值 V_rms</div>
              <div className="metric-val" style={{ color: 'var(--green)' }}>{vrms.toFixed(2)} V</div>
            </div>
          </div>

          {/* Equal-heat Vrms Comparison Bar */}
          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 11, padding: 12 }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: 6, display: 'flex', justifyContent: 'space-between' }}>
              <span><MathText text="🔥 等發熱量功率貢獻比例（$V_{rms}^2$ 疊加）" /></span>
              <span className="mono">{(vrms * vrms).toFixed(1)} V²</span>
            </div>
            <div style={{ display: 'flex', height: 14, borderRadius: 999, overflow: 'hidden', background: 'var(--border)' }}>
              <div style={{ width: `${(pDc / pTotal) * 100}%`, background: '#f59e0b', transition: 'width 0.2s' }} title="DC" />
              <div style={{ width: `${(p1 / pTotal) * 100}%`, background: '#38bdf8', transition: 'width 0.2s' }} title="f1" />
              <div style={{ width: `${(p2 / pTotal) * 100}%`, background: '#a855f7', transition: 'width 0.2s' }} title="2f1" />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: 6, color: 'var(--text-muted)' }}>
              <span>🟡 DC: {((pDc / pTotal) * 100).toFixed(0)}%</span>
              <span>🔵 f₁: {((p1 / pTotal) * 100).toFixed(0)}%</span>
              <span>🟣 2f₁: {((p2 / pTotal) * 100).toFixed(0)}%</span>
            </div>
            <div style={{ fontSize: '0.82rem', marginTop: 8, color: 'var(--text-muted)' }}>
              <MathText
                text={`$V_{rms} = \\sqrt{${vdc}^2 + (\\frac{${vm1}}{\\sqrt{2}})^2 + (\\frac{${vm2}}{\\sqrt{2}})^2} = ${vrms.toFixed(2)}\\text{ V}$`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Lab B (bjt-3d): 3D 立體 BJT（NPN）雙接面工作區模型 + 飽和判別器
   ============================================================================ */
export const Bjt3DLab: React.FC = () => {
  const [subMode, setSubMode] = useState<'3d-junction' | 'sat-calc'>('3d-junction');

  // 3D Junction state
  const [vb, setVb] = useState(2.7);
  const [vc, setVc] = useState(8.0);
  const [ve, setVe] = useState(2.0);

  // Saturation calculator state
  const [vcc, setVcc] = useState(12);
  const [rb, setRb] = useState(200);
  const [rc, setRc] = useState(2);
  const [beta, setBeta] = useState(100);

  const vbe = vb - ve;
  const vbc = vb - vc;
  const jeFwd = vbe >= 0.5;
  const jcFwd = vbc >= 0.5;

  let regionName = '';
  let regionBadgeColor = 'var(--green)';
  let regionDesc = '';
  if (jeFwd && !jcFwd) {
    regionName = '主動區（Active）— 正常線性放大！';
    regionBadgeColor = 'var(--green)';
    regionDesc = 'JE 順偏（空乏區變薄，電子大量湧入基極）＋ JC 逆偏（集極強電場把電子全部吸走）→ $I_C = \\beta I_B$ 成立！';
  } else if (jeFwd && jcFwd) {
    regionName = '飽和區（Saturation）— 開關 ON 導通！';
    regionBadgeColor = 'var(--amber)';
    regionDesc = 'JE 與 JC **雙雙順偏**（兩道空乏區都變薄發綠光），$V_{CE(sat)} \\approx 0.2\\text{V}$，此時 $I_C < \\beta I_B$！';
  } else if (!jeFwd && !jcFwd) {
    regionName = '截止區（Cutoff）— 開關 OFF 斷路！';
    regionBadgeColor = 'var(--red)';
    regionDesc = 'JE 與 JC **雙雙逆偏**（兩道高牆擋死載子），$I_B = I_C = I_E \\approx 0$，形同斷路。';
  } else {
    regionName = '反向主動區（Reverse Active）— 倒接！';
    regionBadgeColor = 'var(--elec-primary)';
    regionDesc = 'JE 逆偏、JC 順偏，射極與集極功能互換，但反向增益 $\\beta_R$ 極小，實務極少使用。';
  }

  // Depletion widths for SVG visual
  const jeWidth = jeFwd ? 8 : Math.min(34, 16 + Math.max(0, 0.5 - vbe) * 3.5);
  const jcWidth = jcFwd ? 8 : Math.min(34, 16 + Math.max(0, 0.5 - vbc) * 2.5);

  // Saturation calculator math
  const ib_uA = ((vcc - 0.7) / rb) * 1000;
  const ic_active = (beta * ib_uA) / 1000;
  const ic_sat = (vcc - 0.2) / rc;
  const isSat = ic_active >= ic_sat;
  const actualIc = isSat ? ic_sat : ic_active;
  const actualVce = isSat ? 0.2 : vcc - actualIc * rc;

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <h3 style={{ margin: 0 }}>🧲 3D 立體 BJT（NPN）雙接面工作區模型 + 飽和判別器</h3>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className={`btn ${subMode === '3d-junction' ? 'btn-primary' : ''}`}
            style={{ padding: '7px 12px', fontSize: '0.82rem' }}
            onClick={() => setSubMode('3d-junction')}
          >
            🧊 3D 雙接面工作區
          </button>
          <button
            className={`btn ${subMode === 'sat-calc' ? 'btn-primary' : ''}`}
            style={{ padding: '7px 12px', fontSize: '0.82rem' }}
            onClick={() => setSubMode('sat-calc')}
          >
            ⚡ 飽和電流上限計算器
          </button>
        </div>
      </div>

      {subMode === '3d-junction' ? (
        <>
          <LabGuideBox
            steps={[
              '點選下方「4 大工作區一鍵範例」按鈕，立刻看到主動／飽和／截止／反向主動的電壓組合。',
              '觀察 3D 半導體方塊中間兩道空乏區：**順偏＝變薄發綠光**，**逆偏＝變厚變紅牆**！',
              '試著把 $V_C$ 往下拉到比 $V_B$ 還低 0.5V 以上，親眼見證 BJT 如何從主動區掉進「飽和區」！',
            ]}
          />

          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 14 }}>
            <button className="btn" style={{ padding: '6px 10px', fontSize: '0.8rem' }} onClick={() => { setVe(2.0); setVb(2.7); setVc(8.0); }}>
              ✅ 主動區 (E=2, B=2.7, C=8)
            </button>
            <button className="btn" style={{ padding: '6px 10px', fontSize: '0.8rem' }} onClick={() => { setVe(0.0); setVb(0.8); setVc(0.2); }}>
              ⚠️ 飽和區 (E=0, B=0.8, C=0.2)
            </button>
            <button className="btn" style={{ padding: '6px 10px', fontSize: '0.8rem' }} onClick={() => { setVe(2.0); setVb(0.5); setVc(9.0); }}>
              🛑 截止區 (E=2, B=0.5, C=9)
            </button>
            <button className="btn" style={{ padding: '6px 10px', fontSize: '0.8rem' }} onClick={() => { setVe(8.0); setVb(2.7); setVc(2.0); }}>
              🔄 反向主動 (E=8, B=2.7, C=2)
            </button>
          </div>

          <div className="lab-grid">
            {/* 3D Isometric NPN Semiconductor Block SVG */}
            <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
              <svg viewBox="0 0 420 250" width="100%">
                <defs>
                  <linearGradient id="nBlockFront" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="pBlockFront" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="nBlockTop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#93c5fd" />
                    <stop offset="100%" stopColor="#60a5fa" />
                  </linearGradient>
                  <linearGradient id="pBlockTop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#d8b4fe" />
                    <stop offset="100%" stopColor="#c084fc" />
                  </linearGradient>
                </defs>

                {/* 3D Top Faces (skewed parallelogram offset +32, -26) */}
                {/* Emitter N++ Top */}
                <polygon points="35,90 67,64 177,64 145,90" fill="url(#nBlockTop)" stroke="#1e3a8a" strokeWidth="1.2" />
                {/* Base P Top */}
                <polygon points="145,90 177,64 267,64 235,90" fill="url(#pBlockTop)" stroke="#581c87" strokeWidth="1.2" />
                {/* Collector N Top */}
                <polygon points="235,90 267,64 387,64 355,90" fill="url(#nBlockTop)" stroke="#1e3a8a" strokeWidth="1.2" />

                {/* 3D Right Side Face (Collector end) */}
                <polygon points="355,90 387,64 387,164 355,190" fill="#1e40af" stroke="#1e3a8a" strokeWidth="1.2" />

                {/* 3D Front Faces */}
                <rect x="35" y="90" width="110" height="100" fill="url(#nBlockFront)" stroke="#1e3a8a" strokeWidth="1.5" />
                <rect x="145" y="90" width="90" height="100" fill="url(#pBlockFront)" stroke="#581c87" strokeWidth="1.5" />
                <rect x="235" y="90" width="120" height="100" fill="url(#nBlockFront)" stroke="#1e3a8a" strokeWidth="1.5" />

                {/* JE Depletion Layer (around x=145) */}
                <polygon
                  points={`${145 - jeWidth / 2},90 ${145 - jeWidth / 2 + 32},64 ${145 + jeWidth / 2 + 32},64 ${145 + jeWidth / 2},90`}
                  fill={jeFwd ? 'rgba(52, 211, 153, 0.72)' : 'rgba(239, 68, 68, 0.75)'}
                />
                <rect
                  x={145 - jeWidth / 2}
                  y="90"
                  width={jeWidth}
                  height="100"
                  fill={jeFwd ? 'rgba(16, 185, 129, 0.78)' : 'rgba(220, 38, 38, 0.82)'}
                  stroke={jeFwd ? '#a7f3d0' : '#fecaca'}
                  strokeWidth="1.5"
                />

                {/* JC Depletion Layer (around x=235) */}
                <polygon
                  points={`${235 - jcWidth / 2},90 ${235 - jcWidth / 2 + 32},64 ${235 + jcWidth / 2 + 32},64 ${235 + jcWidth / 2},90`}
                  fill={jcFwd ? 'rgba(52, 211, 153, 0.72)' : 'rgba(239, 68, 68, 0.75)'}
                />
                <rect
                  x={235 - jcWidth / 2}
                  y="90"
                  width={jcWidth}
                  height="100"
                  fill={jcFwd ? 'rgba(16, 185, 129, 0.78)' : 'rgba(220, 38, 38, 0.82)'}
                  stroke={jcFwd ? '#a7f3d0' : '#fecaca'}
                  strokeWidth="1.5"
                />

                {/* Animated Electron Flow when Active or Saturation */}
                {jeFwd && (
                  <g>
                    <line
                      x1="60"
                      y1="142"
                      x2={jcFwd ? '210' : '330'}
                      y2="142"
                      stroke="#fde047"
                      strokeWidth="3.5"
                      className="flow-dash"
                    />
                    <text x="190" y="133" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="800">
                      {jcFwd ? '⚡ 雙接面順偏載子湧入' : '⚡ 電子衝過基極 → 被集極吸走 (I_C = βI_B)'}
                    </text>
                  </g>
                )}

                {/* Block Labels */}
                <text x="86" y="116" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">射極 E (N++)</text>
                <text x="86" y="176" textAnchor="middle" fill="#dbeafe" fontSize="12" fontWeight="700">V_E = {ve.toFixed(1)}V</text>

                <text x="190" y="116" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">基極 B (P)</text>
                <text x="190" y="176" textAnchor="middle" fill="#f3e8ff" fontSize="12" fontWeight="700">V_B = {vb.toFixed(1)}V</text>

                <text x="298" y="116" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">集極 C (N)</text>
                <text x="298" y="176" textAnchor="middle" fill="#dbeafe" fontSize="12" fontWeight="700">V_C = {vc.toFixed(1)}V</text>

                {/* Depletion Callout Badges */}
                <text x="145" y="214" textAnchor="middle" fill={jeFwd ? '#059669' : '#dc2626'} fontSize="12" fontWeight="800">
                  JE：{jeFwd ? '順偏（薄）' : '逆偏（厚牆）'}
                </text>
                <text x="145" y="230" textAnchor="middle" fill="var(--text-subtle)" fontSize="11">
                  V_BE = {vbe.toFixed(1)}V
                </text>

                <text x="245" y="214" textAnchor="middle" fill={jcFwd ? '#059669' : '#dc2626'} fontSize="12" fontWeight="800">
                  JC：{jcFwd ? '順偏（薄）' : '逆偏（厚牆）'}
                </text>
                <text x="245" y="230" textAnchor="middle" fill="var(--text-subtle)" fontSize="11">
                  V_BC = {vbc.toFixed(1)}V
                </text>

                {/* Terminal leads */}
                <line x1="88" y1="64" x2="88" y2="34" stroke="var(--text)" strokeWidth="2.5" />
                <circle cx="88" cy="30" r="5" fill="#2563eb" />
                <text x="88" y="20" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">E ({ve.toFixed(1)}V)</text>

                <line x1="210" y1="64" x2="210" y2="34" stroke="var(--text)" strokeWidth="2.5" />
                <circle cx="210" cy="30" r="5" fill="#7c3aed" />
                <text x="210" y="20" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">B ({vb.toFixed(1)}V)</text>

                <line x1="325" y1="64" x2="325" y2="34" stroke="var(--text)" strokeWidth="2.5" />
                <circle cx="325" cy="30" r="5" fill="#2563eb" />
                <text x="325" y="20" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">C ({vc.toFixed(1)}V)</text>
              </svg>
            </div>

            {/* Sliders & Live Diagnosis */}
            <div>
              <div
                className="answer-banner"
                style={{
                  marginTop: 0,
                  marginBottom: 14,
                  borderColor: regionBadgeColor,
                  background: 'var(--surface-2)',
                  color: 'var(--text)',
                }}
              >
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>即時工作區判別</div>
                <div style={{ fontSize: '1.05rem', color: regionBadgeColor }}>{regionName}</div>
              </div>

              <div className="slider-group">
                <div className="slider-label"><span><MathText text="基極電位 $V_B$" /></span><span className="mono">{vb.toFixed(1)} V</span></div>
                <input type="range" min={0} max={12} step={0.1} value={vb} onChange={(e) => setVb(Number(e.target.value))} />
              </div>
              <div className="slider-group">
                <div className="slider-label"><span><MathText text="集極電位 $V_C$" /></span><span className="mono">{vc.toFixed(1)} V</span></div>
                <input type="range" min={0} max={12} step={0.1} value={vc} onChange={(e) => setVc(Number(e.target.value))} />
              </div>
              <div className="slider-group">
                <div className="slider-label"><span><MathText text="射極電位 $V_E$" /></span><span className="mono">{ve.toFixed(1)} V</span></div>
                <input type="range" min={0} max={12} step={0.1} value={ve} onChange={(e) => setVe(Number(e.target.value))} />
              </div>

              <div className="metric-grid" style={{ marginBottom: 12 }}>
                <div className="metric-card">
                  <div className="metric-name">JE 接面 (V_B − V_E)</div>
                  <div className="metric-val" style={{ color: jeFwd ? 'var(--green)' : 'var(--red)', fontSize: '1rem' }}>
                    {vbe.toFixed(1)}V · {jeFwd ? '順偏' : '逆偏'}
                  </div>
                </div>
                <div className="metric-card">
                  <div className="metric-name">JC 接面 (V_B − V_C)</div>
                  <div className="metric-val" style={{ color: jcFwd ? 'var(--green)' : 'var(--red)', fontSize: '1rem' }}>
                    {vbc.toFixed(1)}V · {jcFwd ? '順偏' : '逆偏'}
                  </div>
                </div>
              </div>

              <div className="tip-box" style={{ margin: 0 }}>
                <div className="tip-label">物理解析</div>
                <MathText text={regionDesc} />
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <LabGuideBox
            steps={[
              '調整 $V_{CC}, R_B, R_C, \\beta$，觀察程式如何自動算出假設主動的 $\\beta I_B$。',
              '跟電路能提供的最高天花板 $I_{C(sat)} = \\frac{V_{CC}-0.2}{R_C}$ 比大小！',
              '試著把 $R_B$ 拉小（例如 50 kΩ），看 $\\beta I_B$ 衝破天花板進入飽和區，$V_{CE}$ 被鎖死在 $0.2\\text{V}$！',
            ]}
          />
          <div className="lab-grid">
            <div>
              <div className="slider-group">
                <div className="slider-label"><span><MathText text="電源電壓 $V_{CC}$" /></span><span className="mono">{vcc} V</span></div>
                <input type="range" min={5} max={24} step={1} value={vcc} onChange={(e) => setVcc(Number(e.target.value))} />
              </div>
              <div className="slider-group">
                <div className="slider-label"><span><MathText text="基極電阻 $R_B$（越小越容易飽和！）" /></span><span className="mono">{rb} kΩ</span></div>
                <input type="range" min={20} max={500} step={10} value={rb} onChange={(e) => setRb(Number(e.target.value))} />
              </div>
              <div className="slider-group">
                <div className="slider-label"><span><MathText text="集極電阻 $R_C$" /></span><span className="mono">{rc} kΩ</span></div>
                <input type="range" min={0.5} max={10} step={0.5} value={rc} onChange={(e) => setRc(Number(e.target.value))} />
              </div>
              <div className="slider-group">
                <div className="slider-label"><span><MathText text="電流增益 $\\beta$" /></span><span className="mono">{beta}</span></div>
                <input type="range" min={50} max={250} step={10} value={beta} onChange={(e) => setBeta(Number(e.target.value))} />
              </div>
            </div>

            <div>
              <div
                className="answer-banner"
                style={{
                  marginTop: 0,
                  marginBottom: 14,
                  background: isSat ? 'var(--amber-soft)' : 'var(--green-soft)',
                  borderColor: isSat ? 'var(--amber-border)' : 'var(--green-border)',
                }}
              >
                判別結果：{isSat ? '⚠️ 已衝破上限 → 進入「飽和區（Saturation）」！' : '✅ 低於上限 → 位於「主動區（Active）」！'}
              </div>

              <div className="metric-grid">
                <div className="metric-card">
                  <div className="metric-name">基極電流 I_B</div>
                  <div className="metric-val">{ib_uA.toFixed(1)} μA</div>
                </div>
                <div className="metric-card">
                  <div className="metric-name">假設主動 β·I_B</div>
                  <div className="metric-val" style={{ color: isSat ? 'var(--red)' : 'var(--text)' }}>
                    {ic_active.toFixed(2)} mA
                  </div>
                </div>
                <div className="metric-card">
                  <div className="metric-name">飽和天花板 I_C(sat)</div>
                  <div className="metric-val">{ic_sat.toFixed(2)} mA</div>
                </div>
                <div className="metric-card">
                  <div className="metric-name">實際 I_C / V_CE</div>
                  <div className="metric-val" style={{ fontSize: '0.98rem', color: 'var(--basic-primary)' }}>
                    {actualIc.toFixed(2)} mA / {actualVce.toFixed(2)} V
                  </div>
                </div>
              </div>

              <div className="tip-box" style={{ marginTop: 12 }}>
                <div className="tip-label">統測必考提醒</div>
                {isSat
                  ? `因為 β·I_B (${ic_active.toFixed(2)} mA) ≥ 飽和上限 (${ic_sat.toFixed(2)} mA)，集極最多只能流 ${ic_sat.toFixed(2)} mA，V_CE 壓降鎖在 0.2V！`
                  : `因為 β·I_B (${ic_active.toFixed(2)} mA) < 飽和上限 (${ic_sat.toFixed(2)} mA)，電晶體正常放大，V_CE = ${actualVce.toFixed(2)} V。`}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

/* ============================================================================
   Lab C (rainbow-morph): 🌈 彩虹筆節點染色互動器（12/22 基電2 第 12 題）
   ============================================================================ */
export const RainbowMorphLab: React.FC = () => {
  const [viewMode, setViewMode] = useState<'bridge' | 'parallel'>('bridge');
  const [highlightNode, setHighlightNode] = useState<'both' | 'A' | 'B'>('both');

  const branches = [
    { id: 'R1', r: 18, i: 1, label: '18Ω' },
    { id: 'R2', r: 3, i: 6, label: '3Ω' },
    { id: 'R3', r: 9, i: 2, label: '9Ω' },
    { id: 'R4', r: 1, i: 18, label: '1Ω' },
    { id: 'R5', r: 3, i: 6, label: '3Ω' },
    { id: 'R6', r: 6, i: 3, label: '6Ω' },
  ];

  const colorA = highlightNode === 'B' ? '#94a3b8' : '#f97316';
  const colorB = highlightNode === 'A' ? '#94a3b8' : '#2563eb';
  const widthA = highlightNode === 'A' ? 5.5 : 3.8;
  const widthB = highlightNode === 'B' ? 5.5 : 3.8;

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>🌈 彩虹筆節點染色互動器（12/22 基電2 第 12 題）</h3>
      <LabGuideBox
        steps={[
          '先看「① 原始綁鞋帶交叉電橋」：用滑鼠點或移到「橘色節點 A」與「藍色節點 B」，看無電阻導線如何全部同色！',
          '按下「② 攤開成 6 條純並聯」，發現 6 顆電阻左腳全接 A（18V）、右腳全接 B（0V），其實全部並聯！',
          '直接心算各條電流相加：$1+6+2+18+6+3 = 36\\text{A}$，10 秒破解統測最愛考的「偽裝電橋」！',
        ]}
      />

      <div className="morph-step-bar">
        <button
          className={`morph-step-btn ${viewMode === 'bridge' ? 'active' : ''}`}
          onClick={() => setViewMode('bridge')}
        >
          ① 原始「綁鞋帶」交叉電橋（看起來很嚇人）
        </button>
        <button
          className={`morph-step-btn ${viewMode === 'parallel' ? 'active' : ''}`}
          onClick={() => setViewMode('parallel')}
        >
          ② 攤開成 6 條純並聯（彩虹筆秒殺！）
        </button>
      </div>

      {/* Node Highlight Controls */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <button
          className={`btn ${highlightNode === 'both' ? 'btn-primary' : ''}`}
          style={{ padding: '6px 12px', fontSize: '0.82rem' }}
          onClick={() => setHighlightNode('both')}
        >
          🌈 雙色全開
        </button>
        <button
          className="btn"
          style={{
            padding: '6px 12px',
            fontSize: '0.82rem',
            borderColor: '#f97316',
            background: highlightNode === 'A' ? 'rgba(249,115,22,0.18)' : undefined,
            color: '#ea580c',
          }}
          onMouseEnter={() => setHighlightNode('A')}
          onClick={() => setHighlightNode('A')}
        >
          🟠 只亮節點 A（+18V 橘色等電位）
        </button>
        <button
          className="btn"
          style={{
            padding: '6px 12px',
            fontSize: '0.82rem',
            borderColor: '#2563eb',
            background: highlightNode === 'B' ? 'rgba(37,99,235,0.18)' : undefined,
            color: '#2563eb',
          }}
          onMouseEnter={() => setHighlightNode('B')}
          onClick={() => setHighlightNode('B')}
        >
          🔵 只亮節點 B（0V 藍色等電位）
        </button>
      </div>

      <div className="lab-grid" style={{ gridTemplateColumns: '1.35fr 1fr' }}>
        <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
          {viewMode === 'bridge' ? (
            <svg viewBox="0 0 460 250" width="100%">
              {/* Source 18V on left */}
              <line x1="42" y1="35" x2="42" y2="95" stroke={colorA} strokeWidth={widthA} />
              <line x1="42" y1="145" x2="42" y2="215" stroke={colorB} strokeWidth={widthB} />
              <circle cx="42" cy="120" r="22" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.2" />
              <text x="42" y="114" textAnchor="middle" fill="#ea580c" fontSize="13" fontWeight="800">+</text>
              <text x="42" y="132" textAnchor="middle" fill="#2563eb" fontSize="13" fontWeight="800">−</text>
              <text x="42" y="160" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">18V</text>

              {/* Top & Bottom Main Rails + Shoelace Jumper Wires */}
              {/* Node A (Orange): Top-left (42,35) -> (140,35) -> jumper to (290,35) & jumper to (215,215)! */}
              <path d="M 42,35 L 140,35 M 140,35 Q 215,6 290,35 M 290,35 L 415,35" fill="none" stroke={colorA} strokeWidth={widthA} />
              <path d="M 140,35 L 140,125 L 215,215" fill="none" stroke={colorA} strokeWidth={widthA} strokeDasharray={highlightNode === 'A' ? undefined : 'none'} />

              {/* Node B (Blue): Bottom-left (42,215) -> (140,215) -> jumper to (290,215) & (415,215) & top-mid (215,35)! */}
              <path d="M 42,215 L 140,215 M 290,215 L 415,215" fill="none" stroke={colorB} strokeWidth={widthB} />
              <path d="M 140,215 Q 215,244 290,215" fill="none" stroke={colorB} strokeWidth={widthB} />
              <path d="M 290,215 L 290,125 L 215,35" fill="none" stroke={colorB} strokeWidth={widthB} />

              {/* 6 Resistors placed across Node A and Node B */}
              {[
                { x1: 140, y1: 35, x2: 140, y2: 215, mx: 108, my: 125, r: '18Ω', i: '1A' },
                { x1: 140, y1: 35, x2: 215, y2: 35, mx: 177, my: 22, r: '3Ω', i: '6A' },
                { x1: 215, y1: 35, x2: 290, y2: 35, mx: 252, my: 22, r: '9Ω', i: '2A' },
                { x1: 215, y1: 215, x2: 290, y2: 215, mx: 252, my: 233, r: '1Ω', i: '18A' },
                { x1: 215, y1: 215, x2: 140, y2: 215, mx: 177, my: 233, r: '3Ω', i: '6A' },
                { x1: 415, y1: 35, x2: 415, y2: 215, mx: 415, my: 125, r: '6Ω', i: '3A' },
              ].map((b, idx) => (
                <g key={idx}>
                  <line x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} stroke="#10b981" strokeWidth="2.5" className="flow-dash" />
                  <rect
                    x={b.mx - 24}
                    y={b.my - 13}
                    width="48"
                    height="26"
                    rx="6"
                    fill="var(--surface)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.6"
                  />
                  <text x={b.mx} y={b.my - 1} textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="800">
                    {b.r}
                  </text>
                  <text x={b.mx} y={b.my + 10} textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">
                    {b.i}
                  </text>
                </g>
              ))}

              {/* Node Dots */}
              {[
                { x: 140, y: 35, lbl: 'A', c: colorA },
                { x: 290, y: 35, lbl: 'A', c: colorA },
                { x: 215, y: 215, lbl: 'A', c: colorA },
                { x: 140, y: 215, lbl: 'B', c: colorB },
                { x: 290, y: 215, lbl: 'B', c: colorB },
                { x: 215, y: 35, lbl: 'B', c: colorB },
              ].map((n, i) => (
                <g key={i}>
                  <circle cx={n.x} cy={n.y} r="9" fill={n.c} stroke="#fff" strokeWidth="1.5" />
                  <text x={n.x} y={n.y + 3.5} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">
                    {n.lbl}
                  </text>
                </g>
              ))}

              <text x="230" y="130" textAnchor="middle" fill="var(--text-subtle)" fontSize="11" fontWeight="700">
                每顆電阻兩端都是「一橘 A、一藍 B」！
              </text>
            </svg>
          ) : (
            <svg viewBox="0 0 460 250" width="100%">
              {/* Left 18V source */}
              <line x1="40" y1="36" x2="40" y2="96" stroke={colorA} strokeWidth={widthA} />
              <line x1="40" y1="146" x2="40" y2="210" stroke={colorB} strokeWidth={widthB} />
              <circle cx="40" cy="121" r="22" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.2" />
              <text x="40" y="115" textAnchor="middle" fill="#ea580c" fontSize="13" fontWeight="800">+</text>
              <text x="40" y="133" textAnchor="middle" fill="#2563eb" fontSize="13" fontWeight="800">−</text>
              <text x="40" y="162" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">18V</text>

              {/* Top Orange Bus (Node A) */}
              <line x1="40" y1="36" x2="430" y2="36" stroke={colorA} strokeWidth={widthA + 1} />
              <text x="235" y="23" textAnchor="middle" fill={colorA} fontSize="12" fontWeight="800">
                🟠 節點 A 匯流排（全部都是 +18V！）
              </text>

              {/* Bottom Blue Bus (Node B) */}
              <line x1="40" y1="210" x2="430" y2="210" stroke={colorB} strokeWidth={widthB + 1} />
              <text x="235" y="232" textAnchor="middle" fill={colorB} fontSize="12" fontWeight="800">
                🔵 節點 B 匯流排（全部都是 0V 參考地！）
              </text>

              {/* 6 Clean Parallel Branches with Animated Flow */}
              {branches.map((b, idx) => {
                const x = 105 + idx * 62;
                return (
                  <g key={b.id}>
                    <line x1={x} y1="36" x2={x} y2="210" stroke="#10b981" strokeWidth="3" className="flow-dash" />
                    <circle cx={x} cy="36" r="4.5" fill={colorA} />
                    <circle cx={x} cy="210" r="4.5" fill={colorB} />
                    <rect x={x - 22} y="92" width="44" height="44" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.8" />
                    <text x={x} y="111" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="800">{b.label}</text>
                    <text x={x} y="128" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="800">↓ {b.i}A</text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {/* Right Side: Live Sum Breakdown */}
        <div>
          <div className="answer-banner" style={{ marginTop: 0, marginBottom: 12 }}>
            <MathText text="總電流 $I = 1 + 6 + 2 + 18 + 6 + 3 = 36\\text{ A}$" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
            {branches.map((b) => (
              <div key={b.id} className="metric-card" style={{ padding: 9 }}>
                <div className="metric-name">{b.id} = {b.label}</div>
                <div className="metric-val" style={{ fontSize: '0.96rem', color: 'var(--green)' }}>
                  18/{b.r} = {b.i}A
                </div>
              </div>
            ))}
          </div>
          <div className="tip-box" style={{ margin: 0 }}>
            <div className="tip-label">老師口訣：彩虹筆染色法</div>
            <MathText text="只要是**沒有經過任何元件的導線**，通通塗成同一個顏色！這題塗完只剩「橘色 A」和「藍色 B」兩色，代表 6 顆電阻全部直接跨接在 18V 兩端（總等效電阻 $R_{eq} = \\frac{18}{36} = 0.5\\,\\Omega$）！" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Lab D (world-morph): 🌍 環遊世界法分步變形器（12/22 基電2 第 13 題）
   ============================================================================ */
export const WorldMorphLab: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const stepLabels: { id: 1 | 2 | 3 | 4; label: string }[] = [
    { id: 1, label: '① 原圖跨接電流源' },
    { id: 2, label: '② 環遊世界拆雙向接地' },
    { id: 3, label: '③ 整理成標準匯流排' },
    { id: 4, label: '④ 密爾門算式秒殺 -4V' },
  ];

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>🌍 環遊世界法分步變形器（12/22 基電2 第 13 題）</h3>
      <LabGuideBox
        steps={[
          '依序點選下方 4 個步驟按鈕，看「跨接在 A 與 B 之間的 2A 電流源」如何合法拆成兩顆接地電流源。',
          '在步驟 ② 特別檢查右側「KCL 淨電流守恆檢核表」，確認 A、B、地 三個節點的淨電流完全沒變！',
          '到步驟 ④ 直接套用老師密爾門算式：$V_x = (-8/2 - 2 + 2)\\times(2\\parallel 2) = -4\\text{V}$！',
        ]}
      />

      <div className="morph-step-bar">
        {stepLabels.map((s) => (
          <button
            key={s.id}
            className={`morph-step-btn ${step === s.id ? 'active' : ''}`}
            onClick={() => setStep(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="lab-grid" style={{ gridTemplateColumns: '1.35fr 1fr' }}>
        <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
          {step === 1 && (
            <svg viewBox="0 0 440 230" width="100%">
              {/* Ground rail */}
              <line x1="35" y1="195" x2="405" y2="195" stroke="var(--text)" strokeWidth="2.5" />
              <text x="220" y="216" textAnchor="middle" fill="var(--text-subtle)" fontSize="11" fontWeight="700">參考地 GND (0V)</text>

              {/* Left Branch: -8V + 2 Ohm */}
              <line x1="75" y1="55" x2="75" y2="195" stroke="var(--text)" strokeWidth="2" />
              <rect x="61" y="74" width="28" height="36" rx="5" fill="var(--surface)" stroke="var(--basic-primary)" strokeWidth="2" />
              <text x="75" y="96" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="800">2Ω</text>
              <circle cx="75" cy="148" r="18" fill="var(--surface)" stroke="var(--red)" strokeWidth="2" />
              <text x="75" y="152" textAnchor="middle" fill="var(--red)" fontSize="10.5" fontWeight="800">-8V</text>

              {/* Middle Branch: 2 Ohm + 2A up */}
              <line x1="155" y1="55" x2="155" y2="195" stroke="var(--text)" strokeWidth="2" />
              <rect x="141" y="102" width="28" height="42" rx="5" fill="var(--surface)" stroke="var(--basic-primary)" strokeWidth="2" />
              <text x="155" y="127" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="800">2Ω</text>

              <line x1="215" y1="55" x2="215" y2="195" stroke="var(--text)" strokeWidth="2" />
              <circle cx="215" cy="124" r="18" fill="var(--surface)" stroke="#059669" strokeWidth="2" />
              <text x="215" y="128" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="800">↑2A</text>

              {/* Node A Rail */}
              <line x1="75" y1="55" x2="235" y2="55" stroke="#f97316" strokeWidth="3.5" />
              <circle cx="235" cy="55" r="7" fill="#f97316" />
              <text x="155" y="42" textAnchor="middle" fill="#ea580c" fontSize="12" fontWeight="800">節點 A (V_x)</text>

              {/* Floating Bridging 2A Current Source between A and B */}
              <line x1="235" y1="55" x2="355" y2="55" stroke="#dc2626" strokeWidth="3" className="flow-dash" />
              <circle cx="295" cy="55" r="20" fill="var(--red-soft)" stroke="#dc2626" strokeWidth="2.4" />
              <text x="295" y="59" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="800">2A →</text>
              <text x="295" y="25" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="800">⚠️ 討厭的跨接電流源！</text>

              {/* Node B */}
              <circle cx="355" cy="55" r="7" fill="#2563eb" />
              <text x="372" y="44" textAnchor="middle" fill="#2563eb" fontSize="12" fontWeight="800">節點 B</text>
              <line x1="355" y1="55" x2="355" y2="195" stroke="var(--text)" strokeWidth="2" />
              <rect x="339" y="102" width="32" height="42" rx="5" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="2" />
              <text x="355" y="127" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="700">右電路</text>
            </svg>
          )}

          {step === 2 && (
            <svg viewBox="0 0 440 230" width="100%">
              {/* Ground rail */}
              <line x1="35" y1="195" x2="405" y2="195" stroke="#059669" strokeWidth="3.5" />
              <text x="220" y="216" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="800">
                GND 淨流入：+2A (來自A) − 2A (去往B) = 0A ✅ 完美守恆！
              </text>

              {/* Left side preserved */}
              <line x1="65" y1="55" x2="65" y2="195" stroke="var(--text)" strokeWidth="2" />
              <rect x="52" y="74" width="26" height="34" rx="5" fill="var(--surface)" stroke="var(--basic-primary)" strokeWidth="2" />
              <text x="65" y="95" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="800">2Ω</text>
              <circle cx="65" cy="148" r="16" fill="var(--surface)" stroke="var(--red)" strokeWidth="2" />
              <text x="65" y="152" textAnchor="middle" fill="var(--red)" fontSize="10" fontWeight="800">-8V</text>

              <line x1="125" y1="55" x2="125" y2="195" stroke="var(--text)" strokeWidth="2" />
              <rect x="112" y="105" width="26" height="38" rx="5" fill="var(--surface)" stroke="var(--basic-primary)" strokeWidth="2" />
              <text x="125" y="128" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="800">2Ω</text>

              <line x1="180" y1="55" x2="180" y2="195" stroke="var(--text)" strokeWidth="2" />
              <circle cx="180" cy="124" r="16" fill="var(--surface)" stroke="#059669" strokeWidth="2" />
              <text x="180" y="128" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="800">↑2A</text>

              {/* Node A Rail */}
              <line x1="65" y1="55" x2="245" y2="55" stroke="#f97316" strokeWidth="3.5" />
              <circle cx="245" cy="55" r="7" fill="#f97316" />
              <text x="155" y="39" textAnchor="middle" fill="#ea580c" fontSize="12" fontWeight="800">節點 A (V_x)</text>

              {/* Split 1: A -> GND (2A down) */}
              <line x1="245" y1="55" x2="245" y2="195" stroke="#f97316" strokeWidth="3" className="flow-dash" />
              <circle cx="245" cy="124" r="18" fill="var(--amber-soft)" stroke="#ea580c" strokeWidth="2.2" />
              <text x="245" y="128" textAnchor="middle" fill="#ea580c" fontSize="11" fontWeight="800">↓2A</text>

              {/* Cut gap */}
              <text x="292" y="59" textAnchor="middle" fill="var(--text-subtle)" fontSize="14" fontWeight="800">✂ 拆開！</text>

              {/* Split 2: GND -> B (2A up) */}
              <line x1="335" y1="195" x2="335" y2="55" stroke="#2563eb" strokeWidth="3" className="flow-dash" />
              <circle cx="335" cy="124" r="18" fill="var(--basic-soft)" stroke="#2563eb" strokeWidth="2.2" />
              <text x="335" y="128" textAnchor="middle" fill="#2563eb" fontSize="11" fontWeight="800">↑2A</text>

              {/* Node B */}
              <line x1="335" y1="55" x2="395" y2="55" stroke="#2563eb" strokeWidth="3.5" />
              <circle cx="335" cy="55" r="7" fill="#2563eb" />
              <text x="365" y="39" textAnchor="middle" fill="#2563eb" fontSize="12" fontWeight="800">節點 B</text>
              <line x1="395" y1="55" x2="395" y2="195" stroke="var(--text)" strokeWidth="2" />
              <rect x="380" y="105" width="30" height="38" rx="5" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="2" />
              <text x="395" y="128" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="700">右電路</text>
            </svg>
          )}

          {(step === 3 || step === 4) && (
            <svg viewBox="0 0 440 230" width="100%">
              {/* Clean Parallel Millman Bus for Node A (Vx) */}
              <line x1="55" y1="48" x2="385" y2="48" stroke="#f97316" strokeWidth="4" />
              <text x="220" y="31" textAnchor="middle" fill="#ea580c" fontSize="13" fontWeight="800">
                標準密爾門匯流排 V_x（4 條純並聯支路！）
              </text>
              <line x1="55" y1="192" x2="385" y2="192" stroke="var(--text)" strokeWidth="3" />
              <text x="220" y="212" textAnchor="middle" fill="var(--text-subtle)" fontSize="11" fontWeight="700">GND (0V)</text>

              {/* Branch 1: -8V / 2Ω */}
              <line x1="90" y1="48" x2="90" y2="192" stroke="var(--text)" strokeWidth="2" />
              <rect x="74" y="68" width="32" height="34" rx="6" fill="var(--surface)" stroke="var(--basic-primary)" strokeWidth="2" />
              <text x="90" y="89" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">2Ω</text>
              <circle cx="90" cy="144" r="18" fill="var(--surface)" stroke="var(--red)" strokeWidth="2" />
              <text x="90" y="148" textAnchor="middle" fill="var(--red)" fontSize="10.5" fontWeight="800">-8V</text>
              {step === 4 && (
                <text x="90" y="182" textAnchor="middle" fill="#dc2626" fontSize="10.5" fontWeight="800">-8/2 = -4A</text>
              )}

              {/* Branch 2: 2Ω */}
              <line x1="178" y1="48" x2="178" y2="192" stroke="var(--text)" strokeWidth="2" />
              <rect x="160" y="98" width="36" height="44" rx="6" fill="var(--surface)" stroke="var(--basic-primary)" strokeWidth="2" />
              <text x="178" y="124" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="800">2Ω</text>
              {step === 4 && (
                <text x="178" y="182" textAnchor="middle" fill="var(--basic-primary)" fontSize="10.5" fontWeight="800">2//2 = 1Ω</text>
              )}

              {/* Branch 3: 2A down (from World Morph) */}
              <line x1="266" y1="48" x2="266" y2="192" stroke="#ea580c" strokeWidth="2.5" className="flow-dash" />
              <circle cx="266" cy="120" r="19" fill="var(--amber-soft)" stroke="#ea580c" strokeWidth="2.2" />
              <text x="266" y="124" textAnchor="middle" fill="#ea580c" fontSize="11" fontWeight="800">↓2A</text>
              {step === 4 && (
                <text x="266" y="182" textAnchor="middle" fill="#ea580c" fontSize="10.5" fontWeight="800">-2A</text>
              )}

              {/* Branch 4: 2A up */}
              <line x1="354" y1="192" x2="354" y2="48" stroke="#059669" strokeWidth="2.5" className="flow-dash" />
              <circle cx="354" cy="120" r="19" fill="var(--green-soft)" stroke="#059669" strokeWidth="2.2" />
              <text x="354" y="124" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="800">↑2A</text>
              {step === 4 && (
                <text x="354" y="182" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="800">+2A</text>
              )}
            </svg>
          )}
        </div>

        {/* Right Side: Live KCL Verification & Formula */}
        <div>
          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, padding: 12, marginBottom: 12 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--basic-primary)', marginBottom: 8 }}>
              ✅ KCL 淨電流守恆檢核表（拆解前後完全等價！）
            </div>
            <table className="truth-table" style={{ marginTop: 0 }}>
              <thead>
                <tr>
                  <th>節點</th>
                  <th>原圖淨流出</th>
                  <th>環遊世界後</th>
                  <th>守恆？</th>
                </tr>
              </thead>
              <tbody>
                <tr className={step === 2 ? 'active-row' : ''}>
                  <td>節點 A</td>
                  <td>流出 2A</td>
                  <td>流出 2A (往地)</td>
                  <td>✅</td>
                </tr>
                <tr className={step === 2 ? 'active-row' : ''}>
                  <td>節點 B</td>
                  <td>流入 2A</td>
                  <td>流入 2A (自地)</td>
                  <td>✅</td>
                </tr>
                <tr className={step === 2 ? 'active-row' : ''}>
                  <td>接地 GND</td>
                  <td>0A</td>
                  <td>+2A − 2A = 0A</td>
                  <td>✅</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            className="answer-banner"
            style={{
              marginTop: 0,
              background: step === 4 ? 'var(--green-soft)' : 'var(--surface-2)',
              borderColor: step === 4 ? 'var(--green-border)' : 'var(--border)',
            }}
          >
            <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginBottom: 4 }}>
              {step === 4 ? '🎯 老師密爾門算式秒殺！' : '最終目標算式預覽（點選步驟 ④ 解鎖）'}
            </div>
            <MathText text="$$V_x = \left(\frac{-8}{2} - 2 + 2\right) \times (2 \parallel 2) = (-4) \times 1 = -4\text{ V}$$" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
            <button className="btn" disabled={step === 1} onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)}>
              ← 上一步
            </button>
            <button className="btn btn-primary" disabled={step === 4} onClick={() => setStep((s) => Math.min(4, s + 1) as 1 | 2 | 3 | 4)}>
              下一步 →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Lab E (bridge-thevenin): ⚖️ 不平衡電橋「雙戴維寧」互動拆解器（12/21 基電1 第 8 題）
   ============================================================================ */
export const BridgeTheveninLab: React.FC = () => {
  const [vs, setVs] = useState(36);
  const [r1, setR1] = useState(6);
  const [r2, setR2] = useState(12);
  const [r3, setR3] = useState(12);
  const [r4, setR4] = useState(6);
  const [r5, setR5] = useState(4);
  const [morphStep, setMorphStep] = useState<1 | 2 | 3>(1);

  const vth1 = vs * (r2 / (r1 + r2));
  const rth1 = (r1 * r2) / (r1 + r2);
  const vth2 = vs * (r4 / (r3 + r4));
  const rth2 = (r3 * r4) / (r3 + r4);
  const currentI = (vth1 - vth2) / (rth1 + r5 + rth2);
  const isBalanced = Math.abs(currentI) < 0.005;

  const resetDefault = () => {
    setVs(36);
    setR1(6);
    setR2(12);
    setR3(12);
    setR4(6);
    setR5(4);
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        <h3 style={{ margin: 0 }}>⚖️ 不平衡電橋「雙戴維寧」互動拆解器（12/21 基電1 第 8 題）</h3>
        <button className="btn" style={{ padding: '6px 11px', fontSize: '0.8rem' }} onClick={resetDefault}>
          🔄 重置老師原題 (36V · 6/12/12/6/4Ω)
        </button>
      </div>

      <LabGuideBox
        steps={[
          '依序切換下方 3 個變形步驟：**① 原電橋 → ② 捏開頂端拆雙電源 → ③ 左右各自戴維寧變單迴路**！',
          '拖動 5 顆電阻滑桿，看左右兩邊的 $V_{TH1}, R_{TH1}$ 與 $V_{TH2}, R_{TH2}$ 如何即時更新。',
          '試著把 $R_1=R_3$ 且 $R_2=R_4$，看看電橋平衡時 $V_{TH1}=V_{TH2}$、中間電流瞬間歸零 $I=0\\text{A}$！',
        ]}
      />

      <div className="morph-step-bar">
        <button className={`morph-step-btn ${morphStep === 1 ? 'active' : ''}`} onClick={() => setMorphStep(1)}>
          ① 原始不平衡電橋
        </button>
        <button className={`morph-step-btn ${morphStep === 2 ? 'active' : ''}`} onClick={() => setMorphStep(2)}>
          ② 捏開頂端 → 拆左右雙電源
        </button>
        <button className={`morph-step-btn ${morphStep === 3 ? 'active' : ''}`} onClick={() => setMorphStep(3)}>
          ③ 左右雙戴維寧 → 單一迴路秒殺！
        </button>
      </div>

      <div className="lab-grid" style={{ gridTemplateColumns: '1.3fr 1fr' }}>
        <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
          {morphStep === 1 && (
            <svg viewBox="0 0 430 240" width="100%">
              {/* Left Vs source */}
              <line x1="45" y1="30" x2="215" y2="30" stroke="#f97316" strokeWidth="3" />
              <line x1="45" y1="210" x2="215" y2="210" stroke="var(--text)" strokeWidth="2.5" />
              <line x1="45" y1="30" x2="45" y2="95" stroke="#f97316" strokeWidth="3" />
              <line x1="45" y1="145" x2="45" y2="210" stroke="var(--text)" strokeWidth="2.5" />
              <circle cx="45" cy="120" r="22" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.2" />
              <text x="45" y="124" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="800">{vs}V</text>

              {/* Diamond Bridge */}
              <line x1="215" y1="30" x2="120" y2="120" stroke="var(--text)" strokeWidth="2.2" />
              <line x1="215" y1="30" x2="310" y2="120" stroke="var(--text)" strokeWidth="2.2" />
              <line x1="120" y1="120" x2="215" y2="210" stroke="var(--text)" strokeWidth="2.2" />
              <line x1="310" y1="120" x2="215" y2="210" stroke="var(--text)" strokeWidth="2.2" />

              {/* Center Bridge R5 with animated current */}
              <line
                x1="120"
                y1="120"
                x2="310"
                y2="120"
                stroke={isBalanced ? '#94a3b8' : '#059669'}
                strokeWidth="3.2"
                className={isBalanced ? undefined : currentI > 0 ? 'flow-dash' : 'flow-dash-reverse'}
              />

              {/* Resistor Labels */}
              {[
                { x: 162, y: 70, lbl: `R₁=${r1}Ω` },
                { x: 268, y: 70, lbl: `R₃=${r3}Ω` },
                { x: 162, y: 170, lbl: `R₂=${r2}Ω` },
                { x: 268, y: 170, lbl: `R₄=${r4}Ω` },
                { x: 215, y: 120, lbl: `R₅=${r5}Ω` },
              ].map((item, idx) => (
                <g key={idx}>
                  <rect x={item.x - 28} y={item.y - 12} width="56" height="24" rx="6" fill="var(--surface)" stroke="var(--basic-primary)" strokeWidth="1.6" />
                  <text x={item.x} y={item.y + 4} textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="800">{item.lbl}</text>
                </g>
              ))}

              {/* Nodes a & b */}
              <circle cx="120" cy="120" r="8" fill="#ea580c" />
              <text x="103" y="124" textAnchor="end" fill="#ea580c" fontSize="12" fontWeight="800">a</text>
              <circle cx="310" cy="120" r="8" fill="#2563eb" />
              <text x="326" y="124" textAnchor="start" fill="#2563eb" fontSize="12" fontWeight="800">b</text>

              <text x="215" y="100" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="800">
                {isBalanced ? '平衡電橋 I = 0A' : `I = ${Math.abs(currentI).toFixed(2)}A (${currentI > 0 ? 'a → b' : 'b → a'})`}
              </text>
            </svg>
          )}

          {morphStep === 2 && (
            <svg viewBox="0 0 430 240" width="100%">
              {/* Left Divider with Vs */}
              <rect x="20" y="16" width="130" height="208" rx="12" fill="rgba(249,115,22,0.08)" stroke="#f97316" strokeDasharray="5 4" />
              <text x="85" y="34" textAnchor="middle" fill="#ea580c" fontSize="11" fontWeight="800">左側獨立分壓器</text>
              <line x1="85" y1="54" x2="85" y2="200" stroke="var(--text)" strokeWidth="2.2" />
              <text x="85" y="48" textAnchor="middle" fill="#ea580c" fontSize="11.5" fontWeight="800">+{vs}V</text>
              <rect x="63" y="66" width="44" height="26" rx="5" fill="var(--surface)" stroke="#ea580c" strokeWidth="1.6" />
              <text x="85" y="83" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="800">{r1}Ω</text>
              <rect x="63" y="142" width="44" height="26" rx="5" fill="var(--surface)" stroke="#ea580c" strokeWidth="1.6" />
              <text x="85" y="159" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="800">{r2}Ω</text>
              <text x="85" y="214" textAnchor="middle" fill="var(--text-subtle)" fontSize="10">GND (0V)</text>

              {/* Right Divider with Vs */}
              <rect x="280" y="16" width="130" height="208" rx="12" fill="rgba(37,99,235,0.08)" stroke="#2563eb" strokeDasharray="5 4" />
              <text x="345" y="34" textAnchor="middle" fill="#2563eb" fontSize="11" fontWeight="800">右側獨立分壓器</text>
              <line x1="345" y1="54" x2="345" y2="200" stroke="var(--text)" strokeWidth="2.2" />
              <text x="345" y="48" textAnchor="middle" fill="#2563eb" fontSize="11.5" fontWeight="800">+{vs}V</text>
              <rect x="323" y="66" width="44" height="26" rx="5" fill="var(--surface)" stroke="#2563eb" strokeWidth="1.6" />
              <text x="345" y="83" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="800">{r3}Ω</text>
              <rect x="323" y="142" width="44" height="26" rx="5" fill="var(--surface)" stroke="#2563eb" strokeWidth="1.6" />
              <text x="345" y="159" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="800">{r4}Ω</text>
              <text x="345" y="214" textAnchor="middle" fill="var(--text-subtle)" fontSize="10">GND (0V)</text>

              {/* Center R5 */}
              <line
                x1="85"
                y1="118"
                x2="345"
                y2="118"
                stroke={isBalanced ? '#94a3b8' : '#059669'}
                strokeWidth="3.2"
                className={isBalanced ? undefined : currentI > 0 ? 'flow-dash' : 'flow-dash-reverse'}
              />
              <rect x="184" y="104" width="62" height="28" rx="6" fill="var(--surface)" stroke="#059669" strokeWidth="2" />
              <text x="215" y="122" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">R₅={r5}Ω</text>
              <circle cx="85" cy="118" r="6" fill="#ea580c" />
              <circle cx="345" cy="118" r="6" fill="#2563eb" />
            </svg>
          )}

          {morphStep === 3 && (
            <svg viewBox="0 0 430 240" width="100%">
              {/* Single Loop! */}
              <line x1="65" y1="65" x2="365" y2="65" stroke={isBalanced ? '#94a3b8' : '#059669'} strokeWidth="3.2" className={isBalanced ? undefined : currentI > 0 ? 'flow-dash' : 'flow-dash-reverse'} />
              <line x1="65" y1="190" x2="365" y2="190" stroke="var(--text)" strokeWidth="2.5" />
              <line x1="65" y1="65" x2="65" y2="190" stroke="#ea580c" strokeWidth="2.5" />
              <line x1="365" y1="65" x2="365" y2="190" stroke="#2563eb" strokeWidth="2.5" />

              {/* Left Vth1 */}
              <circle cx="65" cy="128" r="26" fill="var(--amber-soft)" stroke="#ea580c" strokeWidth="2.4" />
              <text x="65" y="124" textAnchor="middle" fill="#ea580c" fontSize="10" fontWeight="800">V_TH1</text>
              <text x="65" y="139" textAnchor="middle" fill="#ea580c" fontSize="11.5" fontWeight="800">{vth1.toFixed(1)}V</text>

              {/* Right Vth2 */}
              <circle cx="365" cy="128" r="26" fill="var(--basic-soft)" stroke="#2563eb" strokeWidth="2.4" />
              <text x="365" y="124" textAnchor="middle" fill="#2563eb" fontSize="10" fontWeight="800">V_TH2</text>
              <text x="365" y="139" textAnchor="middle" fill="#2563eb" fontSize="11.5" fontWeight="800">{vth2.toFixed(1)}V</text>

              {/* Three series resistors on top */}
              {[
                { x: 132, lbl: `R_TH1`, val: `${rth1.toFixed(1)}Ω`, c: '#ea580c' },
                { x: 215, lbl: `R₅`, val: `${r5}Ω`, c: '#059669' },
                { x: 298, lbl: `R_TH2`, val: `${rth2.toFixed(1)}Ω`, c: '#2563eb' },
              ].map((box, idx) => (
                <g key={idx}>
                  <rect x={box.x - 32} y="47" width="64" height="36" rx="7" fill="var(--surface)" stroke={box.c} strokeWidth="2" />
                  <text x={box.x} y="62" textAnchor="middle" fill={box.c} fontSize="9.5" fontWeight="800">{box.lbl}</text>
                  <text x={box.x} y="76" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">{box.val}</text>
                </g>
              ))}

              <text x="215" y="25" textAnchor="middle" fill="#059669" fontSize="12.5" fontWeight="800">
                {isBalanced
                  ? '⚖️ 左右電壓相等，I = 0 A！'
                  : `⚡ 單迴路歐姆定律：I = ${Math.abs(currentI).toFixed(2)} A（${currentI > 0 ? '由左向右 →' : '← 由右向左'}）`}
              </text>
              <text x="215" y="212" textAnchor="middle" fill="var(--text-subtle)" fontSize="11">GND (0V)</text>
            </svg>
          )}
        </div>

        {/* Controls & Live Readouts */}
        <div>
          <div className="slider-group" style={{ marginBottom: 8 }}>
            <div className="slider-label"><span><MathText text="電源電壓 $V_S$" /></span><span className="mono">{vs} V</span></div>
            <input type="range" min={12} max={60} step={6} value={vs} onChange={(e) => setVs(Number(e.target.value))} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="slider-group" style={{ marginBottom: 8 }}>
              <div className="slider-label"><span><MathText text="左上 $R_1$" /></span><span className="mono">{r1} Ω</span></div>
              <input type="range" min={2} max={24} step={2} value={r1} onChange={(e) => setR1(Number(e.target.value))} />
            </div>
            <div className="slider-group" style={{ marginBottom: 8 }}>
              <div className="slider-label"><span><MathText text="右上 $R_3$" /></span><span className="mono">{r3} Ω</span></div>
              <input type="range" min={2} max={24} step={2} value={r3} onChange={(e) => setR3(Number(e.target.value))} />
            </div>
            <div className="slider-group" style={{ marginBottom: 8 }}>
              <div className="slider-label"><span><MathText text="左下 $R_2$" /></span><span className="mono">{r2} Ω</span></div>
              <input type="range" min={2} max={24} step={2} value={r2} onChange={(e) => setR2(Number(e.target.value))} />
            </div>
            <div className="slider-group" style={{ marginBottom: 8 }}>
              <div className="slider-label"><span><MathText text="右下 $R_4$" /></span><span className="mono">{r4} Ω</span></div>
              <input type="range" min={2} max={24} step={2} value={r4} onChange={(e) => setR4(Number(e.target.value))} />
            </div>
          </div>
          <div className="slider-group" style={{ marginBottom: 10 }}>
            <div className="slider-label"><span><MathText text="中間橋臂電阻 $R_5$" /></span><span className="mono">{r5} Ω</span></div>
            <input type="range" min={1} max={16} step={1} value={r5} onChange={(e) => setR5(Number(e.target.value))} />
          </div>

          <div className="metric-grid">
            <div className="metric-card">
              <div className="metric-name">左戴維寧 V_TH1 / R_TH1</div>
              <div className="metric-val" style={{ fontSize: '0.96rem', color: '#ea580c' }}>
                {vth1.toFixed(1)}V / {rth1.toFixed(1)}Ω
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-name">右戴維寧 V_TH2 / R_TH2</div>
              <div className="metric-val" style={{ fontSize: '0.96rem', color: 'var(--basic-primary)' }}>
                {vth2.toFixed(1)}V / {rth2.toFixed(1)}Ω
              </div>
            </div>
          </div>

          <div className="answer-banner" style={{ marginTop: 10 }}>
            <MathText
              text={`$I = \\frac{${vth1.toFixed(1)} - ${vth2.toFixed(1)}}{${rth1.toFixed(1)} + ${r5} + ${rth2.toFixed(1)}} = ${currentI.toFixed(2)}\\text{ A}$`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Lab F (cmos-studio): 🔌 CMOS 邏輯閘 ＆ 三級複合電路互動解剖台（12/23 電學2）
   ============================================================================ */
export const CmosStudioLab: React.FC = () => {
  const [gate, setGate] = useState<'NOT' | 'NOR' | 'NAND' | 'COMPOUND'>('NOR');
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  const [hidePmos, setHidePmos] = useState(false);

  const stage1 = a && b ? 0 : 1;
  const stage2 = stage1 || c ? 0 : 1;

  let out = 0;
  let formula = '';
  let shortcutRule = '';

  if (gate === 'NOT') {
    out = a ? 0 : 1;
    formula = '$Y = \\overline{A}$';
    shortcutRule = '只看下半部：1 顆 NMOS(A) → 反相就是 $\\overline{A}$！';
  } else if (gate === 'NOR') {
    out = a || b ? 0 : 1;
    formula = '$Y = \\overline{A + B}$';
    shortcutRule = '老師口訣「上串下並」：遮住上半部，只看下半部 NMOS 並聯（$A+B$），再加反相槓 → $\\overline{A+B}$ (NOR)！';
  } else if (gate === 'NAND') {
    out = a && b ? 0 : 1;
    formula = '$Y = \\overline{A \\cdot B}$';
    shortcutRule = '老師口訣「上並下串」：遮住上半部，只看下半部 NMOS 串聯（$A\\cdot B$），再加反相槓 → $\\overline{A\\cdot B}$ (NAND)！';
  } else {
    out = stage2 ? 0 : 1;
    formula = '$Y = \\overline{A \\cdot B} + C$';
    shortcutRule = '課堂壓軸 3 級複合電路：第1級下串(NAND) → 第2級與C下並(NOR) → 第3級反相器(NOT) → $Y = \\overline{A\\cdot B}+C$！';
  }

  // Truth table rows
  const truthRows =
    gate === 'NOT'
      ? [
          { inputs: [0], y: 1 },
          { inputs: [1], y: 0 },
        ]
      : gate === 'NOR' || gate === 'NAND'
      ? [
          { inputs: [0, 0], y: gate === 'NOR' ? 1 : 1 },
          { inputs: [0, 1], y: gate === 'NOR' ? 0 : 1 },
          { inputs: [1, 0], y: gate === 'NOR' ? 0 : 1 },
          { inputs: [1, 1], y: 0 },
        ]
      : [
          { inputs: [0, 0, 0], y: 1 },
          { inputs: [0, 0, 1], y: 1 },
          { inputs: [0, 1, 0], y: 1 },
          { inputs: [0, 1, 1], y: 1 },
          { inputs: [1, 0, 0], y: 1 },
          { inputs: [1, 0, 1], y: 1 },
          { inputs: [1, 1, 0], y: 0 },
          { inputs: [1, 1, 1], y: 1 },
        ];

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>🔌 CMOS 邏輯閘 ＆ 三級複合電路互動解剖台（12/23 電學2）</h3>
      <LabGuideBox
        steps={[
          '先點選上方 4 種電路（NOT / NOR / NAND / 課堂三級複合電路），切換輸入 $A, B, C$ 觀察輸出 $Y$ 與真值表亮燈。',
          '按下紫色「✂ 水平切開：遮住上半部 PMOS」按鈕，練習老師教的統測秒殺法：**只看下半部 NMOS 串=AND、並=OR，最後加反相！**',
          '觀察綠色（上拉至 $V_{DD}$）與藍色（下拉至 GND）的動態電流路徑，驗證 CMOS 靜態永遠零直流功耗！',
        ]}
      />

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {(['NOT', 'NOR', 'NAND', 'COMPOUND'] as const).map((g) => (
          <button
            key={g}
            className={`btn ${gate === g ? 'btn-primary' : ''}`}
            style={{ padding: '7px 12px', fontSize: '0.83rem' }}
            onClick={() => setGate(g)}
          >
            {g === 'NOT' && 'NOT 反相器'}
            {g === 'NOR' && 'NOR 反或閘（上串下並）'}
            {g === 'NAND' && 'NAND 反及閘（上並下串）'}
            {g === 'COMPOUND' && '課堂三級複合電路 Y = (A·B)\' + C'}
          </button>
        ))}

        <button
          className="btn"
          style={{
            padding: '7px 12px',
            fontSize: '0.83rem',
            borderColor: 'var(--elec-primary)',
            background: hidePmos ? 'var(--elec-primary)' : 'var(--elec-soft)',
            color: hidePmos ? '#fff' : 'var(--elec-primary)',
          }}
          onClick={() => setHidePmos((v) => !v)}
        >
          ✂ {hidePmos ? '已遮蔽上半部 PMOS（點我恢復）' : '水平切開：遮住上半部 PMOS（老師秒殺模式）'}
        </button>
      </div>

      <div className="lab-grid" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
        {/* Transistor-level Visual SVG */}
        <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
          {gate !== 'COMPOUND' ? (
            <svg viewBox="0 0 360 250" width="100%">
              <text x="165" y="18" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">VDD (+5V)</text>
              <line x1="165" y1="24" x2="165" y2="42" stroke={out === 1 ? '#059669' : 'var(--text)'} strokeWidth="2.5" />

              {/* Pull-Up PMOS Network */}
              <rect
                x="55"
                y="42"
                width="220"
                height="66"
                rx="10"
                fill={out === 1 ? 'rgba(16,185,129,0.14)' : 'rgba(148,163,184,0.08)'}
                stroke={out === 1 ? '#059669' : 'var(--border-strong)'}
                strokeWidth="2"
              />
              {gate === 'NOT' && (
                <g>
                  <line x1="165" y1="42" x2="165" y2="108" stroke={a === 0 ? '#059669' : '#94a3b8'} strokeWidth="3" className={a === 0 ? 'flow-dash' : undefined} />
                  <rect x="115" y="58" width="100" height="32" rx="7" fill="var(--surface)" stroke={a === 0 ? '#059669' : '#94a3b8'} strokeWidth="2" />
                  <text x="165" y="78" textAnchor="middle" fill={a === 0 ? '#059669' : 'var(--text-subtle)'} fontSize="11" fontWeight="800">
                    PMOS(A): {a === 0 ? 'ON' : 'OFF'}
                  </text>
                </g>
              )}
              {gate === 'NOR' && (
                <g>
                  <line x1="165" y1="42" x2="165" y2="108" stroke={out === 1 ? '#059669' : '#94a3b8'} strokeWidth="3" className={out === 1 ? 'flow-dash' : undefined} />
                  <rect x="108" y="47" width="114" height="24" rx="6" fill="var(--surface)" stroke={a === 0 ? '#059669' : '#94a3b8'} strokeWidth="1.8" />
                  <text x="165" y="63" textAnchor="middle" fill={a === 0 ? '#059669' : 'var(--text-subtle)'} fontSize="10.5" fontWeight="800">P_A (串聯): {a === 0 ? 'ON' : 'OFF'}</text>
                  <rect x="108" y="77" width="114" height="24" rx="6" fill="var(--surface)" stroke={b === 0 ? '#059669' : '#94a3b8'} strokeWidth="1.8" />
                  <text x="165" y="93" textAnchor="middle" fill={b === 0 ? '#059669' : 'var(--text-subtle)'} fontSize="10.5" fontWeight="800">P_B (串聯): {b === 0 ? 'ON' : 'OFF'}</text>
                </g>
              )}
              {gate === 'NAND' && (
                <g>
                  <line x1="115" y1="42" x2="115" y2="108" stroke={a === 0 ? '#059669' : '#94a3b8'} strokeWidth="3" className={a === 0 ? 'flow-dash' : undefined} />
                  <line x1="215" y1="42" x2="215" y2="108" stroke={b === 0 ? '#059669' : '#94a3b8'} strokeWidth="3" className={b === 0 ? 'flow-dash' : undefined} />
                  <rect x="70" y="58" width="90" height="32" rx="7" fill="var(--surface)" stroke={a === 0 ? '#059669' : '#94a3b8'} strokeWidth="1.8" />
                  <text x="115" y="78" textAnchor="middle" fill={a === 0 ? '#059669' : 'var(--text-subtle)'} fontSize="10.5" fontWeight="800">P_A: {a === 0 ? 'ON' : 'OFF'}</text>
                  <rect x="170" y="58" width="90" height="32" rx="7" fill="var(--surface)" stroke={b === 0 ? '#059669' : '#94a3b8'} strokeWidth="1.8" />
                  <text x="215" y="78" textAnchor="middle" fill={b === 0 ? '#059669' : 'var(--text-subtle)'} fontSize="10.5" fontWeight="800">P_B: {b === 0 ? 'ON' : 'OFF'}</text>
                </g>
              )}

              {/* Teacher Shortcut Curtain when hidePmos is ON */}
              {hidePmos && (
                <g>
                  <rect x="46" y="34" width="238" height="80" rx="10" fill="rgba(124, 58, 237, 0.90)" stroke="#c4b5fd" strokeWidth="2" strokeDasharray="6 4" />
                  <text x="165" y="68" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">✂ 已遮住上半部 PMOS！</text>
                  <text x="165" y="88" textAnchor="middle" fill="#ede9fe" fontSize="11" fontWeight="700">老師秒殺法：只看下半部 NMOS 即可！</text>
                </g>
              )}

              {/* Horizontal Cut Line & Output Node */}
              <line x1="25" y1="125" x2="310" y2="125" stroke="var(--elec-primary)" strokeWidth="1.2" strokeDasharray="4 4" opacity={hidePmos ? 0.9 : 0.35} />
              <line x1="165" y1="108" x2="165" y2="142" stroke="var(--text)" strokeWidth="2.5" />
              <line x1="165" y1="125" x2="305" y2="125" stroke={out ? '#059669' : '#2563eb'} strokeWidth="3.5" />
              <circle cx="165" cy="125" r="5" fill="var(--text)" />
              <circle cx="322" cy="125" r="18" fill={out ? '#059669' : '#2563eb'} />
              <text x="322" y="130" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">Y={out}</text>

              {/* Pull-Down NMOS Network */}
              <rect
                x="55"
                y="142"
                width="220"
                height="68"
                rx="10"
                fill={out === 0 ? 'rgba(37,99,235,0.14)' : 'rgba(148,163,184,0.08)'}
                stroke={out === 0 ? '#2563eb' : 'var(--border-strong)'}
                strokeWidth="2"
              />
              {gate === 'NOT' && (
                <g>
                  <line x1="165" y1="142" x2="165" y2="210" stroke={a === 1 ? '#2563eb' : '#94a3b8'} strokeWidth="3" className={a === 1 ? 'flow-dash' : undefined} />
                  <rect x="115" y="160" width="100" height="32" rx="7" fill="var(--surface)" stroke={a === 1 ? '#2563eb' : '#94a3b8'} strokeWidth="2" />
                  <text x="165" y="180" textAnchor="middle" fill={a === 1 ? '#2563eb' : 'var(--text-subtle)'} fontSize="11" fontWeight="800">
                    NMOS(A): {a === 1 ? 'ON' : 'OFF'}
                  </text>
                </g>
              )}
              {gate === 'NOR' && (
                <g>
                  <line x1="115" y1="142" x2="115" y2="210" stroke={a === 1 ? '#2563eb' : '#94a3b8'} strokeWidth="3" className={a === 1 ? 'flow-dash' : undefined} />
                  <line x1="215" y1="142" x2="215" y2="210" stroke={b === 1 ? '#2563eb' : '#94a3b8'} strokeWidth="3" className={b === 1 ? 'flow-dash' : undefined} />
                  <rect x="70" y="160" width="90" height="32" rx="7" fill="var(--surface)" stroke={a === 1 ? '#2563eb' : '#94a3b8'} strokeWidth="1.8" />
                  <text x="115" y="180" textAnchor="middle" fill={a === 1 ? '#2563eb' : 'var(--text-subtle)'} fontSize="10.5" fontWeight="800">N_A (並): {a === 1 ? 'ON' : 'OFF'}</text>
                  <rect x="170" y="160" width="90" height="32" rx="7" fill="var(--surface)" stroke={b === 1 ? '#2563eb' : '#94a3b8'} strokeWidth="1.8" />
                  <text x="215" y="180" textAnchor="middle" fill={b === 1 ? '#2563eb' : 'var(--text-subtle)'} fontSize="10.5" fontWeight="800">N_B (並): {b === 1 ? 'ON' : 'OFF'}</text>
                </g>
              )}
              {gate === 'NAND' && (
                <g>
                  <line x1="165" y1="142" x2="165" y2="210" stroke={out === 0 ? '#2563eb' : '#94a3b8'} strokeWidth="3" className={out === 0 ? 'flow-dash' : undefined} />
                  <rect x="108" y="148" width="114" height="24" rx="6" fill="var(--surface)" stroke={a === 1 ? '#2563eb' : '#94a3b8'} strokeWidth="1.8" />
                  <text x="165" y="164" textAnchor="middle" fill={a === 1 ? '#2563eb' : 'var(--text-subtle)'} fontSize="10.5" fontWeight="800">N_A (串聯): {a === 1 ? 'ON' : 'OFF'}</text>
                  <rect x="108" y="178" width="114" height="24" rx="6" fill="var(--surface)" stroke={b === 1 ? '#2563eb' : '#94a3b8'} strokeWidth="1.8" />
                  <text x="165" y="194" textAnchor="middle" fill={b === 1 ? '#2563eb' : 'var(--text-subtle)'} fontSize="10.5" fontWeight="800">N_B (串聯): {b === 1 ? 'ON' : 'OFF'}</text>
                </g>
              )}

              {/* Ground Symbol */}
              <line x1="165" y1="210" x2="165" y2="228" stroke="var(--text)" strokeWidth="2.5" />
              <line x1="145" y1="228" x2="185" y2="228" stroke="var(--text)" strokeWidth="2.5" />
              <line x1="153" y1="235" x2="177" y2="235" stroke="var(--text)" strokeWidth="2" />
              <line x1="160" y1="242" x2="170" y2="242" stroke="var(--text)" strokeWidth="1.5" />
            </svg>
          ) : (
            /* 3-Stage Compound Circuit Diagram */
            <svg viewBox="0 0 420 240" width="100%">
              <text x="210" y="20" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">
                課堂三級複合電路：NAND → NOR → NOT
              </text>

              {/* Stage 1: NAND(A,B) */}
              <rect x="18" y="45" width="110" height="120" rx="10" fill="var(--surface)" stroke="#7c3aed" strokeWidth="2" />
              <text x="73" y="68" textAnchor="middle" fill="#7c3aed" fontSize="11.5" fontWeight="800">第 1 級 NAND</text>
              <text x="73" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="10">{hidePmos ? '✂ 只看下串' : '上並下串'}</text>
              <text x="73" y="112" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">A={a}, B={b}</text>
              <rect x="36" y="128" width="74" height="24" rx="6" fill={stage1 ? 'var(--green-soft)' : 'var(--basic-soft)'} />
              <text x="73" y="144" textAnchor="middle" fill={stage1 ? '#059669' : '#2563eb'} fontSize="11" fontWeight="800">
                輸出 = {stage1}
              </text>

              {/* Arrow 1 -> 2 */}
              <line x1="128" y1="105" x2="158" y2="105" stroke={stage1 ? '#059669' : '#2563eb'} strokeWidth="3" className="flow-dash" />

              {/* Stage 2: NOR(stage1, C) */}
              <rect x="158" y="45" width="114" height="120" rx="10" fill="var(--surface)" stroke="#2563eb" strokeWidth="2" />
              <text x="215" y="68" textAnchor="middle" fill="#2563eb" fontSize="11.5" fontWeight="800">第 2 級 NOR</text>
              <text x="215" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="10">{hidePmos ? '✂ 只看下並' : '上串下並'}</text>
              <text x="215" y="112" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">輸入 {stage1} 與 C={c}</text>
              <rect x="178" y="128" width="74" height="24" rx="6" fill={stage2 ? 'var(--green-soft)' : 'var(--basic-soft)'} />
              <text x="215" y="144" textAnchor="middle" fill={stage2 ? '#059669' : '#2563eb'} fontSize="11" fontWeight="800">
                輸出 = {stage2}
              </text>

              {/* Arrow 2 -> 3 */}
              <line x1="272" y1="105" x2="302" y2="105" stroke={stage2 ? '#059669' : '#2563eb'} strokeWidth="3" className="flow-dash" />

              {/* Stage 3: NOT */}
              <rect x="302" y="45" width="100" height="120" rx="10" fill="var(--surface)" stroke="#059669" strokeWidth="2" />
              <text x="352" y="68" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="800">第 3 級 NOT</text>
              <text x="352" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="10">反相抵消！</text>
              <circle cx="352" cy="128" r="22" fill={out ? '#059669' : '#2563eb'} />
              <text x="352" y="133" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">Y={out}</text>

              <text x="210" y="205" textAnchor="middle" fill="var(--text-muted)" fontSize="11.5" fontWeight="700">
                第 2 級 NOR + 第 3 級 NOT ＝ OR！所以直接得到 (A·B)' + C！
              </text>
            </svg>
          )}
        </div>

        {/* Controls & Live Truth Table */}
        <div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>切換輸入電位（0 = GND，1 = VDD）：</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            <button className={`btn ${a ? 'btn-success' : ''}`} onClick={() => setA((v) => (v ? 0 : 1))}>
              A = {a}
            </button>
            {gate !== 'NOT' && (
              <button className={`btn ${b ? 'btn-success' : ''}`} onClick={() => setB((v) => (v ? 0 : 1))}>
                B = {b}
              </button>
            )}
            {gate === 'COMPOUND' && (
              <button className={`btn ${c ? 'btn-success' : ''}`} onClick={() => setC((v) => (v ? 0 : 1))}>
                C = {c}
              </button>
            )}
          </div>

          <div className="metric-grid" style={{ marginBottom: 10 }}>
            <div className="metric-card">
              <div className="metric-name">布林函數</div>
              <div className="metric-val" style={{ fontSize: '1.05rem' }}><MathText text={formula} /></div>
            </div>
            <div className="metric-card" style={{ borderColor: out ? 'var(--green)' : 'var(--basic-primary)' }}>
              <div className="metric-name">目前輸出 Y</div>
              <div className="metric-val" style={{ color: out ? 'var(--green)' : 'var(--basic-primary)' }}>
                {out} ({out ? 'HIGH' : 'LOW'})
              </div>
            </div>
          </div>

          <div className="tip-box" style={{ margin: '0 0 10px' }}>
            <div className="tip-label">老師解題心法</div>
            <MathText text={shortcutRule} />
          </div>

          {/* Live Highlighted Truth Table */}
          <table className="truth-table">
            <thead>
              <tr>
                <th>A</th>
                {gate !== 'NOT' && <th>B</th>}
                {gate === 'COMPOUND' && <th>C</th>}
                <th>輸出 Y</th>
              </tr>
            </thead>
            <tbody>
              {truthRows.map((row, idx) => {
                const isActive =
                  gate === 'NOT'
                    ? row.inputs[0] === a
                    : gate === 'COMPOUND'
                    ? row.inputs[0] === a && row.inputs[1] === b && row.inputs[2] === c
                    : row.inputs[0] === a && row.inputs[1] === b;
                return (
                  <tr key={idx} className={isActive ? 'active-row' : ''}>
                    {row.inputs.map((v, i) => (
                      <td key={i}>{v}</td>
                    ))}
                    <td>{row.y}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Lab G (scope-sim): 📺 互動虛擬示波器（12/21 基電1 第 23 題）
   ============================================================================ */
export const ScopeSimLab: React.FC = () => {
  const [voltsPerDiv, setVoltsPerDiv] = useState<number>(5);
  const [timePerDiv, setTimePerDiv] = useState<number>(5); // ms
  const [probeMode, setProbeMode] = useState<'xfmr11' | 'probe10' | 'direct'>('xfmr11');

  // 110Vrms 60Hz AC mains
  const mainsVrms = 110;
  const freqHz = 60;
  const periodMs = 1000 / freqHz; // 16.67 ms

  const scopeVrms =
    probeMode === 'xfmr11' ? mainsVrms / 11 : probeMode === 'probe10' ? mainsVrms / 10 : mainsVrms;
  const scopeVm = scopeVrms * Math.SQRT2;
  const scopeVpp = scopeVm * 2;
  const peakDivs = scopeVm / voltsPerDiv; // screen has +/- 4 vertical divs
  const periodDivs = periodMs / timePerDiv; // screen has 10 horizontal divs

  const isClipped = peakDivs > 4.01;
  const isTooSmall = peakDivs < 0.75;

  // Build SVG waveform polyline across 10 horizontal divisions (x: 0..400) and 8 vertical divisions (y: 0..320, center=160)
  const W = 400;
  const H = 320;
  const divW = W / 10; // 40px
  const divH = H / 8;  // 40px
  const totalTimeMs = timePerDiv * 10;

  const pts: string[] = [];
  for (let px = 0; px <= W; px += 2) {
    const tMs = (px / W) * totalTimeMs;
    const v = scopeVm * Math.sin(2 * Math.PI * (tMs / periodMs));
    const divsY = v / voltsPerDiv;
    const rawY = H / 2 - divsY * divH;
    const clampedY = Math.max(4, Math.min(H - 4, rawY));
    pts.push(`${px},${clampedY.toFixed(1)}`);
  }

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>📺 互動虛擬示波器（12/21 基電1 第 23 題 · 10×8 格實戰）</h3>
      <LabGuideBox
        steps={[
          '預設已接上「11:1 降壓變壓器」（$110\\text{V}_{rms} \\to 10\\text{V}_{rms}$，$V_m \\approx 14.14\\text{V}$），觀察 60Hz 正弦波佔了幾格！',
          '試著把 `Volts/DIV` 按成 `2 V`，立刻看到波形衝出 ±4 格觸發「⚠️ 爆框截頂！」警告；切回 `5 V` 馬上「✅ 清晰滿版！」',
          '試著切換 `Time/DIV`（1ms / 5ms / 10ms / 50ms），看看單週期 $T=16.67\\text{ms}$ 在 10 格寬度內出現幾個完整波！',
        ]}
      />

      <div className="lab-grid" style={{ gridTemplateColumns: '1.25fr 1fr' }}>
        {/* Oscilloscope CRT Screen */}
        <div className="scope-screen">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#6ee7b7', fontFamily: '"JetBrains Mono", monospace', marginBottom: 6, padding: '0 4px' }}>
            <span>CH1: {voltsPerDiv} V/DIV</span>
            <span>TIME: {timePerDiv} ms/DIV</span>
            <span>f = 60 Hz (T = 16.67ms)</span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', borderRadius: 8, background: '#020b07' }}>
            {/* 10x8 Grid Lines */}
            {Array.from({ length: 11 }).map((_, i) => (
              <line
                key={`v${i}`}
                x1={i * divW}
                y1={0}
                x2={i * divW}
                y2={H}
                stroke={i === 5 ? 'rgba(52,211,153,0.45)' : 'rgba(52,211,153,0.18)'}
                strokeWidth={i === 5 ? 1.5 : 1}
              />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={`h${i}`}
                x1={0}
                y1={i * divH}
                x2={W}
                y2={i * divH}
                stroke={i === 4 ? 'rgba(52,211,153,0.45)' : 'rgba(52,211,153,0.18)'}
                strokeWidth={i === 4 ? 1.5 : 1}
              />
            ))}

            {/* Red Clipping Boundary Flash if clipped */}
            {isClipped && (
              <>
                <rect x="0" y="0" width={W} height="8" fill="rgba(239,68,68,0.55)" />
                <rect x="0" y={H - 8} width={W} height="8" fill="rgba(239,68,68,0.55)" />
              </>
            )}

            {/* Phosphor Glow Trace */}
            <polyline fill="none" stroke="rgba(16,185,129,0.35)" strokeWidth="7" points={pts.join(' ')} />
            <polyline fill="none" stroke={isClipped ? '#f87171' : '#34d399'} strokeWidth="2.6" points={pts.join(' ')} />

            {/* Peak Reference Line when not clipped */}
            {!isClipped && (
              <line
                x1="0"
                y1={H / 2 - peakDivs * divH}
                x2={W}
                y2={H / 2 - peakDivs * divH}
                stroke="#fbbf24"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            )}
          </svg>
        </div>

        {/* Control Panel */}
        <div>
          <div
            className="answer-banner"
            style={{
              marginTop: 0,
              marginBottom: 14,
              background: isClipped ? 'var(--red-soft)' : isTooSmall ? 'var(--amber-soft)' : 'var(--green-soft)',
              borderColor: isClipped ? 'var(--red-border)' : isTooSmall ? 'var(--amber-border)' : 'var(--green-border)',
            }}
          >
            {isClipped
              ? `⚠️ 爆框截頂！（峰值 ±${peakDivs.toFixed(2)} 格 > ±4 格，請調大 Volts/DIV 或使用衰減！）`
              : isTooSmall
              ? `🔍 波形太扁小（僅 ±${peakDivs.toFixed(2)} 格，請調小 Volts/DIV 放大！）`
              : `✅ 清晰滿版！（峰值 ±${peakDivs.toFixed(2)} 格，完整顯示於 ±4 格內！）`}
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, marginBottom: 6 }}>1️⃣ 選擇輸入前端（市電 110V_rms 60Hz）：</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button
                className={`btn ${probeMode === 'xfmr11' ? 'btn-primary' : ''}`}
                style={{ justifyContent: 'space-between', padding: '8px 12px', fontSize: '0.82rem' }}
                onClick={() => setProbeMode('xfmr11')}
              >
                <span>🔌 11:1 降壓變壓器（課堂原題）</span>
                <span className="mono">10 Vrms</span>
              </button>
              <button
                className={`btn ${probeMode === 'probe10' ? 'btn-primary' : ''}`}
                style={{ justifyContent: 'space-between', padding: '8px 12px', fontSize: '0.82rem' }}
                onClick={() => setProbeMode('probe10')}
              >
                <span>📡 1:10 衰減探棒</span>
                <span className="mono">11 Vrms</span>
              </button>
              <button
                className={`btn ${probeMode === 'direct' ? 'btn-primary' : ''}`}
                style={{ justifyContent: 'space-between', padding: '8px 12px', fontSize: '0.82rem' }}
                onClick={() => setProbeMode('direct')}
              >
                <span>⚡ 直接量測 110V（看爆框效果）</span>
                <span className="mono">110 Vrms</span>
              </button>
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, marginBottom: 6 }}>2️⃣ 垂直檔位 Volts/DIV（共 ±4 格）：</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
              {[2, 5, 10, 20].map((v) => (
                <button
                  key={v}
                  className={`btn ${voltsPerDiv === v ? 'btn-primary' : ''}`}
                  style={{ justifyContent: 'center', padding: '8px 6px', fontSize: '0.84rem' }}
                  onClick={() => setVoltsPerDiv(v)}
                >
                  {v}V
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, marginBottom: 6 }}>3️⃣ 水平掃描 Time/DIV（共 10 格）：</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
              {[1, 5, 10, 50].map((t) => (
                <button
                  key={t}
                  className={`btn ${timePerDiv === t ? 'btn-primary' : ''}`}
                  style={{ justifyContent: 'center', padding: '8px 6px', fontSize: '0.84rem' }}
                  onClick={() => setTimePerDiv(t)}
                >
                  {t}ms
                </button>
              ))}
            </div>
          </div>

          <div className="metric-grid">
            <div className="metric-card">
              <div className="metric-name">示波器端 V_m / V_pp</div>
              <div className="metric-val" style={{ fontSize: '0.96rem', color: 'var(--basic-primary)' }}>
                {scopeVm.toFixed(1)}V / {scopeVpp.toFixed(1)}V
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-name">垂直格數 / 單週期格數</div>
              <div className="metric-val" style={{ fontSize: '0.96rem', color: isClipped ? 'var(--red)' : 'var(--green)' }}>
                ±{peakDivs.toFixed(2)}格 / {periodDivs.toFixed(2)}格
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


/* ============================================================================
   Lab H (phasor-rlc): 🧭 零數學基礎：相量地圖 ＆ RLC 拔河互動模擬器
   ============================================================================ */
export const PhasorRlcLab: React.FC = () => {
  const [r, setR] = useState(4);
  const [xl, setXl] = useState(5);
  const [xc, setXc] = useState(2);
  const [vRms, setVRms] = useState(100);

  const xNet = xl - xc;
  const zMag = Math.hypot(r, xNet);
  const thetaRad = Math.atan2(xNet, r);
  const thetaDeg = (thetaRad * 180) / Math.PI;
  const iMag = vRms / zMag;
  const iAngleDeg = -thetaDeg;

  // Format helpers
  const fmtNum = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(2));
  const fmtDeg = (d: number) => {
    const rounded = Math.round(d * 10) / 10;
    if (Math.abs(rounded) < 0.05) return '0°';
    const sign = rounded > 0 ? '+' : '−';
    return `${sign}${Math.abs(rounded).toFixed(1).replace(/\.0$/, '')}°`;
  };
  const fmtDegLatex = (d: number) => {
    const rounded = Math.round(d * 10) / 10;
    if (Math.abs(rounded) < 0.05) return '0^\\circ';
    const sign = rounded > 0 ? '+' : '-';
    return `${sign}${Math.abs(rounded).toFixed(1).replace(/\.0$/, '')}^\\circ`;
  };

  const rectStr =
    xNet === 0
      ? `${r} + j0\\,\\Omega`
      : xNet > 0
      ? `${r} + j${xNet}\\,\\Omega`
      : `${r} - j${Math.abs(xNet)}\\,\\Omega`;

  const isInductive = xNet > 0;
  const isCapacitive = xNet < 0;

  let verdictTitle = '⚖️ 純電阻同相（諧振平手！）';
  let verdictSub = '上下拉力完全抵消（XL = XC），阻抗最小 Z = R，電壓 V 與電流 I 完全同相（0°）！';
  let verdictColor = 'var(--green)';
  let verdictBg = 'rgba(16, 185, 129, 0.10)';

  if (isInductive) {
    verdictTitle = `⚡ 電感性落後電路（I 落後 V ${Math.abs(thetaDeg).toFixed(1).replace(/\.0$/, '')}°）`;
    verdictSub = `往上 +jXL(${xl}Ω) 贏過往下 −jXC(${xc}Ω)！總阻抗 Z 往上翹（${fmtDeg(thetaDeg)}），代入 I = V/Z 角度相減，電流 I 變成負角（${fmtDeg(iAngleDeg)}）而落後電壓 V！`;
    verdictColor = '#d97706';
    verdictBg = 'rgba(245, 158, 11, 0.11)';
  } else if (isCapacitive) {
    verdictTitle = `🔋 電容性超前電路（I 超前 V ${Math.abs(thetaDeg).toFixed(1).replace(/\.0$/, '')}°）`;
    verdictSub = `往下 −jXC(${xc}Ω) 贏過往上 +jXL(${xl}Ω)！總阻抗 Z 往下垂（${fmtDeg(thetaDeg)}），代入 I = V/Z 負負得正，電流 I 變成正角（${fmtDeg(iAngleDeg)}）而超前電壓 V！`;
    verdictColor = '#0284c7';
    verdictBg = 'rgba(14, 165, 233, 0.11)';
  }

  // Detect magic triangles for extra encouragement badge
  let magicHint = '';
  const absX = Math.abs(xNet);
  if (r === absX && r > 0) {
    magicHint = `✨ 命中神奇三角形「1–1–√2」：實部與淨虛部一樣長 → 角度必為 ±45°！`;
  } else if ((r * 3 === absX * 4 || r * 4 === absX * 3) && absX > 0) {
    magicHint = `✨ 命中統測必考「3–4–5 神奇三角形」：短邊 3 對 37°、長邊 4 對 53°、斜邊必為 5 的倍數！`;
  }

  // ---- Phasor Compass SVG geometry ----
  // Origin at (76, 130), scale 9.2 px per ohm (max 12Ω -> ~110px)
  const ox = 78;
  const oy = 132;
  const scale = 9.0;
  const rxEnd = ox + r * scale;
  const xlEnd = oy - xl * scale;
  const xcEnd = oy + xc * scale;
  const zxEnd = ox + r * scale;
  const zyEnd = oy - xNet * scale;

  // Current I vector mirrored to -theta with clean visual length
  const iVecLen = Math.max(46, Math.min(110, 32 + iMag * 1.4));
  const ixEnd = ox + iVecLen * Math.cos(-thetaRad);
  const iyEnd = oy - iVecLen * Math.sin(-thetaRad);

  // Angle arc helper from 0° to angleRad (SVG y is inverted)
  const buildArcPath = (radius: number, targetRad: number) => {
    if (Math.abs(targetRad) < 0.02) return '';
    const sx = ox + radius;
    const sy = oy;
    const ex = ox + radius * Math.cos(targetRad);
    const ey = oy - radius * Math.sin(targetRad);
    const sweep = targetRad > 0 ? 0 : 1; // 0 = counter-clockwise (up in SVG), 1 = clockwise (down)
    return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${radius} ${radius} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  };

  // ---- Sine Wave SVG geometry ----
  // Plot wt from 0 to 3*PI (540 deg) across x = 36..364
  const wLeft = 36;
  const wRight = 364;
  const wSpan = wRight - wLeft;
  const wMidY = 92;
  const wAmpV = 52;
  const wAmpI = 40;
  const maxAngleRad = Math.PI * 3; // 540 deg

  const buildWavePath = (phaseShiftRad: number, amp: number) => {
    const pts: string[] = [];
    const samples = 120;
    for (let k = 0; k <= samples; k++) {
      const u = k / samples;
      const wt = u * maxAngleRad;
      const x = wLeft + u * wSpan;
      const y = wMidY - amp * Math.sin(wt + phaseShiftRad);
      pts.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const vWavePath = buildWavePath(0, wAmpV);
  // i(t) = Im sin(wt - theta) => phaseShiftRad = -thetaRad
  const iWavePath = buildWavePath(-thetaRad, wAmpI);

  // Peak markers: v(t) first peak at wt = pi/2 (90°); i(t) corresponding peak at wt = pi/2 + theta
  const vPeakX = wLeft + (Math.PI / 2 / maxAngleRad) * wSpan;
  const iPeakWt = Math.PI / 2 + thetaRad;
  const iPeakX = wLeft + (iPeakWt / maxAngleRad) * wSpan;

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>🧭 零數學基礎：相量地圖 ＆ RLC 拔河互動模擬器</h3>
      <LabGuideBox
        steps={[
          '先點下方 4 顆「一鍵統測經典題」按鈕，立刻體驗 3-4-5 電感贏、3-4-5 電容贏、45° 等腰與平手同相！',
          '拖動 $+jX_L$（往上拉氣球）與 $-jX_C$（往下墜鉛球）滑桿，看左側「相量羅盤」裡總阻抗 $Z$ 怎麼翹起或下垂，電流 $I$ 怎麼反向鏡像到 $-\\theta$！',
          '對照右側「即時 $v(t)$ vs $i(t)$ 波形」的波峰先後順序：紅線 $I$ 慢到（偏右）＝落後電路；紅線 $I$ 先到（偏左）＝超前電路！',
        ]}
      />

      {/* 1-Click Presets */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <button
          className={`btn ${r === 4 && xl === 5 && xc === 2 ? 'btn-primary' : ''}`}
          style={{ padding: '6px 11px', fontSize: '0.82rem' }}
          onClick={() => {
            setR(4);
            setXl(5);
            setXc(2);
            setVRms(100);
          }}
        >
          ⚡ 3-4-5 電感贏 (R=4, XL=5, XC=2)
        </button>
        <button
          className={`btn ${r === 3 && xl === 2 && xc === 6 ? 'btn-primary' : ''}`}
          style={{ padding: '6px 11px', fontSize: '0.82rem' }}
          onClick={() => {
            setR(3);
            setXl(2);
            setXc(6);
            setVRms(100);
          }}
        >
          🔋 3-4-5 電容贏 (R=3, XL=2, XC=6)
        </button>
        <button
          className={`btn ${r === 4 && xl === 4 && xc === 0 ? 'btn-primary' : ''}`}
          style={{ padding: '6px 11px', fontSize: '0.82rem' }}
          onClick={() => {
            setR(4);
            setXl(4);
            setXc(0);
            setVRms(100);
          }}
        >
          📐 45° 等腰 (R=4, XL=4, XC=0)
        </button>
        <button
          className={`btn ${r === 4 && xl === 5 && xc === 5 ? 'btn-primary' : ''}`}
          style={{ padding: '6px 11px', fontSize: '0.82rem' }}
          onClick={() => {
            setR(4);
            setXl(5);
            setXc(5);
            setVRms(100);
          }}
        >
          ⚖️ 平手同相 (R=4, XL=5, XC=5)
        </button>
      </div>

      {/* Big Verdict Banner */}
      <div
        style={{
          border: `2px solid ${verdictColor}`,
          background: verdictBg,
          borderRadius: 12,
          padding: '12px 16px',
          marginBottom: 14,
        }}
      >
        <div style={{ fontSize: '1.12rem', fontWeight: 900, color: verdictColor }}>{verdictTitle}</div>
        <div style={{ fontSize: '0.86rem', color: 'var(--text)', marginTop: 4, lineHeight: 1.55 }}>{verdictSub}</div>
        {magicHint && (
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--elec-primary)', marginTop: 5 }}>
            {magicHint}
          </div>
        )}
      </div>

      {/* Visuals Row: Phasor Compass + Live v(t) vs i(t) Sine Wave */}
      <div className="lab-grid" style={{ gridTemplateColumns: '1fr 1.15fr', marginBottom: 14 }}>
        {/* Left SVG: Phasor Compass */}
        <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, padding: 12 }}>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, marginBottom: 6, color: 'var(--text)' }}>
            ① 相量地圖羅盤（R 往右、+jXL 往上、−jXC 往下）
          </div>
          <svg viewBox="0 0 320 264" width="100%">
            <defs>
              <marker id="prlc-arrow-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
              </marker>
              <marker id="prlc-arrow-xl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
              <marker id="prlc-arrow-xc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9" />
              </marker>
              <marker id="prlc-arrow-z" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
              </marker>
              <marker id="prlc-arrow-i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444" />
              </marker>
            </defs>

            {/* Subtle Grid */}
            {[40, 80, 120].map((rad) => (
              <circle
                key={rad}
                cx={ox}
                cy={oy}
                r={rad}
                fill="none"
                stroke="var(--border)"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              />
            ))}

            {/* Axes */}
            <line x1="20" y1={oy} x2="302" y2={oy} stroke="#94a3b8" strokeWidth="1.2" />
            <line x1={ox} y1="16" x2={ox} y2="248" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="304" y={oy - 6} textAnchor="end" fontSize="10" fontWeight="800" fill="#64748b">
              0° 實部 R (V基準)
            </text>
            <text x={ox + 6} y="22" fontSize="10" fontWeight="800" fill="#d97706">
              +j (+90° 電感拉高)
            </text>
            <text x={ox + 6} y="250" fontSize="10" fontWeight="800" fill="#0284c7">
              −j (−90° 電容拉低)
            </text>

            {/* +jXL Tug Vector (Up) */}
            {xl > 0 && (
              <g>
                <line
                  x1={ox}
                  y1={oy}
                  x2={ox}
                  y2={xlEnd}
                  stroke="#f59e0b"
                  strokeWidth="3.2"
                  markerEnd="url(#prlc-arrow-xl)"
                />
                <text x={ox - 6} y={Math.max(30, xlEnd + 6)} textAnchor="end" fontSize="10.5" fontWeight="800" fill="#d97706">
                  +j{xl}
                </text>
              </g>
            )}

            {/* -jXC Tug Vector (Down) */}
            {xc > 0 && (
              <g>
                <line
                  x1={ox}
                  y1={oy}
                  x2={ox}
                  y2={xcEnd}
                  stroke="#0ea5e9"
                  strokeWidth="3.2"
                  markerEnd="url(#prlc-arrow-xc)"
                />
                <text x={ox - 6} y={Math.min(244, xcEnd + 4)} textAnchor="end" fontSize="10.5" fontWeight="800" fill="#0284c7">
                  −j{xc}
                </text>
              </g>
            )}

            {/* R Vector (Right) */}
            <line
              x1={ox}
              y1={oy}
              x2={rxEnd}
              y2={oy}
              stroke="#475569"
              strokeWidth="3"
              markerEnd="url(#prlc-arrow-r)"
            />
            <text x={(ox + rxEnd) / 2} y={oy + (xNet >= 0 ? 15 : -8)} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#475569">
              R={r}Ω
            </text>

            {/* Net Reactance vertical dashed helper from tip of R to tip of Z */}
            {xNet !== 0 && (
              <g>
                <line
                  x1={rxEnd}
                  y1={oy}
                  x2={zxEnd}
                  y2={zyEnd}
                  stroke={xNet > 0 ? '#f59e0b' : '#0ea5e9'}
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <text
                  x={rxEnd + 6}
                  y={(oy + zyEnd) / 2 + 4}
                  fontSize="10"
                  fontWeight="800"
                  fill={xNet > 0 ? '#d97706' : '#0284c7'}
                >
                  {xNet > 0 ? `+j${xNet}` : `−j${Math.abs(xNet)}`}
                </text>
              </g>
            )}

            {/* Angle arcs for Z (+theta) and I (-theta) */}
            {Math.abs(thetaRad) > 0.02 && (
              <>
                <path d={buildArcPath(28, thetaRad)} fill="none" stroke="#7c3aed" strokeWidth="2" />
                <path d={buildArcPath(36, -thetaRad)} fill="none" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="3 2" />
              </>
            )}

            {/* Net Z Vector */}
            <line
              x1={ox}
              y1={oy}
              x2={zxEnd}
              y2={zyEnd}
              stroke="#7c3aed"
              strokeWidth="3.5"
              markerEnd="url(#prlc-arrow-z)"
            />
            <text
              x={Math.min(258, zxEnd + 8)}
              y={Math.max(36, Math.min(234, zyEnd + (xNet >= 0 ? -6 : 14)))}
              fontSize="11.5"
              fontWeight="900"
              fill="#7c3aed"
            >
              Z = {fmtNum(zMag)}∠{fmtDeg(thetaDeg)}
            </text>

            {/* Current I Vector (mirrored to -theta with animated flow-dash!) */}
            <line
              x1={ox}
              y1={oy}
              x2={ixEnd}
              y2={iyEnd}
              stroke="#ef4444"
              strokeWidth="3"
              className="flow-dash"
              markerEnd="url(#prlc-arrow-i)"
            />
            <text
              x={Math.min(248, ixEnd + 8)}
              y={Math.max(38, Math.min(240, iyEnd + (xNet >= 0 ? 14 : -6)))}
              fontSize="11.5"
              fontWeight="900"
              fill="#dc2626"
            >
              I = {iMag.toFixed(1)}A∠{fmtDeg(iAngleDeg)}
            </text>

            {/* Origin dot */}
            <circle cx={ox} cy={oy} r="4" fill="#0f172a" />
          </svg>
        </div>

        {/* Right SVG: Live v(t) vs i(t) Phase-Shift Sine Wave */}
        <div style={{ background: '#0b1220', border: '1px solid #1e293b', borderRadius: 12, padding: 12, color: '#e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap', gap: 6 }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 800 }}>② 即時波形對照：v(t) vs i(t) 誰先到波峰？</span>
            <span style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
              <span style={{ color: '#38bdf8', fontWeight: 800 }}>━━ v(t)</span>
              {'  '}
              <span style={{ color: '#fb7185', fontWeight: 800 }}>┅┅ i(t)</span>
            </span>
          </div>

          <svg viewBox="0 0 380 186" width="100%">
            {/* Grid lines */}
            {[40, 92, 144].map((gy) => (
              <line
                key={gy}
                x1={wLeft}
                y1={gy}
                x2={wRight}
                y2={gy}
                stroke={gy === 92 ? '#475569' : '#1e293b'}
                strokeWidth={gy === 92 ? 1.4 : 1}
              />
            ))}
            {[0, 90, 180, 270, 360, 450, 540].map((deg) => {
              const gx = wLeft + (deg / 540) * wSpan;
              return (
                <g key={deg}>
                  <line x1={gx} y1="22" x2={gx} y2="160" stroke="#1e293b" strokeWidth="1" />
                  <text x={gx} y="174" textAnchor="middle" fontSize="9.5" fill="#94a3b8">
                    {deg}°
                  </text>
                </g>
              );
            })}

            {/* v(t) Sine Wave */}
            <path d={vWavePath} fill="none" stroke="#38bdf8" strokeWidth="2.8" />

            {/* i(t) Shifted Sine Wave */}
            <path d={iWavePath} fill="none" stroke="#fb7185" strokeWidth="2.6" strokeDasharray="6 4" />

            {/* Peak markers and Phase-Shift Bracket */}
            <circle cx={vPeakX} cy={wMidY - wAmpV} r="4.5" fill="#38bdf8" stroke="#fff" strokeWidth="1.2" />
            <circle cx={iPeakX} cy={wMidY - wAmpI} r="4.5" fill="#fb7185" stroke="#fff" strokeWidth="1.2" />

            <line x1={vPeakX} y1="20" x2={vPeakX} y2={wMidY - wAmpV} stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="2 2" />
            <line x1={iPeakX} y1="20" x2={iPeakX} y2={wMidY - wAmpI} stroke="#fb7185" strokeWidth="1.2" strokeDasharray="2 2" />

            {/* Horizontal shift bar */}
            {Math.abs(thetaDeg) >= 0.5 ? (
              <g>
                <line
                  x1={vPeakX}
                  y1="26"
                  x2={iPeakX}
                  y2="26"
                  stroke={isInductive ? '#fbbf24' : '#38bdf8'}
                  strokeWidth="2.4"
                />
                <rect
                  x={(vPeakX + iPeakX) / 2 - 58}
                  y="4"
                  width="116"
                  height="18"
                  rx="4"
                  fill={isInductive ? '#78350f' : '#0c4a6e'}
                  stroke={isInductive ? '#fbbf24' : '#38bdf8'}
                  strokeWidth="1"
                />
                <text
                  x={(vPeakX + iPeakX) / 2}
                  y="16"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {isInductive
                    ? `I 慢到 ${Math.abs(thetaDeg).toFixed(1).replace(/\.0$/, '')}° (落後)`
                    : `I 先到 ${Math.abs(thetaDeg).toFixed(1).replace(/\.0$/, '')}° (超前)`}
                </text>
              </g>
            ) : (
              <g>
                <rect x={vPeakX - 46} y="4" width="92" height="18" rx="4" fill="#064e3b" stroke="#34d399" strokeWidth="1" />
                <text x={vPeakX} y="16" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#a7f3d0">
                  同時到達 (同相 0°)
                </text>
              </g>
            )}

            <text x="8" y="95" fontSize="9.5" fill="#94a3b8" fontWeight="700">
              0
            </text>
          </svg>

          <div style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: 6, lineHeight: 1.5 }}>
            💡 看波峰最直覺：時間軸由左往右走，<strong>越早到達波峰（在左邊）＝超前</strong>，<strong>越晚到達波峰（在右邊）＝落後</strong>！
          </div>
        </div>
      </div>

      {/* Bottom Row: Sliders + Formula Readout Cards */}
      <div className="lab-grid">
        <div>
          <div className="slider-group">
            <div className="slider-label">
              <span>
                <MathText text="電阻 $R$（往右 $0^\circ$）" />
              </span>
              <span className="mono">{r} Ω</span>
            </div>
            <input type="range" min={1} max={12} step={1} value={r} onChange={(e) => setR(Number(e.target.value))} />
          </div>

          <div className="slider-group">
            <div className="slider-label">
              <span style={{ color: '#d97706' }}>
                <MathText text="電感抗 $X_L$（往上 $+j$ 拉高）" />
              </span>
              <span className="mono">+j{xl} Ω</span>
            </div>
            <input type="range" min={0} max={12} step={1} value={xl} onChange={(e) => setXl(Number(e.target.value))} />
          </div>

          <div className="slider-group">
            <div className="slider-label">
              <span style={{ color: '#0284c7' }}>
                <MathText text="電容抗 $X_C$（往下 $-j$ 拉低）" />
              </span>
              <span className="mono">−j{xc} Ω</span>
            </div>
            <input type="range" min={0} max={12} step={1} value={xc} onChange={(e) => setXc(Number(e.target.value))} />
          </div>

          <div className="slider-group" style={{ marginBottom: 0 }}>
            <div className="slider-label">
              <span>
                <MathText text="交流電源有效值 $V_{rms}\\angle 0^\\circ$" />
              </span>
              <span className="mono">{vRms} V</span>
            </div>
            <input type="range" min={20} max={200} step={10} value={vRms} onChange={(e) => setVRms(Number(e.target.value))} />
          </div>
        </div>

        {/* Readout Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="metric-grid">
            <div className="metric-card">
              <div className="metric-name">總阻抗直角式 R + j(XL − XC)</div>
              <div className="metric-val" style={{ fontSize: '1.08rem', color: 'var(--text)' }}>
                <MathText text={`$\\bar{Z} = ${rectStr}$`} />
              </div>
            </div>
            <div className="metric-card" style={{ borderColor: 'rgba(124, 58, 237, 0.35)' }}>
              <div className="metric-name">總阻抗極式 |Z|∠θ</div>
              <div className="metric-val" style={{ fontSize: '1.08rem', color: '#7c3aed' }}>
                <MathText text={`$${fmtNum(zMag)}\\angle ${fmtDegLatex(thetaDeg)}\\,\\Omega$`} />
              </div>
            </div>
          </div>

          <div
            className="metric-card"
            style={{
              borderColor: 'rgba(239, 68, 68, 0.35)',
              background: 'var(--surface-2)',
              padding: '12px 14px',
            }}
          >
            <div className="metric-name" style={{ marginBottom: 4 }}>
              交流歐姆定律：極式相除（長度相除、分子角減分母角！）
            </div>
            <div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#dc2626' }}>
              <MathText
                text={`$\\bar{I} = \\frac{${vRms}\\angle 0^\\circ}{${fmtNum(zMag)}\\angle ${fmtDegLatex(thetaDeg)}} = ${iMag.toFixed(2)}\\angle ${fmtDegLatex(iAngleDeg)}\\text{ A}$`}
              />
            </div>
          </div>

          <div className="tip-box" style={{ margin: 0 }}>
            <div className="tip-label">口訣秒記（考場絕不搞混！）</div>
            <MathText
              text={`電感 $+jX_L$ 往上、電容 $-jX_C$ 往下；誰大誰贏！$Z$ 往上（正角）→ $I$ 變負角（**落後**）；$Z$ 往下（負角）→ $I$ 變正角（**超前**）！`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
