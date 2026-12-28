/**
 * @file src/data/gaokaoFinale/2025-qg1-math-01.ts
 * @description 2025 年全国一卷数学第 1 题（5 分，单选题 · 复数虚部）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_01: FinaleProblem = {
  id: "2025-qg1-math-01",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 1,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "复数乘法展开与虚部定义辨析",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 复数运算",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "$(1+5i)i$ 的虚部为（ ）",
    "A. $-1$　　B. $0$　　C. $1$　　D. $6$",
  ].join("\n"),
  officialAnswer: "C. $1$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对：$(1+5i)i=i+5i^2=-5+i$，虚部为实数 $1$，选 C。",
  deconstruction: {
    primaryMethodLabel: "乘法分配律展开辨虚部",
    visualLinks: [
      {
        label: "复数几何意义实验室",
        route: "/complex-geometric",
        usageTip: "观察乘以 $i$ 相当于将复平面向量逆时针旋转 $90^\\circ$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "复数代数形式与虚部定义",
          textbookModule: "必修第二册 · 第七章 复数",
          coreIdea:
            "复数 $z=a+bi\\,(a,b\\in\\mathbb{R})$ 的虚部是**实数** $b$（不含虚数单位 $i$），且 $i^2=-1$。",
          relatedRoute: "/complex-geometric",
          relatedRouteLabel: "打开复数几何意义实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（展开 → 标准型）：$(1+5i)i=-5+i$，实部为 $-5$、虚部为 $1$。",
      ],
      disguises: [
        "概念易错：问虚部时填写实数 $1$，不要误写为 $i$ 或把 $5i^2$ 当成虚部。",
      ],
    },
    conditionTable: [
      {
        signal: "计算 $(1+5i)i$",
        triggeredModel: "分配律展开 + $i^2=-1$",
        hiddenTrap: "$5i\\cdot i=5i^2=-5$ 变成实部，$1\\cdot i=i$ 变成虚部。",
        firstAction: "整理成标准形式 $-5+1\\cdot i$。",
      },
      {
        signal: "求虚部",
        triggeredModel: "虚部定义 $b$",
        hiddenTrap: "虚部是 $i$ 前面的实系数 $1$（不含 $i$）。",
        firstAction: "读取系数 $1$，选 C。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "展开乘积并化为 $a+bi$ 标准形",
        scorePoint: "第一步",
        derivation: "$(1+5i)i=i+5i^2=i-5=-5+i.$",
      },
      {
        id: "step-2",
        title: "按定义读取虚部",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "将实部与虚部分离后直接读取 $i$ 的实系数，避免符号或概念混淆。",
        derivation: "复数 $-5+i$ 的虚部为 $1$，选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-rotation-90",
        title: "复平面逆时针旋转 $90^\\circ$ 几何法",
        perspective: "数形结合 · 旋转变换",
        suitableFor: "objective-fast",
        keyIdea:
          "在复平面上，复数乘以 $i$ 等价于对应向量 $(x,y)$ 逆时针旋转 $90^\\circ$ 变为 $(-y,x)$，原实部 $1$ 直接成为新虚部 $1$！",
        derivation:
          "复数 $1+5i$ 对应点 $(1,5)$。乘以 $i$ 相当于绕原点逆时针旋转 $90^\\circ$，坐标映射规则为 $(x,y)\\mapsto(-y,x)$，故 $(1,5)\\mapsto(-5,1)$。纵坐标即新复数的虚部 $1$，选 C。",
        prosAndCons: "零代数运算，直观强化复数乘法的几何旋转本质。",
        visualLinks: [
          {
            label: "复数几何意义实验室",
            route: "/complex-geometric",
            usageTip: "动态验证乘 $i$ 使 $(1,5)$ 旋转至 $(-5,1)$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "乘以虚数单位 i 的几何意义",
              textbookModule: "必修第二册 · 第七章 复数",
              coreIdea: "向量 $(x,y)$ 乘 $i$ 逆时针旋转 $90^\\circ$ 至 $(-y,x)$。",
              relatedRoute: "/complex-geometric",
              relatedRouteLabel: "打开复数几何意义实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（新虚部 = 原实部）：乘以 $i$ 后原实部 $1$ 变成新虚部。",
          ],
          disguises: [
            "别将逆时针 $( -y, x)$ 与顺时针 $(y, -x)$ 搞反。",
          ],
        },
        conditionTable: [
          {
            signal: "表达式为 $z\\cdot i$",
            triggeredModel: "逆时针旋转 $90^\\circ$ 坐标公式",
            hiddenTrap: "对应 $(x,y)\\mapsto(-y,x)$。",
            firstAction: "将 $(1,5)$ 映射为 $(-5,1)$。",
          },
          {
            signal: "读取虚部",
            triggeredModel: "纵坐标即虚部",
            hiddenTrap: "纵坐标为 $+1$ 不是 $-1$。",
            firstAction: "锁定虚部 $1$，选 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "应用坐标逆时针旋转规则",
            scorePoint: "几何观察",
            isDecisiveMove: true,
            motivation: "利用乘 $i$ 等价于逆时针转 $90^\\circ$ 的规则，零计算直读虚部。",
            derivation: "点 $(1,5)$ 逆时针旋转 $90^\\circ$ 得到 $(-5,1)$。",
          },
          {
            id: "alt-step-2",
            title: "读取纵坐标确定虚部",
            scorePoint: "收尾锁定",
            derivation: "点 $(-5,1)$ 的纵坐标为 $1$，即虚部为 $1$，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "展开", prompt: "把 $i$ 分别乘进括号里，$5i^2$ 等于多少？" },
      { level: 2, stage: "概念", prompt: "虚部是指 $a+bi$ 中的实数 $b$，所以选哪项？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "改为计算 $(1+5i)(-i)$",
      statement: "将题干改为 $(1+5i)(-i)$。",
      oralRequirement: "只需口述：虚部变成多少？",
      referenceApproach: "$(1+5i)(-i)=5-i$，虚部为 $-1$（顺时针旋转 $90^\\circ$）。",
    },
  },
  coachScript: {
    openingMessage: "开胃送分题！展开 $(1+5i)i$ 并化成 $a+bi$ 形式，它的虚部是多少？",
    checkpoints: [
      {
        id: "q01-25a-cp-1",
        title: "展开并读取虚部",
        prompt: "写出标准形式和虚部数值。",
        expectedKeywords: ["1", "C", "-5+i"],
        successFeedback: "秒对！$(1+5i)i=-5+i$，虚部是实数 $1$，选 C！",
        diagnostics: {
          missed_condition: "虚部是 $i$ 前面的实数系数 $1$（不是 $-5$ 也不是 $i$）。",
          wrong_model: "用分配律展开并代入 $i^2=-1$。",
          tool_conversion_stuck: "先算 $1\\cdot i+5i^2=i-5$。",
          calculation_slip: "实部是 $-5$，虚部是 $+1$。",
        },
      },
    ],
    closingSummary: [
      "复数 $a+bi$ 的虚部是实数 $b$，不带虚数单位 $i$。",
      "乘以 $i$ 相当于复平面向量逆时针旋转 $90^\\circ$：$(x,y)\\mapsto(-y,x)$。",
      "牢记 $i^2=-1$ 是复数化简第一铁律。",
    ],
    variantQuestion: "若改为 $(1+5i)(-i)$，请口述它的虚部是多少？",
  },
};
