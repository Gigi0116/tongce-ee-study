import type { Lesson } from '../types/lesson';

export const LESSONS_1229: Lesson[] = [
  /* =========================================================
     12月29日 統測基電 1（🔥 最新正課：複數、直角式⇄極式、交流相量加減）
     ========================================================= */
  {
    id: '1229-basic-1',
    slug: '09a_1229_basic1',
    date: '2026-12-29',
    displayDate: '12月29日',
    dateNote: '🔥 最新正課：複數與交流相量運算',
    subject: 'basic_elec',
    subjectLabel: '基本電學',
    partLabel: '第 1 堂',
    videoId: 'Nwio2OtRdKA',
    videoTitle: '12月29 統測基電1',
    durationMinutes: 78,
    isCurrentPriority: true,
    priorityRank: 0.5,
    chapterTag: '🔥 最新正課：複數 $j$ ／直角式 ⇄ 極式／3-4-5 神奇三角形／相量加減',
    oneLineSummary: '零數學基礎也能徹底搞懂！把 $j$ 當成「地圖轉彎指令」，只背「3-4-5（37°/53°）」與「1-1-$\\sqrt{2}$（45°）」兩組三角形，4 步驟打通交流瞬間式與相量極式加減乘除！',
    prerequisites: ['加減乘除', '畢氏定理 $3^2+4^2=5^2$'],
    keyTakeaways: [
      '**把 $j$ 當方向指令（不用怕 $\\sqrt{-1}$！）**：沒寫 $j$＝往右（$0^\\circ$）；$+j$＝往上（$+90^\\circ$）；$-j$＝往下（$-90^\\circ$）；$j^2 = -1$。',
      '**直角式 vs 極式分工**：**直角式（$a+jb$）專做加減**（實加實、虛加虛）；**極式（$r\\angle\\theta$）專做乘除**（長度相乘除、角度直接相加減！）。',
      '**統測只考兩組神奇三角形**：`3–4–5`（短邊 3 對 **`37°`**、長邊 4 對 **`53°`**）；`1–1–√2`（兩股相等就是 **`45°`**）！',
      '**交流瞬間式 ↔ 相量極式進出門票**：進相量世界**先除以 $\\sqrt{2}$**（變有效值），算完要寫回瞬間式再**乘回 $\\sqrt{2}$**（變最大值）！',
    ],
    interactiveToolId: 'phasor-rlc',
    timeline: [
      { time: '00:12:55', seconds: 775, title: '複數 $j = \\sqrt{-1}$ 與實部／虛部概念', tag: 'core', summary: '電學用 $j$ 代替數學的 $i$（避免跟電流混淆）；實部往右、$+j$ 往上、$-j$ 往下。' },
      { time: '00:14:02', seconds: 842, title: '直角式（$a+jb$）vs 極式（$r\\angle\\theta$）互換', tag: 'formula', summary: '$3+j4 \\Rightarrow 5\\angle 53^\\circ$；$-2-j2 \\Rightarrow 2\\sqrt{2}\\angle -135^\\circ$。' },
      { time: '00:29:03', seconds: 1743, title: '複數四則運算：加減用直角式、乘除用極式', tag: 'core', summary: '直角式加減超輕鬆；乘除若硬用直角式（共軛有理化）太慢，換成極式「大小乘除、角度加減」秒殺！' },
      { time: '00:52:35', seconds: 3155, title: '課堂必考例題：兩個交流瞬間式 $v_1(t) + v_2(t)$ 相加', tag: 'example', summary: '$100\\sqrt{2}\\sin(377t+37^\\circ) + 100\\sqrt{2}\\sin(377t+53^\\circ) \\Rightarrow 280\\sin(377t+45^\\circ)$！' },
      { time: '01:12:54', seconds: 4374, title: '進階練習：$i_1 - i_2$（$0^\\circ$ 與 $90^\\circ$ 相量相減）', tag: 'example', summary: '$4\\angle 0^\\circ - 3\\angle 90^\\circ = 4 - j3 = 5\\angle -37^\\circ$！' },
    ],
    concepts: [
      {
        id: '1229b1-c1',
        title: '零數學破冰：把複數 $j$ 當成「地圖走步數」＆ 兩大神奇三角形',
        timestamp: '00:14:02',
        seconds: 842,
        intuition: '不要被「複數、虛數」四個字嚇到！直角式 $3+j4$ 只是叫你「往右走 3 步、往上走 4 步」，極式 $5\\angle 53^\\circ$ 只是叫你「仰角 $53^\\circ$ 直接斜飛 5 步」，兩者到達的終點一模一樣！',
        details: [
          '**四個基準方向**：往右 $= 0^\\circ$（實部）；往上 $= +90^\\circ$（$+j$）；往下 $= -90^\\circ$（$-j$）；往左 $= \\pm 180^\\circ$（負實部）。',
          '**神奇三角形 A（3 – 4 – 5）**：直角邊短的 `3` 對 **`37°`**，長的 `4` 對 **`53°`**，斜邊是 `5`！只要看到 $3$ 跟 $4$（或它們的倍數如 $60, 80, 100$），直接秒寫角度！',
          '**神奇三角形 B（1 – 1 – $\\sqrt{2}$）**：只要實部跟虛部數字一樣大（如 $2+j2$ 或 $140+j140$），角度一定是 **`45°`**，斜邊直接乘 $\\sqrt{2}$！',
          '**負象限角度怎麼看（例：$-2-j2$）**：往左 2 步、往下 2 步（第三象限），從 $0^\\circ$ 順時針先轉 $-90^\\circ$ 再多轉 $-45^\\circ$ → 共 **`-135°`**，寫成 $2\\sqrt{2}\\angle -135^\\circ$！',
        ],
        formulas: [
          { latex: 'a + jb = r\\angle\\theta \\quad,\\quad r = \\sqrt{a^2 + b^2}', label: '直角式 ⇄ 極式核心關係' },
          { latex: '3 + j4 = 5\\angle 53^\\circ \\quad|\\quad 4 + j3 = 5\\angle 37^\\circ \\quad|\\quad 1 + j1 = \\sqrt{2}\\angle 45^\\circ', label: '統測 90% 必考三大黃金組合（直接背下來！）' },
        ],
        teacherTip: '判斷 $37^\\circ$ 還是 $53^\\circ$ 只要問自己一句話：「往上的高度（虛部）是長邊 4 還是短邊 3？」高是長邊 4 就對大角 $53^\\circ$，高是短邊 3 就對小角 $37^\\circ$！',
        checkQuestion: {
          question: '請問直角式 $4 - j3$ 換算成極式應該是多少？',
          options: ['$5\\angle 53^\\circ$', '$5\\angle -53^\\circ$', '$5\\angle -37^\\circ$', '$5\\angle 37^\\circ$'],
          answerIndex: 2,
          explanation: '往右 4、往下 3（負角），高度是短邊 3 對小角 $37^\\circ$，斜邊為 5，故為 $5\\angle -37^\\circ$！',
        },
      },
      {
        id: '1229b1-c2',
        title: '四則運算鐵律 ＆ 交流瞬間式 ↔ 相量 4 步通關',
        timestamp: '00:29:03',
        seconds: 1743,
        intuition: '記住黃金分工：**「加減用直角、乘除用極式」**！極式乘除超爽：前面長度直接乘（或除），後面角度直接加（或減）！',
        details: [
          '**加減（用直角式）**：$(3+j4) + (2+j2) = (3+2) + j(4+2) = 5+j6$（減法記得分配律變號！）。',
          '**乘除（用極式）**：$(5\\angle 53^\\circ) \\times (2\\sqrt{2}\\angle 45^\\circ) = 10\\sqrt{2}\\angle (53^\\circ+45^\\circ) = 10\\sqrt{2}\\angle 98^\\circ$；相除則是「長度相除、分子角減分母角」！',
          '**交流瞬間式相加 4 步驟**：① 瞬間式除以 $\\sqrt{2}$ 變有效值極式 → ② 拆成直角式 → ③ 實部虛部分別相加 → ④ 合回極式，**最後記得乘回 $\\sqrt{2}$ 變回瞬間式**！',
        ],
        formulas: [
          { latex: '(r_1\\angle\\theta_1) \\times (r_2\\angle\\theta_2) = (r_1 r_2)\\angle(\\theta_1 + \\theta_2) \\quad,\\quad \\frac{r_1\\angle\\theta_1}{r_2\\angle\\theta_2} = \\frac{r_1}{r_2}\\angle(\\theta_1 - \\theta_2)', label: '極式乘除秒殺公式' },
        ],
        teacherTip: '老師現場故意寫錯考大家：算完極式 $140\\sqrt{2}\\angle 45^\\circ$ 後，如果題目問的是瞬間式 $v_1(t)+v_2(t)$，**一定要乘回 $\\sqrt{2}$**（$140\\sqrt{2}\\times\\sqrt{2} = 280$），答案是 $280\\sin(377t+45^\\circ)$！',
      },
    ],
    examples: [
      {
        id: '1229b1-ex1',
        title: '課堂必考例題：兩個交流正弦波瞬間式相加 $v_1(t) + v_2(t)$',
        timestamp: '00:54:26',
        seconds: 3266,
        difficulty: '統測必考',
        problem: '已知 $v_1(t) = 100\\sqrt{2}\\sin(377t + 37^\\circ)\\text{ V}$、$v_2(t) = 100\\sqrt{2}\\sin(377t + 53^\\circ)\\text{ V}$，試求總電壓瞬間式 $v_1(t) + v_2(t)$。',
        given: ['$v_1(t) = 100\\sqrt{2}\\sin(377t + 37^\\circ)$', '$v_2(t) = 100\\sqrt{2}\\sin(377t + 53^\\circ)$'],
        steps: [
          { hint: '步驟 1：除以 $\\sqrt{2}$ 轉成相量有效值極式', derivation: '$\\bar{V}_1 = 100\\angle 37^\\circ$，$\\bar{V}_2 = 100\\angle 53^\\circ$' },
          { hint: '步驟 2：套 3-4-5 三角形（斜邊 $100$ 是 $5$ 的 $20$ 倍）拆成直角式', derivation: '$\\bar{V}_1 = 80 + j60$；$\\bar{V}_2 = 60 + j80$' },
          { hint: '步驟 3：實部加實部、虛部加虛部，再套 1-1-$\\sqrt{2}$ 合回極式', derivation: '$\\bar{V}_1 + \\bar{V}_2 = 140 + j140 = 140\\sqrt{2}\\angle 45^\\circ\\text{ V}$' },
          { hint: '步驟 4：乘回 $\\sqrt{2}$ 轉回瞬間式（別忘記寫 $\\sin 377t$！）', derivation: '$V_m = 140\\sqrt{2} \\times \\sqrt{2} = 280\\text{ V} \\Rightarrow v_1(t)+v_2(t) = 280\\sin(377t + 45^\\circ)\\text{ V}$' },
        ],
        finalAnswer: '$v_1(t) + v_2(t) = 280\\sin(377t + 45^\\circ)\\text{ V}$',
        shortcut: '老師補充偷吃步：如果題目只求瞬間式（中間沒問有效值），也可以直接用最大值 $100\\sqrt{2}$ 去算，但一定要記清楚自己用的是最大值還是有效值，不要混用！',
      },
    ],
    quiz: [
      {
        id: '1229b1-q1',
        question: '已知 $i_1(t) = 4\\sin(\\omega t)\\text{ A}$、$i_2(t) = 3\\sin(\\omega t + 90^\\circ)\\text{ A}$，則 $i_1(t) - i_2(t)$ 等於？',
        options: ['$5\\sin(\\omega t + 37^\\circ)\\text{ A}$', '$5\\sin(\\omega t - 37^\\circ)\\text{ A}$', '$5\\sin(\\omega t - 53^\\circ)\\text{ A}$', '$7\\sin(\\omega t - 90^\\circ)\\text{ A}$'],
        answerIndex: 1,
        explanation: '$4\\angle 0^\\circ - 3\\angle 90^\\circ = 4 - j3 = 5\\angle -37^\\circ$，故為 $5\\sin(\\omega t - 37^\\circ)\\text{ A}$。',
        relatedConcept: '相量減法與 3-4-5 三角形',
      },
    ],
  },

  /* =========================================================
     12月29日 統測基電 2（🔥 最新正課：RLC 交流阻抗、拔河決定超前／落後）
     ========================================================= */
  {
    id: '1229-basic-2',
    slug: '09b_1229_basic2',
    date: '2026-12-29',
    displayDate: '12月29日',
    dateNote: '🔥 最新正課：RLC 交流阻抗與相位超前落後',
    subject: 'basic_elec',
    subjectLabel: '基本電學',
    partLabel: '第 2 堂',
    videoId: 'ztyPcHSzRjw',
    videoTitle: '12月29 統測基電2',
    durationMinutes: 77,
    isCurrentPriority: true,
    priorityRank: 0.6,
    chapterTag: '🔥 最新正課：R/L/C 交流阻抗（$+jX_L$ vs $-jX_C$）＆ RLC 串聯拔河超前落後',
    oneLineSummary: '一次打通交流電路靈魂！搞懂 $X_L=+j2\\pi f L$（往上拉）、$X_C=-j\\frac{1}{2\\pi f C}$（往下拉）、誰贏決定「落後電路（電感性）」還是「超前電路（電容性）」，以及老師特別警告的頻率倍增暗黑陷阱！',
    prerequisites: ['極式相除（角度相減）', '直角式加減'],
    keyTakeaways: [
      '**三大元件交流阻抗必背**：電阻 **$R\\angle 0^\\circ$**（不隨頻率變）；電感抗 **$+jX_L = +j 2\\pi f L$**（$+90^\\circ$，與 $f$ 成正比）；電容抗 **$-jX_C = -j\\frac{1}{2\\pi f C}$**（$-90^\\circ$，與 $f$ 成反比）。',
      '**超前／落後鐵律（現代課本統一以 $V$ 當基準！）**：**電感性（$X_L > X_C$）＝ 落後電路（$I$ 落後 $V$）**；**電容性（$X_C > X_L$）＝ 超前電路（$I$ 超前 $V$）**！',
      '**為什麼 $Z$ 往上（$+\\theta$）電流反而落後（$-\\theta$）？** 因為歐姆定律 $\\bar{I} = \\frac{V\\angle 0^\\circ}{Z\\angle +\\theta} = \\frac{V}{Z}\\angle (0^\\circ - \\theta) = \\frac{V}{Z}\\angle -\\theta$！極式相除角度要相減！',
      '**老師警告暗黑陷阱**：只給等效阻抗 $Z = 3 + j4$（未知內部結構）時，頻率變 2 倍**絕不能**直接把 $j4$ 乘 2 變 $j8$，因為 $j4$ 可能是 $X_L$ 跟 $X_C$ 抵消後的淨值！',
    ],
    interactiveToolId: 'phasor-rlc',
    timeline: [
      { time: '00:12:33', seconds: 753, title: 'R、L、C 三元件在交流下的阻抗與相位角度', tag: 'core', summary: '純電阻 $0^\\circ$ 同相；電感 $+jX_L$（$+90^\\circ$）讓 $I$ 落後 $V$；電容 $-jX_C$（$-90^\\circ$）讓 $I$ 超前 $V$。' },
      { time: '00:26:50', seconds: 1610, title: '頻率變化特性（$f=0$ 直流 vs 高頻）與暗黑陷阱', tag: 'exam_tip', summary: '只有「確定是單純 R 串 L」才能頻率加倍直接 $X_L \\times 2$；複合網路等效 $Z=3+j4$ 不行！' },
      { time: '00:44:42', seconds: 2682, title: 'RC 串聯（超前電路）與 RL 串聯（落後電路）完整推導', tag: 'formula', summary: '先求總阻抗 $\\bar{Z}$，再算 $\\bar{I} = \\bar{V}/\\bar{Z}$，各元件電壓 $\\bar{V}_R = \\bar{I}R$、$\\bar{V}_C = \\bar{I}(-jX_C)$。' },
      { time: '01:09:06', seconds: 4146, title: 'RLC 串聯拔河相量圖（$X_L > X_C$、$X_C > X_L$、$X_L = X_C$）', tag: 'core', summary: '往上 $+jX_L$ 與往下 $-jX_C$ 互相抵消，誰長就聽誰的；等長抵消時 $Z=R$ 完全同相！' },
    ],
    concepts: [
      {
        id: '1229b2-c1',
        title: 'R、L、C 交流阻抗公式 ＆ 頻率變化的暗黑陷阱',
        timestamp: '00:15:46',
        seconds: 946,
        intuition: '直流時電容看成開路、電感看成短路，其實就是把 $f = 0\\text{Hz}$ 代進交流公式算出來的特例（$X_L=0, X_C=\\infty$）！現在只是把頻率 $f$ 打開而已！',
        details: [
          '**電阻 $R$**：阻抗就是 $R$（$0^\\circ$），頻率變 100 倍它還是 $R$。',
          '**電感抗 $X_L$**：$X_L = 2\\pi f L = \\omega L$，相量寫成 **`+jXL`**（$+90^\\circ$）；頻率越高，阻礙越大（高頻阻流）。',
          '**電容抗 $X_C$**：$X_C = \\frac{1}{2\\pi f C} = \\frac{1}{\\omega C}$，相量寫成 **`-jXC`**（$-90^\\circ$）；頻率越高，阻礙越小（高頻旁路短路）。',
          '**暗黑陷阱（00:28:43）**：若題目明確寫「電阻 $3\\Omega$ 串聯電感抗 $4\\Omega$」，$f$ 從 $60\\text{Hz} \\to 120\\text{Hz}$ 時 $Z\'$ 確實變 $3+j8$；但若只說「某未知網路的等效 $Z=3+j4$」，裡面可能同時藏著 $X_L$ 和 $X_C$（例如 $10 - 6 = 4$），頻率加倍會變 $20 - 3 = 17$，絕不能直接乘 2！',
        ],
        formulas: [
          { latex: 'X_L = 2\\pi f L \\;\\;(+jX_L) \\quad , \\quad X_C = \\frac{1}{2\\pi f C} \\;\\;(-jX_C)', label: '感抗與容抗公式（必背正負 j！）' },
        ],
        teacherTip: '記號口訣：「電感 L 的筆畫往上豎 → `+j`（$+90^\\circ$）；電容 C 往下彎 → `-j`（$-90^\\circ$）」！',
      },
      {
        id: '1229b2-c2',
        title: 'RLC 串聯拔河：一秒判斷「落後電路」vs「超前電路」',
        timestamp: '01:09:06',
        seconds: 4146,
        intuition: '把 $+jX_L$ 想成往天上拉的氣球，$-jX_C$ 想成往地下墜的鉛球，兩個人先拔河抵消，剩下的淨值再去跟往右的 $R$ 合成斜邊 $Z$！',
        details: [
          '**情況 1：$X_L > X_C$（電感贏了）** → 淨阻抗 $Z = R + j(X_L - X_C)$ 角度是**正角 $+\\theta$** → 算電流 $\\bar{I} = \\frac{V\\angle 0^\\circ}{Z\\angle +\\theta} = \\frac{V}{Z}\\angle -\\theta$ → **電流 $I$ 落後電壓 $V$** → 稱為 **落後電路（電感性）**！',
          '**情況 2：$X_C > X_L$（電容贏了）** → 淨阻抗 $Z = R - j(X_C - X_L)$ 角度是**負角 $-\\theta$** → 算電流 $\\bar{I} = \\frac{V\\angle 0^\\circ}{Z\\angle -\\theta} = \\frac{V}{Z}\\angle +\\theta$ → **電流 $I$ 超前電壓 $V$** → 稱為 **超前電路（電容性）**！',
          '**情況 3：$X_L = X_C$（平手抵消）** → 虛部變 $0$，$Z = R$（$0^\\circ$），電流與電壓完全**同相**（這就是後面會教的串聯諧振！）。',
        ],
        formulas: [
          { latex: '\\bar{Z} = R + j(X_L - X_C) \\quad,\\quad |Z| = \\sqrt{R^2 + (X_L - X_C)^2}', label: 'RLC 串聯總阻抗公式' },
        ],
        checkQuestion: {
          question: '一個 RLC 串聯電路中，已知 $R = 3\\Omega$、$X_L = 2\\Omega$、$X_C = 6\\Omega$，請問總阻抗大小與電路性質為何？',
          options: [
            '$5\\Omega$，電感性落後電路',
            '$5\\Omega$，電容性超前電路',
            '$11\\Omega$，電容性超前電路',
            '$5\\Omega$，純電阻同相電路',
          ],
          answerIndex: 1,
          explanation: '$\\bar{Z} = 3 + j(2 - 6) = 3 - j4 = 5\\angle -53^\\circ\\Omega$；電容贏了（$-j$），故為電容性**超前電路**（$I$ 超前 $V$ $53^\\circ$）！',
        },
      },
    ],
    examples: [
      {
        id: '1229b2-ex1',
        title: 'RLC 串聯求總阻抗 $\\bar{Z}$、電流 $\\bar{I}$ 與超前落後判斷',
        timestamp: '01:10:39',
        seconds: 4239,
        difficulty: '統測必考',
        problem: '一 RLC 串聯電路接於電源 $\\bar{V} = 100\\angle 0^\\circ\\text{ V}$，已知 $R = 4\\Omega$、$X_L = 5\\Omega$、$X_C = 2\\Omega$，試求總阻抗 $\\bar{Z}$、總電流 $\\bar{I}$ 及電壓電流相位關係。',
        given: ['$\\bar{V} = 100\\angle 0^\\circ\\text{ V}$', '$R = 4\\Omega$', '$X_L = 5\\Omega$', '$X_C = 2\\Omega$'],
        steps: [
          { hint: '先讓 $+jX_L$ 與 $-jX_C$ 拔河相減，求出總阻抗直角式', derivation: '$\\bar{Z} = 4 + j(5 - 2) = 4 + j3\\,\\Omega$' },
          { hint: '套 3-4-5 三角形換成極式（準備做除法！）', derivation: '高是短邊 $3$ 對小角 $37^\\circ$ ⇒ $\\bar{Z} = 5\\angle 37^\\circ\\,\\Omega$' },
          { hint: '套歐姆定律 $\\bar{I} = \\bar{V}/\\bar{Z}$（大小相除、角度相減！）', derivation: '$\\bar{I} = \\frac{100\\angle 0^\\circ}{5\\angle 37^\\circ} = 20\\angle (0^\\circ - 37^\\circ) = 20\\angle -37^\\circ\\text{ A}$' },
        ],
        finalAnswer: '$\\bar{Z} = 5\\angle 37^\\circ\\,\\Omega$、$\\bar{I} = 20\\angle -37^\\circ\\text{ A}$（電感性落後電路，$I$ 落後 $V$ $37^\\circ$）',
        shortcut: '在網站的「🧭 相量地圖 ＆ RLC 拔河互動模擬器」裡，直接把滑桿調成 $R=4, X_L=5, X_C=2$ 就能親眼看到向量圖與超前落後！',
      },
    ],
    quiz: [
      {
        id: '1229b2-q1',
        question: '在現代統測課本標準定義下（以電壓 $V$ 為基準），下列何者稱為「落後電路」？',
        options: ['純電容電路', 'RC 串聯電路', 'RL 串聯電路（電感性，電流 $I$ 落後電壓 $V$）', '純電阻電路'],
        answerIndex: 2,
        explanation: '統測現代課本統一以 $V$ 當基準：電感性電路使電流 $I$ 落後於 $V$，稱為落後電路；電容性使 $I$ 超前 $V$，稱為超前電路。',
        relatedConcept: '超前與落後電路定義',
      },
    ],
  },
];
