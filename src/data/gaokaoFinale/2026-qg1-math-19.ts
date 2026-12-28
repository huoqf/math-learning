/**
 * @file src/data/gaokaoFinale/2026-qg1-math-19.ts
 * @description 2026 年全国一卷数学第 19 题（17 分，解答大题 · 抽象函数与步长集合）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_19: FinaleProblem = {
  id: "2026-qg1-math-19",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 19,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "定义上升步长集合 D(x0)、包含传递与单调性证明",
  topic: "new-definition",
  topicLabel: "新定义压轴 · 抽象函数与步长集合",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 14–18 页",
  stem: [
    "已知函数 $f(x)$ 的定义域为 $\\mathbb{R}$，且当 $x<0$ 时，$f(x)=2^x$。对任意 $x_0\\in\\mathbb{R}$，定义集合 $D(x_0)=\\{d\\in\\mathbb{R}\\mid f(x_0+d)>f(x_0)\\}$。",
    "(1) 若当 $x\\ge 0$ 时，$f(x)=1-x$，求 $D(-1)$；",
    "(2) 若 $f(x)$ 是奇函数，$f(x_1)\\le f(x_2)$，且 $x_1 x_2\\neq 0$，证明：$D(x_2)\\subseteq D(x_1)$；",
    "(3) 设 $f(x)$ 满足：① 若 $f(x_1)\\le f(x_2)$，则 $D(x_2)\\subseteq D(x_1)$；② 当 $0<x<1$ 时，$f(x)<f(0)$。",
    "(i) 证明：$f(0)\\ge 1$；",
    "(ii) 证明：$f(x)$ 在区间 $(0,+\\infty)$ 上单调递增。",
  ].join("\n"),
  officialAnswer: [
    "(1) $D(-1)=\\{d\\mid 0<d<\\frac{3}{2}\\}$；",
    "(2) 见解析（利用奇函数画出两段表达式，分 $x_1,x_2$ 同负、同正、$x_2<0<x_1$ 三种情况直接求集合对比）；",
    "(3) 见解析（全程用“集合包含 $\\iff$ 比较大小”的翻译规则配合反证法证明）。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 15–18 页的 3 处排版笔误：① 第 (2) 问 $x_1>0$ 时 $D(x_1)=(-\\infty,-x_1]\\cup(0,+\\infty)$，原 PDF 漏含端点 $-x_1$（因 $f(0)=0>-2^{-x_1}=f(x_1)$）；② 第 (3)(i) 问误写 $D(\\frac{x_0}{2})>D(x_0)$，实为 $f(\\frac{x_0}{2})>f(x_0)$；③ 第 (3)(ii) 问末段误写 $D(-(x_6-x_5))\\subseteq f(x_5)$，实为 $D(-(x_6-x_5))\\subseteq D(x_5)$。已与《参考答案及评分建议》双源交叉复核，第 (2) 问闭端点 $-x_1$ 勘误与采分点（4 分 + 5 分 + 4 分 + 4 分）完全吻合。",
  deconstruction: {
    primaryMethodLabel: "代数不等式 + 反证桥接通法",
    visualLinks: [
      {
        route: "/gaokao-finale-visual?id=2026-qg1-math-19",
        label: "Q19 步长集合 D(x0) 动态动画",
        usageTip: "分别切换「分段函数验证」「奇函数负半轴」「奇函数闭端点」，拖动 $x_0$ 用水平虚线一眼读出 $D(x_0)$ 与闭端点 $(0,0)$！",
        isDedicatedAnimation: true,
      },
      {
        route: "/function-parity",
        label: "函数奇偶性实验室",
        usageTip: "直观复习奇函数由负半轴 $2^x$ 对称延拓出正半轴 $-2^{-x}$ 的图像特征。",
      },
      {
        route: "/transform",
        label: "函数图像平移变换实验室",
        usageTip: "理解把 $x$ 集合减去 $x_0$ 平移成步长集合 $D(x_0)$ 的几何含义。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "分段函数解不等式与指数函数单调性",
          textbookModule: "必修第一册 · 第三章 & 第四章",
          coreIdea:
            "当 $x<0$ 时 $f(x)=2^x\\in(0,1)$ 严格递增，任何 $y_1<y_2<0$ 都直接等价于 $f(y_1)<f(y_2)$。",
          relatedRoute: "/function-exponential",
          relatedRouteLabel: "打开指数函数实验室",
        },
        {
          name: "奇函数解析式对称延拓",
          textbookModule: "必修第一册 · 第三章 函数的奇偶性",
          coreIdea:
            "由奇函数得 $x>0$ 时 $f(x)=-f(-x)=-2^{-x}\\in(-1,0)$ 严格递增，且 $f(0)=0$。",
          relatedRoute: "/function-parity",
          relatedRouteLabel: "打开函数奇偶性实验室",
        },
        {
          name: "新定义集合语言的等价翻译",
          textbookModule: "高考新定义压轴综合模块",
          coreIdea:
            "把 $d\\in D(x_0)$ 翻译成 $f(x_0+d)>f(x_0)$，把条件 ① 翻译成“**值越小，能往上跳的步长集合越大**”。",
          relatedRoute: "/gaokao-new-definition",
          relatedRouteLabel: "打开高考新定义压轴实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（新定义 → 集合包含）：条件 ① 的核心威力在于——只要知道 $f(a)\\le f(b)$，并且 $f(b+d)>f(b)$，立刻免费送出 $f(a+d)>f(a)$！",
        "接口 2（反证 + 负半轴指数）：想证明 $f(0)\\ge 1$ 或 $f(x)\\le 0$，只需在负半轴 $( -\\infty,0)$ 里挑一个“值刚好卡在中间”的参考点 $y$，借已知的 $2^x$ 单调性制造矛盾。",
      ],
      disguises: [
        "抽象符号恐惧：其实第 (3) 问的每一步都只用了一句极朴素的翻译——“若 $f(a)\\le f(b)$ 且 $f(b+d)>f(b)$，则 $f(a+d)>f(a)$”，完全不涉及求导！",
        "端点陷阱（第 (2) 问）：当 $x_1>0$ 时，$x_1+d=0$ 即 $d=-x_1$ 处有 $f(0)=0>-2^{-x_1}=f(x_1)$，故 $D(x_1)$ 应包含 $-x_1$。",
      ],
    },
    conditionTable: [
      {
        signal: "$D(x_0)=\\{d\\mid f(x_0+d)>f(x_0)\\}$",
        triggeredModel: "分段解不等式",
        hiddenTrap: "第 (1) 问中 $d$ 要分 $-1+d<0$ 与 $-1+d\\ge 0$ 两段讨论，最后合并为开区间。",
        firstAction: "写出 $f(-1)=\\frac{1}{2}$，分 $d<1$ 与 $d\\ge 1$ 两段解 $f(-1+d)>\\frac{1}{2}$。",
      },
      {
        signal: "条件 ①：若 $f(x_1)\\le f(x_2)$，则 $D(x_2)\\subseteq D(x_1)$",
        triggeredModel: "步长迁移引理（反证法引擎）",
        hiddenTrap: "直接用集合包含容易写混符号；随时把“$d\\in D(x_2)\\subseteq D(x_1)$”翻译成 $f(x_1+d)>f(x_1)$。",
        firstAction: "在证明 (3)(i) 时先假设 $f(0)<1$，在 $(-2,0)$ 里挑出 $x_0$ 使 $f(0)<2^{x_0}<1$。",
      },
      {
        signal: "证明 $f(x)$ 在 $(0,+\\infty)$ 单调递增",
        triggeredModel: "先定正半轴符号 $f(x)\\le 0$，再用负半轴当桥梁",
        hiddenTrap: "必须先证 $\\forall x\\in(0,1),\\,f(x)\\le 0$，再推广到 $\\forall x\\in(0,+\\infty),\\,f(x)\\le 0$，才能保证 $f(x_5)\\le 0<f(-(x_6-x_5))$。",
        firstAction: "任取 $0<x_5<x_6$，构造负点 $y=-(x_6-x_5)<0$，使 $y+(x_6-x_5)=0$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问与第 (2) 问：直接刻画集合 $D(x)$",
        scorePoint: "9 分（评分建议：(1) 4 分 + (2) 5 分）",
        derivation:
          "(1) $f(-1)=2^{-1}=\\frac{1}{2}$。解 $f(-1+d)>\\frac{1}{2}$：\n- 当 $-1+d<0$（即 $d<1$）时，$2^{-1+d}>2^{-1}\\implies 0<d<1$；\n- 当 $-1+d\\ge 0$（即 $d\\ge 1$）时，$1-(-1+d)=2-d>\\frac{1}{2}\\implies 1\\le d<\\frac{3}{2}$。\n合并得 $D(-1)=\\{d\\mid 0<d<\\frac{3}{2}\\}$。\n(2) 由奇函数得 $f(0)=0$，且当 $x>0$ 时 $f(x)=-f(-x)=-2^{-x}\\in(-1,0)$。直接算出：\n- 若 $x<0$，则 $D(x)=(0,-x)$；\n- 若 $x>0$，则 $D(x)=(-\\infty,-x]\\cup(0,+\\infty)$（因 $f(0)=0>f(x)$）。\n当 $f(x_1)\\le f(x_2)$ 且 $x_1x_2\\neq 0$ 时：\n- 若 $x_1,x_2<0$，则 $x_1\\le x_2\\implies -x_2\\le -x_1\\implies D(x_2)\\subseteq D(x_1)$；\n- 若 $x_1,x_2>0$，则 $x_1\\le x_2\\implies -x_2\\le -x_1\\implies D(x_2)\\subseteq D(x_1)$；\n- 若 $x_1>0>x_2$（因值域负与正分离），有 $D(x_2)=(0,-x_2)\\subseteq(-\\infty,-x_1]\\cup(0,+\\infty)=D(x_1)$。\n故 $D(x_2)\\subseteq D(x_1)$ 恒成立。",
      },
      {
        id: "step-2",
        title: "第 (3)(i) 问：反证法证明 $f(0)\\ge 1$",
        scorePoint: "4 分（评分建议）",
        isDecisiveMove: true,
        motivation:
          "当 $x<0$ 时 $2^x$ 的值域是 $(0,1)$，如果 $f(0)<1$，就能在 $(-2,0)$ 里找到一个点 $x_0$ 的函数值比 $f(0)$ 还大，再利用“取半点”把正步长 $-\\frac{x_0}{2}\\in(0,1)$ 迁移给 $D(0)$，直接撞上条件 ②。",
        derivation:
          "假设 $f(0)<1$。分两种情况构造 $x_0\\in[-1,0)$ 使 $f(x_0)>f(0)$：若 $f(0)<\\frac{1}{2}$，直接取 $x_0=-1$，则 $f(x_0)=2^{-1}=\\frac{1}{2}>f(0)$；若 $\\frac{1}{2}\\le f(0)<1$，则 $-1\\le\\log_2 f(0)<0$，取 $x_0=\\frac{1}{2}\\log_2 f(0)\\in\\left[-\\frac{1}{2},0\\right)$，由 $x_0>\\log_2 f(0)$ 及 $2^x$ 在 $(-\\infty,0)$ 严格递增得 $f(x_0)=2^{x_0}>f(0)$。由条件 ① 得 $D(x_0)\\subseteq D(0)$。\n另一方面，因 $x_0\\in[-1,0)$，有 $x_0<\\frac{x_0}{2}<0$，从而 $f\\left(\\frac{x_0}{2}\\right)=2^{x_0/2}>2^{x_0}=f(x_0)$，即 $-\\frac{x_0}{2}\\in D(x_0)$。\n因此 $-\\frac{x_0}{2}\\in D(0)$，即 $f\\left(-\\frac{x_0}{2}\\right)>f(0)$。但 $-\\frac{x_0}{2}\\in\\left(0,\\frac{1}{2}\\right]\\subset(0,1)$，这与条件 ② 矛盾！故 $f(0)\\ge 1$。",
      },
      {
        id: "step-3",
        title: "第 (3)(ii) 问：两步反证锁定 $f(x)\\le 0$，再用负半轴桥接证递增",
        scorePoint: "4 分（评分建议：非正性 2 + 递增 2）",
        isDecisiveMove: true,
        motivation:
          "只要证明了正半轴上所有函数值都满足 $f(x)\\le 0$，对任意 $0<x_5<x_6$，就可以挑负点 $y=-(x_6-x_5)<0$ 作为跳板：因为 $f(x_5)\\le 0<f(y)<1\\le f(0)$，所以跳步 $x_6-x_5\\in D(y)\\subseteq D(x_5)$，一行直接推出 $f(x_6)>f(x_5)$！",
        derivation:
          "**第一步**：证 $\\forall x\\in(0,1),\\,f(x)\\le 0$。假设存在 $x_1\\in(0,1)$ 使 $f(x_1)>0$，则 $0<f(x_1)<f(0)$。因 $x<0$ 时 $2^x$ 值域为 $(0,1)$，存在 $x_2<0$ 使 $f(x_2)=2^{x_2}<f(x_1)$，由 ① 得 $D(x_1)\\subseteq D(x_2)$。又 $f(x_1+(-x_1))=f(0)>f(x_1)$，故 $-x_1\\in D(x_1)\\subseteq D(x_2)$，从而 $f(x_2-x_1)>f(x_2)$。但 $x_2-x_1<x_2<0$ 与 $2^x$ 递增矛盾！\n**第二步**：证 $\\forall x\\in(0,+\\infty),\\,f(x)\\le 0$。假设存在 $x_3\\in[1,+\\infty)$ 使 $f(x_3)>0$。取 $x_4<0$ 使 $0<f(x_4)<f(x_3)$，则 $d=x_3-x_4>1$ 满足 $d\\in D(x_4)$。任取 $t\\in(0,1)$，令 $s=t-d=x_4+(t-x_3)<x_4<0$，故 $f(s)<f(x_4)$，从而 $d\\in D(x_4)\\subseteq D(s)$，即 $f(t)=f(s+d)>f(s)>0$，与第一步矛盾！故 $\\forall x>0,\\,f(x)\\le 0$。\n**第三步**：证单调递增。任取 $0<x_5<x_6$，记 $d=x_6-x_5>0$。取负点 $y=-d<0$，则 $f(x_5)\\le 0<2^{-d}=f(y)<1\\le f(0)$。由 $f(y+d)=f(0)>f(y)$ 得 $d\\in D(y)$；由 $f(x_5)<f(y)$ 及 ① 得 $D(y)\\subseteq D(x_5)$。故 $d\\in D(x_5)$，即 $f(x_6)=f(x_5+d)>f(x_5)$。所以 $f(x)$ 在 $(0,+\\infty)$ 单调递增。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "函数图像水平平移直观读解法（针对第 (1)(2) 问）",
        perspective: "数形结合图像平移",
        suitableFor: "all",
        timeSavingNote: "画出分段草图后一眼读出 $D(x_0)$，彻底避免第 (2) 问漏写闭端点 $-x_0$。",
        keyIdea: "将 $d\\in D(x_0)$ 翻译为：从点 $(x_0,f(x_0))$ 出发沿水平方向移动 $d$ 后，函数图像严格落在该水平线上方。",
        derivation:
          "在第 (2) 问中，奇函数草图分为三部分：负半轴严格递增且取值于 $(0,1)$，原点 $(0,0)$，正半轴严格递增且取值于 $(-1,0)$。\n- 当 $x_0<0$ 时，过 $(x_0,f(x_0))$ 作水平线 $y=f(x_0)\\in(0,1)$，图像位于该线上方的横坐标恰为 $(x_0,0)$，减去 $x_0$ 得步长集合 $D(x_0)=(0,-x_0)$；\n- 当 $x_0>0$ 时，水平线 $y=f(x_0)\\in(-1,0)$ 位于 $x$ 轴下方，图像位于该线上方的横坐标恰为 $(-\\infty,0]\\cup(x_0,+\\infty)$（包含原点 $(0,0)$！），减去 $x_0$ 立得 $D(x_0)=(-\\infty,-x_0]\\cup(0,+\\infty)$。\n据此再对比 $x_1,x_2$ 位置关系，集合包含关系一目了然。",
        prosAndCons:
          "优势是极大降低新定义符号的理解负荷，能用几何直观自检开闭端点；边界是大题解答仍需写明单调性与端点值比较作为文字依据。",
        onion: {
          baseModels: [
            {
              name: "水平截线读集合与图像平移",
              textbookModule: "必修第一册 · 第三章 函数图像与性质",
              coreIdea: "$f(x_0+d)>f(x_0)$ 几何上就是“横坐标区间位于水平线 $y=f(x_0)$ 上方的部分，再整体左移 $x_0$”。",
              relatedRoute: "/transform",
              relatedRouteLabel: "打开函数图像平移实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（新定义不等式 → 水平截线高亮区）：一眼看清哪些点高于水平基准线，连原点 $(0,0)$ 的闭端点都不会漏！",
          ],
          disguises: [
            "抽象符号障眼法：直接写分段不等式很容易把 $x_0>0$ 时的闭端点 $-x_0$ 漏写成开区间。",
          ],
        },
        conditionTable: [
          {
            signal: "求奇函数下的 $D(x_0)$",
            triggeredModel: "先画分段草图再画水平线 $y=f(x_0)$",
            hiddenTrap: "当 $x_0>0$ 时水平线在 $x$ 轴下方，原点 $(0,0)$ 严格高于它！",
            firstAction: "标出高于基准线的横坐标区间，再统一减去 $x_0$。",
          },
          {
            signal: "对比 $D(x_2)\\subseteq D(x_1)$",
            triggeredModel: "图形包含直观检查",
            hiddenTrap: "记得将负半轴与正半轴值域分离开分别验证。",
            firstAction: "核对 $x_1\\le x_2<0$、$0<x_1\\le x_2$、$x_2<0<x_1$ 三幅图。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "画出奇函数草图并用水平线锁定高于基准的 $x$ 集合",
            scorePoint: "数形结合",
            isDecisiveMove: true,
            motivation: "用水平线切曲线的画面瞬间破除 $D(x_0)$ 抽象恐惧，同时把原点闭端点 $(0,0)$ 照得清清楚楚。",
            derivation:
              "奇函数在 $(-\\infty,0)$ 上为 $2^x\\in(0,1)$，原点 $(0,0)$，在 $(0,+\\infty)$ 上为 $-2^{-x}\\in(-1,0)$。若 $x_0<0$，高于 $y=f(x_0)$ 的横坐标为 $(x_0,0)$；若 $x_0>0$，高于 $y=f(x_0)$ 的横坐标为 $(-\\infty,0]\\cup(x_0,+\\infty)$。",
          },
          {
            id: "alt1-step-2",
            title: "整体平移 $-x_0$ 读出步长集合并验证包含关系",
            scorePoint: "平移收尾",
            derivation:
              "各区间端点减去 $x_0$ 得：$x_0<0$ 时 $D(x_0)=(0,-x_0)$；$x_0>0$ 时 $D(x_0)=(-\\infty,-x_0]\\cup(0,+\\infty)$。据此逐一核对三种位置关系均有 $D(x_2)\\subseteq D(x_1)$。",
          },
        ],
        visualLinks: [
          {
            route: "/gaokao-finale-visual?id=2026-qg1-math-19",
            label: "Q19 步长集合 D(x0) 动态动画",
            usageTip: "切到「奇函数闭端点」，亲眼看原点 $(0,0)$ 严格高于 $y=f(1)=-\\frac{1}{2}$！",
            isDedicatedAnimation: true,
          },
        ],
      },
      {
        id: "alt-2",
        title: "固定负锚点 $-1$ 桥接证法（针对第 (3)(ii) 问）",
        perspective: "定锚点构造与单调传递",
        suitableFor: "free-response-rigorous",
        keyIdea: "证完正半轴 $f(x)\\le 0$ 后，不依赖 $f(0)\\ge 1$，直接借已知负半轴上的锚点 $-1$ 完成桥接。",
        derivation:
          "任取 $0<x<y$，记 $d=y-x>0$。构造负半轴锚点 $t=-d-1<-1<0$。因为 $t<0$，所以 $f(t)=2^t>0\\ge f(x)$，由条件 ① 得 $D(t)\\subseteq D(x)$。\n另一方面，因 $t<-1<0$ 且 $f(x)=2^x$ 在 $(-\\infty,0)$ 上严格递增，故 $f(t+d)=f(-1)=\\frac{1}{2}>f(t)$，即 $d\\in D(t)$。\n因此 $d\\in D(x)$，即 $f(y)=f(x+d)>f(x)$。从而 $f(x)$ 在 $(0,+\\infty)$ 上单调递增。",
        prosAndCons:
          "优势是不必使用第 (3)(i) 问的结论 $f(0)\\ge 1$，只靠已知的 $f(-1)=\\frac{1}{2}$ 就独立闭环；边界是两套锚点构造（$y=-d$ 撞 $0$ 与 $t=-d-1$ 撞 $-1$）思路同源，考场任选顺手的一种即可。",
        onion: {
          baseModels: [
            {
              name: "负半轴已知单调区间 $2^x$ 的定锚点桥接",
              textbookModule: "必修第一册 · 指数函数与抽象函数推理",
              coreIdea: "把正半轴上未知高度的步长 $d=y-x$ 搬运到已知递增的负半轴 $[-d-1,-1]$ 上验证。",
              relatedRoute: "/gaokao-new-definition",
              relatedRouteLabel: "打开高考新定义压轴实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（固定终点 $-1$ → 起点 $t=-d-1$）：保证 $t<t+d=-1<0$ 全程落在已知解析式 $2^x$ 定义域内！",
          ],
          disguises: [
            "依赖链心理：很多同学以为 (3)(ii) 必须用 (3)(i) 的 $f(0)\\ge 1$，其实只要终点落在任意负常数（如 $-1$）处就能独立收尾！",
          ],
        },
        conditionTable: [
          {
            signal: "已知正半轴 $f(x)\\le 0$，任取 $0<x<y$",
            triggeredModel: "设步长 $d=y-x>0$ 并迁往负半轴",
            hiddenTrap: "必须确保锚点起点 $t$ 与终点 $t+d$ 均严格小于 $0$。",
            firstAction: "令 $t+d=-1$ 反解出 $t=-d-1<-1<0$。",
          },
          {
            signal: "条件 ①：$f(x)\\le 0<f(t)\\implies D(t)\\subseteq D(x)$",
            triggeredModel: "步长迁移推出 $f(y)>f(x)$",
            hiddenTrap: "检查 $f(t)=2^t>0$ 恒正，故严格大于正半轴任意 $f(x)\\le 0$。",
            firstAction: "先证 $d\\in D(t)$，再迁移得 $d\\in D(x)$。",
          },
        ],
        logicSteps: [
          {
            id: "alt2-step-1",
            title: "构造负半轴定锚点 $t=-d-1$ 建立包含链",
            scorePoint: "独立锚点",
            isDecisiveMove: true,
            motivation: "不借用未知的 $f(0)$，直接让跳步终点落在已知点 $-1$ 处，全程使用 $2^x$ 严格递增完成闭环。",
            derivation:
              "任取 $0<x<y$，记 $d=y-x>0$。构造 $t=-d-1<-1<0$。因 $t<0$ 有 $f(t)=2^t>0\\ge f(x)$，由条件 ① 得 $D(t)\\subseteq D(x)$。",
          },
          {
            id: "alt2-step-2",
            title: "利用 $2^x$ 递增完成步长迁移",
            scorePoint: "证明收尾",
            derivation:
              "因为 $t<-1<0$ 且 $2^x$ 在 $(-\\infty,0)$ 上严格递增，故 $f(t+d)=f(-1)=\\frac{1}{2}>f(t)$，即 $d\\in D(t)$。由 $D(t)\\subseteq D(x)$ 得 $d\\in D(x)$，即 $f(y)=f(x+d)>f(x)$，故 $f(x)$ 在 $(0,+\\infty)$ 递增。",
          },
        ],
        visualLinks: [
          {
            route: "/gaokao-new-definition",
            label: "高考新定义压轴实验室",
            usageTip: "类比新定义压轴题中“利用已知半轴单调性向未知半轴搬运关系”的通用策略。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "先把条件 ① 翻译成大白话：如果 $f(a)\\le f(b)$，那么只要某个步长 $d$ 能让 $b$ 跳高（$f(b+d)>f(b)$），它也一定能让 $a$ 跳高！",
      },
      {
        level: 2,
        stage: "攻克 (3)(i)",
        prompt:
          "假设 $f(0)<1$，在 $(-2,0)$ 里挑一个 $x_0$ 使 $2^{x_0}>f(0)$。从 $x_0$ 跳多远能落到 $(-1,0)$ 里的 $\\frac{x_0}{2}$？把这个步长迁移到 $0$ 上看看！",
      },
      {
        level: 3,
        stage: "先定正半轴符号",
        prompt:
          "为什么第 (3)(ii) 问要费劲先证 $f(x)\\le 0$？因为只要有了 $f(x_5)\\le 0$，它就永远严格小于负半轴上任意一点的函数值 $2^y\\in(0,1)$！",
      },
      {
        level: 4,
        stage: "负半轴桥接",
        prompt:
          "任取 $0<x_5<x_6$，记 $d=x_6-x_5>0$，取负点 $y=-d$。对比 $f(x_5),f(y),f(0)$ 的大小，一步得出 $d\\in D(y)\\subseteq D(x_5)$！",
      },
    ],
    microVariant: {
      title: "将条件 (1) 的右半段改为 $f(x)=1-2x$",
      statement:
        "保持 $x<0$ 时 $f(x)=2^x$ 不变，将第 (1) 问中 $x\\ge 0$ 时的表达式改为 $f(x)=1-2x$。",
      oralRequirement:
        "只需口述：此时集合 $D(-1)$ 的右端点会从 $\\frac{3}{2}$ 变成多少？",
      referenceApproach:
        "仍需 $f(-1+d)>\\frac{1}{2}$，当 $d\\ge 1$ 时 $1-2(-1+d)=3-2d>\\frac{1}{2}\\implies d<\\frac{5}{4}$，故右端点变为 $\\frac{5}{4}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道新定义大题的核心武器只有一条翻译规则：**若 $f(a)\\le f(b)$ 且 $d\\in D(b)$，则 $d\\in D(a)$**。先热身第 (1) 问：$D(-1)$ 是什么区间？",
    checkpoints: [
      {
        id: "q19-26a-cp-1",
        title: "计算 D(-1)",
        prompt:
          "当 $x<0$ 时 $f(x)=2^x$，$x\\ge 0$ 时 $f(x)=1-x$，请写出集合 $D(-1)$。",
        expectedKeywords: ["3/2", "(0,3/2)", "0<d<3/2"],
        successFeedback: "完全正确！$D(-1)=\\{d\\mid 0<d<\\frac{3}{2}\\}$。注意两端都是开区间。",
        diagnostics: {
          missed_condition:
            "记住 $D(-1)$ 是严格大于：$f(-1+d)>f(-1)=\\frac{1}{2}$。",
          wrong_model:
            "按自变量 $-1+d$ 的正负分成 $d<1$ 和 $d\\ge 1$ 两段分别求解再并起来。",
          tool_conversion_stuck:
            "$d<1$ 时解 $2^{-1+d}>\\frac{1}{2}$；$d\\ge 1$ 时解 $1-(-1+d)>\\frac{1}{2}$。各得什么？",
          calculation_slip:
            "核对右段：$1-(-1+d)=2-d>\\frac{1}{2}\\implies d<\\frac{3}{2}$。",
        },
      },
      {
        id: "q19-26a-cp-2",
        title: "反证 $f(0)\\ge 1$",
        prompt:
          "第 (3)(i) 问假设 $f(0)<1$，取 $x_0\\in(-2,0)$ 使 $f(x_0)>f(0)$，应该选取哪个正步长 $d\\in D(x_0)$ 来和条件 ② 制造矛盾？",
        expectedKeywords: ["-x_0/2", "x_0/2", "(0,1)", "一半"],
        successFeedback: "绝妙！取 $d=-\\frac{x_0}{2}\\in(0,1)$，它让 $x_0$ 升到 $\\frac{x_0}{2}$，迁移到 $D(0)$ 就得 $f(-\\frac{x_0}{2})>f(0)$ 矛盾！",
        diagnostics: {
          missed_condition:
            "条件 ② 给的是区间 $(0,1)$，所以我们要造出一个落在 $(0,1)$ 里的正步长 $d$。",
          wrong_model:
            "不要挑 $d=-x_0$（那样可能落到 $1$ 之外），只需把 $x_0$ 往右移一半距离就能保证仍在负半轴！",
          tool_conversion_stuck:
            "因为 $x_0\\in(-2,0)$，所以 $x_0<\\frac{x_0}{2}<0$ 且 $d=-\\frac{x_0}{2}\\in(0,1)$。判断 $f(x_0+d)>f(x_0)$ 是否成立？",
          calculation_slip:
            "从 $x_0$ 到 $\\frac{x_0}{2}$ 的步长是 $\\frac{x_0}{2}-x_0=-\\frac{x_0}{2}>0$。",
        },
      },
      {
        id: "q19-26a-cp-3",
        title: "负半轴桥接证递增",
        prompt:
          "证完正半轴 $f(x)\\le 0$ 后，任取 $0<x_5<x_6$，记 $d=x_6-x_5>0$。选取哪一个负点 $y$ 作跳板就能推出 $d\\in D(x_5)$？",
        expectedKeywords: ["-d", "-(x_6-x_5)", "x_5-x_6", "y=-d"],
        successFeedback: "满分通关！取 $y=-d<0$，因 $f(x_5)\\le 0<f(y)<1\\le f(0)$，立刻得 $d\\in D(y)\\subseteq D(x_5)$，即 $f(x_6)>f(x_5)$！",
        diagnostics: {
          missed_condition:
            "我们已经证明了 $f(0)\\ge 1$ 且正半轴全有 $f(x)\\le 0$，负半轴值域是 $(0,1)$。",
          wrong_model:
            "想用 $D(y)\\subseteq D(x_5)$ 推出 $f(x_5+d)>f(x_5)$，只需让 $y+d=0$ 即可借用 $f(0)\\ge 1$！",
          tool_conversion_stuck:
            "解方程 $y+d=0$ 得到 $y=-d<0$，核对 $f(x_5)<f(y)<f(0)$ 是否全部成立？",
          calculation_slip:
            "步长是 $d=x_6-x_5>0$，所以负点是 $y=-d=x_5-x_6<0$，满足 $y+d=0$。",
        },
      },
    ],
    closingSummary: [
      "面对新定义集合 $D(x_0)$，随时把 $d\\in D(b)\\subseteq D(a)$ 翻译成“$b$ 能跳高的步长，$a$ 也一定能跳高”。",
      "函数已知负半轴为 $2^x\\in(0,1)$ 时，常先用反证法卡出正半轴符号界（$f(x)\\le 0$），再把负半轴当中间跳板。",
      "构造跳板点的万能动作是令 $y+d=0$，直接对接已知的端点高度 $f(0)\\ge 1$。",
    ],
    variantQuestion:
      "如果第 (1) 问右半段改为 $f(x)=1-2x$，请口述 $D(-1)$ 的右端点会变成多少？",
  },
};
