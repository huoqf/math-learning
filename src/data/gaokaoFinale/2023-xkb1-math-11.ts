/**
 * @file src/data/gaokaoFinale/2023-xkb1-math-11.ts
 * @description 2023 年新课标 I 卷数学第 11 题（5 分，多选小压轴 · 抽象函数方程）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB1_MATH_11: FinaleProblem = {
  id: "2023-xkb1-math-11",
  subject: "math",
  year: 2023,
  paper: "新课标I卷",
  questionNumber: 11,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "乘法型抽象函数方程的赋值奇偶性与极值反例",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 抽象函数方程",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2023-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "已知函数 $f(x)$ 的定义域为 $\\mathbb{R}$，$f(xy)=y^2 f(x)+x^2 f(y)$，则（  ）",
    "A. $f(0)=0$    B. $f(1)=0$",
    "C. $f(x)$ 是偶函数    D. $x=0$ 为 $f(x)$ 的极小值点",
  ].join("\n"),
  officialAnswer: "ABC。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页第 2 页核对并独立验算：依次赋值 $(0,0)$、$(1,1)$、$(-1,-1)$ 与 $(x,-1)$ 可得 A、B、C 均成立；主反例 $f(x)=x^2\\ln|x|$（补充定义 $f(0)=0$）使 $x=0$ 为严格极大值点，可无争议地否定 D（按人教 A 版严格极值定义，常函数 $f(x)\\equiv 0$ 亦无极小值点），故正确选项为 ABC。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "抽象函数方程的特值赋值与奇偶性判定",
          textbookModule: "必修第一册 · 第三章 函数的概念与性质",
          coreIdea:
            "通过选取对称特殊值 $0,1,-1$ 逐层锁定 $f(0),f(1),f(-1)$，再令 $y=-1$ 验证 $f(-x)=f(x)$。",
          relatedRoute: "/function-parity",
          relatedRouteLabel: "打开函数奇偶性实验室",
        },
        {
          name: "对数函数原型构造反例",
          textbookModule: "必修第一册 · 第四章 对数函数",
          coreIdea:
            "两边同除以 $x^2y^2$ 识别出 $\\frac{f(xy)}{x^2y^2}=\\frac{f(x)}{x^2}+\\frac{f(y)}{y^2}$，立刻想到对数原型 $f(x)=x^2\\ln|x|$。",
          relatedRoute: "/function-logarithmic",
          relatedRouteLabel: "打开对数函数实验室",
        },
        {
          name: "极值点定义的严格辨析",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "主反例 $f(x)=x^2\\ln|x|$（$f(0)=0$）在 $x=0$ 处取严格极大值，无论采用严格还是非严格极值定义都能推翻 D；按人教 A 版严格极值定义，常函数 $f(x)\\equiv 0$ 也可辅助否定 D。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（赋值接力 $\\to$ 奇偶闭环）：$f(0)=0 \\to f(1)=0 \\to f(-1)=0 \\to f(-x)=f(x)$，四步严丝合缝。",
        "接口 2（同除 $x^2y^2$ $\\to$ 对数原型识别）：把陌生抽象式还原为熟悉函数 $x^2\\ln|x|$（或 $-x^2\\ln|x|$），一秒看穿 D 错。",
      ],
      disguises: [
        "隐蔽反例：如果只会代常函数 $f(x)\\equiv 0$，有时会怀疑“有没有非零函数也推翻 D”；其实把 $f(x)=x^2\\ln|x|$ 代入，它在 $(-1,1)$ 除 $0$ 外全是负数，$x=0$ 反而是极大值点！",
      ],
    },
    conditionTable: [
      {
        signal: "对任意 $x,y\\in\\mathbb{R}$ 有 $f(xy)=y^2 f(x)+x^2 f(y)$",
        triggeredModel: "特值赋值法（$0,1,-1$）",
        hiddenTrap: "判偶性前务必先说明定义域 $\\mathbb{R}$ 关于原点对称，且先求出 $f(-1)=0$ 才能消掉 $x^2 f(-1)$。",
        firstAction: "依次代入 $(x,y)=(0,0),(1,1),(-1,-1)$，再代入 $y=-1$。",
      },
      {
        signal: "选项 D 断言“$x=0$ 为 $f(x)$ 的极小值点”",
        triggeredModel: "同除变量识别原型 + 构造反例",
        hiddenTrap: "全称性结论只需一个反例即可否决；注意 $f(x)=x^2\\ln|x|$ 在 $x=0$ 处须补充定义 $f(0)=0$。",
        firstAction: "优先构造非平凡反例 $g(x)=\\begin{cases}x^2\\ln|x|,&x\\neq 0,\\\\0,&x=0\\end{cases}$；按严格极值定义亦可用 $f(x)\\equiv 0$ 辅助核验。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "逐层赋值验证 A、B、C 均成立",
        scorePoint: "约 3 分",
        derivation:
          "由题意函数定义域为 $\\mathbb{R}$（关于原点对称）：\n- 令 $x=y=0$，得 $f(0)=0+0=0$，故 **A 正确**；\n- 令 $x=y=1$，得 $f(1)=f(1)+f(1)=2f(1)$，故 $f(1)=0$，**B 正确**；\n- 令 $x=y=-1$，得 $f(1)=f(-1)+f(-1)=2f(-1)$，结合 $f(1)=0$ 得 $f(-1)=0$。\n  再令 $y=-1$（$x\\in\\mathbb{R}$ 任意），得 $f(-x)=(-1)^2 f(x)+x^2 f(-1)=f(x)$，故 $f(x)$ 是偶函数，**C 正确**。",
      },
      {
        id: "step-2",
        title: "同除 $x^2y^2$ 识别原型并举反例否决 D",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "抽象函数选择题里遇到“必为极大/极小值点”这种绝对化判断，第一反应是用零函数或找对数原型构造反例。两边除以 $x^2y^2$ 就能看出它就是对数函数穿了件马甲！",
        derivation:
          "对选项 D，当 $x,y\\neq 0$ 时将方程同除以 $x^2y^2$ 得\n$\\frac{f(xy)}{x^2y^2}=\\frac{f(x)}{x^2}+\\frac{f(y)}{y^2}.$\n由此构造主反例 $f(x)=\\begin{cases}x^2\\ln|x|,&x\\neq 0,\\\\0,&x=0.\\end{cases}$ 检验满足全部条件：当 $x,y\\neq 0$ 时 $x^2y^2\\ln|xy|=y^2(x^2\\ln|x|)+x^2(y^2\\ln|y|)$；当 $x=0$ 或 $y=0$ 时两边均为 $0$。而对任意 $x\\in(-1,0)\\cup(0,1)$ 有 $\\ln|x|<0$，故 $f(x)<0=f(0)$，此时 $x=0$ 为**严格极大值点**而非极小值点，无论采用何种极值定义均推翻 D！因此 **D 错误**。\n（注：按 2019 人教 A 版严格极值定义，常函数 $f(x)\\equiv 0$ 无极小值点，亦可作辅助反例。）\n综上，选 ABC。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "基础赋值",
        prompt:
          "分别把 $(x,y)$ 代成 $(0,0)$、$(1,1)$、$(-1,-1)$，能依次求出哪三个函数值？",
      },
      {
        level: 2,
        stage: "奇偶检验",
        prompt:
          "拿到 $f(-1)=0$ 后，把原方程里的 $y$ 固定为 $-1$，看看 $f(-x)$ 和 $f(x)$ 是什么关系？",
      },
      {
        level: 3,
        stage: "还原原型击破 D",
        prompt:
          "当 $x,y\\neq 0$ 时，把方程两边同时除以 $x^2y^2$，像不像 $\\ln(xy)=\\ln x+\\ln y$？试着用 $f(x)=x^2\\ln|x|$ 判断 $x=0$ 附近的函数值正负！",
      },
    ],
    microVariant: {
      title: "将原型取反为 $f(x)=-x^2\\ln|x|$",
      statement:
        "若定义 $f(x)=\\begin{cases}-x^2\\ln|x|,&x\\neq 0,\\\\0,&x=0\\end{cases}$，检验它是否满足原抽象函数方程？",
      oralRequirement:
        "只需口述：此时 $x=0$ 是该函数的极大值点还是极小值点？",
      referenceApproach:
        "满足原方程；因为 $0<|x|<1$ 时 $-\\ln|x|>0$，故 $f(x)>0=f(0)$，此时 $x=0$ 为极小值点（说明正负反转都能满足方程，因此 D 绝不可能恒成立）。",
    },
  },
  coachScript: {
    openingMessage:
      "遇到抽象函数方程，先别慌着猜解析式，先用特值赋值“敲门”！分别代入 $(0,0)$、$(1,1)$、$(-1,-1)$，你能求出 $f(0),f(1),f(-1)$ 分别等于多少？",
    checkpoints: [
      {
        id: "q11-23a-cp-1",
        title: "赋值判定 A、B、C",
        prompt:
          "写出 $f(0),f(1),f(-1)$ 的值，并利用 $y=-1$ 判断选项 A、B、C 的真假。",
        expectedKeywords: ["0", "偶函数", "ABC", "C对", "C正确"],
        successFeedback: "全对！$f(0)=f(1)=f(-1)=0$，代 $y=-1$ 得 $f(-x)=f(x)$，A、B、C 全部成立。",
        diagnostics: {
          missed_condition:
            "证明偶函数时先核对定义域 $\\mathbb{R}$ 关于原点对称。",
          wrong_model:
            "把 $y=-1$ 代入原式得到 $f(-x)=(-1)^2f(x)+x^2f(-1)$，要先用 $x=y=-1$ 求出 $f(-1)$。",
          tool_conversion_stuck:
            "当 $x=y=-1$ 时方程变成 $f(1)=2f(-1)$，已知 $f(1)=0$，算出 $f(-1)$？",
          calculation_slip:
            "$f(1)=f(1)+f(1)\\implies f(1)=0$，不要误算成 $1$。",
        },
      },
      {
        id: "q11-23a-cp-2",
        title: "构造反例否定选项 D",
        prompt:
          "两边同除 $x^2y^2$ 可识别出非平凡原型 $f(x)=x^2\\ln|x|$（$f(0)=0$）。在 $0<|x|<1$ 时它与 $f(0)$ 谁大？因此选什么？",
        expectedKeywords: ["小于0", "极大", "D错", "ABC", "0"],
        successFeedback: "通关！$0<|x|<1$ 时 $x^2\\ln|x|<0=f(0)$，故 $x=0$ 为严格极大值点，彻底推翻 D，选 ABC！",
        diagnostics: {
          missed_condition:
            "记住要推翻“$x=0$ 为极小值点”，只需找出一个满足方程但不满足极小值定义的函数即可。",
          wrong_model:
            "优先用非平凡原型 $f(x)=x^2\\ln|x|$（$f(0)=0$），它使 $x=0$ 为严格极大值点，可无争议否定 D。",
          tool_conversion_stuck:
            "当 $0<|x|<1$ 时，$\\ln|x|$ 是正数还是负数？乘以 $x^2>0$ 后符号如何？",
          calculation_slip:
            "$\\ln|x|<0$（因 $|x|<1$），所以 $f(x)<0=f(0)$，$x=0$ 是极大值点。",
        },
      },
    ],
    closingSummary: [
      "乘法型抽象函数方程第一动作永远是赋值 $(0,0),(1,1),(-1,-1)$ 并令 $y=-1$ 验奇偶。",
      "两边同除 $x^2y^2$ 能瞬间显形对数结构 $f(x)=c\\cdot x^2\\ln|x|$。",
      "选择题中断言极值类型的选项，优先用非平凡原型 $x^2\\ln|x|$ 造严格反例，避免定义口径争议。",
    ],
    variantQuestion:
      "若改用 $f(x)=-x^2\\ln|x|$（$f(0)=0$），请口述此时 $x=0$ 是极大值点还是极小值点？",
  },
};
