/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-10.ts
 * @description 2024 年新课标 I 卷数学第 10 题（6 分，多选题 · 三次函数极值、值域与对称作差）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_10: FinaleProblem = {
  id: "2024-xkb1-math-10",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 10,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "三次函数导数极值、复合比较与对称平移作差",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 三次函数性质",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 2–3 页",
  stem: [
    "设函数 $f(x)=(x-1)^2(x-4)$，则（ ）",
    "A. $x=3$ 是 $f(x)$ 的极小值点",
    "B. 当 $0<x<1$ 时，$f(x)<f(x^2)$",
    "C. 当 $1<x<2$ 时，$-4<f(2x-1)<0$",
    "D. 当 $-1<x<0$ 时，$f(2-x)>f(x)$",
  ].join("\n"),
  officialAnswer: "ACD。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 7 页双源核对：$f'(x)=3(x-1)(x-3)$，极值点 $x=1$（极大 $0$）、$x=3$（极小 $-4$），$f(2-x)-f(x)=2(1-x)^3>0$，选 ACD。",
  deconstruction: {
    primaryMethodLabel: "乘积求导定单调极值 + 逐项区间与作差判定",
    visualLinks: [
      {
        label: "导数单调性与极值实验室",
        route: "/derivative-monotonicity",
        usageTip:
          "切换三次函数模式，观察极大值点 $x=1$ 与极小值点 $x=3$ 间的单调递减段。",
        isDedicatedAnimation: false,
      },
      {
        label: "函数对称性实验室",
        route: "/function-symmetry",
        usageTip:
          "观察选项 D 中的 $f(2-x)$ 与 $f(x)$ 关于竖直线 $x=1$ 互为镜像。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "乘积求导法则与三次函数单调极值",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "不展开直接求导：$f'(x)=2(x-1)(x-4)+(x-1)^2=3(x-1)(x-3)$，一秒画出“增-减-增”单调草图！",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
        {
          name: "同区间比较与作差因式分解",
          textbookModule: "必修第一册 · 函数的单调性与不等式",
          coreIdea:
            "判 B 用 $0<x^2<x<1$ 落在递增区间；判 C 用 $1<2x-1<3$ 落在递减区间；判 D 直接算 $f(2-x)-f(x)=2(1-x)^3>0$！",
          relatedRoute: "/function-symmetry",
          relatedRouteLabel: "打开函数对称性实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（不展开提取 $(x-1)$）：求导后两项都有公因式 $(x-1)$，立刻变成 $3(x-1)(x-3)$。",
        "接口 2（选项 D 的镜像因子）：$(2-x)-1=1-x=-(x-1)$，平方项完全一样，直接提取公因式 $(x-1)^2$！",
      ],
      disguises: [
        "选项 B 常见方向错觉：当 $0<x<1$ 时，**$x^2$ 比 $x$ 小**（不是大！），因 $f$ 在 $(0,1)$ 递增，故 $f(x)>f(x^2)$。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)=(x-1)^2(x-4)$",
        triggeredModel: "保留公因式乘积求导",
        hiddenTrap: "不要把三次式全展开再求导，直接提取 $(x-1)$ 最省力。",
        firstAction:
          "求导得 $f'(x)=3(x-1)(x-3)$，标出极大 $f(1)=0$、极小 $f(3)=-4$。",
      },
      {
        signal: "选项 B（$0<x<1$ 比 $f(x)$ 与 $f(x^2)$）与选项 C（$1<x<2$）",
        triggeredModel: "同区间单调性传递",
        hiddenTrap: "$0<x<1$ 时 $x^2<x$；$1<x<2$ 时 $1<2x-1<3$。",
        firstAction: "分别在递增区间 $(0,1)$ 和递减区间 $(1,3)$ 内比较。",
      },
      {
        signal: "选项 D（$-1<x<0$ 比 $f(2-x)$ 与 $f(x)$）",
        triggeredModel: "直接作差提取公因式 $(x-1)^2$",
        hiddenTrap: "注意 $(2-x)-1=-(x-1)$，平方后仍为 $(x-1)^2$。",
        firstAction: "算 $f(2-x)-f(x)=(x-1)^2[(-2-x)-(x-4)]=2(1-x)^3$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求导分解并绘制单调区间判定 A、B、C",
        scorePoint: "选项 A/B/C",
        derivation:
          "$f'(x)=2(x-1)(x-4)+(x-1)^2=(x-1)(3x-9)=3(x-1)(x-3).$\n故 $f(x)$ 在 $(-\\infty,1)$ 递增，在 $(1,3)$ 递减，在 $(3,+\\infty)$ 递增。\n- **A**：$x=3$ 处左减右增，为极小值点，**A 正确**；\n- **B**：当 $0<x<1$ 时，$0<x^2<x<1$，在递增区间 $(0,1)$ 上有 $f(x)>f(x^2)$，**B 错误**；\n- **C**：当 $1<x<2$ 时，$1<2x-1<3$，在递减区间 $(1,3)$ 上有 $f(3)<f(2x-1)<f(1)$，即 $-4<f(2x-1)<0$，**C 正确**。",
      },
      {
        id: "step-2",
        title: "利用 $(x-1)^2$ 偶对称性作差判定 D",
        scorePoint: "选项 D",
        isDecisiveMove: true,
        motivation:
          "注意到 $2-x$ 与 $x$ 关于 $x=1$ 对称，平方因子 $(x-1)^2$ 完全不变，作差一步变成三次幂 $2(1-x)^3$！",
        derivation:
          "$f(2-x)-f(x)=(1-x)^2(-2-x)-(x-1)^2(x-4)=(x-1)^2(2-2x)=2(1-x)^3.$\n当 $-1<x<0$ 时，$1-x>0$，故 $f(2-x)-f(x)>0$，即 $f(2-x)>f(x)$，**D 正确**。综上选 ACD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-shift-t",
        title: "平移换元 $t=x-1$ 化简法",
        perspective: "中心平移 · 奇偶分解",
        suitableFor: "all",
        keyIdea:
          "令 $t=x-1$ 把双根 $x=1$ 平移到原点，函数变成极简 $h(t)=t^2(t-3)=t^3-3t^2$！奇部 $t^3$ 与偶部 $-3t^2$ 一眼分明！",
        derivation:
          "令 $t=x-1$，则 $f(x)=h(t)=t^3-3t^2$，$h'(t)=3t(t-2)$。\n- **A**：极小值点 $t=2\\iff x=3$，**A 正确**；\n- **D**：$f(2-x)-f(x)=h(-t)-h(t)=(-t^3-3t^2)-(t^3-3t^2)=-2t^3$。当 $-1<x<0$ 时 $t=x-1\\in(-2,-1)<0$，故 $-2t^3>0$，**D 正确**！（其实对一切 $x<1$ 都成立！）；\n- **B**：取 $x=\\frac{1}{2}$ 得 $t_1=-\\frac{1}{2},\\,t_2=-\\frac{3}{4}$，在 $t<0$ 递增区间有 $h(t_1)>h(t_2)$，**B 错误**；\n- **C**：$1<x<2\\implies 0<2x-1-1=2t<2$，在递减区间 $(0,2)$ 上值域为 $(h(2),h(0))=(-4,0)$，**C 正确**。选 ACD。",
        prosAndCons:
          "平移后函数只剩两项 $t^3-3t^2$，求导、值域、奇偶作差全部口算秒解！",
        visualLinks: [
          {
            label: "函数对称性实验室",
            route: "/function-symmetry",
            usageTip:
              "体会平移 $t=x-1$ 后偶次项 $-3t^2$ 在 $h(-t)-h(t)$ 中自动抵消。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "函数图像平移与奇偶分解",
              textbookModule: "必修第一册 · 第三章 函数性质",
              coreIdea:
                "$h(-t)-h(t)$ 会自动消去全部偶次项，只留下两倍的负奇次项 $-2t^3$。",
              relatedRoute: "/function-symmetry",
              relatedRouteLabel: "打开函数对称性实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$t=x-1$）：$(x-1)^2(x-4)$ 立刻变 $t^3-3t^2$。",
          ],
          disguises: [
            "记得在还原 C 选项范围时 $1<x<2\\implies 2x-1\\in(1,3)\\implies t'\\in(0,2)$。",
          ],
        },
        conditionTable: [
          {
            signal: "重复因子 $(x-1)^2$ 与对称点 $2-x$",
            triggeredModel: "平移换元 $t=x-1$",
            hiddenTrap: "$2-x$ 对应 $-t$。",
            firstAction: "写出 $h(t)=t^3-3t^2$ 与 $h'(t)=3t(t-2)$。",
          },
          {
            signal: "验证 D：$h(-t)-h(t)$",
            triggeredModel: "奇偶相消",
            hiddenTrap: "$-1<x<0$ 对应 $t<0$。",
            firstAction: "得 $-2t^3>0$，确认 D 正确。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "平移 $t=x-1$ 得 $h(t)=t^3-3t^2$",
            scorePoint: "降维换元",
            isDecisiveMove: true,
            motivation:
              "把双零点移到原点，立刻把原函数拆成奇部 $t^3$ 与偶部 $-3t^2$。",
            derivation:
              "令 $t=x-1$，则 $h(t)=t^3-3t^2$，$h'(t)=3t(t-2)$，极值点在 $t=0$（极大 $0$）与 $t=2$（极小 $-4$）。",
          },
          {
            id: "alt-step-2",
            title: "用奇偶相消秒判 D 并复核 A/B/C",
            scorePoint: "快速收尾",
            derivation:
              "$h(-t)-h(t)=-2t^3>0\\,(t<0)$（D 对）；结合单调区间确认 A、C 对、B 错，选 ACD。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "不展开求导",
        prompt:
          "对 $(x-1)^2(x-4)$ 求导后提取公因式 $(x-1)$，极值点分别是哪两个？",
      },
      {
        level: 2,
        stage: "查 B 与 C",
        prompt:
          "当 $0<x<1$ 时 $x^2$ 比 $x$ 大还是小？当 $1<x<2$ 时 $2x-1$ 落在哪个单调区间里？",
      },
      {
        level: 3,
        stage: "作差判 D",
        prompt:
          "计算 $f(2-x)-f(x)$，注意到 $(1-x)^2=(x-1)^2$，提取公因式后剩下什么？",
      },
    ],
    microVariant: {
      title: "检查选项 D 成立的最大范围",
      statement: "沿用作差结果 $f(2-x)-f(x)=2(1-x)^3$。",
      oralRequirement: "只需口述：不等式 $f(2-x)>f(x)$ 成立的充要条件是什么？",
      referenceApproach:
        "$2(1-x)^3>0\\iff 1-x>0\\iff x<1$，所以不仅在 $(-1,0)$ 上，在一切 $x<1$ 上都成立！",
    },
  },
  coachScript: {
    openingMessage:
      "别展开三次式！直接求导提取 $(x-1)$ 锁定单调区间，再逐项判 A、B、C、D！",
    checkpoints: [
      {
        id: "q10-24a-cp-1",
        title: "求导定单调区间并选出 ACD",
        prompt: "报出 $f'(x)$ 的因式分解式与最终多选答案。",
        expectedKeywords: ["3(x-1)(x-3)", "ACD"],
        successFeedback:
          "满分通关！$f'(x)=3(x-1)(x-3)$，A/C/D 正确、B 错误，选 ACD！",
        diagnostics: {
          missed_condition:
            "当 $0<x<1$ 时 $x^2<x$，在递增区间里故 $f(x)>f(x^2)$（B 错）。",
          wrong_model: "选项 D 用作差提取公因式 $(x-1)^2$ 得到 $2(1-x)^3>0$。",
          tool_conversion_stuck:
            "求导得 $2(x-1)(x-4)+(x-1)^2=(x-1)(3x-9)=3(x-1)(x-3)$。",
          calculation_slip:
            "$f(1)=0,\\,f(3)=-4$，且 $1<2x-1<3$ 时取值在 $(-4,0)$ 内（C 对）。",
        },
      },
    ],
    closingSummary: [
      "重根三次式 $(x-1)^2(x-4)$ 保留括号求导，一秒分解出 $3(x-1)(x-3)$。",
      "平移 $t=x-1$ 化为 $t^3-3t^2$，对称作差 $h(-t)-h(t)=-2t^3$ 一眼定号。",
      "比较 $f(x)$ 与 $f(x^2)$ 前先确认 $x\\in(0,1)$ 时 $x^2<x$。",
    ],
    variantQuestion: "不等式 $f(2-x)>f(x)$ 其实对哪些 $x$ 都成立？",
  },
};
