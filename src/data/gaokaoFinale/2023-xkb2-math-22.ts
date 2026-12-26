/**
 * @file src/data/gaokaoFinale/2023-xkb2-math-22.ts
 * @description 2023 年新课标 II 卷数学第 22 题（12 分，函数与导数 · 三角不等式引理与偶函数极值点）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB2_MATH_22: FinaleProblem = {
  id: "2023-xkb2-math-22",
  subject: "math",
  year: 2023,
  paper: "新课标II卷",
  questionNumber: 22,
  totalScore: 12,
  category: "free-response",
  questionFormat: "free-response",
  title: "三角双侧不等式引理与偶函数极大值点充要范围",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 三角不等式引理与偶函数极值点",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 选择性必修第二册",
  sourcePdf: "高考真题/2023-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 7 页",
  stem: [
    "(1) 证明：当 $0<x<1$ 时，$x-x^2<\\sin x<x$；",
    "(2) 已知函数 $f(x)=\\cos ax-\\ln(1-x^2)$，若 $x=0$ 是 $f(x)$ 的极大值点，求 $a$ 的取值范围。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（利用一阶导数与辅助函数单调性分别证两侧不等式）；",
    "(2) $(-\\infty,-\\sqrt{2})\\cup(\\sqrt{2},+\\infty)$。",
  ].join("\n"),
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页第 7 页核对并独立验算：最终答案 $(-\\infty,-\\sqrt{2})\\cup(\\sqrt{2},+\\infty)$ 正确；原 PDF 第 7 页解析跳用了超纲高阶记号且遗漏了临界边界 $a=\\pm\\sqrt{2}$ 与充分性证明。已全部重构为严格调用第 (1) 问双侧放缩引理的 2019 新课标满分证明。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "一阶导数与辅助函数单调性证不等式",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "右侧 $h(x)=\\sin x-x$ 一次求导即得；左侧 $g(x)=\\sin x-x+x^2$ 通过设 $u(x)=g'(x)$ 再次求导证明 $g'(x)>0$。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
        {
          name: "超越三角放缩引理调用",
          textbookModule: "选择性必修第二册 · 第五章 导数综合放缩",
          coreIdea:
            "第 (1) 问给的 $x-x^2<\\sin x<x$ 就是第 (2) 问的左右钳子：右侧封死 $0<a\\le\\sqrt{2}$，左侧打开 $a>\\sqrt{2}$！",
          relatedRoute: "/derivative-transcendental",
          relatedRouteLabel: "打开超越函数放缩实验室",
        },
        {
          name: "偶函数对称性与参数对称归约",
          textbookModule: "必修第一册 · 第三章 函数的概念与性质",
          coreIdea:
            "$f(-x)=f(x)$ 且将 $a$ 换为 $-a$ 函数不变，于是只需在 $a\\ge 0$ 与 $x>0$ 右邻域上判别 $f'(x)$ 的正负！",
          relatedRoute: "/function-parity",
          relatedRouteLabel: "打开函数奇偶性实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（引理左右分工）：在 $f'(x)=\\frac{2x}{1-x^2}-a\\sin(ax)$ 中，若要证 $f'(x)>0$（排除 $0<a\\le\\sqrt{2}$）就用引理**右半边** $\\sin(ax)<ax$；若要证 $f'(x)<0$（确认 $a>\\sqrt{2}$）就用引理**左半边** $\\sin(ax)>ax-(ax)^2$！",
        "接口 2（小邻域 $\\delta$ 锁死符号）：因 $x=0$ 是极大值点只需**某个**小邻域 $(-\\delta,\\delta)$ 满足左增右减，当 $a>\\sqrt{2}$ 时精确取 $\\delta=\\min\\left\\{\\frac{1}{2},\\frac{1}{a},\\frac{a^2-2}{a^3+3}\\right\\}$ 即可无漏洞收尾！",
      ],
      disguises: [
        "临界边界 $a=\\pm\\sqrt{2}$ 最易丢分：不能只看 $2-a^2$ 的符号就猜开区间，必须利用 $\\frac{2}{1-x^2}>2$ 严格推出 $a=\\sqrt{2}$ 时 $f'(x)>0$（$x=0$ 是极小值点而非极大值点）。",
      ],
    },
    conditionTable: [
      {
        signal: "(1) 证明当 $0<x<1$ 时 $x-x^2<\\sin x<x$",
        triggeredModel: "分别构造函数求导（辅助函数 $u(x)=g'(x)$）",
        hiddenTrap: "大题解答按高中课标书写，构造辅助函数 $u(x)=g'(x)$ 并对 $u(x)$ 求导证明单调递增。",
        firstAction: "先证 $h(x)=\\sin x-x$ 递减得右侧；再设 $g(x)=\\sin x-x+x^2$ 与 $u(x)=g'(x)$ 证左侧。",
      },
      {
        signal: "(2) $f(x)=\\cos ax-\\ln(1-x^2)$，$x=0$ 是极大值点，求 $a$ 范围",
        triggeredModel: "双对称归约（$a\\ge 0,\\,x>0$）+ 双向调用第 (1) 问引理",
        hiddenTrap: "不要遗漏排除 $a=0$ 和临界 $a=\\sqrt{2}$；也不要忘记最后由 $a$ 的偶对称性补上负半轴 $(-\\infty,-\\sqrt{2})$！",
        firstAction: "说明 $f(x)$ 为偶函数且 $f$ 关于 $a$ 偶对称，设 $a\\ge 0$，写出 $f'(x)=\\frac{2x}{1-x^2}-a\\sin(ax)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：用一阶导与辅助函数 $u(x)=g'(x)$ 证双侧不等式",
        scorePoint: "约 4 分",
        derivation:
          "1. **证明右侧 $\\sin x<x$**：设 $h(x)=\\sin x-x\\,(x\\in[0,1])$，求导得 $h'(x)=\\cos x-1\\le 0$（仅在 $x=0$ 处取等）。故 $h(x)$ 在 $[0,1]$ 上严格递减，当 $0<x<1$ 时 $h(x)<h(0)=0$，即 $\\sin x<x$。\n2. **证明左侧 $x-x^2<\\sin x$**：设 $g(x)=\\sin x-x+x^2\\,(x\\in[0,1])$，求导并记 $u(x)=g'(x)=\\cos x-1+2x$。对 $u(x)$ 求导得 $u'(x)=2-\\sin x>0$，故 $u(x)$ 在 $[0,1]$ 上严格递增。因此当 $0<x<1$ 时 $g'(x)=u(x)>u(0)=0$，继而 $g(x)$ 在 $[0,1]$ 上严格递增，故 $g(x)>g(0)=0$，即 $x-x^2<\\sin x$。\n综上，当 $0<x<1$ 时，$x-x^2<\\sin x<x$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问前段：偶对称归约并排除 $0\\le a\\le\\sqrt{2}$",
        scorePoint: "约 4 分",
        derivation:
          "函数 $f(x)=\\cos ax-\\ln(1-x^2)$ 的定义域为 $(-1,1)$，且满足 $f(-x)=f(x)$（偶函数）。又将 $a$ 换成 $-a$ 时 $\\cos(-ax)=\\cos ax$，函数表达式完全不变，故先设 $a\\ge 0$。\n求导得 $f'(x)=\\frac{2x}{1-x^2}-a\\sin(ax)$。\n- **情形 ①：$a=0$**。对任意 $x\\in(0,1)$，$f'(x)=\\frac{2x}{1-x^2}>0$，由偶性知 $f$ 在 $(-1,0)$ 递减、$(0,1)$ 递增，故 $x=0$ 为极小值点，舍去。\n- **情形 ②：$0<a\\le\\sqrt{2}$**。取 $r=\\min\\left\\{1,\\frac{1}{a}\\right\\}>0$，对任意 $x\\in(0,r)$ 有 $0<ax<1$。调用 (1) 右侧不等式 $\\sin(ax)<ax$ 及 $0<1-x^2<1$，得：\n  $f'(x)=\\frac{2x}{1-x^2}-a\\sin(ax)>\\frac{2x}{1-x^2}-a^2x=x\\left(\\frac{2}{1-x^2}-a^2\\right)>x(2-a^2)\\ge 0.$\n  由偶性知 $f$ 在 $(-r,0)$ 递减、$(0,r)$ 递增，故 $x=0$ 为极小值点而非极大值点，舍去。",
      },
      {
        id: "step-3",
        title: "第 (2) 问后段：调用引理左侧严密证明 $a>\\sqrt{2}$ 成立",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "想证明 $a>\\sqrt{2}$ 时 $x=0$ 确实是极大值点，只需证明在某个足够小的右侧区间 $(0,\\delta)$ 内恒有 $f'(x)<0$！此时正好把第 (1) 问的**左半边** $\\sin(ax)>ax-(ax)^2$ 代进去，把所有高阶小量打包压在 $(a^2-2)$ 之下。",
        derivation:
          "- **情形 ③：$a>\\sqrt{2}$**。此时 $a^2-2>0$，取\n  $\\delta=\\min\\left\\{\\frac{1}{2},\\;\\frac{1}{a},\\;\\frac{a^2-2}{a^3+3}\\right\\}>0.$\n  对任意 $x\\in(0,\\delta)$，有 $0<x<\\frac{1}{2}$ 且 $0<ax<1$。调用 (1) 左侧不等式 $\\sin(ax)>ax-a^2x^2$，得：\n  $f'(x)=\\frac{2x}{1-x^2}-a\\sin(ax)<\\frac{2x}{1-x^2}-a(ax-a^2x^2)$\n  $=x\\left(\\frac{2}{1-x^2}-a^2+a^3x\\right)=x\\left[(2-a^2)+\\frac{2x^2}{1-x^2}+a^3x\\right].$\n  因为 $0<x<\\frac{1}{2}$，有 $1-x^2>\\frac{3}{4}$ 且 $x^2<\\frac{1}{2}x$，从而 $\\frac{2x^2}{1-x^2}<\\frac{8}{3}x^2<\\frac{4}{3}x<3x$。代入上式得：\n  $f'(x)<x\\left[(2-a^2)+(a^3+3)x\\right]<x\\left[(2-a^2)+(a^3+3)\\cdot\\frac{a^2-2}{a^3+3}\\right]=0.$\n  由偶函数对称性知 $f(x)$ 在 $(-\\delta,0)$ 上单调递增，在 $(0,\\delta)$ 上单调递减，故 $x=0$ 是 $f(x)$ 的极大值点！\n结合参数关于 $a=0$ 的对称性，所求 $a$ 的取值范围为 $(-\\infty,-\\sqrt{2})\\cup(\\sqrt{2},+\\infty)$。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "证明第 (1) 问",
        prompt:
          "右侧设 $h(x)=\\sin x-x$ 一次求导即得；左侧设 $g(x)=\\sin x-x+x^2$，再设 $u(x)=g'(x)$ 对 $u$ 求一次导看看正负！",
      },
      {
        level: 2,
        stage: "利用双对称",
        prompt:
          "注意到 $f(x)$ 是偶函数，而且把 $a$ 换成 $-a$ 完全不变。先设 $a\\ge 0$，写出 $f'(x)=\\frac{2x}{1-x^2}-a\\sin(ax)$！",
      },
      {
        level: 3,
        stage: "用引理右侧卡边界",
        prompt:
          "当 $0<a\\le\\sqrt{2}$ 时，把引理右半边 $\\sin(ax)<ax$ 代入 $f'(x)$，配合 $\\frac{2}{1-x^2}>2$ 就能证出 $f'(x)>0$！",
      },
      {
        level: 4,
        stage: "用引理左侧定充分性",
        prompt:
          "当 $a>\\sqrt{2}$ 时，代入引理左半边 $\\sin(ax)>ax-a^2x^2$，限制 $x<\\frac{1}{2}$ 把 $\\frac{2x^2}{1-x^2}$ 放缩成 $3x$，取够小的 $\\delta$ 即可锁死 $f'(x)<0$！",
      },
    ],
    microVariant: {
      title: "检查若将 $f(x)$ 改为 $\\cos ax-\\ln(1-2x^2)$ 时的临界值",
      statement:
        "保持 $x=0$ 为极大值点的要求不变，将第 (2) 问中的函数改为 $f(x)=\\cos ax-\\ln(1-2x^2)$。",
      oralRequirement:
        "只需口述：此时临界值 $|a|$ 会从 $\\sqrt{2}$ 变成多少？",
      referenceApproach:
        "此时 $f'(x)=\\frac{4x}{1-2x^2}-a\\sin(ax)$，套用 $\\sin(ax)\\approx ax$ 可见常数 $2$ 变为 $4$，因此临界值变为 $|a|=2$，范围为 $(-\\infty,-2)\\cup(2,+\\infty)$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道压轴题第 (1) 问的两边放缩，就是专门替你准备的“左右钳子”。先证第 (1) 问右侧：$h(x)=\\sin x-x$ 的导数符号是什么？左侧设 $g(x)=\\sin x-x+x^2$ 后，设 $u(x)=g'(x)$，算算 $u'(x)$ 的符号？",
    checkpoints: [
      {
        id: "q22-23b-cp-1",
        title: "完成第 (1) 问双侧证明",
        prompt:
          "写出 $h'(x)=\\cos x-1$ 与 $u'(x)=2-\\sin x$ 在 $(0,1)$ 上的正负符号。",
        expectedKeywords: ["小于0", "大于0", "递减", "递增", "负", "正"],
        successFeedback: "完全正确！$h'(x)<0$ 得 $\\sin x<x$，$u'(x)=2-\\sin x>0$ 两次递增得 $x-x^2<\\sin x$。",
        diagnostics: {
          missed_condition:
            "记住在端点 $x=0$ 处 $h(0)=0,u(0)=0,g(0)=0$，单调性直接推出 $(0,1)$ 上的严格不等号。",
          wrong_model:
            "设辅助函数 $u(x)=g'(x)$ 并对 $u(x)$ 求导，符合高中一阶导规范。",
          tool_conversion_stuck:
            "因为 $\\cos x\\le 1$ 且 $\\sin x\\le 1$，判断 $\\cos x-1$ 与 $2-\\sin x$ 的符号？",
          calculation_slip:
            "核对 $g'(x)=\\cos x-1+2x$，再求导得 $u'(x)=-\\sin x+2>0$。",
        },
      },
      {
        id: "q22-23b-cp-2",
        title: "双对称排除 $0\\le a\\le\\sqrt{2}$",
        prompt:
          "设 $a\\ge 0$，$f'(x)=\\frac{2x}{1-x^2}-a\\sin(ax)$。调用引理右侧 $\\sin(ax)<ax$ 后，为什么 $a=\\sqrt{2}$ 也必须舍去？",
        expectedKeywords: ["大于2", "2/(1-x^2)>2", "极小值", "大于0", "f'(x)>0"],
        successFeedback: "极其严密！因 $x>0$ 时 $\\frac{2}{1-x^2}>2\\ge a^2$，所以 $a=\\sqrt{2}$ 时仍有 $f'(x)>0$，$x=0$ 是极小值点！",
        diagnostics: {
          missed_condition:
            "不要只看 $2-a^2=0$ 就犹豫！由于 $0<1-x^2<1$，分式 $\\frac{2}{1-x^2}$ **严格大于 $2$**。",
          wrong_model:
            "取 $x\\in(0,\\min\\{1,\\frac{1}{a}\\})$ 确保 $0<ax<1$，即可合法调用第 (1) 问右半边。",
          tool_conversion_stuck:
            "代入后 $f'(x)>x\\left(\\frac{2}{1-x^2}-a^2\\right)$，当 $a=\\sqrt{2}$ 时括号里正还是负？",
          calculation_slip:
            "括号里是 $\\frac{2x^2}{1-x^2}>0$，故 $f'(x)>0$，偶函数左减右增是极小值点。",
        },
      },
      {
        id: "q22-23b-cp-3",
        title: "调用左侧定充分性并写全范围",
        prompt:
          "当 $a>\\sqrt{2}$ 时调用引理左侧 $\\sin(ax)>ax-a^2x^2$ 可在小区间 $(0,\\delta)$ 证得 $f'(x)<0$。结合对称性，最终 $a$ 的范围是什么？",
        expectedKeywords: ["-√2", "√2", "(-∞,-√2)", "(√2,+∞)", "开区间"],
        successFeedback: "通关！别忘补上负半轴，最终范围是 $(-\\infty,-\\sqrt{2})\\cup(\\sqrt{2},+\\infty)$！",
        diagnostics: {
          missed_condition:
            "别忘开头设了 $a\\ge 0$，最后务必靠 $\\cos(-ax)=\\cos ax$ 补上对称的负半轴！",
          wrong_model:
            "因 $a=\\pm\\sqrt{2}$ 已被排除，两端必须是开区间。",
          tool_conversion_stuck:
            "代入后 $f'(x)<x[(2-a^2)+\\frac{2x^2}{1-x^2}+a^3x]$，在 $0<x<\\frac{1}{2}$ 下能压到负数吗？",
          calculation_slip:
            "完整答案是 $(-\\infty,-\\sqrt{2})\\cup(\\sqrt{2},+\\infty)$，两边都不含端点。",
        },
      },
    ],
    closingSummary: [
      "证明 $x-x^2<\\sin x<x$ 时用辅助函数 $u(x)=g'(x)$ 写清两次递增，完全符合 2019 新课标规范。",
      "第 (1) 问的双侧不等式就是第 (2) 问的左右钳子：右侧封死 $0<a\\le\\sqrt{2}$，左侧打开 $a>\\sqrt{2}$。",
      "函数与参数同时具备偶对称时，先在 $a\\ge 0,x>0$ 完成严密判定，最后千万记得补回负半轴。",
    ],
    variantQuestion:
      "若把函数改为 $f(x)=\\cos ax-\\ln(1-2x^2)$，请口述临界值 $|a|$ 会从 $\\sqrt{2}$ 变成多少？",
  },
};
