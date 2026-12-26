/**
 * @file src/data/gaokaoFinale/2023-xkb2-math-12.ts
 * @description 2023 年新课标 II 卷数学第 12 题（5 分，多选小压轴 · 信道传输与多数表决译码）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB2_MATH_12: FinaleProblem = {
  id: "2023-xkb2-math-12",
  subject: "math",
  year: 2023,
  paper: "新课标II卷",
  questionNumber: 12,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "二进制信道重复传输与多数表决译码概率比较",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 信道传输与多数表决译码",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2023-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 2–3 页",
  stem: [
    "在信道内传输 $0,1$ 信号，信号的传输相互独立。发送 $0$ 时，收到 $1$ 的概率为 $\\alpha\\,(0<\\alpha<1)$，收到 $0$ 的概率为 $1-\\alpha$；发送 $1$ 时，收到 $0$ 的概率为 $\\beta\\,(0<\\beta<1)$，收到 $1$ 的概率为 $1-\\beta$。考虑两种传输方案：单次传输和三次传输。单次传输是指每个信号只发送 $1$ 次，三次传输是指每个信号重复发送 $3$ 次。收到的信号需要译码，译码规则如下：单次传输时，收到的信号即为译码；三次传输时，收到的信号中出现次数多的即为译码（例如，若依次收到 $1,0,1$，则译码为 $1$）。（  ）",
    "A. 采用单次传输方案，若依次发送 $1,0,1$，则依次收到 $1,0,1$ 的概率为 $(1-\\alpha)(1-\\beta)^2$",
    "B. 采用三次传输方案，若发送 $1$，则依次收到 $1,0,1$ 的概率为 $\\beta(1-\\beta)^2$",
    "C. 采用三次传输方案，若发送 $1$，则译码为 $1$ 的概率为 $\\beta(1-\\beta)^2+(1-\\beta)^3$",
    "D. 当 $0<\\alpha<0.5$ 时，若发送 $0$，则采用三次传输方案译码为 $0$ 的概率大于采用单次传输方案译码为 $0$ 的概率",
  ].join("\n"),
  officialAnswer: "ABD。",
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页第 2–3 页核对并独立验算：选项 C 漏掉了“恰收到 $2$ 个 $1$”的组合数 $C_3^2=3$；选项 D 作差得 $P_3-P_1=\\alpha(1-\\alpha)(1-2\\alpha)>0$，故正确选项为 ABD。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "相互独立事件乘法公式",
          textbookModule: "必修第二册 · 第十章 概率",
          coreIdea:
            "指定具体接收序列时，直接把每次传输对应的正确或错误概率相乘，如选项 A 与 B。",
          relatedRoute: "/probability-independence",
          relatedRouteLabel: "打开独立事件实验室",
        },
        {
          name: "二项分布概率计算",
          textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
          coreIdea:
            "译码为 $1$（或 $0$）不区分接收顺序，对应 $3$ 次独立重复试验中恰成功 $2$ 次或 $3$ 次，必须乘上组合数 $C_3^2=3$。",
          relatedRoute: "/probability-distribution",
          relatedRouteLabel: "打开离散型分布与期望实验室",
        },
        {
          name: "作差因式分解判定大小",
          textbookModule: "必修第一册 · 第二章 不等式与代数变形",
          coreIdea:
            "比较三次重复传输与单次传输正确译码概率时，作差提取公因子 $\\alpha(1-\\alpha)$ 立得 $(1-2\\alpha)>0$。",
          relatedRoute: "/inequality-basic",
          relatedRouteLabel: "打开不等式比较实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（有序序列 vs 无序译码）：对比 B（“**依次**收到 $1,0,1$”）与 C（“**译码为** $1$”），后者必须包含 $(1,1,0),(1,0,1),(0,1,1)$ 三种顺序，一眼看穿 C 漏乘 $3$！",
        "接口 2（误码率阈值 $\\alpha<0.5$ $\\to$ 因式符号）：$P_3-P_1=\\alpha(1-\\alpha)(1-2\\alpha)$ 精确在 $\\alpha=0.5$ 变号，解释了通信工程中“只有信道误码率低于 $50\\%$ 时重复表决才有效”！",
      ],
      disguises: [
        "长题干吓人外壳：用信息论“信道传输与译码”包装，核心其实只是大一统的独立乘法与 $3$ 次伯努利试验。",
      ],
    },
    conditionTable: [
      {
        signal: "A、B 中出现“依次收到 $1,0,1$”；C 中出现“译码为 $1$”",
        triggeredModel: "有序独立事件乘积 vs 二项分布无序合并",
        hiddenTrap: "切记区分“指定顺序”与“统计次数”：C 包含 $3$ 种出现两个 $1$ 的排列，不能漏乘 $C_3^2=3$。",
        firstAction: "先写转移表：$0\\to 0$ 为 $1-\\alpha$，$0\\to 1$ 为 $\\alpha$，$1\\to 1$ 为 $1-\\beta$，$1\\to 0$ 为 $\\beta$。",
      },
      {
        signal: "D：$0<\\alpha<0.5$ 时比较三次传输与单次传输正确译码为 $0$ 的概率",
        triggeredModel: "作差提取公因子 $(1-\\alpha)$ 与 $\\alpha$",
        hiddenTrap: "写 $P_3$ 时别忘乘系数 $3$；作差时先提公因式 $(1-\\alpha)$ 计算最清爽。",
        firstAction: "写出 $P_3=(1-\\alpha)^3+3\\alpha(1-\\alpha)^2$，$P_1=1-\\alpha$，计算 $P_3-P_1$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "逐项核验指定顺序（A、B）与无序译码（C）",
        scorePoint: "约 2 分",
        derivation:
          "- **判断 A**：依次发送 $1,0,1$ 且依次收到 $1,0,1$，三次传输相互独立，概率为 $(1-\\beta)(1-\\alpha)(1-\\beta)=(1-\\alpha)(1-\\beta)^2$，**A 正确**。\n- **判断 B**：发送 $1$ 三次，依次收到 $1,0,1$（指定顺序），概率为 $(1-\\beta)\\cdot\\beta\\cdot(1-\\beta)=\\beta(1-\\beta)^2$，**B 正确**。\n- **判断 C**：发送 $1$ 三次，译码为 $1$ 等价于收到 $3$ 个 $1$ 或恰收到 $2$ 个 $1$（有 $(1,1,0),(1,0,1),(0,1,1)$ 共 $C_3^2=3$ 种情形），故正确概率应为\n  $C_3^2\\beta(1-\\beta)^2+(1-\\beta)^3=3\\beta(1-\\beta)^2+(1-\\beta)^3.$\n  选项 C 漏掉了组合数因子 $3$，故 **C 错误**。",
      },
      {
        id: "step-2",
        title: "作差因式分解判定选项 D",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "比较 $P_3$ 与 $P_1$ 不要硬展开三次方！先提取公共因子 $(1-\\alpha)$，括号里立刻退化成简单的一元二次式。",
        derivation:
          "发送 $0$ 时，单次传输译码为 $0$ 的概率 $P_1=1-\\alpha$；三次传输译码为 $0$ 等价于至少收到 $2$ 个 $0$，概率为\n$P_3=(1-\\alpha)^3+C_3^2\\alpha(1-\\alpha)^2=(1-\\alpha)^3+3\\alpha(1-\\alpha)^2.$\n作差并提取公因式 $(1-\\alpha)$：\n$P_3-P_1=(1-\\alpha)\\left[(1-\\alpha)^2+3\\alpha(1-\\alpha)-1\\right]$\n$=(1-\\alpha)\\left[(1-2\\alpha+\\alpha^2)+(3\\alpha-3\\alpha^2)-1\\right]$\n$=(1-\\alpha)(\\alpha-2\\alpha^2)=\\alpha(1-\\alpha)(1-2\\alpha).$\n因 $0<\\alpha<0.5$，有 $\\alpha>0$，$1-\\alpha>0$，$1-2\\alpha>0$，故 $P_3-P_1>0$，即 $P_3>P_1$，**D 正确**。\n综上，选 ABD。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "读清“依次”二字",
        prompt:
          "对比选项 B 和选项 C：B 说“依次收到 $1,0,1$”，C 说“译码为 $1$”。收到 $1,1,0$ 和 $0,1,1$ 也会被译码成 $1$ 吗？",
      },
      {
        level: 2,
        stage: "正确写 $P_3$",
        prompt:
          "发送 $0$ 三次，译码为 $0$ 就是“收到 $3$ 个 $0$”或“恰收到 $2$ 个 $0$”，概率是多少？千万别漏掉系数 $3$！",
      },
      {
        level: 3,
        stage: "提公因式作差",
        prompt:
          "把 $P_3-P_1$ 先提取公因式 $(1-\\alpha)$，中括号里展开合并后能再提出 $\\alpha$ 吗？",
      },
    ],
    microVariant: {
      title: "检查当 $\\alpha=0.6$（误码率高于一半）时哪种方案更优",
      statement:
        "保持其他条件不变，将选项 D 中的 $0<\\alpha<0.5$ 改为 $0.5<\\alpha<1$。",
      oralRequirement:
        "只需口述：此时三次传输译码为 $0$ 的概率还大于单次传输吗？",
      referenceApproach:
        "不会！因为当 $0.5<\\alpha<1$ 时 $1-2\\alpha<0$，故 $P_3-P_1=\\alpha(1-\\alpha)(1-2\\alpha)<0$，单次传输反而更优（多数表决会放大错误）。",
    },
  },
  coachScript: {
    openingMessage:
      "这道通信译码多选题只考一个区分：**有序序列** vs **无序次数**。先看前三个选项：A、B、C 里哪一个漏乘了组合数 $C_3^2=3$？",
    checkpoints: [
      {
        id: "q12-23b-cp-1",
        title: "分辨有序与无序判断 A、B、C",
        prompt:
          "分别判断 A、B、C 对错，并说明发送 $1$ 三次时“译码为 $1$”的正确概率表达式。",
        expectedKeywords: ["AB对", "C错", "3", "3β", "C_3^2"],
        successFeedback: "眼神很尖！A、B 均指明唯一顺序故正确；C 漏了 $C_3^2=3$，正确式是 $3\\beta(1-\\beta)^2+(1-\\beta)^3$。",
        diagnostics: {
          missed_condition:
            "看清题目词眼：B 写了“依次收到 $1,0,1$”，而 C 问的是“译码为 $1$”。",
          wrong_model:
            "恰收到 $2$ 个 $1$ 有 $(1,1,0),(1,0,1),(0,1,1)$ 三种互斥顺序，概率须乘以 $3$。",
          tool_conversion_stuck:
            "列出所有被译码成 $1$ 的序列：$(1,1,1)$ 有 $1$ 种，恰两个 $1$ 有几种？",
          calculation_slip:
            "A 选项 $(1-\\beta)(1-\\alpha)(1-\\beta)=(1-\\alpha)(1-\\beta)^2$ 正确，B 选项也正确，仅 C 漏乘 $3$。",
        },
      },
      {
        id: "q12-23b-cp-2",
        title: "作差因式分解判断 D",
        prompt:
          "发送 $0$ 时，$P_3=(1-\\alpha)^3+3\\alpha(1-\\alpha)^2$，$P_1=1-\\alpha$。算出 $P_3-P_1$ 因式分解式，判断 D 对不对？",
        expectedKeywords: ["1-2α", "1-2a", "D对", "D正确", "ABD"],
        successFeedback: "通关！$P_3-P_1=\\alpha(1-\\alpha)(1-2\\alpha)>0$（因 $0<\\alpha<0.5$），故选 ABD！",
        diagnostics: {
          missed_condition:
            "别忘了把 $P_3$ 里的 $3\\alpha(1-\\alpha)^2$ 写全，同时用上 $0<\\alpha<0.5$。",
          wrong_model:
            "先提取公共因子 $(1-\\alpha)$ 再展开中括号合并，不必硬展开三次方。",
          tool_conversion_stuck:
            "化简 $(1-\\alpha)^2+3\\alpha(1-\\alpha)-1$ 等于多少？",
          calculation_slip:
            "合并得 $\\alpha-2\\alpha^2=\\alpha(1-2\\alpha)$，故总差为 $\\alpha(1-\\alpha)(1-2\\alpha)>0$。",
        },
      },
    ],
    closingSummary: [
      "独立重复试验中，“依次收到某序列”直接相乘，“恰出现 $k$ 次”必须补乘组合数 $C_n^k$。",
      "遇高次多项式概率作差，第一时间提取公因式 $(1-\\alpha)$ 降次。",
      "多数表决纠错只有在单次误码率 $<0.5$ 时才能提升正确率，与现实通信常识完全一致。",
    ],
    variantQuestion:
      "如果信道误码率 $0.5<\\alpha<1$，请口述三次传输和单次传输谁更容易正确译码？",
  },
};
