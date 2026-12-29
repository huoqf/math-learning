/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-15.ts
 * @description 2024 年新课标 I 卷数学第 15 题（13 分，解答大题 · 解三角形）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_15: FinaleProblem = {
  id: "2024-xkb1-math-15",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 15,
  totalScore: 13,
  category: "free-response",
  questionFormat: "free-response",
  title: "余弦定理锁定 45°/60° 特殊角与面积反求边长",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 解三角形",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 4 页",
  stem: [
    "记 $\\triangle ABC$ 的内角 $A,B,C$ 的对边分别为 $a,b,c$，已知 $\\sin C=\\sqrt{2}\\cos B$，$a^2+b^2-c^2=\\sqrt{2}ab$。",
    "(1) 求 $B$；",
    "(2) 若 $\\triangle ABC$ 的面积为 $3+\\sqrt{3}$，求 $c$。",
  ].join("\n"),
  officialAnswer: ["(1) $B=\\frac{\\pi}{3}$；", "(2) $c=2\\sqrt{2}$。"].join(
    "\n",
  ),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 12–13 页双源核对：修正网传 PDF 第 4 页将 $\\triangle ABC$ 乱码印为 VABC 的排版笔误；独立验算得 $C=\\frac{\\pi}{4},\\,B=\\frac{\\pi}{3},\\,A=\\frac{5\\pi}{12},\\,c=2\\sqrt{2}$。",
  deconstruction: {
    primaryMethodLabel: "余弦定理定角 + 正弦定理边化求面积通法",
    visualLinks: [
      {
        label: "解三角形实验室",
        route: "/triangle-solve",
        usageTip:
          "直观观察经典的 $45^\\circ$-$60^\\circ$-$75^\\circ$ 三角形拼合结构。",
        isDedicatedAnimation: false,
      },
      {
        label: "三角恒等变换实验室",
        route: "/trig-formulas",
        usageTip:
          "复习 $\\sin\\frac{5\\pi}{12}=\\sin\\left(\\frac{\\pi}{4}+\\frac{\\pi}{6}\\right)=\\frac{\\sqrt{6}+\\sqrt{2}}{4}$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "余弦定理与正弦定理面积联立",
          textbookModule: "必修第二册 · 第六章 解三角形",
          coreIdea:
            "由 $a^2+b^2-c^2=\\sqrt{2}ab$ 一秒比出 $\\cos C=\\frac{\\sqrt{2}}{2}\\implies C=\\frac{\\pi}{4}$，立刻推得 $\\sin C=\\frac{\\sqrt{2}}{2}$ 与 $\\cos B=\\frac{1}{2}$！",
          relatedRoute: "/triangle-solve",
          relatedRouteLabel: "打开解三角形实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（三边关系 → 特殊角）：直接得出 $C=\\frac{\\pi}{4}$、$B=\\frac{\\pi}{3}$ 与 $A=\\frac{5\\pi}{12}$。",
        "接口 2（正弦定理全部化为 $c$）：将 $a,b$ 用 $c$ 表示代入 $S=\\frac{1}{2}ab\\sin C$，方程直接消掉公因式 $3+\\sqrt{3}$！",
      ],
      disguises: [
        "内角和 $A=75^\\circ$ 看似麻烦，其实作高 $AD\\perp BC$ 直接拆成 $45^\\circ$ 和 $60^\\circ$ 两个直角三角形就能零和角公式秒解！",
      ],
    },
    conditionTable: [
      {
        signal: "$a^2+b^2-c^2=\\sqrt{2}ab$",
        triggeredModel: "余弦定理标准式 $a^2+b^2-c^2=2ab\\cos C$",
        hiddenTrap:
          "必须写明 $C\\in(0,\\pi)$ 才能唯一确定 $C=\\frac{\\pi}{4}$。",
        firstAction:
          "两式对比立得 $\\cos C=\\frac{\\sqrt{2}}{2}$，即 $C=\\frac{\\pi}{4}$。",
      },
      {
        signal: "$\\sin C=\\sqrt{2}\\cos B$，面积为 $3+\\sqrt{3}$",
        triggeredModel: "求出 $B=\\frac{\\pi}{3}$ 后用正弦定理或作高求 $c$",
        hiddenTrap:
          "写全 $B\\in(0,\\pi)$ 确保 $\\cos B=\\frac{1}{2}\\implies B=\\frac{\\pi}{3}$。",
        firstAction:
          "计算 $\\sin A=\\sin 75^\\circ=\\frac{\\sqrt{6}+\\sqrt{2}}{4}$，或作高 $AD\\perp BC$ 设 $AD=h$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title:
          "第 (1) 问：由余弦定理求 $C=\\frac{\\pi}{4}$，进而得 $B=\\frac{\\pi}{3}$",
        scorePoint: "约 6 分",
        derivation:
          "由余弦定理得 $a^2+b^2-c^2=2ab\\cos C$，结合已知 $a^2+b^2-c^2=\\sqrt{2}ab$ 得 $\\cos C=\\frac{\\sqrt{2}}{2}$。\n因为 $C\\in(0,\\pi)$，所以 $C=\\frac{\\pi}{4}$，从而 $\\sin C=\\frac{\\sqrt{2}}{2}$。\n又 $\\sin C=\\sqrt{2}\\cos B$，故 $\\cos B=\\frac{1}{2}$。因为 $B\\in(0,\\pi)$，所以 $B=\\frac{\\pi}{3}$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：正弦定理将 $a,b$ 用 $c$ 表示并代入面积公式",
        scorePoint: "约 7 分",
        isDecisiveMove: true,
        motivation:
          "三角全部已知且求边长 $c$，用正弦定理把 $a,b$ 全部统一成 $c$ 的倍数，面积方程秒变一元二次整式。",
        derivation:
          "由 (1) 知 $A=\\pi-B-C=\\pi-\\frac{\\pi}{3}-\\frac{\\pi}{4}=\\frac{5\\pi}{12}$。\n计算 $\\sin A=\\sin\\left(\\frac{\\pi}{4}+\\frac{\\pi}{6}\\right)=\\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2}+\\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2}=\\frac{\\sqrt{6}+\\sqrt{2}}{4}$。\n由正弦定理 $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=\\sqrt{2}c$，得：\n$a=\\frac{\\sqrt{3}+1}{2}c,\\qquad b=\\frac{\\sqrt{6}}{2}c.$\n代入面积公式 $S=\\frac{1}{2}ab\\sin C=\\frac{1}{2}\\cdot\\frac{\\sqrt{3}+1}{2}c\\cdot\\frac{\\sqrt{6}}{2}c\\cdot\\frac{\\sqrt{2}}{2}=\\frac{3+\\sqrt{3}}{8}c^2$。\n由 $S=3+\\sqrt{3}$ 得 $c^2=8$，又 $c>0$，故 $c=2\\sqrt{2}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-altitude-split",
        title:
          "作高 $AD\\perp BC$ 拆分 $45^\\circ/60^\\circ$ 双特殊直角三角形法",
        perspective: "纯几何降维 · 免算 $\\sin 75^\\circ$",
        suitableFor: "all",
        timeSavingNote:
          "不用正弦定理也不用拆 $\\sin\\frac{5\\pi}{12}$，三行出解！",
        keyIdea:
          "既然 $B=60^\\circ,\\,C=45^\\circ$，直接从顶角 $A$ 作高 $AD=h$，瞬间把 $\\triangle ABC$ 劈成 $45^\\circ$ 等腰直角与 $60^\\circ$ 直角两个最简单图形！",
        derivation:
          "由 (1) 知 $B=\\frac{\\pi}{3},\\,C=\\frac{\\pi}{4}$ 均为锐角，故垂足 $D$ 在线段 $BC$ 上。过 $A$ 作 $AD\\perp BC$ 于 $D$，设 $AD=h\\,(h>0)$：\n- 在 $\\mathrm{Rt}\\triangle ACD$ 中，$C=45^\\circ\\implies CD=h$；\n- 在 $\\mathrm{Rt}\\triangle ABD$ 中，$B=60^\\circ\\implies BD=\\frac{h}{\\tan 60^\\circ}=\\frac{\\sqrt{3}}{3}h$，$c=AB=\\frac{h}{\\sin 60^\\circ}=\\frac{2\\sqrt{3}}{3}h$。\n于是面积为：\n$S_{\\triangle ABC}=\\frac{1}{2}(BD+CD)\\cdot AD=\\frac{1}{2}\\left(1+\\frac{\\sqrt{3}}{3}\\right)h^2=\\frac{3+\\sqrt{3}}{6}h^2.$\n令 $\\frac{3+\\sqrt{3}}{6}h^2=3+\\sqrt{3}$，立得 $h^2=6\\implies h=\\sqrt{6}$。\n因此 $c=\\frac{2\\sqrt{3}}{3}\\cdot\\sqrt{6}=\\frac{2\\sqrt{18}}{3}=2\\sqrt{2}$。",
        prosAndCons:
          "零和角公式、零正弦定理，计算量比通法减少一半，且直观展示“$45^\\circ$-$60^\\circ$-$75^\\circ$ 三角形”的几何本质！",
        visualLinks: [
          {
            label: "解三角形实验室",
            route: "/triangle-solve",
            usageTip:
              "观察作高 $AD$ 将 $75^\\circ$ 顶角拆分为 $45^\\circ+30^\\circ$ 的几何结构。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "双锐角三角形作高分割法",
              textbookModule: "必修第二册 · 解三角形",
              coreIdea:
                "见到 $45^\\circ$ 和 $60^\\circ$ 两个底角时，直接作高设 $h$ 表达全部边长与面积。",
              relatedRoute: "/triangle-solve",
              relatedRouteLabel: "打开解三角形实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（底边 $a=BD+CD$）：只需一个变量 $h$ 即可同时写出面积与目标边 $c$。",
          ],
          disguises: [
            "记得先交代 $B,C$ 都是锐角，确保垂足 $D$ 落在线段 $BC$ 内部。",
          ],
        },
        conditionTable: [
          {
            signal: "已知两锐角 $B=60^\\circ,\\,C=45^\\circ$",
            triggeredModel: "作高 $AD\\perp BC$ 设 $AD=h$",
            hiddenTrap: "$BD=\\frac{\\sqrt{3}}{3}h$ 别错写成 $\\sqrt{3}h$。",
            firstAction:
              "写出 $CD=h,\\,BD=\\frac{\\sqrt{3}}{3}h,\\,c=\\frac{2\\sqrt{3}}{3}h$。",
          },
          {
            signal: "面积等于 $3+\\sqrt{3}$",
            triggeredModel: "底乘高除二解 $h$",
            hiddenTrap: "方程两侧直接约去 $3+\\sqrt{3}$。",
            firstAction: "算出 $h=\\sqrt{6}$，代回 $c=2\\sqrt{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "作高 $AD\\perp BC$ 设 $AD=h$ 表示底边与 $c$",
            scorePoint: "几何拆分",
            isDecisiveMove: true,
            motivation:
              "避开计算 $\\sin 75^\\circ$，直接把非特殊角 $A$ 拆成 $30^\\circ+45^\\circ$ 两个直角三角形。",
            derivation:
              "因 $B=60^\\circ,\\,C=45^\\circ$ 均为锐角，作 $AD\\perp BC$ 设 $AD=h$，得 $CD=h,\\,BD=\\frac{\\sqrt{3}}{3}h,\\,c=\\frac{2\\sqrt{3}}{3}h$。",
          },
          {
            id: "alt-step-2",
            title: "代入面积方程求 $h$ 并还原 $c$",
            scorePoint: "快速收尾",
            derivation:
              "$\\frac{1}{2}\\left(1+\\frac{\\sqrt{3}}{3}\\right)h^2=3+\\sqrt{3}\\implies h=\\sqrt{6}$，故 $c=\\frac{2\\sqrt{3}}{3}\\cdot\\sqrt{6}=2\\sqrt{2}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1) 问",
        prompt:
          "对比 $a^2+b^2-c^2=\\sqrt{2}ab$ 和余弦定理公式，$\\cos C$ 等于多少？",
      },
      {
        level: 2,
        stage: "求角 B",
        prompt:
          "算出 $C=\\frac{\\pi}{4}$ 后，代进 $\\sin C=\\sqrt{2}\\cos B$ 得到 $\\cos B$ 和 $B$ 是多少？",
      },
      {
        level: 3,
        stage: "第 (2) 问巧解",
        prompt:
          "试试从 $A$ 向 $BC$ 作高 $AD=h$，用 $h$ 表示 $BD,CD$ 和面积，一秒解出 $h$ 和 $c$！",
      },
    ],
    microVariant: {
      title: "继续求边长 $a$ 和 $b$",
      statement:
        "沿用本题算出的高 $h=\\sqrt{6}$ 与 $B=\\frac{\\pi}{3},\\,C=\\frac{\\pi}{4}$。",
      oralRequirement: "只需口述：边长 $b$ 等于多少？边长 $a$ 等于多少？",
      referenceApproach:
        "$b=\\sqrt{2}h=2\\sqrt{3}$；$a=BD+CD=\\sqrt{2}+\\sqrt{6}$。",
    },
  },
  coachScript: {
    openingMessage:
      "看到 $a^2+b^2-c^2=\\sqrt{2}ab$ 了吗？立刻对照余弦定理求出 $C$ 和 $B$！",
    checkpoints: [
      {
        id: "q15-24a-cp-1",
        title: "求角 $C$ 与角 $B$",
        prompt: "写出 $\\cos C$、角 $C$ 以及第 (1) 问答案 $B$。",
        expectedKeywords: ["π/4", "π/3", "45", "60"],
        successFeedback:
          "正确！$C=\\frac{\\pi}{4}$，进而 $\\cos B=\\frac{1}{2}$，$B=\\frac{\\pi}{3}$！",
        diagnostics: {
          missed_condition: "别漏写 $C,B\\in(0,\\pi)$ 才能唯一锁定角。",
          wrong_model: "直接对比余弦定理 $a^2+b^2-c^2=2ab\\cos C$。",
          tool_conversion_stuck:
            "算得 $\\cos C=\\frac{\\sqrt{2}}{2}$ 后得 $\\sin C=\\frac{\\sqrt{2}}{2}$，代进 $\\sin C=\\sqrt{2}\\cos B$。",
          calculation_slip:
            "$\\cos B=\\frac{1}{2}$ 对应 $B=\\frac{\\pi}{3}$（$60^\\circ$）。",
        },
      },
      {
        id: "q15-24a-cp-2",
        title: "求边长 $c$",
        prompt: "用正弦定理或作高 $AD=h$ 求出边长 $c$。",
        expectedKeywords: ["2√2", "根号8"],
        successFeedback:
          "满分通关！作高得 $h=\\sqrt{6}$，故 $c=\\frac{2\\sqrt{3}}{3}\\cdot\\sqrt{6}=2\\sqrt{2}$！",
        diagnostics: {
          missed_condition:
            "注意题目最后问的是 $c$（角 $C$ 对边），不是 $a$ 或 $b$。",
          wrong_model:
            "已知 $B=60^\\circ,C=45^\\circ$，作高 $AD=h$ 拆成双直角三角形最清爽。",
          tool_conversion_stuck:
            "写出 $S=\\frac{1}{2}\\left(1+\\frac{\\sqrt{3}}{3}\\right)h^2=3+\\sqrt{3}$，先解出 $h^2=6$。",
          calculation_slip:
            "$c=\\frac{2\\sqrt{3}}{3}\\cdot\\sqrt{6}=\\frac{2\\times 3\\sqrt{2}}{3}=2\\sqrt{2}$。",
        },
      },
    ],
    closingSummary: [
      "见到 $a^2+b^2-c^2=k\\cdot ab$ 直接对照余弦定理秒读 $\\cos C=\\frac{k}{2}$。",
      "双锐角 $45^\\circ$ 与 $60^\\circ$ 优先作高设 $h$，零和角公式快准稳。",
      "书写时别忘说明内角属于 $(0,\\pi)$ 保证反解角度唯一。",
    ],
    variantQuestion:
      "沿用高 $h=\\sqrt{6}$，请口述另两条边 $b$ 和 $a$ 各是多少？",
  },
};
