/**
 * @file src/data/gaokaoFinale/2023-xkb1-math-19.ts
 * @description 2023 年新课标 I 卷数学第 19 题（12 分，函数与导数 · 含参最值与二次构造）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB1_MATH_19: FinaleProblem = {
  id: "2023-xkb1-math-19",
  subject: "math",
  year: 2023,
  paper: "新课标I卷",
  questionNumber: 19,
  totalScore: 12,
  category: "free-response",
  questionFormat: "free-response",
  title: "指数含参函数单调性分类讨论与最小值二次求导证明",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 含参最值与二次构造",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2023-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 4 页",
  stem: [
    "已知函数 $f(x)=a(e^x+a)-x$。",
    "(1) 讨论 $f(x)$ 的单调性；",
    "(2) 证明：当 $a>0$ 时，$f(x)>2\\ln a+\\frac{3}{2}$。",
  ].join("\n"),
  officialAnswer: [
    "(1) 当 $a\\le 0$ 时，$f(x)$ 在 $\\mathbb{R}$ 上单调递减；当 $a>0$ 时，$f(x)$ 在 $(-\\infty,-\\ln a)$ 上单调递减，在 $(-\\ln a,+\\infty)$ 上单调递增；",
    "(2) 见解析（求得 $f(x)_{\\min}=a^2+1+\\ln a$，再证 $g(a)=a^2-\\ln a-\\frac{1}{2}$ 的最小值 $\\frac{\\ln 2}{2}>0$）。",
  ].join("\n"),
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页第 4 页核对并独立验算：当 $a>0$ 时 $x_0=-\\ln a$，代入 $f(x_0)=a\\cdot\\frac{1}{a}+a^2+\\ln a=a^2+1+\\ln a$；作差得 $g(a)=a^2-\\ln a-\\frac{1}{2}$，在 $a=\\frac{\\sqrt{2}}{2}$ 取最小值 $\\frac{\\ln 2}{2}>0$。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "含参指数函数单调性分类讨论",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "$f'(x)=ae^x-1$，因 $e^x>0$ 恒成立，只需按 $a\\le 0$（恒负）与 $a>0$（唯一零点 $x=-\\ln a$）分两类。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
        {
          name: "主元转换（将参数 $a$ 视作自变量）",
          textbookModule: "选择性必修第二册 · 第五章 导数与不等式证明",
          coreIdea:
            "把 $f(x)>2\\ln a+\\frac{3}{2}$ 转化为 $f(x)_{\\min}>2\\ln a+\\frac{3}{2}$，瞬间消去 $x$，化为只含 $a$ 的新函数 $g(a)>0$。",
          relatedRoute: "/constant-single",
          relatedRouteLabel: "打开参变分离与最值实验室",
        },
        {
          name: "超越函数最值判定",
          textbookModule: "选择性必修第二册 · 第五章 函数的最大（小）值与导数",
          coreIdea:
            "对 $g(a)=a^2-\\ln a-\\frac{1}{2}\\,(a>0)$ 求导得 $g'(a)=\\frac{2a^2-1}{a}$，在 $a=\\frac{\\sqrt{2}}{2}$ 取最小值 $\\frac{\\ln 2}{2}>0$。",
          relatedRoute: "/derivative-transcendental",
          relatedRouteLabel: "打开超越函数放缩实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（第 (1) 问极小值 $\\to$ 消去 $x$）：把驻点 $x=-\\ln a$ 代入原函数，$a\\cdot e^{-\\ln a}=a\\cdot\\frac{1}{a}=1$ 完美约掉指数！",
        "接口 2（常数抵消 $\\to$ 干净利落）：$g\\left(\\frac{\\sqrt{2}}{2}\\right)=\\frac{1}{2}-\\ln\\frac{\\sqrt{2}}{2}-\\frac{1}{2}=\\frac{\\ln 2}{2}>0$，连小数估算都不用！",
      ],
      disguises: [
        "双变量视觉压力：同时出现 $x$ 和 $a$，若试图强行分离参数或移项凑同构反而绕远；老老实实用第 (1) 问求最小值消掉 $x$ 最稳最准。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)=a(e^x+a)-x$，讨论单调性",
        triggeredModel: "一阶导数符号与参数分类",
        hiddenTrap: "记住 $a^2$ 是常数项，求导后消失；不要漏掉 $a=0$ 这一边界（归入 $a\\le 0$ 一起讨论即可）。",
        firstAction: "求导 $f'(x)=ae^x-1$，分 $a\\le 0$ 与 $a>0$ 两类讨论。",
      },
      {
        signal: "当 $a>0$ 时证明 $f(x)>2\\ln a+\\frac{3}{2}$",
        triggeredModel: "先求 $f(x)_{\\min}$ 消 $x$，再构 $g(a)$ 求导",
        hiddenTrap: "代入 $x=-\\ln a$ 时务必仔细处理 $-x=+\\ln a$ 的符号，不要写成 $-\\ln a$。",
        firstAction: "写出 $f(x)_{\\min}=a^2+1+\\ln a$，作差构造 $g(a)=a^2-\\ln a-\\frac{1}{2}\\,(a>0)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：求导按 $a\\le 0$ 与 $a>0$ 讨论单调性",
        scorePoint: "约 5 分",
        derivation:
          "函数 $f(x)$ 的定义域为 $\\mathbb{R}$，求导得 $f'(x)=ae^x-1$。\n- 当 $a\\le 0$ 时，因 $e^x>0$，恒有 $ae^x\\le 0$，故 $f'(x)=ae^x-1<0$。因此 $f(x)$ 在 $\\mathbb{R}$ 上单调递减。\n- 当 $a>0$ 时，令 $f'(x)=0$ 得 $e^x=\\frac{1}{a}$，即 $x=-\\ln a$。\n  - 当 $x\\in(-\\infty,-\\ln a)$ 时，$f'(x)<0$，$f(x)$ 单调递减；\n  - 当 $x\\in(-\\ln a,+\\infty)$ 时，$f'(x)>0$，$f(x)$ 单调递增。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：消去 $x$ 后构造 $g(a)$ 二次求导证正",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "第 (1) 问已经把 $f(x)$ 的唯一极小值点兼最小值点摆在眼前。直接把 $x=-\\ln a$ 代进去消掉 $x$，不等式立刻退化为单变量 $a$ 的常规导数题。",
        derivation:
          "当 $a>0$ 时，由 (1) 知 $f(x)$ 在 $x=-\\ln a$ 处取得最小值：\n$f(x)\\ge f(-\\ln a)=a\\left(e^{-\\ln a}+a\\right)-(-\\ln a)=a\\left(\\frac{1}{a}+a\\right)+\\ln a=a^2+1+\\ln a.$\n要证 $f(x)>2\\ln a+\\frac{3}{2}$，只需证明 $a^2+1+\\ln a>2\\ln a+\\frac{3}{2}$，即证明\n$g(a)=a^2-\\ln a-\\frac{1}{2}>0\\quad(a>0).$\n对 $g(a)$ 求导得 $g'(a)=2a-\\frac{1}{a}=\\frac{2a^2-1}{a}$。在 $(0,+\\infty)$ 上令 $g'(a)=0$，解得 $a=\\frac{\\sqrt{2}}{2}$。\n- 当 $a\\in\\left(0,\\frac{\\sqrt{2}}{2}\\right)$ 时，$g'(a)<0$，$g(a)$ 单调递减；\n- 当 $a\\in\\left(\\frac{\\sqrt{2}}{2},+\\infty\\right)$ 时，$g'(a)>0$，$g(a)$ 单调递增。\n故 $g(a)$ 在 $a=\\frac{\\sqrt{2}}{2}$ 处取得最小值：\n$g(a)\\ge g\\left(\\frac{\\sqrt{2}}{2}\\right)=\\frac{1}{2}-\\ln\\left(2^{-\\frac{1}{2}}\\right)-\\frac{1}{2}=\\frac{\\ln 2}{2}>0.$\n因此 $f(x)>2\\ln a+\\frac{3}{2}$ 得证。",
        extensionNote:
          "也可利用切线放缩 $\\ln t\\le t-1$ 快速验算：$a^2-\\ln a-\\frac{1}{2}=a^2-\\frac{1}{2}\\ln(a^2)-\\frac{1}{2}$，令 $t=2a^2>0$，则原式 $=\\frac{1}{2}(t-\\ln t-1+\\ln 2)\\ge\\frac{\\ln 2}{2}>0$，一步交叉核对无误！",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "求导定分类",
        prompt:
          "计算 $f'(x)=ae^x-1$。注意 $e^x>0$ 恒成立，那么 $a$ 在什么范围时 $f'(x)$ 根本没有零点？",
      },
      {
        level: 2,
        stage: "代入驻点消元",
        prompt:
          "当 $a>0$ 时把唯一最小值点 $x=-\\ln a$ 代入 $f(x)$，注意 $e^{-\\ln a}=\\frac{1}{a}$ 和 $-(-\\ln a)=+\\ln a$，最小值是多少？",
      },
      {
        level: 3,
        stage: "主元转换求导",
        prompt:
          "与右端 $2\\ln a+\\frac{3}{2}$ 作差得到 $g(a)=a^2-\\ln a-\\frac{1}{2}$。对 $a$ 求导找出它的最小值点，检查最小值是否严格大于 $0$！",
      },
    ],
    microVariant: {
      title: "检查右端常数 $\\frac{3}{2}$ 最大能提到多少",
      statement:
        "保持 $a>0$ 与 $f(x)=a(e^x+a)-x$ 不变，若要 $f(x)\\ge 2\\ln a+m$ 恒成立，求实数 $m$ 的最大值。",
      oralRequirement:
        "只需口述：将 $g\\left(\\frac{\\sqrt{2}}{2}\\right)=\\frac{\\ln 2}{2}$ 用回来，最大常数 $m$ 等于多少？",
      referenceApproach:
        "因为 $a^2+1+\\ln a-2\\ln a=a^2-\\ln a+1\\ge 1+\\frac{1}{2}+\\frac{\\ln 2}{2}=\\frac{3+\\ln 2}{2}$，故最大常数 $m=\\frac{3+\\ln 2}{2}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道 2023 导数大题是非常规范的“两步求最值”母题。先看第 (1) 问：对 $f(x)=a(e^x+a)-x$ 求导得到 $f'(x)=ae^x-1$，应该按参数 $a$ 的哪两个区间分类讨论？",
    checkpoints: [
      {
        id: "q19-23a-cp-1",
        title: "分类讨论单调性并求最小值",
        prompt:
          "请写出分类区间、$a>0$ 时的唯一驻点 $x$，以及 $f(x)$ 的最小值表达式。",
        expectedKeywords: ["a<=0", "a>0", "-ln a", "a^2+1+ln a", "ln a"],
        successFeedback: "完全正确！$a\\le 0$ 恒减；$a>0$ 时在 $x=-\\ln a$ 取最小值 $f(-\\ln a)=a^2+1+\\ln a$。",
        diagnostics: {
          missed_condition:
            "记住 $a=0$ 时 $f'(x)=-1<0$，可以并入 $a\\le 0$ 一起写。",
          wrong_model:
            "求解 $ae^x-1=0$ 时，因 $e^x>0$，只有 $a>0$ 才有解 $x=-\\ln a$。",
          tool_conversion_stuck:
            "代入 $x=-\\ln a$：先算 $a\\cdot e^{-\\ln a}=a\\cdot\\frac{1}{a}=1$，再加上 $a^2$ 和 $-(-\\ln a)$？",
          calculation_slip:
            "注意最后一项是 $-x=-(-\\ln a)=+\\ln a$，不是 $-\\ln a$。",
        },
      },
      {
        id: "q19-23a-cp-2",
        title: "构造 $g(a)$ 证明不等式",
        prompt:
          "作差得 $g(a)=a^2-\\ln a-\\frac{1}{2}\\,(a>0)$。求导算出最小值点 $a$ 和最小值 $g_{\\min}$ 分别是多少？",
        expectedKeywords: ["√2/2", "1/√2", "ln2/2", "ln 2"],
        successFeedback: "通关！在 $a=\\frac{\\sqrt{2}}{2}$ 取最小值 $\\frac{\\ln 2}{2}>0$，不等式得证！",
        diagnostics: {
          missed_condition:
            "题目限定 $a>0$，所以解 $g'(a)=\\frac{2a^2-1}{a}=0$ 时只取正根。",
          wrong_model:
            "把 $a$ 当成新的自变量求导，证它的全局最小值严格大于 $0$。",
          tool_conversion_stuck:
            "解 $2a^2=1$ 得 $a=\\frac{\\sqrt{2}}{2}$，代回 $a^2-\\ln a-\\frac{1}{2}$？",
          calculation_slip:
            "化简 $-\\ln\\frac{\\sqrt{2}}{2}=-\\ln(2^{-1/2})=\\frac{\\ln 2}{2}$，常数 $\\frac{1}{2}-\\frac{1}{2}=0$。",
        },
      },
    ],
    closingSummary: [
      "含参导数遇到 $ae^x-1$ 结构，按 $a\\le 0$ 与 $a>0$ 两类讨论最干净。",
      "含双变量的恒成立不等式，优先用第 (1) 问的最小值消去主变量 $x$，再将参数 $a$ 视作新自变量。",
      "化简含根号的对数时写成幂次形式（如 $\\frac{\\sqrt{2}}{2}=2^{-1/2}$），符号不易出错。",
    ],
    variantQuestion:
      "若改求使 $f(x)\\ge 2\\ln a+m$ 对 $a>0$ 恒成立的最大常数 $m$，请口述答案是多少？",
  },
};
