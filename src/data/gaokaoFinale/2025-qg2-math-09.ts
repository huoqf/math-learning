/**
 * @file src/data/gaokaoFinale/2025-qg2-math-09.ts
 * @description 2025 年全国二卷数学第 9 题（6 分，多选题 · 等比数列通项与求和）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_09: FinaleProblem = {
  id: "2025-qg2-math-09",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 9,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "正公比等比数列倒推求公比与 $a_n+S_n$ 恒值不变量",
  topic: "sequence",
  topicLabel: "数列 · 等比数列性质",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 4–5 页",
  stem: [
    "记 $S_n$ 为等比数列 $\\{a_n\\}$ 的前 $n$ 项和，$q$ 为 $\\{a_n\\}$ 的公比，$q>0$。若 $S_3=7$，$a_3=1$，则（ ）",
    "A. $q=\\frac{1}{2}$",
    "B. $a_5=\\frac{1}{9}$",
    "C. $S_5=8$",
    "D. $a_n+S_n=8$",
  ].join("\n"),
  officialAnswer: "AD。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》第 5–6 页双源核对：解得 $q=\\frac{1}{2},\\,a_1=4$，故 $a_5=\\frac{1}{4}$、$S_5=\\frac{31}{4}$、$a_n+S_n=8$，选 AD。",
  deconstruction: {
    primaryMethodLabel: "倒推基本量解二次方程 + 通项求和核验",
    visualLinks: [
      {
        label: "等比数列实验室",
        route: "/sequence-geometric",
        usageTip:
          "设置 $a_1=4,\\,q=\\frac{1}{2}$，直观看到 $S_n$ 从下方无限趋近于 $8$，差额恰好等于 $a_n$！",
        isDedicatedAnimation: false,
      },
      {
        label: "递推数列实验室",
        route: "/sequence-recurrence",
        usageTip: "观察等比数列的每项与前 $n$ 项和的守恒关系 $a_n+S_n=8$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "等比数列通项与前 n 项和公式",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "已知 $a_3=1$ 时直接用 $a_3$ 倒写 $a_1=\\frac{1}{q^2},\\,a_2=\\frac{1}{q}$，得整式方程 $6q^2-q-1=0$，避开高次联立。",
          relatedRoute: "/sequence-geometric",
          relatedRouteLabel: "打开等比数列实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（倒推消去 $a_1$）：$S_3=a_1+a_2+a_3=\\frac{1}{q^2}+\\frac{1}{q}+1=7\\implies 6q^2-q-1=0$，结合 $q>0$ 得 $q=\\frac{1}{2}$。",
        "接口 2（公比 $\\frac{1}{2}$ → 恒值 $8$）：$S_n=\\frac{4(1-(1/2)^n)}{1-1/2}=8-4\\left(\\frac{1}{2}\\right)^{n-1}=8-a_n$，故 $a_n+S_n=8$ 恒成立！",
      ],
      disguises: [
        "选项 C 误导：$S_n$ 是无限趋近于 $8$ 但对任意有限正整数 $n$ 都严格小于 $8$（$S_5=\\frac{31}{4}=7.75<8$）。",
      ],
    },
    conditionTable: [
      {
        signal: "已知 $S_3=7,\\,a_3=1,\\,q>0$",
        triggeredModel: "用 $a_3$ 倒推 $a_1,a_2$ 列二次方程",
        hiddenTrap:
          "解出 $q=\\frac{1}{2}$ 或 $q=-\\frac{1}{3}$，必须按 $q>0$ 舍去负根。",
        firstAction:
          "写 $\\frac{1}{q^2}+\\frac{1}{q}+1=7$，十字相乘解 $(2q-1)(3q+1)=0$。",
      },
      {
        signal: "判断 C（$S_5=8$）与 D（$a_n+S_n=8$）",
        triggeredModel: "写出 $a_n$ 与 $S_n$ 比较系数",
        hiddenTrap:
          "注意分母 $1-q=\\frac{1}{2}$，故 $4\\cdot\\frac{1}{2}^n\\div\\frac{1}{2}=4\\cdot\\frac{1}{2}^{n-1}=a_n$。",
        firstAction:
          "算出 $a_5=\\frac{1}{4}$ 与 $S_5=\\frac{31}{4}$，再验证 $a_n+S_n=8$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "倒推基本量解出公比 $q$ 与首项 $a_1$",
        scorePoint: "选项 A",
        isDecisiveMove: true,
        motivation:
          "用已知的 $a_3=1$ 倒写 $a_1,a_2$，立刻把两元方程组压缩成一元二次方程。",
        derivation:
          "由 $S_3=a_1+a_2+a_3=7$ 及 $a_3=1$，得 $a_1+a_2=6$，即 $\\frac{1}{q^2}+\\frac{1}{q}=6$。\n两边同乘 $q^2$ 整理得 $6q^2-q-1=0$，即 $(2q-1)(3q+1)=0$。\n因 $q>0$，故 $q=\\frac{1}{2}$，**A 正确**；此时 $a_1=\\frac{a_3}{q^2}=4$。",
      },
      {
        id: "step-2",
        title: "逐项检验 B、C、D",
        scorePoint: "收尾判定",
        derivation:
          "**选项 B**：$a_5=a_3 q^2=1\\times\\frac{1}{4}=\\frac{1}{4}\\neq\\frac{1}{9}$，**B 错误**。\n**选项 C**：$S_5=\\frac{4\\left(1-\\frac{1}{32}\\right)}{1-\\frac{1}{2}}=8\\times\\frac{31}{32}=\\frac{31}{4}\\neq 8$，**C 错误**。\n**选项 D**：因 $a_n=4\\left(\\frac{1}{2}\\right)^{n-1}$，$S_n=\\frac{4\\left[1-\\left(\\frac{1}{2}\\right)^n\\right]}{1-\\frac{1}{2}}=8-8\\left(\\frac{1}{2}\\right)^n=8-4\\left(\\frac{1}{2}\\right)^{n-1}=8-a_n$，故 $a_n+S_n=8$，**D 正确**。综上选 AD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-invariant-recurrence",
        title: "不变量递推恒等式速解法",
        perspective: "数列结构 · 守恒量洞察",
        suitableFor: "objective-fast",
        timeSavingNote: "不用背求和公式，一行递推同时秒判 D 与 C。",
        keyIdea:
          "当公比 $q=\\frac{1}{2}$ 时，每一项都是前一项的一半（$a_n=2a_{n+1}$），所以 $S_{n+1}+a_{n+1}=S_n+a_{n+1}+a_{n+1}=S_n+a_n$ 是个恒定不变的守恒量！",
        derivation:
          "解得 $q=\\frac{1}{2},\\,a_1=4$ 后，观察相邻两项关系 $a_n=2a_{n+1}$：\n$S_{n+1}+a_{n+1}=(S_n+a_{n+1})+a_{n+1}=S_n+2a_{n+1}=S_n+a_n.$\n这说明数列 $\\{a_n+S_n\\}$ 是常数列！其恒定值等于首项 $a_1+S_1=2a_1=8$，**D 正确**。\n立刻顺手推得 $S_5=8-a_5=8-\\frac{1}{4}=\\frac{31}{4}\\neq 8$，**C 错误**，选 AD！",
        prosAndCons:
          "零指数幂分式运算，把“切蛋糕每次切掉一半，剩下面积永远等于刚切下来的那块”的直觉写成了满分代数证明。",
        visualLinks: [
          {
            label: "递推数列实验室",
            route: "/sequence-recurrence",
            usageTip: "验证 $S_1+a_1=S_2+a_2=S_3+a_3=8$ 的守恒现象。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "公比 1/2 等比数列的守恒和",
              textbookModule: "选择性必修第二册 · 第四章 等比数列",
              coreIdea:
                "$q=\\frac{1}{2}\\implies a_n+S_n=a_1+S_1=2a_1$ 恒成立。",
              relatedRoute: "/sequence-recurrence",
              relatedRouteLabel: "打开递推数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$S_3+a_3=7+1=8$）：其实连 $a_1=4$ 都不用算，直接代入已知 $S_3+a_3=8$ 就秒出常数列恒定值 $8$！",
          ],
          disguises: [
            "题目特意给出 $S_3=7,a_3=1$ 正好凑出 $S_3+a_3=8$，是在悄悄提示选项 D！",
          ],
        },
        conditionTable: [
          {
            signal: "已知 $S_3=7,\\,a_3=1$ 且选项 D 问 $a_n+S_n=8$",
            triggeredModel: "检验 $a_n+S_n$ 是否为常数列",
            hiddenTrap:
              "当 $q=\\frac{1}{2}$ 时，新加的 $a_{n+1}$ 恰补掉老项 $a_n$ 的一半。",
            firstAction: "计算 $(S_{n+1}+a_{n+1})-(S_n+a_n)=2a_{n+1}-a_n=0$。",
          },
          {
            signal: "已知 $S_5$ 与 $a_5$ 满足 $a_5+S_5=8$",
            triggeredModel: "反推排除选项 C",
            hiddenTrap: "$a_5=\\frac{1}{4}>0\\implies S_5<8$。",
            firstAction: "立得 $S_5=8-\\frac{1}{4}=\\frac{31}{4}$，排除 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "作差证明 $a_n+S_n$ 为常数列",
            scorePoint: "守恒洞察",
            isDecisiveMove: true,
            motivation:
              "观察题设 $S_3+a_3=7+1=8$ 恰好吻合选项 D，立即验证差分是否为零。",
            derivation:
              "因 $q=\\frac{1}{2}$，故 $a_n=2a_{n+1}$，从而 $(S_{n+1}+a_{n+1})-(S_n+a_n)=2a_{n+1}-a_n=0$，故 $a_n+S_n=a_3+S_3=8$，D 正确。",
          },
          {
            id: "alt-step-2",
            title: "利用守恒式秒排选项 C",
            scorePoint: "快捷排错",
            derivation:
              "因 $a_5=\\frac{1}{4}>0$，故 $S_5=8-a_5=\\frac{31}{4}\\neq 8$，C 错误，选 AD。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "倒推消元",
        prompt:
          "已知 $a_3=1$，把 $a_1,a_2$ 都用 $q$ 表示出来，代入 $S_3=7$ 得到什么二次方程？",
      },
      {
        level: 2,
        stage: "筛选正根",
        prompt: "解 $6q^2-q-1=0$ 会得到两个根，题干哪个条件帮我们舍掉负根？",
      },
      {
        level: 3,
        stage: "观察不变量",
        prompt:
          "算出 $q=\\frac{1}{2}$ 后，看一眼已知条件 $S_3+a_3=7+1=8$，试着算 $S_4+a_4$ 等于多少？",
      },
    ],
    microVariant: {
      title: "将 $S_3=7,\\,a_3=1$ 改为 $S_3=21,\\,a_3=3$",
      statement: "若保持 $q>0$ 不变，条件改为 $S_3=21,\\,a_3=3$。",
      oralRequirement: "只需口述：公比 $q$ 变了吗？$a_n+S_n$ 恒等于多少？",
      referenceApproach:
        "两式同时放大 $3$ 倍，方程同解故 $q=\\frac{1}{2}$ 不变，$a_n+S_n$ 恒等于 $S_3+a_3=24$。",
    },
  },
  coachScript: {
    openingMessage:
      "用 $a_3=1$ 把 $a_1,a_2$ 倒写成关于 $q$ 的式子，解出公比 $q$ 后再逐项检验！",
    checkpoints: [
      {
        id: "q09-25b-cp-1",
        title: "求解公比 $q$ 并判定全部选项",
        prompt: "写出公比 $q$ 与最终多选答案。",
        expectedKeywords: ["1/2", "AD"],
        successFeedback:
          "漂亮！$q=\\frac{1}{2}$，$a_1=4$，且 $a_n+S_n=S_3+a_3=8$ 恒成立，选 AD！",
        diagnostics: {
          missed_condition:
            "题目要求 $q>0$，解二次方程后必须舍去 $q=-\\frac{1}{3}$。",
          wrong_model:
            "已知 $a_3=1$，写 $a_1=\\frac{1}{q^2},\\,a_2=\\frac{1}{q}$ 代入 $S_3=7$ 最快。",
          tool_conversion_stuck: "整理得 $6q^2-q-1=0$，即 $(2q-1)(3q+1)=0$。",
          calculation_slip:
            "$a_5=1\\times(\\frac{1}{2})^2=\\frac{1}{4}$，$S_5=8-\\frac{1}{4}=\\frac{31}{4}$。",
        },
      },
    ],
    closingSummary: [
      "已知末项 $a_3$ 求公比时，倒写 $a_1,a_2$ 能一步消元。",
      "公比 $q=\\frac{1}{2}$ 时存在守恒量 $a_n+S_n=2a_1=8$，妙排选项 C。",
      "别漏看 $q>0$ 条件，也别混淆有限和 $S_5=7.75$ 与常数 $8$。",
    ],
    variantQuestion:
      "若把条件改为 $S_3=21,\\,a_3=3$（$q>0$），$q$ 和 $a_n+S_n$ 各是多少？",
  },
};
