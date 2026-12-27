/**
 * @file src/data/gaokaoFinale/2026-qg1-math-18.ts
 * @description 2026 年全国一卷数学第 18 题（17 分，椭圆中心对称、面积比与正切最小值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_18: FinaleProblem = {
  id: "2026-qg1-math-18",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 18,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "椭圆焦弦面积比、中心对称斜率乘积与夹角正切最值",
  topic: "conic-section",
  topicLabel: "解析几何 · 椭圆与夹角最值",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 13–14 页",
  stem: [
    "已知椭圆 $C:\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\,(a>b>0)$ 的左焦点为 $F(-1,0)$，离心率为 $\\frac{1}{2}$。",
    "(1) 求 $C$ 的方程；",
    "(2) 设 $O$ 为坐标原点，过 $F$ 且斜率大于 $0$ 的动直线 $l$ 与 $C$ 交于 $P,Q$ 两点，其中 $Q$ 在第三象限，直线 $PO$ 与 $C$ 的另一个交点为 $R$。",
    "(i) 若 $\\triangle PQR$ 的面积是 $\\triangle PFO$ 的面积的 $3$ 倍，求 $l$ 的方程；",
    "(ii) 求 $\\tan\\angle PQR$ 的最小值。",
  ].join("\n"),
  officialAnswer: [
    "(1) 椭圆 $C$ 的方程为 $\\frac{x^2}{4}+\\frac{y^2}{3}=1$；",
    "(2)(i) 直线 $l$ 的方程为 $y=\\frac{\\sqrt{5}}{2}(x+1)$；",
    "(2)(ii) $\\tan\\angle PQR$ 的最小值为 $4\\sqrt{3}$（当 $k=\\frac{\\sqrt{3}}{2}$ 时取到）。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 14 页 1 处排版笔误：第 (2)(i) 问面积比式分母误印为 $S_{\\triangle PFQ}$（实为 $S_{\\triangle PFO}$）；同时补充验证了 $\\angle PQR$ 恒为锐角（$1+k\\cdot k_{QR}=\\frac{1}{4}>0$ 且 $x_P>x_Q,\\,x_R>x_Q$），确保去掉绝对值号严密无误。已与《参考答案及评分建议》双源交叉复核，原勘误 $S_{\\triangle PFO}$、直线方程 $\\sqrt{5}x-2y+\\sqrt{5}=0$、最小值 $4\\sqrt{3}$ 及采分点（3 分 + 7 分 + 7 分）完全吻合。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "椭圆标准方程与焦弦韦达定理",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "由 $c=1,e=\\frac{1}{2}$ 得 $a=2,b=\\sqrt{3}$，设 $l:y=k(x+1)\\,(k>0)$ 联立得 $(3+4k^2)x^2+8k^2x+4k^2-12=0$。",
          relatedRoute: "/conic-line",
          relatedRouteLabel: "打开直线与圆锥曲线实验室",
        },
        {
          name: "中心对称性质转化三角形面积比",
          textbookModule: "选择性必修第一册 · 第三章 椭圆的对称性",
          coreIdea:
            "$R$ 与 $P$ 关于原点 $O$ 对称，即 $O$ 是线段 $PR$ 的中点，因此点 $R$ 到直线 $l$ 的距离恰好是点 $O$ 到直线 $l$ 距离的 $2$ 倍。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开椭圆性质实验室",
        },
        {
          name: "到角正切公式与基本不等式求最值",
          textbookModule: "必修第一册 · 第二章 基本不等式",
          coreIdea:
            "算出 $k_{QR}=-\\frac{3}{4k}$ 后，代入夹角正切式得到 $4k+\\frac{3}{k}$，在 $k>0$ 时一步使用基本不等式取等。",
          relatedRoute: "/inequality-basic",
          relatedRouteLabel: "打开基本不等式实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（中点对称 → 高的倍数）：因为 $O$ 为 $PR$ 中点且 $P$ 在直线 $l$ 上，所以 $d(R,l)=2d(O,l)$，面积比直接化成底边比 $|PQ|:|PF|=3:2$。",
        "接口 2（对称点坐标 → 斜率积定值）：将 $R(-x_P,-y_P)$ 代入 $k_{QR}=\\frac{y_P+y_Q}{x_P+x_Q}$，分子化为 $k(x_P+x_Q)+2k$，代入韦达定理 $x_P+x_Q=\\frac{-8k^2}{3+4k^2}$ 后竟奇迹般约出 $k\\cdot k_{QR}=-\\frac{3}{4}=-\\frac{b^2}{a^2}$！",
        "接口 3（正斜率 + 定积 → 基本不等式）：两直线斜率乘积为 $-\\frac{3}{4}$ 保证了分母 $1+k\\cdot k_{QR}=\\frac{1}{4}$ 是正常数，于是 $\\tan\\angle PQR=4k+\\frac{3}{k}$。",
      ],
      disguises: [
        "隐含定值：题目没有直接提示“第三定义”（斜率积等于 $-\\frac{b^2}{a^2}$），而是借用 $R$ 关于原点对称构造 $k_{QP}\\cdot k_{QR}=-\\frac{3}{4}$，需要自己把 $x_P+x_Q$ 整体代入才能看到消去二次项。",
        "锐角验证陷阱：直接使用 $\\tan\\angle PQR=\\left|\\frac{k-k_{QR}}{1+k\\cdot k_{QR}}\\right|$ 时，必须说明 $k>0,\\,k_{QR}<0$ 且 $1+k\\cdot k_{QR}=\\frac{1}{4}>0$，否则无法排除钝角情况。",
      ],
    },
    conditionTable: [
      {
        signal: "左焦点 $F(-1,0)$，离心率 $e=\\frac{1}{2}$",
        triggeredModel: "椭圆基本量关系 $a^2=b^2+c^2$",
        hiddenTrap: "焦点在 $x$ 轴上，$c=1$ 而不是 $-1$。",
        firstAction: "算出 $a=2,\\,b^2=a^2-c^2=3$，写出 $\\frac{x^2}{4}+\\frac{y^2}{3}=1$。",
      },
      {
        signal: "$R$ 是直线 $PO$ 与 $C$ 的另一交点，$S_{\\triangle PQR}=3S_{\\triangle PFO}$",
        triggeredModel: "原点对称中点 + 等高三角形面积比",
        hiddenTrap: "别分别算两个三角形的底和高；先看它们都在直线 $l$ 上找底边，$O$ 是 $PR$ 中点给出高之比为 $2:1$。",
        firstAction: "写出 $\\frac{S_{\\triangle PQR}}{S_{\\triangle PFO}}=\\frac{2|PQ|}{|PF|}=3$，转化成 $|PF|=2|FQ|$。",
      },
      {
        signal: "$Q$ 在第三象限，$l$ 过 $F(-1,0)$ 且 $k>0$",
        triggeredModel: "同一直线线段比转横坐标差",
        hiddenTrap: "因为 $Q$ 在 $F$ 左侧、$P$ 在 $F$ 右侧，有 $x_Q<-1<x_P$，绝对值符号不能弄反。",
        firstAction: "把 $|PF|=2|FQ|$ 写成 $x_P-(-1)=2(-1-x_Q)$，即 $x_P+2x_Q=-3$。",
      },
      {
        signal: "求 $\\tan\\angle PQR$ 的最小值",
        triggeredModel: "两直线夹角正切公式 + 基本不等式",
        hiddenTrap: "先求 $k_{QR}$ 并验算 $\\angle PQR$ 为锐角，同时检查取等条件 $k=\\frac{\\sqrt{3}}{2}>0$ 是否可行。",
        firstAction: "利用 $R(-x_P,-y_P)$ 写出 $k_{QR}=\\frac{y_P+y_Q}{x_P+x_Q}$，代入 $y=k(x+1)$ 与韦达和 $x_P+x_Q$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：由焦点与离心率求椭圆方程",
        scorePoint: "3 分（评分建议）",
        derivation:
          "由题意知椭圆焦点在 $x$ 轴上，且 $c=1$，$e=\\frac{c}{a}=\\frac{1}{2}$，所以 $a=2$，$b^2=a^2-c^2=4-1=3$。因此椭圆 $C$ 的方程为 $\\frac{x^2}{4}+\\frac{y^2}{3}=1$。",
      },
      {
        id: "step-2",
        title: "第 (2)(i) 问：用中心对称将面积比化为横坐标方程",
        scorePoint: "7 分（评分建议：联立对称 2 + 面积比 2 + 求方程 3）",
        derivation:
          "设直线 $l$ 的方程为 $y=k(x+1)\\,(k>0)$，交点 $P(x_P,y_P),\\,Q(x_Q,y_Q)$。联立 $\\frac{x^2}{4}+\\frac{y^2}{3}=1$ 得 $(3+4k^2)x^2+8k^2x+4k^2-12=0$。由韦达定理得\n$x_P+x_Q=\\frac{-8k^2}{3+4k^2},\\qquad x_Px_Q=\\frac{4k^2-12}{3+4k^2}.$\n因为 $R$ 与 $P$ 关于原点 $O$ 对称，点 $O$ 是 $PR$ 中点，故点 $R$ 到直线 $l$ 的距离是点 $O$ 到 $l$ 距离的 $2$ 倍。因此\n$\\frac{S_{\\triangle PQR}}{S_{\\triangle PFO}}=\\frac{\\frac{1}{2}|PQ|\\cdot 2d(O,l)}{\\frac{1}{2}|PF|\\cdot d(O,l)}=\\frac{2|PQ|}{|PF|}=3\\implies\\frac{|PQ|}{|PF|}=\\frac{3}{2}\\implies |PF|=2|FQ|.$\n由 $Q$ 在第三象限（$x_Q<-1<x_P$）得 $x_P+1=2(-1-x_Q)$，即 $x_P=-2x_Q-3$。代入 $x_P+x_Q=\\frac{-8k^2}{3+4k^2}$ 得\n$-x_Q-3=\\frac{-8k^2}{3+4k^2}\\implies x_Q=\\frac{-9-4k^2}{3+4k^2},\\qquad x_P=-2x_Q-3=\\frac{9-4k^2}{3+4k^2}.$\n再代入 $x_Px_Q=\\frac{4k^2-12}{3+4k^2}$ 得 $\\frac{16k^4-81}{(3+4k^2)^2}=\\frac{4k^2-12}{3+4k^2}$，去分母整理为 $36k^2=45$。因 $k>0$，故 $k=\\frac{\\sqrt{5}}{2}$，直线 $l$ 的方程为 $y=\\frac{\\sqrt{5}}{2}(x+1)$。",
        extensionNote:
          "横截式速解（免求根公式、计算量更小）：设 $l:x=my-1\\,(m>0)$ 联立椭圆得 $(3m^2+4)y^2-6my-9=0$。由 $S_{\\triangle PQR}=3S_{\\triangle PFO}$ 得 $y_P=-2y_Q$，代入韦达定理 $y_P+y_Q=\\frac{6m}{3m^2+4}$ 与 $y_Py_Q=\\frac{-9}{3m^2+4}$ 得 $y_Q=-\\frac{6m}{3m^2+4}$ 且 $y_Q^2=\\frac{9}{2(3m^2+4)}$，消元两行解得 $m=\\frac{2\\sqrt{5}}{5}$，即 $k=\\frac{\\sqrt{5}}{2}$。",
      },
      {
        id: "step-3",
        title: "第 (2)(ii) 问前段：整体代入韦达定理锁定 $k_{QR}$",
        scorePoint: "3 分（评分建议：求斜率关系）",
        isDecisiveMove: true,
        motivation:
          "千万别把 $x_P,x_Q$ 的根式直接代入 $k_{QR}$！观察到 $R(-x_P,-y_P)$ 让 $k_{QR}=\\frac{y_P+y_Q}{x_P+x_Q}$ 恰好只含有**和** $x_P+x_Q$，代入韦达定理瞬间消掉复杂根式，露出椭圆斜率积定值 $-\\frac{3}{4}$。",
        derivation:
          "因为 $R(-x_P,-y_P)$，且 $y_P=k(x_P+1),\\,y_Q=k(x_Q+1)$，所以\n$k_{QR}=\\frac{y_R-y_Q}{x_R-x_Q}=\\frac{-y_P-y_Q}{-x_P-x_Q}=\\frac{y_P+y_Q}{x_P+x_Q}=\\frac{k(x_P+x_Q)+2k}{x_P+x_Q}=k+\\frac{2k}{x_P+x_Q}.$\n由韦达定理知 $x_P+x_Q=\\frac{-8k^2}{3+4k^2}$，代入上式得\n$k_{QR}=k+\\frac{2k(3+4k^2)}{-8k^2}=k-\\frac{3+4k^2}{4k}=-\\frac{3}{4k}.$\n（注：$k_{QP}\\cdot k_{QR}=-\\frac{3}{4}$。）",
        extensionNote:
          "点差法免联立两行直出：将 $P,Q$ 代入椭圆方程作差得 $y_Q^2-y_P^2=-\\frac{3}{4}(x_Q^2-x_P^2)$，故 $k_{PQ}\\cdot k_{QR}=\\frac{y_Q-y_P}{x_Q-x_P}\\cdot\\frac{y_Q+y_P}{x_Q+x_P}=\\frac{y_Q^2-y_P^2}{x_Q^2-x_P^2}=-\\frac{3}{4}$，即 $k_{QR}=-\\frac{3}{4k}$（解析几何中常称为“椭圆第三定义”斜率积定值）。",
      },
      {
        id: "step-4",
        title: "第 (2)(ii) 问后段：验证锐角并用基本不等式求最小值",
        scorePoint: "4 分（评分建议：正切公式 2 + 最值 2）",
        derivation:
          "因为 $k>0$ 且 $k_{QR}=-\\frac{3}{4k}<0$，同时 $1+k\\cdot k_{QR}=1-\\frac{3}{4}=\\frac{1}{4}>0$，所以向量 $\\overrightarrow{QP}$ 与 $\\overrightarrow{QR}$ 的数量积满足\n$\\overrightarrow{QP}\\cdot\\overrightarrow{QR}=(x_P-x_Q)(x_R-x_Q)(1+k\\cdot k_{QR})>0$\n（因 $x_Q<x_P$ 且 $x_R-x_Q=-x_P-x_Q=\\frac{8k^2}{3+4k^2}>0$）。故 $\\angle PQR$ 恒为锐角。\n从而由两直线夹角正切公式及基本不等式得：\n$\\tan\\angle PQR=\\frac{k-k_{QR}}{1+k\\cdot k_{QR}}=\\frac{k+\\frac{3}{4k}}{\\frac{1}{4}}=4k+\\frac{3}{k}\\ge 2\\sqrt{4k\\cdot\\frac{3}{k}}=4\\sqrt{3}.$\n当且仅当 $4k=\\frac{3}{k}$，即 $k=\\frac{\\sqrt{3}}{2}>0$ 时取等号。因此 $\\tan\\angle PQR$ 的最小值为 $4\\sqrt{3}$。",
        extensionNote:
          "几何外角视角：设直线 $QR$ 交 $x$ 轴于点 $B$，利用外角 $\\angle PQR=\\angle FBQ+\\angle BFQ$ 与两角和正切公式 $\\tan(\\angle FBQ+\\angle BFQ)=\\frac{\\frac{3}{4k}+k}{1-\\frac{3}{4}}=4k+\\frac{3}{k}$，可直接得出正切表达式并避开绝对值符号。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "看第 (2)(i) 问的面积比：$\\triangle PQR$ 和 $\\triangle PFO$ 都把底边放在直线 $l$ 上，而 $O$ 是线段 $PR$ 的中点，那么它们的高之比是多少？",
      },
      {
        level: 2,
        stage: "转化坐标",
        prompt:
          "拿到 $|PF|=2|FQ|$ 后，利用三点共线且 $Q$ 在 $F$ 左侧、$P$ 在 $F$ 右侧，写成横坐标方程 $x_P+2x_Q=-3$。联立方程后不要忘了 $x_P+x_Q$ 已经知道了！",
      },
      {
        level: 3,
        stage: "核心突破",
        prompt:
          "算 $k_{QR}$ 时把 $R(-x_P,-y_P)$ 代进去，你会发现分母正好是 $x_P+x_Q$！整体代入韦达定理，看看 $k_{QR}$ 和 $k$ 有什么惊人的简单关系？",
      },
      {
        level: 4,
        stage: "防坑收尾",
        prompt:
          "用正切公式算出 $4k+\\frac{3}{k}$ 后，别忘了一句话：为什么 $\\angle PQR$ 一定是锐角（保证正切值大于 $0$）？检查 $1+k\\cdot k_{QR}$ 和横坐标差的符号！",
      },
    ],
    microVariant: {
      title: "将椭圆改为双曲线（改变斜率积符号）",
      statement:
        "如果将椭圆改为离心率相同的双曲线（如 $\\frac{x^2}{4}-\\frac{y^2}{3}=1$），其余构造类似。",
      oralRequirement:
        "只需口述：直线 $QP$ 与 $QR$ 的斜率积 $k\\cdot k_{QR}$ 会变成正值还是负值？夹角正切公式的分母还能保证恒正吗？",
      referenceApproach:
        "双曲线下 $k\\cdot k_{QR}=+\\frac{b^2}{a^2}=+\\frac{3}{4}>0$，分母 $1+k\\cdot k_{QR}=\\frac{7}{4}$ 仍为正常数，但分子变为 $\\left|k-\\frac{3}{4k}\\right|$，当 $k=\\frac{\\sqrt{3}}{2}$ 时分子可取到 $0$（退化共线）。",
    },
  },
  coachScript: {
    openingMessage:
      "假定你已由第 (1) 问求出了椭圆 $C$ 的标准方程。我们直接抓第 (2) 问的灵魂：因为 $R$ 和 $P$ 关于原点 $O$ 对称，点 $R$ 到直线 $l$ 的距离是点 $O$ 到 $l$ 距离的几倍？据此可以把面积比转化成哪条线段比例？",
    checkpoints: [
      {
        id: "q18-26a-cp-1",
        title: "对称性转化面积比",
        prompt:
          "由 $O$ 是 $PR$ 中点且 $S_{\\triangle PQR}=3S_{\\triangle PFO}$，你能得出 $|PF|$ 与 $|FQ|$ 的倍数关系吗？",
        expectedKeywords: ["2倍", "2|FQ|", "|PF|=2|FQ|", "3/2", "x_P+2x_Q"],
        successFeedback: "对头！高是 $2$ 倍，所以 $\\frac{2|PQ|}{|PF|}=3$，即 $|PF|=2|FQ|$，横坐标就是 $x_P+2x_Q=-3$。",
        diagnostics: {
          missed_condition:
            "看清三角形的顶点：两个三角形的底边 $PQ$ 和 $PF$ 都在直线 $l$ 上，所以只需比较 $R$ 和 $O$ 到直线 $l$ 的距离。",
          wrong_model:
            "不需要用点到直线距离公式算高，利用中点对称性直接得高之比是 $2:1$。",
          tool_conversion_stuck:
            "由 $\\frac{2|PQ|}{|PF|}=3$ 得 $|PQ|=\\frac{3}{2}|PF|$，又因为 $|PQ|=|PF|+|FQ|$，消去 $|PQ|$ 得到什么？",
          calculation_slip:
            "注意 $Q$ 在第三象限在 $F(-1,0)$ 左边，$P$ 在 $F$ 右边，所以 $|PF|=x_P+1$，$|FQ|=-1-x_Q$，别写反符号。",
        },
      },
      {
        id: "q18-26a-cp-2",
        title: "整体代入求 $k_{QR}$",
        prompt:
          "利用 $R(-x_P,-y_P)$ 写出 $k_{QR}=\\frac{y_P+y_Q}{x_P+x_Q}$，代入 $y=k(x+1)$ 和韦达和 $x_P+x_Q=\\frac{-8k^2}{3+4k^2}$，化简后 $k_{QR}$ 等于多少？",
        expectedKeywords: ["-3/4k", "-3/(4k)", "3/4", "定值"],
        successFeedback: "漂亮！$k_{QR}=-\\frac{3}{4k}$，也就是椭圆经典的斜率积定值 $k\\cdot k_{QR}=-\\frac{3}{4}$！",
        diagnostics: {
          missed_condition:
            "别忘把 $y_P$ 和 $y_Q$ 都换成 $k(x+1)$，分子里会冒出一个 $+2k$ 常数项！",
          wrong_model:
            "千万别把求根公式的根号代入 $k_{QR}$，分子分母只出现和 $x_P+x_Q$，直接用韦达定理！",
          tool_conversion_stuck:
            "先把 $\\frac{k(x_P+x_Q)+2k}{x_P+x_Q}$ 拆成 $k+\\frac{2k}{x_P+x_Q}$，再把 $x_P+x_Q$ 的倒数乘进去？",
          calculation_slip:
            "检查通分：$k-\\frac{3+4k^2}{4k}=\\frac{4k^2-3-4k^2}{4k}=-\\frac{3}{4k}$。二次项正好全消掉了！",
        },
      },
      {
        id: "q18-26a-cp-3",
        title: "正切公式与基本不等式",
        prompt:
          "已知 $k_{QR}=-\\frac{3}{4k}$ 且 $k>0$，代入夹角正切公式并求 $\\tan\\angle PQR$ 的最小值（以及取等时的 $k$）。",
        expectedKeywords: ["4√3", "4根号3", "√3/2", "4k+3/k"],
        successFeedback: "通关！$1+k\\cdot k_{QR}=\\frac{1}{4}>0$ 确保锐角，$\\tan\\angle PQR=4k+\\frac{3}{k}\\ge 4\\sqrt{3}$（$k=\\frac{\\sqrt{3}}{2}$）。",
        diagnostics: {
          missed_condition:
            "去绝对值前确认一下：因为 $x_P>x_Q$、$x_R>x_Q$ 且 $1+k\\cdot k_{QR}=\\frac{1}{4}>0$，所以 $\\angle PQR$ 一定是锐角。",
          wrong_model:
            "得到 $4k+\\frac{3}{k}$ 后不需要求导，直接上基本不等式 $a+b\\ge 2\\sqrt{ab}$ 一步出答案。",
          tool_conversion_stuck:
            "分子是 $k-(-\\frac{3}{4k})=k+\\frac{3}{4k}$，分母是 $1+k(-\\frac{3}{4k})=\\frac{1}{4}$，上下同乘 $4$ 看看？",
          calculation_slip:
            "核对积的系数：$2\\sqrt{4k\\cdot\\frac{3}{k}}=2\\sqrt{12}=4\\sqrt{3}$，不是 $2\\sqrt{3}$。",
        },
      },
    ],
    closingSummary: [
      "椭圆里遇到过原点的弦 $PR$，第一反应是利用 $O$ 为中点把距离/面积转化成 $2$ 倍关系。",
      "对称点 $R(-x_P,-y_P)$ 会把斜率分子分母凑成纯粹的和式，整体代入韦达定理常能逼出定值 $-\\frac{b^2}{a^2}$。",
      "求夹角正切最值时，记得验证数量积为正（锐角）以及基本不等式的取等条件落在定义域内。",
    ],
    variantQuestion:
      "如果把椭圆改成离心率相同的双曲线 $\\frac{x^2}{4}-\\frac{y^2}{3}=1$，其余构造类似，请口述：斜率积 $k\\cdot k_{QR}$ 会变成正还是负？",
  },
};
