/**
 * @file src/data/gaokaoFinale/2025-qg2-math-18.ts
 * @description 2025 年全国二卷数学第 18 题（17 分，解答大题 · 极值点偏移与零点比较）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_18: FinaleProblem = {
  id: "2025-qg2-math-18",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 18,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "对数三次混合函数极值唯一性、对称差分与极值点偏移",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 极值点偏移与零点",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 11–12 页",
  stem: [
    "已知函数 $f(x)=\\ln(1+x)-x+\\frac{1}{2}x^2-kx^3$，其中 $0<k<\\frac{1}{3}$。",
    "(1) 证明：$f(x)$ 在区间 $(0,+\\infty)$ 存在唯一的极值点和唯一的零点；",
    "(2) 设 $x_1,x_2$ 分别为 $f(x)$ 在区间 $(0,+\\infty)$ 的极值点和零点。",
    "① 设函数 $g(t)=f(x_1+t)-f(x_1-t)$，证明：$g(t)$ 在区间 $(0,x_1)$ 单调递减；",
    "② 比较 $2x_1$ 与 $x_2$ 的大小，并证明你的结论。",
  ].join("\n"),
  officialAnswer: [
    "(1) 唯一极值点为 $x_1=\\frac{1}{3k}-1$（极大值点），在 $(x_1,+\\infty)$ 上存在唯一零点 $x_2$；",
    "(2)① 见解析（利用 $f'(x)=\\frac{3kx^2(x_1-x)}{1+x}$ 与辅助函数 $u(x)=\\frac{x^2}{1+x}$ 单调递增严格证明 $g'(t)<0$）；",
    "(2)② $2x_1>x_2$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 11–12 页的 2 处重大错误：① 题号误顺排为“第 15 题”（实际为全国二卷第 18 题，17 分）；② 原 PDF 第 (2)① 问错误宣称 $\\varphi'(x)=-\\frac{1}{(1+x)^2}+1-6kx<0$ 在 $(0,+\\infty)$ 恒成立（事实上在 $x$ 靠近 $0$ 时 $\\varphi'(x)\\approx(2-6k)x>0$！），已彻底重写为严谨的因式分解与单调函数 $u(x)=\\frac{x^2}{1+x}$ 证明。",
  deconstruction: {
    primaryMethodLabel: "提公因子 3kt + 单调函数 u(x)=x²/(1+x) 构造法",
    visualLinks: [
      {
        label: "极值点偏移实验室",
        route: "/derivative-shift",
        usageTip: "直观感受极值点 $x_1$ 右侧下降比左侧更陡，导致 $2x_1>x_2$。",
        isDedicatedAnimation: false,
      },
      {
        label: "导数单调性与极值实验室",
        route: "/derivative-monotonicity",
        usageTip:
          "核验辅助函数 $u(x)=\\frac{x^2}{1+x}$ 在 $(0,+\\infty)$ 上严格单调递增。",
        isDedicatedAnimation: false,
      },
      {
        label: "函数零点实验室",
        route: "/function-zero",
        usageTip:
          "结合零点存在定理理解显式负值点 $M=\\max\\{x_1+1,\\frac{1}{k}\\}$ 的必要性。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "导数通分因式分解判极值与零点存在性",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "$f'(x)=\\frac{1}{1+x}-1+x-3kx^2=\\frac{x^2(1-3k-3kx)}{1+x}$，一秒看出唯一正零点 $x_1=\\frac{1}{3k}-1$，再配合 $f(0)=0$ 与显式上界负点锁定唯一零点 $x_2$。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
        {
          name: "对称差分构造函数法（极值点偏移标准模板）",
          textbookModule: "选择性必修第二册 · 第五章 导数压轴专题",
          coreIdea:
            "把 $g'(t)=f'(x_1+t)+f'(x_1-t)$ 用 $f'(x)=\\frac{3kx^2(x_1-x)}{1+x}$ 改写，直接对比 $u(x_1-t)$ 与 $u(x_1+t)$（其中 $u(x)=\\frac{x^2}{1+x}$ 递增）！",
          relatedRoute: "/derivative-shift",
          relatedRouteLabel: "打开极值点偏移实验室",
        },
        {
          name: "函数零点存在定理与显式取点放缩",
          textbookModule: "必修第一册 · 第四章 函数的零点",
          coreIdea:
            "不用模糊的“趋近负无穷”，直接利用基础不等式 $\\ln(1+x)<x$ 取 $M=\\max\\{x_1+1,\\frac{1}{k}\\}$ 得到 $f(M)<0$。",
          relatedRoute: "/function-zero",
          relatedRouteLabel: "打开函数零点实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（极值点代入导数 → 因子提取 $3kt$）：把 $1-3k=3kx_1$ 回代 $f'(x)$ 得到极其干净的 $f'(x)=3k(x_1-x)\\cdot\\frac{x^2}{1+x}$，于是 $f'(x_1+t)$ 与 $f'(x_1-t)$ 刚好一负一正且公因子全是 $3kt$！",
        "接口 2（单调递减 → 比较 $2x_1$ 与 $x_2$）：把 $t=x_1$ 代入 $g(t)<g(0)=0$ 直接变出 $f(2x_1)-f(0)<0=f(x_2)$，再由 $f$ 在 $(x_1,+\\infty)$ 递减反推 $2x_1>x_2$！",
      ],
      disguises: [
        "网络解析大坑：很多网传答案偷懒对 $f'(x)$ 再求一次导宣称恒负，实际上在 $0<x$ 很小时导数的变化率为正！用 $u(x)=\\frac{x^2}{1+x}$ 单调递增比大小才是高考满分写法。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)=\\ln(1+x)-x+\\frac{1}{2}x^2-kx^3$，$0<k<\\frac{1}{3}$",
        triggeredModel: "求导通分 + 显式找负点",
        hiddenTrap:
          "第 (1) 问必须说明 $f(0)=0$ 从而 $(0,x_1]$ 上 $f(x)>0$ 无零点，再找 $M>x_1$ 使 $f(M)<0$。",
        firstAction:
          "求导并通分为 $f'(x)=\\frac{x^2(1-3k-3kx)}{1+x}$，解出 $x_1=\\frac{1}{3k}-1>0$。",
      },
      {
        signal: "$g(t)=f(x_1+t)-f(x_1-t)$ 在 $(0,x_1)$ 递减",
        triggeredModel: "回代 $1-3k=3kx_1$ + 提公因子 $3kt$",
        hiddenTrap: "求导记得链式法则负负得正：$g'(t)=f'(x_1+t)+f'(x_1-t)$！",
        firstAction:
          "将 $f'(x)=3k(x_1-x)u(x)$ 代入 $g'(t)$，判断 $u(x)=\\frac{x^2}{1+x}$ 在 $x>0$ 上的单调性。",
      },
      {
        signal: "比较 $2x_1$ 与 $x_2$ 的大小",
        triggeredModel: "代入端点 $t=x_1$ + 单调性脱 $f$",
        hiddenTrap:
          "一定要写明 $2x_1>x_1$ 且 $x_2>x_1$ 同在递减区间 $(x_1,+\\infty)$ 上，才能反转不等号得 $2x_1>x_2$。",
        firstAction:
          "由 $g(x_1)<g(0)=0$ 得 $f(2x_1)<f(0)=0=f(x_2)$，再比较自变量。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：导数通分锁唯一极值点并显式取点证唯一零点",
        scorePoint: "约 6 分",
        derivation:
          "求导并通分：\n$f'(x)=\\frac{1}{1+x}-1+x-3kx^2=\\frac{1-(1+x)+x(1+x)-3kx^2(1+x)}{1+x}=\\frac{x^2(1-3k-3kx)}{1+x}.$\n令 $x_1=\\frac{1}{3k}-1$，因 $0<k<\\frac{1}{3}$，故 $x_1>0$，且 $f'(x)=\\frac{3kx^2(x_1-x)}{1+x}$。\n- 当 $x\\in(0,x_1)$ 时，$f'(x)>0$，$f(x)$ 单调递增；\n- 当 $x\\in(x_1,+\\infty)$ 时，$f'(x)<0$，$f(x)$ 单调递减。\n故 $x_1=\\frac{1}{3k}-1$ 是 $f(x)$ 在 $(0,+\\infty)$ 上唯一的极值点（极大值点）。\n又 $f(0)=0$，故在 $(0,x_1]$ 上 $f(x)>f(0)=0$，无零点。下面证 $(x_1,+\\infty)$ 上存在负值点：对 $x>0$，由 $\\ln(1+x)<x$（令 $p(x)=x-\\ln(1+x)$，$p'(x)=\\frac{x}{1+x}>0$ 且 $p(0)=0$），得 $f(x)<\\frac{1}{2}x^2-kx^3=x^2\\left(\\frac{1}{2}-kx\\right)$。取 $M=\\max\\left\\{x_1+1,\\,\\frac{1}{k}\\right\\}>x_1$，则 $f(M)<M^2\\left(\\frac{1}{2}-1\\right)=-\\frac{1}{2}M^2<0$。由 $f(x)$ 连续且在 $(x_1,+\\infty)$ 严格递减，存在唯一零点 $x_2\\in(x_1,M)$。",
      },
      {
        id: "step-2",
        title:
          "第 (2)① 问：提公因子 $3kt$ 与辅助函数 $u(x)=\\frac{x^2}{1+x}$ 证递减",
        scorePoint: "约 7 分",
        isDecisiveMove: true,
        motivation:
          "网传解析误以为 $f'(x)$ 在 $(0,+\\infty)$ 上单调递减，这是假命题！真正稳固的破题点在于：把 $f'(x)$ 写成 $3k(x_1-x)\\cdot\\frac{x^2}{1+x}$ 后，对称两点 $x_1\\pm t$ 到 $x_1$ 的距离完全相等（都是 $t$），于是只需证明后面的正函数 $u(x)=\\frac{x^2}{1+x}$ 严格递增！",
        derivation:
          "对 $t\\in(0,x_1)$，由 $f'(x)=3k(x_1-x)\\cdot\\frac{x^2}{1+x}$ 求导得：\n$g'(t)=f'(x_1+t)+f'(x_1-t)=-3kt\\cdot\\frac{(x_1+t)^2}{1+x_1+t}+3kt\\cdot\\frac{(x_1-t)^2}{1+x_1-t}=3kt\\left[u(x_1-t)-u(x_1+t)\\right],$\n其中 $u(x)=\\frac{x^2}{1+x}\\,(x>0)$。\n对 $u(x)$ 求导得：\n$u'(x)=\\frac{2x(1+x)-x^2}{(1+x)^2}=\\frac{x^2+2x}{(1+x)^2}>0\\quad(x>0),$\n故 $u(x)$ 在 $(0,+\\infty)$ 上严格单调递增。\n因为 $t\\in(0,x_1)$，所以 $0<x_1-t<x_1+t$，从而 $u(x_1-t)<u(x_1+t)$。又 $3kt>0$，故 $g'(t)<0$。因此 $g(t)$ 在区间 $(0,x_1)$ 上单调递减。",
      },
      {
        id: "step-3",
        title: "第 (2)② 问：代入端点 $t=x_1$ 比较 $2x_1$ 与 $x_2$",
        scorePoint: "约 4 分",
        derivation:
          "因为 $g(t)=f(x_1+t)-f(x_1-t)$ 在 $[0,x_1]$ 上连续且在 $(0,x_1)$ 上严格单调递减，所以\n$g(x_1)<g(0)=f(x_1)-f(x_1)=0.$\n又 $g(x_1)=f(2x_1)-f(0)=f(2x_1)$，故 $f(2x_1)<0=f(x_2)$。\n因为 $2x_1>x_1$、$x_2>x_1$，且 $f(x)$ 在区间 $(x_1,+\\infty)$ 上严格单调递减，所以 $2x_1>x_2$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-ratio-elimination",
        title: "直接通分作差判负法（免设辅助函数 $u(x)$）",
        perspective: "纯代数化简 · 一步定号",
        suitableFor: "free-response-rigorous",
        keyIdea:
          "直接把 $g'(t)=3kt\\left[\\frac{(x_1-t)^2}{1+x_1-t}-\\frac{(x_1+t)^2}{1+x_1+t}\\right]$ 通分展开，分子直接化简为 $-2t^2(x_1^2+2x_1-t^2)$，无需再构造函数求导！",
        derivation:
          "由 (1) 知 $f'(x)=\\frac{3kx^2(x_1-x)}{1+x}$，故对 $t\\in(0,x_1)$ 有：\n$g'(t)=f'(x_1+t)+f'(x_1-t)=3kt\\left[\\frac{(x_1-t)^2}{1+x_1-t}-\\frac{(x_1+t)^2}{1+x_1+t}\\right].$\n直接通分计算分子 $N$（记 $A=x_1-t,\\,B=x_1+t$，则 $A-B=-2t,\\,AB=x_1^2-t^2,\\,A+B=2x_1$）：\n$N=A^2(1+B)-B^2(1+A)=(A^2-B^2)+AB(A-B)=(A-B)(A+B+AB)$\n$=-2t\\left(2x_1+x_1^2-t^2\\right)=-2t\\left[2x_1+(x_1^2-t^2)\\right].$\n因为 $0<t<x_1$，所以 $x_1^2-t^2>0$ 且 $2x_1>0$，故 $N<0$。又分母 $(1+A)(1+B)>0$ 且 $3kt>0$，立得 $g'(t)<0$！因此 $g(t)$ 在 $(0,x_1)$ 单调递减。",
        prosAndCons:
          "零辅助函数构造，完全靠初中代数因式分解 $(A^2-B^2)+AB(A-B)=(A-B)(A+B+AB)$ 直接定号，极为干净！",
        visualLinks: [
          {
            label: "极值点偏移实验室",
            route: "/derivative-shift",
            usageTip:
              "对比“作差通分定号”与“构造单调函数 $u(x)$”两种极值点偏移常用通法。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "对称分式通分因式分解",
              textbookModule: "必修第一册 · 代数变形 + 选择性必修第二册 · 导数",
              coreIdea:
                "$\\frac{A^2}{1+A}-\\frac{B^2}{1+B}=\\frac{(A-B)(A+B+AB)}{(1+A)(1+B)}$。",
              relatedRoute: "/derivative-shift",
              relatedRouteLabel: "打开极值点偏移实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（用 $A=x_1-t,\\,B=x_1+t$ 整体换元）：分子瞬间因式分解出 $(A-B)=-2t<0$。",
          ],
          disguises: [
            "注意 $A+B+AB=2x_1+x_1^2-t^2>0$（因 $0<t<x_1$），每一项都严格为正！",
          ],
        },
        conditionTable: [
          {
            signal:
              "对称分式差 $\\frac{(x_1-t)^2}{1+x_1-t}-\\frac{(x_1+t)^2}{1+x_1+t}$",
            triggeredModel: "整体换元 $A=x_1-t,\\,B=x_1+t$ 通分",
            hiddenTrap: "展开时别硬乘三次项，提取公因式 $(A-B)$ 最清爽。",
            firstAction: "将分子化成 $(A-B)(A+B+AB)$ 并代回 $x_1,t$。",
          },
          {
            signal: "判断分子 $-2t(2x_1+x_1^2-t^2)$ 符号",
            triggeredModel: "定义域 $0<t<x_1$",
            hiddenTrap: "$t<x_1$ 保证了 $x_1^2-t^2>0$。",
            firstAction: "确认分子恒负、分母恒正，故 $g'(t)<0$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "整体换元 $A,B$ 并通分因式分解分子",
            scorePoint: "代数变形",
            isDecisiveMove: true,
            motivation:
              "利用对称结构提取公因式 $(A-B)$，直接跳过辅助函数求导步骤。",
            derivation:
              "设 $A=x_1-t,\\,B=x_1+t$，则 $\\frac{A^2}{1+A}-\\frac{B^2}{1+B}=\\frac{(A-B)(A+B+AB)}{(1+A)(1+B)}=\\frac{-2t(2x_1+x_1^2-t^2)}{(1+A)(1+B)}$。",
          },
          {
            id: "alt-step-2",
            title: "利用 $0<t<x_1$ 直接判定 $g'(t)<0$",
            scorePoint: "符号锁定",
            derivation:
              "因 $0<t<x_1$，有 $x_1^2-t^2>0$、$2x_1>0$、$t>0$、分母恒正，故 $g'(t)<0$，$g(t)$ 在 $(0,x_1)$ 递减。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰求导",
        prompt:
          "把 $f'(x)=\\frac{1}{1+x}-1+x-3kx^2$ 通分后，分子可以提出一个公共的 $x^2$！算出的唯一正极值点 $x_1$ 是什么？",
      },
      {
        level: 2,
        stage: "回代结构",
        prompt:
          "把 $f'(x)$ 写成 $3k(x_1-x)\\cdot\\frac{x^2}{1+x}$ 后，分别把 $x=x_1+t$ 和 $x=x_1-t$ 代进去相加，提走公因子 $3kt$ 后剩下什么？",
      },
      {
        level: 3,
        stage: "证递增收尾",
        prompt:
          "验证 $u(x)=\\frac{x^2}{1+x}$ 在 $(0,+\\infty)$ 上单调递增即可得 $g'(t)<0$！最后令 $t=x_1$ 把 $g(x_1)<g(0)$ 翻译回 $f(2x_1)$ 与 $f(x_2)$。",
      },
    ],
    microVariant: {
      title: "检查若 k=1/6 时极值点 x1 的具体数值",
      statement:
        "在原题中取具体参数 $k=\\frac{1}{6}\\in\\left(0,\\frac{1}{3}\\right)$。",
      oralRequirement:
        "只需口述：此时唯一极值点 $x_1$ 等于多少？零点 $x_2$ 大于 $2$ 还是小于 $2$？",
      referenceApproach:
        "$x_1=\\frac{1}{3\\cdot(1/6)}-1=2-1=1$；由结论 $2x_1>x_2$ 知 $1<x_2<2$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道导数压轴题第 (1) 问通分后超级干净！请先求出 $f'(x)$ 并通分因式分解，写出唯一极值点 $x_1$ 的表达式（用 $k$ 表示）。",
    checkpoints: [
      {
        id: "q18-25b-cp-1",
        title: "通分求唯一极值点 x1",
        prompt: "请写出 $f'(x)$ 通分后的表达式，并解出唯一正极值点 $x_1$。",
        expectedKeywords: ["1/(3k)-1", "1-3k", "x_1=", "3kx^2"],
        successFeedback:
          "完全正确！$f'(x)=\\frac{3kx^2(x_1-x)}{1+x}$，其中 $x_1=\\frac{1}{3k}-1>0$。",
        diagnostics: {
          missed_condition:
            "记住题干限制 $0<k<\\frac{1}{3}$，所以 $\\frac{1}{3k}>1$，保证 $x_1>0$。",
          wrong_model:
            "直接对 $f(x)$ 求一阶导后通分，注意 $1-(1+x)+x(1+x)$ 会消成 $x^2$！",
          tool_conversion_stuck:
            "计算 $\\frac{1}{1+x}-1+x=\\frac{x^2}{1+x}$，再减去 $3kx^2=\\frac{3kx^2(1+x)}{1+x}$ 合并？",
          calculation_slip:
            "令 $1-3k-3kx=0$ 解得 $x_1=\\frac{1-3k}{3k}=\\frac{1}{3k}-1$。",
        },
      },
      {
        id: "q18-25b-cp-2",
        title: "构造 $u(x)$ 证 $g(t)$ 递减",
        prompt:
          "把 $f'(x)=3k(x_1-x)u(x)$ 代入 $g'(t)=f'(x_1+t)+f'(x_1-t)$，其中的 $u(x)$ 是什么？为什么 $g'(t)<0$？",
        expectedKeywords: [
          "x^2/(1+x)",
          "递增",
          "单调递增",
          "u(x_1-t)",
          "x_1-t<x_1+t",
        ],
        successFeedback:
          "太精彩了！$u(x)=\\frac{x^2}{1+x}$ 在 $(0,+\\infty)$ 严格递增，故 $u(x_1-t)-u(x_1+t)<0$，避开了网传假证明！",
        diagnostics: {
          missed_condition:
            "记住对 $f(x_1-t)$ 求导时有链式法则负号，减号变加号：$g'(t)=f'(x_1+t)+f'(x_1-t)$。",
          wrong_model:
            "不要误判 $f'(x)$ 单调递减，直接提取公共的 $3kt$ 并比较剩下的 $\\frac{x^2}{1+x}$。",
          tool_conversion_stuck:
            "对 $u(x)=\\frac{x^2}{1+x}$ 求导：$u'(x)=\\frac{x^2+2x}{(1+x)^2}$，它在 $x>0$ 时正还是负？",
          calculation_slip:
            "$0<x_1-t<x_1+t$ 推出 $u(x_1-t)-u(x_1+t)<0$，乘 $3kt>0$ 得 $g'(t)<0$。",
        },
      },
      {
        id: "q18-25b-cp-3",
        title: "代入端点比 2x1 与 x2",
        prompt:
          "由 $g(t)$ 在 $(0,x_1)$ 单调递减，代入 $t=x_1$ 得到什么结论？最终 $2x_1$ 和 $x_2$ 谁大？",
        expectedKeywords: ["2x_1>x_2", "2x1>x2", "大于", "f(2x_1)<0"],
        successFeedback:
          "通关！$f(2x_1)=g(x_1)<g(0)=0=f(x_2)$，同在递减区间 $(x_1,+\\infty)$ 上故 $2x_1>x_2$！",
        diagnostics: {
          missed_condition:
            "别忘写明 $f(0)=0$，所以 $g(x_1)=f(2x_1)-f(0)=f(2x_1)$。",
          wrong_model: "用递减性连接 $t=x_1$ 与 $t=0$：$g(x_1)<g(0)=0$。",
          tool_conversion_stuck:
            "得到 $f(2x_1)<f(x_2)$ 后，因为 $f$ 在 $(x_1,+\\infty)$ 单调递减，脱去 $f$ 时不等号要变向吗？",
          calculation_slip:
            "递减区间脱 $f$ 要反向：$f(2x_1)<f(x_2)\\implies 2x_1>x_2$。",
        },
      },
    ],
    closingSummary: [
      "求导通分后一旦出现 $(x_1-x)\\cdot u(x)$ 结构，对称差分 $f'(x_1+t)+f'(x_1-t)$ 会立刻提走公因子。",
      "切忌盲信“导函数单调递减”的直觉，务必验算 $u'(x)$ 的真实符号。",
      "证明极值点偏移压轴步，用递减性比较 $g(x_1)<g(0)$ 再在单侧递减区间反转脱 $f$。",
    ],
    variantQuestion:
      "若取 $k=\\frac{1}{6}$，请口述极值点 $x_1$ 等于多少？零点 $x_2$ 大于 $2$ 还是小于 $2$？",
  },
};
