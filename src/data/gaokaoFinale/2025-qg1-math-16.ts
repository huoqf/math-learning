/**
 * @file src/data/gaokaoFinale/2025-qg1-math-16.ts
 * @description 2025 年全国一卷数学第 16 题（15 分，解答大题 · 数列递推与错位相减/求导求和）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_16: FinaleProblem = {
  id: "2025-qg1-math-16",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 16,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "构造等差数列 $\\{na_n\\}$ 与多项式导数求和（错位相减 / 先和后导）",
  topic: "sequence",
  topicLabel: "数列 · 递推与综合求和",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 9–10 页",
  stem: [
    "设数列 $\\{a_n\\}$ 满足 $a_1=3$，$\\frac{a_{n+1}}{n}=\\frac{a_n}{n+1}+\\frac{1}{n(n+1)}$。",
    "(1) 证明：$\\{na_n\\}$ 是等差数列；",
    "(2) 设 $f(x)=a_1x+a_2x^2+\\dots+a_mx^m\\,(m\\in\\mathbb{N}^*)$，求 $f'(-2)$。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（同乘 $n(n+1)$ 得 $(n+1)a_{n+1}-na_n=1$，首项 $1\\cdot a_1=3$，公差 $d=1$）；",
    "(2) $f'(-2)=\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 10 页解析笔误：原解析将递推式分母 $n$ 与 $n+1$ 写反。独立核验 $m=1$：$f'(-2)=a_1=3$，而 $\\frac{7}{9}-\\frac{10}{9}(-2)=\\frac{27}{9}=3$；核验 $m=2$：$f'(-2)=a_1-4a_2=3-4\\times 2=-5$，而 $\\frac{7}{9}-\\frac{13}{9}(4)=-\\frac{45}{9}=-5$，完全一致！",
  deconstruction: {
    primaryMethodLabel: "同乘去分母证等差 + 错位相减法",
    visualLinks: [
      {
        label: "等差数列实验室",
        route: "/sequence-arithmetic",
        usageTip: "验证新数列 $b_n=na_n=n+2$ 的线性递增特征。",
        isDedicatedAnimation: false,
      },
      {
        label: "数列求和方法实验室",
        route: "/sequence-models",
        usageTip: "演练等差乘等比型的错位相减法与裂项相消法。",
        isDedicatedAnimation: false,
      },
      {
        label: "导数四则运算实验室",
        route: "/derivative-operations",
        usageTip: "支持另解 2「先对等比求和式求导，再代 $x=-2$」的商法则运算。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "去分母构造等差数列",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "两边同乘 $n(n+1)$ 后分母瞬间消失，直接露出 $(n+1)a_{n+1}-na_n=1$！",
          relatedRoute: "/sequence-arithmetic",
          relatedRouteLabel: "打开等差数列实验室",
        },
        {
          name: "错位相减法（等差 × 等比求和）",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "求导后 $f'(x)=\\sum_{n=1}^m na_n x^{n-1}=\\sum_{n=1}^m (n+2)x^{n-1}$，代 $x=-2$ 后为典型的等差乘等比求和！",
          relatedRoute: "/sequence-models",
          relatedRouteLabel: "打开数列求和模型实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（求导消分母）：$a_n=\\frac{n+2}{n}$ 看似讨厌，但求导后 $(a_n x^n)'=na_n x^{n-1}=(n+2)x^{n-1}$，刚好把第 (1) 问的 $na_n$ 整块接住了！",
        "接口 2（小值验算防错）：错位相减极易算错符号，算完立刻代入 $m=1$（应为 $3$）与 $m=2$（应为 $-5$）校验！",
      ],
      disguises: [
        "符号高频坑：公比为 $-2$，所以 $S-(-2)S=3S$（即错位相减后要除以 $3$ 而非 $-1$），且等比求和项数是 $m-1$ 项！",
      ],
    },
    conditionTable: [
      {
        signal: "$\\frac{a_{n+1}}{n}=\\frac{a_n}{n+1}+\\frac{1}{n(n+1)}$",
        triggeredModel: "同乘最简公分母 $n(n+1)$",
        hiddenTrap: "移项后恰好是 $(n+1)a_{n+1}-na_n=1$，别忘写首项 $1\\cdot a_1=3$。",
        firstAction: "两边同乘 $n(n+1)$，写出 $na_n=n+2$。",
      },
      {
        signal: "$f(x)=\\sum_{n=1}^m a_n x^n$，求 $f'(-2)$",
        triggeredModel: "逐项求导接住 $na_n$ + 错位相减",
        hiddenTrap: "算完必须用 $m=1$ 与 $m=2$ 代回检验！",
        firstAction: "写出 $S=f'(-2)=\\sum_{n=1}^m (n+2)(-2)^{n-1}$ 与 $-2S$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：同乘 $n(n+1)$ 证明 $\\{na_n\\}$ 为等差数列",
        scorePoint: "6 分",
        derivation:
          "将已知等式 $\\frac{a_{n+1}}{n}=\\frac{a_n}{n+1}+\\frac{1}{n(n+1)}$ 两边同乘 $n(n+1)$，得\n$(n+1)a_{n+1}=na_n+1,\\qquad\\text{即}\\quad (n+1)a_{n+1}-na_n=1.$\n又当 $n=1$ 时，$1\\cdot a_1=a_1=3$。\n故数列 $\\{na_n\\}$ 是以 $3$ 为首项、$1$ 为公差的等差数列，且通项为 $na_n=3+(n-1)=n+2$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：逐项求导并用错位相减求 $f'(-2)$",
        scorePoint: "9 分",
        isDecisiveMove: true,
        motivation:
          "逐项求导恰好把分母 $n$ 消去并整体复用第 (1) 问的 $na_n=n+2$，代入 $x=-2$ 后成为公比 $q=-2$ 的标准错位相减求和！",
        derivation:
          "对 $f(x)=\\sum_{n=1}^m a_n x^n$ 求导得：\n$f'(x)=\\sum_{n=1}^m na_n x^{n-1}=\\sum_{n=1}^m (n+2)x^{n-1}.$\n记 $S=f'(-2)=3\\cdot(-2)^0+4\\cdot(-2)^1+5\\cdot(-2)^2+\\dots+(m+2)(-2)^{m-1}$。\n两边同乘公比 $-2$ 得：\n$-2S=3\\cdot(-2)^1+4\\cdot(-2)^2+\\dots+(m+1)(-2)^{m-1}+(m+2)(-2)^m.$\n两式相减（注意是 $S-(-2S)=3S$）：\n$3S=3+(-2)^1+(-2)^2+\\dots+(-2)^{m-1}-(m+2)(-2)^m.$\n注意到 $-2+(-2)^2+\\dots+(-2)^{m-1}=\\frac{-2[1-(-2)^{m-1}]}{1-(-2)}=-\\frac{2}{3}-\\frac{1}{3}(-2)^m$（检验 $m=1$ 时为 $0$，代右式 $-\\frac{2}{3}+\\frac{2}{3}=0$ 仍成立！）。\n代入整理得：\n$3S=3-\\frac{2}{3}-\\frac{1}{3}(-2)^m-(m+2)(-2)^m=\\frac{7}{3}-\\frac{3m+7}{3}(-2)^m.$\n两边同除以 $3$ 得：\n$f'(-2)=\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m.$",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-telescoping",
        title: "待定系数裂项相消法（彻底免错位相减）",
        perspective: "裂项构造 · 零符号失误",
        suitableFor: "all",
        keyIdea:
          "设 $(n+2)(-2)^{n-1}=(An+B)(-2)^n-[A(n-1)+B](-2)^{n-1}$，直接解出 $A,B$ 后一行首尾相消！",
        derivation:
          "欲将通项 $c_n=(n+2)(-2)^{n-1}$ 写成 $u_n-u_{n-1}$，设 $u_n=(An+B)(-2)^n$，则\n$u_n-u_{n-1}=\\left[-2(An+B)-(An-A+B)\\right](-2)^{n-1}=\\left[-3An+(A-3B)\\right](-2)^{n-1}.$\n对比系数得 $\\begin{cases}-3A=1,\\\\A-3B=2,\\end{cases}$ 解得 $A=-\\frac{1}{3},\\,B=-\\frac{7}{9}$。\n故 $u_n=-\\frac{3n+7}{9}(-2)^n$，直接累加首尾相消：\n$f'(-2)=\\sum_{n=1}^m (u_n-u_{n-1})=u_m-u_0=-\\frac{3m+7}{9}(-2)^m-\\left(-\\frac{7}{9}\\right)=\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m!$",
        prosAndCons: "比错位相减少写一大串省略号，也不用讨论 $m=1$ 时等比求和是否为空，超级干净稳妥！",
        visualLinks: [
          {
            label: "数列求和方法实验室",
            route: "/sequence-models",
            usageTip: "对比错位相减与待定系数裂项相消两种通法。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "等差 × 等比型待定系数裂项法",
              textbookModule: "选择性必修第二册 · 第四章 数列",
              coreIdea: "$(an+b)q^{n-1}=u_n-u_{n-1}$，其中 $u_n=(An+B)q^n$。",
              relatedRoute: "/sequence-models",
              relatedRouteLabel: "打开数列求和方法实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$q=-2$ → 系数匹配）：一次方程组解出 $A=-\\frac{1}{3},B=-\\frac{7}{9}$。",
          ],
          disguises: [
            "注意核对 $u_0=B\\cdot(-2)^0=-\\frac{7}{9}$，减去负值变 $+\\frac{7}{9}$。",
          ],
        },
        conditionTable: [
          {
            signal: "求 $\\sum_{n=1}^m (n+2)(-2)^{n-1}$",
            triggeredModel: "待定系数裂项 $u_n=(An+B)(-2)^n$",
            hiddenTrap: "展开 $u_n-u_{n-1}$ 时注意 $q^{n-1}$ 提取后的 $-2$ 倍数。",
            firstAction: "对比系数解出 $-3A=1,\\,A-3B=2$。",
          },
          {
            signal: "首尾相消得 $u_m-u_0$",
            triggeredModel: "代 $m=1,2$ 验算",
            hiddenTrap: "减号与 $B=-\\frac{7}{9}$ 负负得正。",
            firstAction: "验证 $m=1$ 时得 $3$，$m=2$ 时得 $-5$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "待定系数解出原差数列 $u_n=-\\frac{3n+7}{9}(-2)^n$",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "利用等差×等比必可裂项的结构特征，直接解二元一次方程组，免去错位相减的省略号陷阱。",
            derivation:
              "由 $-3A=1,\\,A-3B=2$ 解得 $A=-\\frac{1}{3},\\,B=-\\frac{7}{9}$，即 $u_n=-\\frac{3n+7}{9}(-2)^n$。",
          },
          {
            id: "alt-step-2",
            title: "首尾相消秒出 $f'(-2)$",
            scorePoint: "收尾计算",
            derivation:
              "$f'(-2)=u_m-u_0=\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m$。",
          },
        ],
      },
      {
        id: "alt-sum-then-diff",
        title: "先等比求和再求导法（高阶巧解）",
        perspective: "逆向思维 · 导数工具",
        suitableFor: "objective-fast",
        keyIdea:
          "注意到 $x^2 f'(x)=\\sum_{n=1}^m (n+2)x^{n+1}=\\left(\\sum_{n=1}^m x^{n+2}\\right)'$！先用等比公式把里面求和，再求一次导代入 $x=-2$！",
        derivation:
          "设 $g(x)=\\sum_{n=1}^m x^{n+2}=\\frac{x^3(1-x^m)}{1-x}=\\frac{x^3-x^{m+3}}{1-x}\\,(x\\neq 1)$。\n对 $g(x)$ 求导即得 $g'(x)=\\sum_{n=1}^m (n+2)x^{n+1}=x^2 f'(x)$。\n利用商法则求导：\n$g'(x)=\\frac{(3x^2-(m+3)x^{m+2})(1-x)+(x^3-x^{m+3})}{(1-x)^2}.$\n代入 $x=-2$（分母 $(1-(-2))^2=9$，左端 $x^2 f'(-2)=4f'(-2)$）：\n$4f'(-2)=\\frac{(12-(m+3)\\cdot 4(-2)^m)\\cdot 3+(-8+8(-2)^m)}{9}=\\frac{28-(12m+28)(-2)^m}{9}.$\n两边除以 $4$ 得 $f'(-2)=\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m$！",
        prosAndCons: "零错位相减、零待定系数，把求导工具用到极致，且对任意 $m\\ge 1$ 统一成立！",
        visualLinks: [
          {
            label: "导数四则运算实验室",
            route: "/derivative-operations",
            usageTip: "巩固商法则求导公式，体验先和后导的威力。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "多项式求和与求导交换顺序",
              textbookModule: "选择性必修第二册 · 第四章 & 第五章",
              coreIdea: "$\\sum_{n=1}^m (n+2)x^{n+1}=\\left(\\sum_{n=1}^m x^{n+2}\\right)'$。",
              relatedRoute: "/derivative-operations",
              relatedRouteLabel: "打开导数四则运算实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（补齐 $x^2$ → 凑出导数）：乘上 $x^2$ 把指数从 $n-1$ 升到 $n+1$，刚好是 $x^{n+2}$ 的导数！",
          ],
          disguises: [
            "最后别忘了除以 $x^2=(-2)^2=4$！",
          ],
        },
        conditionTable: [
          {
            signal: "求导式 $f'(x)=\\sum_{n=1}^m (n+2)x^{n-1}$",
            triggeredModel: "同乘 $x^2$ 逆向积分配 $x^{n+2}$",
            hiddenTrap: "只需在 $x=-2\\neq 1$ 处求值，可安心用等比求和公式。",
            firstAction: "构造 $g(x)=\\frac{x^3-x^{m+3}}{1-x}$ 并用商法则求导。",
          },
          {
            signal: "代入 $x=-2$ 求解 $f'(-2)$",
            triggeredModel: "商法则代入化简",
            hiddenTrap: "记得等式左边是 $4f'(-2)$ 而非 $f'(-2)$。",
            firstAction: "结果除以 $4$ 得 $\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m$。",
          },
        ],
        logicSteps: [
          {
            id: "alt2-step-1",
            title: "构造等比和函数 $g(x)=\\sum_{n=1}^m x^{n+2}$",
            scorePoint: "神级转化",
            isDecisiveMove: true,
            motivation: "两边同乘 $x^2$ 后发现每一项 $(n+2)x^{n+1}$ 恰为 $x^{n+2}$ 的导数，彻底绕开数列求和套路！",
            derivation:
              "$x^2 f'(x)=g'(x)$，其中 $g(x)=\\frac{x^3-x^{m+3}}{1-x}$。",
          },
          {
            id: "alt2-step-2",
            title: "商法则求导并代入 $x=-2$ 收尾",
            scorePoint: "收尾计算",
            derivation:
              "$4f'(-2)=g'(-2)=\\frac{28-(12m+28)(-2)^m}{9}$，除以 $4$ 得 $f'(-2)=\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m$。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "第 (1) 问", prompt: "把递推式两边同乘最简公分母 $n(n+1)$，看看变成了什么？" },
      { level: 2, stage: "第 (2) 问", prompt: "先对 $f(x)$ 逐项求导，刚好出现 $na_n$！代入 $x=-2$ 后用错位相减、裂项或“先和后导”！" },
      { level: 3, stage: "验算防错", prompt: "算完答案务必代入 $m=1$（应为 $3$）和 $m=2$（应为 $-5$）校验！" },
    ],
    microVariant: {
      title: "检查 m=2 时 f'(-2) 的数值",
      statement: "沿用本题 $a_1=3,\\,na_n=n+2$。",
      oralRequirement: "只需口述：$m=2$ 时 $a_2$ 和 $f'(-2)$ 各是多少？",
      referenceApproach: "$a_2=2$，$f(x)=3x+2x^2$，$f'(x)=3+4x$，故 $f'(-2)=3-8=-5$。",
    },
  },
  coachScript: {
    openingMessage: "这道数列大题两问咬合得特别紧！先看第 (1) 问：把递推式两边同乘 $n(n+1)$ 得到什么？由此写出 $na_n$ 的通项！",
    checkpoints: [
      {
        id: "q16-25a-cp-1",
        title: "证明 $\\{na_n\\}$ 为等差数列",
        prompt: "写出整理后的递推式和 $na_n$ 的通项公式。",
        expectedKeywords: ["n+2", "1", "3", "等差"],
        successFeedback: "漂亮！$(n+1)a_{n+1}-na_n=1$，首项 $3$ 公差 $1$，故 $na_n=n+2$！",
        diagnostics: {
          missed_condition: "别漏写验证首项 $1\\cdot a_1=3$，否则证明步骤不完整。",
          wrong_model: "两边同乘最简公分母 $n(n+1)$ 去分母即可。",
          tool_conversion_stuck: "右边的 $\\frac{a_n}{n+1}$ 乘 $n(n+1)$ 变成 $na_n$，左边变成 $(n+1)a_{n+1}$。",
          calculation_slip: "公差为 $1$，首项为 $3$，通项 $na_n=3+(n-1)=n+2$。",
        },
      },
      {
        id: "q16-25a-cp-2",
        title: "求 f'(-2) 并代入小值验算",
        prompt: "写出 $f'(-2)$ 的最终化简结果（用 $m$ 表示）。",
        expectedKeywords: ["7/9", "3m+7", "(-2)^m"],
        successFeedback: "满分通关！$f'(-2)=\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m$，而且代 $m=1$ 得 $3$、代 $m=2$ 得 $-5$ 完美通过！",
        diagnostics: {
          missed_condition: "注意 $f'(-2)$ 的公比是 $-2$，错位相减左边是 $S-(-2S)=3S$。",
          wrong_model: "求导得 $\\sum_{n=1}^m (n+2)(-2)^{n-1}$，可选错位相减、待定系数裂项或先和后导。",
          tool_conversion_stuck: "算完记得代 $m=1$（应得 $3$）和 $m=2$（应得 $-5$）校验符号！",
          calculation_slip: "分母是 $9$ 不是 $3$，最终结果是 $\\frac{7}{9}-\\frac{3m+7}{9}(-2)^m$。",
        },
      },
    ],
    closingSummary: [
      "分式递推式先同乘最简公分母，常能直接露出等差结构 $(n+1)a_{n+1}-na_n=d$。",
      "等差×等比求和有三大通法：错位相减、待定系数裂项、先和后导。",
      "含 $m$ 的求和答案算完务必代 $m=1,2$ 验算，可 $100\\%$ 拦截符号失误。",
    ],
    variantQuestion: "当 $m=2$ 时，请口述 $a_2$ 与 $f'(-2)$ 的数值各是多少？",
  },
};
