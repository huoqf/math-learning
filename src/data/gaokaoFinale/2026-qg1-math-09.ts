/**
 * @file src/data/gaokaoFinale/2026-qg1-math-09.ts
 * @description 2026 年全国一卷数学第 9 题（6 分，多选题 · 复数运算与几何意义）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_09: FinaleProblem = {
  id: "2026-qg1-math-09",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 9,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "复数的共轭、模长、平方与商的实数性判定",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 复数",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 4 页",
  stem: [
    "设 $z=3+2i$，则（ ）",
    "A. $\\bar{z}=3-2i$　　B. $|z|=5$　　C. $z^2=5+12i$　　D. $\\frac{z+3}{z-i}\\in\\mathbb{R}$",
  ].join("\n"),
  officialAnswer: "ACD。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》及网传 PDF 双源交叉复核，答案 ACD；另份重排版《数学一卷》将选项 D 误印为 $\\frac{z+3}{i-1}\\in\\mathbb{R}$，原题实为 $\\frac{z+3}{z-i}\\in\\mathbb{R}$。",
  deconstruction: {
    primaryMethodLabel: "代数定义逐项计算法",
    visualLinks: [
      {
        route: "/complex-geometric",
        label: "复数几何意义实验室",
        usageTip: "在复平面上标出点 $z(3,2)$、共轭点 $(3,-2)$ 以及向量 $(6,2)$ 与 $(3,1)$ 的共线关系。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "复数的代数运算（共轭、模、乘除）",
          textbookModule: "必修第二册 · 第七章 复数",
          coreIdea:
            "对 $z=a+bi\\,(a,b\\in\\mathbb{R})$：$\\bar{z}=a-bi$，$|z|=\\sqrt{a^2+b^2}$，$z^2=(a^2-b^2)+2abi$。",
          relatedRoute: "/complex-geometric",
          relatedRouteLabel: "打开复数几何意义实验室",
        },
        {
          name: "复数与复平面向量的对应关系",
          textbookModule: "必修第二册 · 第七章 复数的几何意义",
          coreIdea:
            "两复数之商为实数，等价于它们在复平面上对应的两个向量共线（即实部虚部成比例）。",
          relatedRoute: "/vector-linear",
          relatedRouteLabel: "打开向量共线实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（商为实数 → 向量共线）：不用费力做分母实数化，直接观察 $\\frac{6+2i}{3+i}=\\frac{2(3+i)}{3+i}=2$。",
      ],
      disguises: [
        "勾股数惯性陷阱（选项 B）：看到 $3+2i$ 容易顺手以为是“勾三股四弦五”选 B，其实模长为 $\\sqrt{3^2+2^2}=\\sqrt{13}$。",
      ],
    },
    conditionTable: [
      {
        signal: "已知 $z=3+2i$",
        triggeredModel: "复数基本概念",
        hiddenTrap: "实部为 $3$、虚部为 $2$（不是 $2i$），算模时注意 $3^2+2^2=13$ 而非 $25$。",
        firstAction: "先写 $\\bar{z}=3-2i$、$|z|=\\sqrt{13}$，立刻确认 A 对 B 错。",
      },
      {
        signal: "选项 C、D：$z^2$ 与 $\\frac{z+3}{z-i}\\in\\mathbb{R}$",
        triggeredModel: "平方展开与公因式约分",
        hiddenTrap: "展开 $z^2$ 时别忘 $i^2=-1$；判断 D 时先提公因式再决定是否需要乘共轭。",
        firstAction: "算 $z^2=(9-4)+12i$；分子分母分别写成 $6+2i$ 与 $3+i$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "逐项核验选项 A、B、C",
        scorePoint: "基础运算",
        derivation:
          "已知 $z=3+2i$：\n- **选项 A**：共轭复数实部不变、虚部变号，得 $\\bar{z}=3-2i$，故 A 正确；\n- **选项 B**：$|z|=\\sqrt{3^2+2^2}=\\sqrt{13}\\neq 5$，故 B 错误；\n- **选项 C**：$z^2=(3+2i)^2=9+12i+4i^2=9+12i-4=5+12i$，故 C 正确。",
      },
      {
        id: "step-2",
        title: "化简判断选项 D",
        scorePoint: "结果收尾",
        isDecisiveMove: true,
        motivation:
          "直接代入后分子是 $6+2i$、分母是 $3+i$，恰好成 $2$ 倍比例，直接约分比同乘共轭复数快得多。",
        derivation:
          "将 $z=3+2i$ 代入得\n$\\frac{z+3}{z-i}=\\frac{(3+2i)+3}{(3+2i)-i}=\\frac{6+2i}{3+i}=\\frac{2(3+i)}{3+i}=2\\in\\mathbb{R}.$\n故 D 正确。综上选 ACD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "复平面向量共线与模长性质速验法",
        perspective: "复数几何意义与向量",
        suitableFor: "objective-fast",
        timeSavingNote: "约 8 秒完成全部四项判断并完成 C 项防错复核。",
        keyIdea: "用模长性质校验 C 项，用复平面向量共线秒判 D 项。",
        derivation:
          "B 项：复数对应点 $(3,2)$ 到原点距离为 $\\sqrt{13}\\neq 5$（错）。\nC 项：算出 $z^2=5+12i$ 后，立刻用“积的模等于模的积”验算：$|z^2|=|z|^2=13=\\sqrt{5^2+12^2}$（恰好是勾股数 $5,12,13$！），双重确认无误。\nD 项：分子 $z+3=6+2i$ 对应向量 $(6,2)$，分母 $z-i=3+i$ 对应向量 $(3,1)$，因 $(6,2)=2(3,1)$ 共线，商直接为实数 $2$，无需分母实数化。",
        prosAndCons:
          "优势是省掉复数除法共轭运算，并巧用 $5,12,13$ 交叉校验 C 项；边界是若向量不共线且需具体实部虚部，仍需同乘分母共轭复数。",
        onion: {
          baseModels: [
            {
              name: "复平面向量表示与共线条件",
              textbookModule: "必修第二册 · 第七章 复数的几何意义",
              coreIdea: "两个非零复数之商为实数，等价于它们对应的复平面向量共线。",
              relatedRoute: "/complex-geometric",
              relatedRouteLabel: "打开复数几何意义实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（复数除法 → 向量比例）：直接看 $(6,2)=2(3,1)$ 一眼判定商为实数 $2$，省掉分母实数化。",
          ],
          disguises: [
            "分母实数化惯性：很多同学看到分式就下意识上下同乘 $3-i$，其实先看成比例更快更稳。",
          ],
        },
        conditionTable: [
          {
            signal: "复数 $z=3+2i$ 的模 $|z|$",
            triggeredModel: "点 $(3,2)$ 到原点距离",
            hiddenTrap: "不要受勾股数 $3,4,5$ 影响而误选 B。",
            firstAction: "算出距离 $\\sqrt{3^2+2^2}=\\sqrt{13}$。",
          },
          {
            signal: "判断 $\\frac{z+3}{z-i}\\in\\mathbb{R}$",
            triggeredModel: "复平面向量共线判定",
            hiddenTrap: "先写清实部虚部对应向量再看比值是否一致。",
            firstAction: "比对 $(6,2)$ 与 $(3,1)$，确认比值同为 $2$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "用复平面距离与模长性质核验 B、C",
            scorePoint: "几何速验",
            derivation:
              "$z$ 对应点 $(3,2)$，到原点距离为 $\\sqrt{13}\\neq 5$（排除 B）；算出 $z^2=5+12i$ 后，利用 $|z^2|=|z|^2=13=\\sqrt{5^2+12^2}$ 交叉校验符号无误（确认 C）。",
          },
          {
            id: "alt1-step-2",
            title: "用向量共线免实数化秒判 D",
            scorePoint: "秒杀收尾",
            isDecisiveMove: true,
            motivation: "判断商是否为实数只需看分子分母对应向量是否共线，比乘共轭复数快得多。",
            derivation:
              "分子 $z+3=6+2i$ 对应向量 $(6,2)$，分母 $z-i=3+i$ 对应向量 $(3,1)$。因为 $(6,2)=2(3,1)$，故商直接等于实数 $2\\in\\mathbb{R}$（确认 D）。结合共轭 A 正确，选 ACD。",
          },
        ],
        visualLinks: [
          {
            route: "/complex-geometric",
            label: "复数几何意义实验室",
            usageTip: "观察复数乘除对应的向量伸缩与旋转角，商为实数即旋转角为 $0$ 或 $\\pi$（共线）。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "基础排错",
        prompt: "先算 $|z|=\\sqrt{3^2+2^2}$，它等于 $5$ 吗？小心勾股数惯性！",
      },
      {
        level: 2,
        stage: "平方展开",
        prompt: "展开 $(3+2i)^2$，记得把 $4i^2$ 换成 $-4$，结果是多少？",
      },
      {
        level: 3,
        stage: "约分速判",
        prompt: "把 $z=3+2i$ 代入 $\\frac{z+3}{z-i}$，看看分子 $6+2i$ 和分母 $3+i$ 有什么倍数关系？",
      },
    ],
    microVariant: {
      title: "将分母改为 $z-2i$",
      statement: "保持 $z=3+2i$ 不变，将选项 D 改为 $\\frac{z+3}{z-2i}\\in\\mathbb{R}$。",
      oralRequirement: "只需口述：此时该分式还是实数吗？为什么？",
      referenceApproach:
        "不是实数！因为分母 $z-2i=3$ 是实数，分子 $z+3=6+2i$ 是虚数，比值为 $2+\\frac{2}{3}i\\notin\\mathbb{R}$。",
    },
  },
  coachScript: {
    openingMessage:
      "多选送分题要拿满 $6$ 分！设 $z=3+2i$，四个选项里哪一个是最容易掉进“勾股数惯性坑”的错项？再算算 $\\frac{z+3}{z-i}$ 等于多少？",
    checkpoints: [
      {
        id: "q09-26a-cp-1",
        title: "排查四项并确认 ACD",
        prompt: "给出 $|z|$、$z^2$ 和 $\\frac{z+3}{z-i}$ 的结果以及最终正确选项。",
        expectedKeywords: ["√13", "5+12i", "2", "ACD"],
        successFeedback: "通关！$|z|=\\sqrt{13}$ 排除 B，A、C、D 全对，稳拿 $6$ 分！",
        diagnostics: {
          missed_condition: "多选题选错得 $0$ 分，务必逐项验算 $i^2=-1$。",
          wrong_model: "模长公式是 $\\sqrt{a^2+b^2}$，这里 $a=3,b=2$。",
          tool_conversion_stuck: "算 D 项时直接看 $\\frac{6+2i}{3+i}$，把分子提一个 $2$ 出来试试？",
          calculation_slip: "检查 B 项：$3^2+2^2=9+4=13$，不是 $25$。",
        },
      },
    ],
    closingSummary: [
      "复数计算先抓两件事：$|z|=\\sqrt{a^2+b^2}$ 与 $i^2=-1$，防惯性误选。",
      "判断 $\\frac{u}{v}\\in\\mathbb{R}$ 先看实虚部是否成比例（向量是否共线），常能免去共轭运算。",
      "算完 $z^2$ 可用 $|z^2|=|z|^2$ 一秒交叉验证是否算错符号。",
    ],
    variantQuestion:
      "如果选项 D 改成 $\\frac{z+3}{z-2i}\\in\\mathbb{R}$，请口述它还是实数吗？",
  },
};
