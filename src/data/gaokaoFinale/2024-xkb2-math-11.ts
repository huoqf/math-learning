/**
 * @file src/data/gaokaoFinale/2024-xkb2-math-11.ts
 * @description 2024 年新课标 II 卷数学第 11 题（6 分，多选小压轴 · 三次函数零点极值与对称性）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB2_MATH_11: FinaleProblem = {
  id: "2024-xkb2-math-11",
  subject: "math",
  year: 2024,
  paper: "新课标II卷",
  questionNumber: 11,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "三次函数的零点个数、极值判定与中心对称性",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 三次函数综合",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 选择性必修第二册",
  sourcePdf: "高考真题/2024-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 5 页",
  stem: [
    "设函数 $f(x)=2x^3-3ax^2+1$，则（  ）",
    "A. 当 $a>1$ 时，$f(x)$ 有三个零点",
    "B. 当 $a<0$ 时，$x=0$ 是 $f(x)$ 的极大值点",
    "C. 存在 $a,b$，使得 $x=b$ 为曲线 $y=f(x)$ 的对称轴",
    "D. 存在 $a$，使得点 $(1,f(1))$ 为曲线 $y=f(x)$ 的对称中心",
  ].join("\n"),
  officialAnswer: "AD。",
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页第 5 页核对并独立验算：官方答案 AD 正确；修正原 PDF 解析首行将 $2x^3-3ax^2+1$ 误 OCR 识别为 $2x\\sqrt{3}-3ax\\sqrt{2}+1$ 的排版笔误。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "导数判断三次函数单调性与极值",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "对 $f(x)$ 求导得 $f'(x)=6x(x-a)$，按 $a>0$ 与 $a<0$ 排出两个驻点顺序，即可立刻判断极大值点与极小值点。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
        {
          name: "零点存在定理与三次函数三零点充要条件",
          textbookModule: "必修第一册 · 第四章 函数的零点与方程的解",
          coreIdea:
            "当极大值 $>0$ 且极小值 $<0$ 时，配合两侧异号取点即可严格锁定三个不同实根。",
          relatedRoute: "/function-zero",
          relatedRouteLabel: "打开函数零点实验室",
        },
        {
          name: "函数轴对称与中心对称的恒等检验",
          textbookModule: "必修第一册 · 第三章 函数的概念与性质",
          coreIdea:
            "轴对称验证 $f(b+t)=f(b-t)$；中心对称验证 $f(1+t)+f(1-t)=2f(1)$ 对任意 $t\\in\\mathbb{R}$ 恒成立。",
          relatedRoute: "/function-symmetry",
          relatedRouteLabel: "打开函数对称性实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（一阶导分解 $\\to$ A、B 同步判决）：一次求导 $f'(x)=6x(x-a)$ 同时给出 A 的极值点 $(0,a)$ 与 B 在 $a<0$ 时的增减转折。",
        "接口 2（平移变量 $t=x-1$ $\\to$ C、D 一秒判别）：用定义式 $f(c+t)\\pm f(c-t)$ 展开比较幂次系数，奇次幂决定无轴对称，偶次幂归零锁出 $a=2$。",
      ],
      disguises: [
        "概念混淆陷阱：选项 B 故意倒置 $a<0$ 时 $a$ 与 $0$ 的左右位置，诱导粗心考生以为 $x=0$ 永远是极大值点；实际上 $x=0$ 在右侧，是极小值点。",
      ],
    },
    conditionTable: [
      {
        signal: "选项 A、B：判断 $a>1$ 时零点个数与 $a<0$ 时 $x=0$ 极值类型",
        triggeredModel: "求导因式分解 + 单调性区间表",
        hiddenTrap: "当 $a<0$ 时，$a<0$ 说明 $x=a$ 在左边、$x=0$ 在右边，切勿套用 $a>0$ 的印象。",
        firstAction: "先写 $f'(x)=6x(x-a)$，明确标出两驻点 $0$ 和 $a$ 谁在左、谁在右。",
      },
      {
        signal: "选项 C、D：存在轴对称或以 $(1,f(1))$ 为对称中心",
        triggeredModel: "对称恒等式系数比较法",
        hiddenTrap: "三次函数一定存在对称中心，但绝无对称轴；检验 $(1,f(1))$ 时必须算 $f(1+t)+f(1-t)-2f(1)$。",
        firstAction: "把 $x=1+t$ 和 $x=1-t$ 代入 $f(x)$ 相加消奇次幂，令 $t^2$ 系数为 $0$ 解出 $a$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求导分析 A、B 两项的零点与极值",
        scorePoint: "约 3 分",
        derivation:
          "求导得 $f'(x)=6x^2-6ax=6x(x-a)$。\n- **判断 A（$a>1$）**：两驻点满足 $0<a$，故 $f(x)$ 在 $(-\\infty,0)$ 递增，$(0,a)$ 递减，$(a,+\\infty)$ 递增。极大值 $f(0)=1>0$，极小值 $f(a)=1-a^3<0$。又 $f(-1)=-1-3a<0$，$f(2a)=4a^3+1>0$，由零点存在定理知 $f(x)$ 在 $(-1,0),(0,a),(a,2a)$ 内各恰有一个零点，共 $3$ 个零点，A 正确。\n- **判断 B（$a<0$）**：两驻点满足 $a<0$，故 $f(x)$ 在 $(a,0)$ 递减，$(0,+\\infty)$ 递增，从而 $x=0$ 是极小值点而非极大值点，B 错误。",
      },
      {
        id: "step-2",
        title: "用对称恒等式击穿 C、D 两项",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "判断抽象对称性最稳的方法不是背结论，而是直接写出 $f(c+t)$ 与 $f(c-t)$ 的关系式并比对 $t$ 的各次幂系数，零漏洞。",
        derivation:
          "- **判断 C**：若存在对称轴 $x=b$，则对任意 $t\\in\\mathbb{R}$ 有 $f(b+t)=f(b-t)$。两边比较 $t^3$ 项系数得 $2=-2$，矛盾，故不存在对称轴，C 错误。\n- **判断 D**：检验点 $(1,f(1))$ 是否为对称中心，计算\n$f(1+t)+f(1-t)=2[(1+t)^3+(1-t)^3]-3a[(1+t)^2+(1-t)^2]+2$\n$=2(2+6t^2)-3a(2+2t^2)+2=(12-6a)t^2+6-6a.$\n又 $2f(1)=6-6a$，故 $f(1+t)+f(1-t)-2f(1)=(12-6a)t^2$。当 $a=2$ 时该式对任意 $t\\in\\mathbb{R}$ 恒为 $0$，即点 $(1,f(1))=(1,-3)$ 是曲线的对称中心，D 正确。\n综上，选 AD。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "求导分左右",
        prompt:
          "求出 $f'(x)=6x(x-a)$ 后，当 $a>1$ 和 $a<0$ 时，两个驻点 $0$ 与 $a$ 谁在左边、谁在右边？",
      },
      {
        level: 2,
        stage: "三零点取点",
        prompt:
          "当 $a>1$ 时，已经算出极大值 $f(0)=1>0$ 和极小值 $f(a)=1-a^3<0$，分别在 $0$ 左侧和 $a$ 右侧找一个使 $f(x)<0$ 和 $f(x)>0$ 的点即可锁死三根！",
      },
      {
        level: 3,
        stage: "对称定义检验",
        prompt:
          "选项 C 比较 $f(b+t)$ 与 $f(b-t)$ 的 $t^3$ 系数；选项 D 计算 $f(1+t)+f(1-t)-2f(1)$，令 $t^2$ 的系数为 $0$ 解出 $a$！",
      },
    ],
    microVariant: {
      title: "将对称中心改为 $(2,f(2))$",
      statement:
        "保持 $f(x)=2x^3-3ax^2+1$ 不变，问：当 $a$ 为何值时点 $(2,f(2))$ 为曲线的对称中心？",
      oralRequirement:
        "只需口述：此时 $a$ 等于多少？",
      referenceApproach:
        "根据三次函数 $Ax^3+Bx^2+Cx+D$ 对称中心横坐标为 $-\\frac{B}{3A}=\\frac{a}{2}$，令 $\\frac{a}{2}=2$ 得 $a=4$（也可直接算 $f(2+t)+f(2-t)-2f(2)=(24-6a)t^2=0\\implies a=4$）。",
    },
  },
  coachScript: {
    openingMessage:
      "这道三次函数多选题很经典，全部靠一阶导和对称定义即可拿下。先求导 $f'(x)=6x(x-a)$：请你判断一下，当 $a>1$ 时选项 A 对不对？当 $a<0$ 时 $x=0$ 是极大还是极小值点？",
    checkpoints: [
      {
        id: "q11-24b-cp-1",
        title: "判断选项 A 与 B",
        prompt:
          "写出 $a>1$ 时极大值 $f(0)$ 与极小值 $f(a)$ 的符号，并说明 $a<0$ 时 $x=0$ 的极值类型。",
        expectedKeywords: ["A对", "A正确", "B错", "极小", "1-a^3"],
        successFeedback: "完全正确！$a>1$ 时 $f(0)=1>0,f(a)=1-a^3<0$ 故 A 正确；$a<0$ 时 $x=0$ 在右侧是极小值点故 B 错。",
        diagnostics: {
          missed_condition:
            "留意 $a<0$ 时两驻点大小关系是 $a<0$，所以导数符号顺序是“正—负—正”。",
          wrong_model:
            "先把 $f'(x)=6x(x-a)$ 的两个根画在数轴上，开口向上的抛物线决定导数“两外正、中间负”。",
          tool_conversion_stuck:
            "计算 $f(a)=2a^3-3a^3+1=1-a^3$，当 $a>1$ 时它大于 $0$ 还是小于 $0$？",
          calculation_slip:
            "在 $(a,0)$ 上 $f'(x)<0$、在 $(0,+\\infty)$ 上 $f'(x)>0$，先减后增是极小值点。",
        },
      },
      {
        id: "q11-24b-cp-2",
        title: "判断选项 C 与 D",
        prompt:
          "三次函数有对称轴吗？若 $(1,f(1))$ 是对称中心，令 $f(1+t)+f(1-t)-2f(1)=0$ 恒成立，解出的 $a$ 是多少？",
        expectedKeywords: ["a=2", "2", "D对", "D正确", "C错", "AD"],
        successFeedback: "满分通关！展开得 $(12-6a)t^2=0\\implies a=2$，三次函数无对称轴，故正确选项为 AD！",
        diagnostics: {
          missed_condition:
            "题目问的是“存在 $a$”，只需找到一个满足恒等式的实数 $a$ 即可。",
          wrong_model:
            "检验中心对称用定义式 $f(1+t)+f(1-t)-2f(1)=0$，对比 $t^2$ 项系数。",
          tool_conversion_stuck:
            "分别算 $2(1+t)^3+2(1-t)^3$ 的 $t^2$ 项是 $12t^2$，$-3a(1+t)^2-3a(1-t)^2$ 的 $t^2$ 项是 $-6at^2$，相加令为 $0$？",
          calculation_slip:
            "解 $12-6a=0$ 得 $a=2$，此时对称中心是 $(1,f(1))=(1,-3)$。",
        },
      },
    ],
    closingSummary: [
      "解 $f'(x)=6x(x-a)$ 后永远先在数轴上排清 $0$ 和 $a$ 的左右次序，杜绝极值点反判。",
      "含参三次函数有三个不同零点，核心看极大值 $>0$ 且极小值 $<0$。",
      "奇次最高项的多项式绝无对称轴，而检验对称中心 $(c,f(c))$ 只需把 $f(c+t)+f(c-t)-2f(c)$ 的 $t^2$ 系数归零。",
    ],
    variantQuestion:
      "保持 $f(x)=2x^3-3ax^2+1$ 不变，若要使 $(2,f(2))$ 为对称中心，请口述 $a$ 等于多少？",
  },
};
