import type { Lesson } from '../types/lesson';

export const LESSONS_1208: Lesson[] = [
  /* =========================================================
     12月8日 統測基電 1（第 7 章：直流暫態與電容／電感儲能）
     ========================================================= */
  {
    id: '1208-basic-1',
    slug: '00a_1208_basic1',
    date: '2026-12-08',
    displayDate: '12月8日',
    dateNote: '第 7 章正課：直流暫態與儲能',
    subject: 'basic_elec',
    subjectLabel: '基本電學',
    partLabel: '第 1 堂',
    videoId: 'QFrD7rFLy7k',
    videoTitle: '12月8 統測基電1',
    durationMinutes: 86,
    isCurrentPriority: false,
    priorityRank: 9,
    chapterTag: '第 7 章直流暫態：電容／電感瞬間($t=0^+$)與穩態($t=\\infty$)＋儲能公式',
    oneLineSummary: '基本電學第 7 章必考核心：徹底搞懂電容與電感在「開關接通瞬間 $t=0^+$」與「穩態 $t=\\infty$」的短路／開路轉換、電容電感儲能公式、時間常數 $\\tau$，以及「開路不等於 0V」的統測觀念大陷阱！',
    prerequisites: ['歐姆定律', '戴維寧等效電路', '密爾門定理'],
    keyTakeaways: [
      '**電容 $C$（充電）口訣**：剛接通瞬間 $t=0^+$ 沒電位差 → 視為**短路（$V_C=0$）**；充飽穩態 $t=\\infty$ 無電流 → 視為**開路（$I_C=0$）**。',
      '**電感 $L$（充電）口訣**：剛接通瞬間 $t=0^+$ 冷次定律反抗電流 → 視為**開路（$I_L=0, V_L=V_{TH}$）**；充飽穩態 $t=\\infty$ 無反電動勢 → 視為**短路（$V_L=0$）**。',
      '**切換瞬間不突變鐵律**：開關切換前後，**電感電流 $i_L(0^-)=i_L(0^+)$**、**電容電壓 $v_C(0^-)=v_C(0^+)$** 絕對不可突變！',
      '**儲能必背雙公式**：電容儲電能 $W_C = \\frac{1}{2}CV^2$；電感儲磁能 $W_L = \\frac{1}{2}LI^2$（單位皆為焦耳 $\\text{J}$）。',
      '**破解觀念陷阱**：「開路」是**電流為 0**，但兩端**有電位差**（絕不是 0V！）；「短路」才是**電位差為 0**，但有電流！',
    ],
    interactiveToolId: 'thevenin-meter-lab',
    timeline: [
      { time: '00:04:49', seconds: 289, title: '統測新題：電感充飽斷開瞬間分流與負電壓極性', tag: 'example', summary: '穩態用老師密爾門算得 $V_{TH}=9\\text{V}, I_L=6\\text{A}$；斷開瞬間帶 $6\\text{A}$ 分流進 $9\\Omega$ 得 $2\\text{A}$，下正上負故 $V_{9\\Omega}=-18\\text{V}$！' },
      { time: '00:23:18', seconds: 1398, title: '電容儲能 $W_C = \\frac{1}{2}CV^2$ ＆ 電感儲能 $W_L = \\frac{1}{2}LI^2$', tag: 'formula', summary: '電容儲電、電感儲磁，穩態後代出 $V$ 或 $I$ 直接秒殺能量（焦耳）。' },
      { time: '00:28:48', seconds: 1728, title: '電容直流暫態：瞬間短路 vs 穩態開路', tag: 'core', summary: '$t=0^+$ 直接把電容畫一條黑線短路；$t=\\infty$ 直接打叉開路！' },
      { time: '00:38:52', seconds: 2332, title: '電感直流暫態：瞬間開路（冷次定律）vs 穩態短路', tag: 'core', summary: '對電感做戴維寧求 $V_{TH}$，瞬間 $V_L(0^+)=V_{TH}, I_L(0^+)=0$；穩態 $V_L=0, I_L=V_{TH}/R_{TH}$。' },
      { time: '01:03:17', seconds: 3797, title: '重要觀念辨析：開路不是 0V！找開路兩端電位差', tag: 'exam_tip', summary: '開路兩端電位差等於並聯電阻上的跨壓，必須重畫等效電路求分壓／分流！' },
      { time: '01:22:14', seconds: 4934, title: 'RL 與 RC 時間常數 $\\tau$ 定義', tag: 'formula', summary: 'RC 電路 $\\tau = R_{TH} C$；RL 電路 $\\tau = L / R_{TH}$。' },
    ],
    concepts: [
      {
        id: '1208b1-c1',
        title: '電容 $C$ 與電感 $L$ 直流暫態「瞬間 vs 穩態」對照',
        timestamp: '00:28:48',
        seconds: 1728,
        intuition: '老師超好記比喻：電感像傲嬌對象，剛追（$t=0^+$）時依冷次定律全力拒絕你（開路、$I=0$），追久了（$t=\\infty$）完全沒防備心讓你直通（短路、$V=0$）；電容則剛好完全相反！',
        details: [
          '**電容 $C$（零初始儲能充電）**：$t=0^+$ 視為**短路**（畫黑線，並聯元件直接被旁路短路！）；$t=\\infty$ 視為**開路**（打叉斷開）。',
          '**電感 $L$（零初始儲能充電）**：$t=0^+$ 視為**開路**（$i_L=0$，$v_L=V_{TH}$）；$t=\\infty$ 視為**短路**（$v_L=0$，$i_L=V_{TH}/R_{TH}$）。',
          '**複合 RLC 暫態秒殺**：只要題目同時有電感又有電容，統測不會考中間複雜微積分，一定只問「$t=0^+$ 瞬間」或「$t=\\infty$ 穩態」，直接畫黑線（短路）跟打叉（開路）不動筆就能口算！',
        ],
        formulas: [
          { latex: 'W_C = \\frac{1}{2}CV^2 \\quad , \\quad W_L = \\frac{1}{2}LI^2', label: '電容／電感儲能公式（單位：焦耳 J）' },
          { latex: '\\tau_{RC} = R_{TH} C \\quad , \\quad \\tau_{RL} = \\frac{L}{R_{TH}}', label: 'RC 與 RL 時間常數公式' },
        ],
        teacherTip: '算完開路狀態要找開路處電壓 $V_C$ 時，千萬別寫 0V！去追蹤電容的「頭」跟「尾」接在哪顆電阻兩端，那個跨壓就是 $V_C$！',
      },
    ],
    examples: [
      {
        id: '1208b1-ex1',
        title: '統測新題：電感穩態充飽後斷開瞬間求 $V_{9\\Omega}$',
        timestamp: '00:07:38',
        seconds: 458,
        difficulty: '統測必考',
        problem: '電路原接於 $12\\text{V}$ 電源已達穩態，從 $5\\text{mH}$ 電感看進去以老師密爾門算得 $V_{TH} = 9\\text{V}$、$R_{TH} = 1.5\\Omega$。開關在 $t=0$ 斷開電源瞬間，電感與左側 $6\\Omega$ 及右側 $(3\\Omega + 9\\Omega)$ 構成迴路，試求瞬間跨於 $9\\Omega$ 電阻上的電壓 $V_{9\\Omega}(0^+)$（上正下負）。',
        given: ['穩態 $V_{TH}=9\\text{V}, R_{TH}=1.5\\Omega$', '斷開後並聯支路：$6\\Omega$ 與 $(3+9)=12\\Omega$'],
        steps: [
          { hint: '先求開關斷開前穩態電感電流 $i_L(0^-)$（穩態電感短路）', derivation: '$i_L(0^-) = \\frac{9\\text{V}}{1.5\\Omega} = 6\\text{ A}$' },
          { hint: '斷開瞬間 $t=0^+$ 電感電流不突變，維持 $6\\text{A}$ 並依並聯分流流入 $(3+9)=12\\Omega$ 支路', derivation: '$I_{9\\Omega} = 6\\text{A} \\times \\frac{6}{6 + 12} = 6 \\times \\frac{1}{3} = 2\\text{ A}$（由下往上流過 $9\\Omega$）' },
          { hint: '計算 $9\\Omega$ 電壓，特別注意電流流向決定正負極性！', derivation: '電流由下往上流（先碰下端為正、上端為負），故上正下負之 $V_{9\\Omega} = -(2\\text{A} \\times 9\\Omega) = -18\\text{ V}$！' },
        ],
        finalAnswer: '$V_{9\\Omega}(0^+) = -18\\text{ V}$',
        shortcut: '電感斷開瞬間最常考「負號陷阱」：電流會維持原方向繼續繞迴路，先碰到的那端才是正極！',
      },
    ],
    quiz: [
      {
        id: '1208b1-q1',
        question: '一個 $20\\,\\mu\\text{F}$ 的電容器在直流穩態充電至 $20\\text{V}$ 時，其儲存之電能為多少？',
        options: ['$0.4\\text{ mJ}$', '$4\\text{ mJ}$', '$8\\text{ mJ}$', '$400\\text{ mJ}$'],
        answerIndex: 1,
        explanation: '$W_C = \\frac{1}{2}CV^2 = \\frac{1}{2} \\times 20\\mu \\times 20^2 = 10\\mu \\times 400 = 4000\\,\\mu\\text{J} = 4\\text{ mJ}$。',
        relatedConcept: '電容儲能公式',
      },
    ],
  },

  /* =========================================================
     12月8日 統測基電 2（暫態指數式／理想A類／雙MOS串聯／超節點）
     ========================================================= */
  {
    id: '1208-basic-2',
    slug: '00b_1208_basic2',
    date: '2026-12-08',
    displayDate: '12月8日',
    dateNote: '暫態進階＋綜合高難題精解',
    subject: 'basic_elec',
    subjectLabel: '基本電學',
    partLabel: '第 2 堂',
    videoId: 'wZ_GfSzzAo0',
    videoTitle: '12月8 統測基電2',
    durationMinutes: 79,
    isCurrentPriority: false,
    priorityRank: 10,
    chapterTag: 'RC 放電 $1\\tau$ 條件／RL 指數暫態／理想 A 類隱藏條件／雙 MOSFET 串聯',
    oneLineSummary: '集結多道統測與模考高鑑別度題型：RC 放電 $1\\tau$ 降到 $36.8\\%$、開關切換前後 $\\tau=R_{TH}C$、RL 充電指數方程式 $i_L(t)$、理想 A 類放大器隱藏條件 $V_{CEQ}=\\frac{1}{2}V_{CC}$、雙 E-MOSFET 汲極回授串聯解 $I_D$，以及戴維寧秒破超節點複雜網路！',
    prerequisites: ['時間常數 τ', 'BJT 小訊號 r_e / r_π', 'E-MOSFET 電流式'],
    keyTakeaways: [
      '**RC 放電 $1\\tau$ 鐵律**：經過 $1\\tau$ 會放掉 $63.2\\%$、剩下 $36.8\\%$（$e^{-1}\\approx 0.368$）；經過 $5\\tau$ 視為放電完成！',
      '**萬用暫態指數公式**：$y(t) = y(\\infty) - [y(\\infty) - y(0^+)] e^{-t/\\tau}$（充電、放電、電容、電感全部通吃！）。',
      '**理想 A 類放大器隱藏條件**：看到「理想 A 類」，立刻聯想靜態工作點在正中央 **$V_{CEQ} = \\frac{1}{2}V_{CC}$**！',
      '**雙增強型 MOSFET 汲極回授串聯**：抓緊兩句話 — (1) $I_G=0 \\Rightarrow V_{GS}=V_{DS}$；(2) 兩顆串聯故 $I_{D1}=I_{D2}$ 且 $V_{GS1}+V_{GS2}=V_{DD}$！',
    ],
    interactiveToolId: 'thevenin-meter-lab',
    timeline: [
      { time: '00:00:00', seconds: 0, title: '環遊世界法＋老師密爾門快速複習', tag: 'review', summary: '先把跨接電流源移到匯流排、合併成 $3\\text{A}//2\\Omega \\to 6\\text{V}$ 串 $2\\Omega$，再用密爾門一次算出 $V_x$！' },
      { time: '00:13:33', seconds: 813, title: 'RC 放電 $1\\tau$ 條件題（1 秒內降至 40% 以下求 $R$）', tag: 'example', summary: '$1\\tau$ 剩 $36.8\\% < 40\\%$，故需 $\\tau = RC \\le 1\\text{s} \\Rightarrow R \\le \\frac{1}{2000\\mu} = 500\\Omega$！' },
      { time: '00:22:27', seconds: 1347, title: '開關 ON / OFF 兩種狀態的戴維寧時間常數 $\\tau$', tag: 'example', summary: '閉合時 $R_{TH}=(30\\text{k}//60\\text{k})+20\\text{k}=40\\text{k} \\Rightarrow \\tau=0.2\\text{s}$；打開時 $R_{TH}=80\\text{k} \\Rightarrow \\tau=0.4\\text{s}$。' },
      { time: '00:35:32', seconds: 2132, title: '電子學穿插魔王題：理想 A 類放大器（$V_{CEQ}=\\frac{1}{2}V_{CC}$）', tag: 'exam_tip', summary: '$V_{CC}=9\\text{V} \\Rightarrow V_{CEQ}=4.5\\text{V} \\Rightarrow I_C=7.5\\text{mA} \\Rightarrow r_\\pi=1\\text{k}\\Omega \\Rightarrow A_v=-90 \\Rightarrow P_o=1.35\\text{mW}$！' },
      { time: '00:43:23', seconds: 2603, title: '第 48 題：雙增強型 MOSFET 汲極回授串聯求 $I_D$', tag: 'example', summary: '利用 $V_{GS}=V_{DS}$ 與 $I_{D1}=I_{D2}$ 聯立解出 $V_{GS2}=5\\text{V}, V_{GS1}=7\\text{V} \\Rightarrow I_D=72\\text{mA}$！' },
      { time: '00:55:02', seconds: 3302, title: 'RL 充電暫態指數方程式 $i_L(t) = 8(1 - e^{-400t})$', tag: 'formula', summary: '先求戴維寧 $V_{TH}=16\\text{V}, R_{TH}=2\\Omega \\Rightarrow I_\\infty=8\\text{A}$；$\\tau = 2.5\\text{ms} \\Rightarrow 1/\\tau = 400$。' },
      { time: '01:14:19', seconds: 4459, title: '超節點複雜網路 vs 戴維寧秒殺對比', tag: 'exam_tip', summary: '與其硬列 3 個節點聯立方程式，從所求電阻拔掉做戴維寧 $R_{TH}=(3//9)+(9//27)=9\\Omega$，$I=30/(6+9)=2\\text{A}$ 快 5 倍！' },
    ],
    concepts: [
      {
        id: '1208b2-c1',
        title: 'RC／RL 充電放電 $1\\tau$ 與萬用暫態指數式',
        timestamp: '00:13:33',
        seconds: 813,
        intuition: '不管充電還是放電，時間常數 $\\tau$ 就是「完成 63.2% 進度所需的時間」：$5\\tau$ 之後就視為完全穩定（99.3%）。',
        details: [
          '萬用暫態通式：$y(t) = y(\\infty) - [y(\\infty) - y(0^+)] e^{-t/\\tau}$。',
          '若零初始條件充電（$y(0^+)=0$）：簡化為 $y(t) = y(\\infty)(1 - e^{-t/\\tau})$；經過 $1\\tau$ 充到 $63.2\\%$。',
          '若純放電（$y(\\infty)=0$）：簡化為 $y(t) = y(0^+) e^{-t/\\tau}$；經過 $1\\tau$ 降到原本的 $36.8\\%$。',
          '求 $\\tau$ 時的 $R$ 一律是「**開關切換後，從電容或電感兩端看進去的戴維寧電阻 $R_{TH}$**」！',
        ],
        formulas: [
          { latex: 'y(t) = y(\\infty) - \\big[y(\\infty) - y(0^+)\\big]e^{-t/\\tau}', label: '直流暫態萬用指數方程式' },
        ],
      },
      {
        id: '1208b2-c2',
        title: '雙增強型 MOSFET 汲極回授串聯解題 SOP',
        timestamp: '00:43:23',
        seconds: 2603,
        intuition: '兩顆把閘極（G）跟汲極（D）短接在一起的 E-MOSFET 疊羅漢串聯，看起來很嚇人，其實只有兩個國中代數條件就能秒殺！',
        details: [
          '關鍵 1（汲極回授）：因 $I_G = 0$ 且 G 與 D 短接，所以每顆必滿足 **$V_{GS} = V_{DS}$**（必工作在飽和區）。',
          '關鍵 2（串聯 KCL ＆ KVL）：流過上下兩顆的電流相同 **$I_{D1} = I_{D2}$**，且壓降總和 **$V_{GS1} + V_{GS2} = V_{DD}$**。',
          '將 $k_1(V_{GS1}-V_{T1})^2 = k_2(V_{GS2}-V_{T2})^2$ 兩邊直接開根號（變一次方程式！），搭配 $V_{GS1}+V_{GS2}=V_{DD}$ 立刻解出兩組電壓與 $I_D$！',
        ],
        formulas: [
          { latex: 'k_1(V_{GS1}-V_{T1})^2 = k_2(V_{GS2}-V_{T2})^2 \\quad \\& \\quad V_{GS1}+V_{GS2}=V_{DD}', label: '雙 E-MOSFET 串聯聯立核心式' },
        ],
      },
    ],
    examples: [
      {
        id: '1208b2-ex1',
        title: '雙 E-MOSFET 汲極回授串聯求飽和電流 $I_D$',
        timestamp: '00:43:53',
        seconds: 2633,
        difficulty: '進階陷阱',
        problem: '兩顆增強型 MOSFET 採汲極回授（$G$ 接 $D$）上下串聯接於 $V_{DD} = 12\\text{V}$ 與地之間。已知上顆 $k_1 = 2\\text{ mA/V}^2, V_{T1} = 1\\text{V}$；下顆 $k_2 = 8\\text{ mA/V}^2, V_{T2} = 2\\text{V}$。求串聯電流 $I_D$。',
        given: ['$V_{DD}=12\\text{V}$', '$k_1=2, V_{T1}=1\\text{V}$', '$k_2=8, V_{T2}=2\\text{V}$'],
        steps: [
          { hint: '由 $I_{D1} = I_{D2}$ 列式並兩邊同除 2 後直接開根號！', derivation: '$2(V_{GS1}-1)^2 = 8(V_{GS2}-2)^2 \\Rightarrow (V_{GS1}-1)^2 = 4(V_{GS2}-2)^2 \\Rightarrow V_{GS1}-1 = 2(V_{GS2}-2)$' },
          { hint: '搭配 $V_{GS1} + V_{GS2} = 12\\text{V}$（將 $V_{GS1} = 12 - V_{GS2}$ 代入）解一次方程式', derivation: '$(12 - V_{GS2}) - 1 = 2V_{GS2} - 4 \\Rightarrow 15 = 3V_{GS2} \\Rightarrow V_{GS2} = 5\\text{V},\\ V_{GS1} = 7\\text{V}$' },
          { hint: '任代一顆公式算出 $I_D$（另一顆可用來驗算！）', derivation: '$I_D = 8(5 - 2)^2 = 8 \\times 9 = 72\\text{ mA}$（驗算：$2(7-1)^2 = 2\\times 36 = 72\\text{ mA}$，完全吻合！）' },
        ],
        finalAnswer: '$I_D = 72\\text{ mA}$',
        shortcut: '記得兩邊同時開根號，千萬不要傻傻展開成一元二次方程式，開根號 10 秒就解出來！',
      },
    ],
    quiz: [
      {
        id: '1208b2-q1',
        question: '一個已充飽電的 $2000\\,\\mu\\text{F}$ 電容器經由電阻 $R$ 放電，若要求在 $1$ 秒內電壓降至原本的 $40\\%$ 以下，則電阻 $R$ 最大不可超過多少？',
        options: ['$100\\Omega$', '$500\\Omega$', '$1\\text{k}\\Omega$', '$2\\text{k}\\Omega$'],
        answerIndex: 1,
        explanation: '經過 $1\\tau$ 電壓剩 $36.8\\% < 40\\%$，故需 $\\tau = RC \\le 1\\text{s} \\Rightarrow R \\le \\frac{1}{2000\\times 10^{-6}} = 500\\Omega$。',
        relatedConcept: 'RC 放電時間常數',
      },
    ],
  },
];
