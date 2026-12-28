/**
 * @file src/data/gaokaoFinale/2025-qg1-math-06.ts
 * @description 2025 年全国一卷数学第 6 题（5 分，单选题 · 帆船风速向量合成）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_06: FinaleProblem = {
  id: "2025-qg1-math-06",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 6,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "帆船视风与船速向量合成求真风风力等级",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 向量实际应用",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 2–3 页",
  stem: [
    "帆船比赛中，运动员可借助风力计测定风速的大小与方向，测出的结果在航海学中称为视风风速。视风风速对应的向量，是真风风速对应的向量与船行风速对应的向量之和，其中船行风速对应的向量与船速对应的向量大小相等、方向相反。下表给出风力等级划分：2级轻风（$1.1\\sim 3.3\\,\\text{m/s}$）、3级微风（$3.4\\sim 5.4\\,\\text{m/s}$）、4级和风（$5.5\\sim 7.9\\,\\text{m/s}$）、5级劲风（$8.0\\sim 10.1\\,\\text{m/s}$）。",
    "在某次测量中，以向量坐标记录得视风风速 $\\vec{a}=(-3,-1)$，船速 $\\vec{b}=(1,3)$（单位：$\\text{m/s}$），则真风为（ ）",
    "A. 轻风　　B. 微风　　C. 和风　　D. 劲风",
  ].join("\n"),
  officialAnswer: "A. 轻风。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对图中网格坐标：视风 $(-3,-1)$，船速 $(1,3)$，船行风为 $-\\vec{b}=(-1,-3)$，故真风 $=\\vec{a}-(-\\vec{b})=\\vec{a}+\\vec{b}=(-2,2)$，模长为 $2\\sqrt{2}\\approx 2.83\\in[1.1,3.3]$，为 2 级轻风，选 A。",
  deconstruction: {
    primaryMethodLabel: "坐标运算求真风向量与模长",
    visualLinks: [
      {
        label: "平面向量线性运算实验室",
        route: "/vector-linear",
        usageTip: "直观演示向量加减法的三角形法则与坐标分量叠加。",
        isDedicatedAnimation: false,
      },
      {
        label: "向量数量积实验室",
        route: "/vector-dot-product",
        usageTip: "验证模长平方公式 $|\\vec{a}+\\vec{b}|^2=|\\vec{a}|^2+|\\vec{b}|^2+2\\vec{a}\\cdot\\vec{b}$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "相反向量与向量加法坐标运算",
          textbookModule: "必修第二册 · 第六章 平面向量及其应用",
          coreIdea:
            "视风 $=$ 真风 $+$（$-$船速），移项即得真风 $=$ 视风 $+$ 船速。",
          relatedRoute: "/vector-linear",
          relatedRouteLabel: "打开向量线性运算实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（物理概念 → 向量等式）：将“船行风 $= -\\vec{b}$”代入“$\\vec{a}=\\vec{v}_{\\text{真}}+(-\\vec{b})$”，立刻解出 $\\vec{v}_{\\text{真}}=\\vec{a}+\\vec{b}$！",
      ],
      disguises: [
        "符号陷阱：把“视风 = 真风 + 船行风”误写成“真风 = 视风 − 船速”会算得 $(-4,-4)$，模长 $4\\sqrt{2}\\approx 5.66$ 而误选 C（和风）！",
      ],
    },
    conditionTable: [
      {
        signal: "视风 $=$ 真风 $+$ 船行风，且船行风 $= -\\vec{b}$",
        triggeredModel: "向量移项求真风",
        hiddenTrap: "负负得正：真风 $=\\vec{a}-(-\\vec{b})=\\vec{a}+\\vec{b}$，不是 $\\vec{a}-\\vec{b}$！",
        firstAction: "先写下文字等式 $\\vec{v}_{\\text{真}}=\\vec{a}+\\vec{b}$。",
      },
      {
        signal: "$\\vec{a}=(-3,-1),\\,\\vec{b}=(1,3)$",
        triggeredModel: "向量坐标加法与模长公式",
        hiddenTrap: "估算 $2\\sqrt{2}\\approx 2.83$ 并准确对照等级区间表。",
        firstAction: "算得 $\\vec{v}_{\\text{真}}=(-2,2)$，模长 $\\sqrt{8}=2\\sqrt{2}\\approx 2.83$，选 A。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "翻译题意得出真风向量等式",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "严格按“视风 = 真风 + 船行风”与“船行风 = −船速”两句话列式移项，杜绝加减符号写反。",
        derivation:
          "设真风风速向量为 $\\vec{v}$，由题意得船行风速向量为 $-\\vec{b}$，且 $\\vec{a}=\\vec{v}+(-\\vec{b})=\\vec{v}-\\vec{b}$。\n移项得：\n$\\vec{v}=\\vec{a}+\\vec{b}=(-3,-1)+(1,3)=(-2,2).$",
      },
      {
        id: "step-2",
        title: "计算真风风速大小并对照等级表",
        scorePoint: "收尾查表",
        derivation:
          "$|\\vec{v}|=\\sqrt{(-2)^2+2^2}=2\\sqrt{2}\\approx 2.83\\in[1.1,3.3].$\n对照表格为 2 级轻风，选 A。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-norm-dot",
        title: "向量模长平方公式（数量积核验法）",
        perspective: "代数恒等 · 交叉复核",
        suitableFor: "all",
        keyIdea:
          "利用 $|\\vec{a}+\\vec{b}|^2=|\\vec{a}|^2+|\\vec{b}|^2+2\\vec{a}\\cdot\\vec{b}$ 直接算出真风模长平方，与坐标加法互为双保险！",
        derivation:
          "先算 $|\\vec{a}|^2=(-3)^2+(-1)^2=10$，$|\\vec{b}|^2=1^2+3^2=10$，$\\vec{a}\\cdot\\vec{b}=(-3)(1)+(-1)(3)=-6$。\n故：\n$|\\vec{v}|^2=|\\vec{a}+\\vec{b}|^2=10+10+2(-6)=8.$\n因 $1.1^2=1.21<8<10.89=3.3^2$，故无需估算 $\\sqrt{8}$ 即可判定真风处于 2 级轻风区间，选 A！",
        prosAndCons: "用平方直接比较区间端点，彻底免去开根号估算。",
        visualLinks: [
          {
            label: "向量数量积实验室",
            route: "/vector-dot-product",
            usageTip: "直观验证等长向量相加时的夹角与模长关系。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "向量和的模长平方公式",
              textbookModule: "必修第二册 · 第六章 平面向量及其应用",
              coreIdea: "$|\\vec{a}+\\vec{b}|^2=|\\vec{a}|^2+|\\vec{b}|^2+2\\vec{a}\\cdot\\vec{b}$。",
              relatedRoute: "/vector-dot-product",
              relatedRouteLabel: "打开向量数量积实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（平方比区间）：$1.21<8<10.89$ 直接确认 2 级轻风。",
          ],
          disguises: [
            "数量积为负（$-6$）说明两向量夹角为钝角，合成后模长变小。",
          ],
        },
        conditionTable: [
          {
            signal: "已知 $\\vec{a},\\vec{b}$ 均为模长 $\\sqrt{10}$ 的向量",
            triggeredModel: "数量积求合成模长平方",
            hiddenTrap: "$\\vec{a}\\cdot\\vec{b}=-6<0$，合成风速变小。",
            firstAction: "计算 $10+10+2(-6)=8$。",
          },
          {
            signal: "风力等级区间比较",
            triggeredModel: "平方对比避开根号",
            hiddenTrap: "检查 $3.3^2=10.89>8$。",
            firstAction: "锁定 2 级轻风，选 A。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "计算 $|\\vec{a}|^2,|\\vec{b}|^2$ 与数量积",
            scorePoint: "基础计算",
            derivation: "$|\\vec{a}|^2=10,\\,|\\vec{b}|^2=10,\\,\\vec{a}\\cdot\\vec{b}=-3-3=-6$。",
          },
          {
            id: "alt-step-2",
            title: "平方比较风力等级表区间",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "算出模长平方 $8$ 后直接与区间平方 $[1.21,10.89]$ 对比，零近似误差！",
            derivation: "$|\\vec{v}|^2=20-12=8\\in[1.21,10.89]$，对应 2 级轻风，选 A。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "列等式", prompt: "把“船行风 $= -\\vec{b}$”代入“视风 = 真风 + 船行风”，真风是 $\\vec{a}+\\vec{b}$ 还是 $\\vec{a}-\\vec{b}$？" },
      { level: 2, stage: "算模长", prompt: "$\\vec{v}=(-2,2)$ 的模长 $2\\sqrt{2}\\approx 2.83$ 落在哪个风力区间？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "求船行风与视风夹角的余弦值",
      statement: "沿用 $\\vec{a}=(-3,-1)$ 与船行风 $-\\vec{b}=(-1,-3)$。",
      oralRequirement: "只需口述：两者的数量积是多少？夹角是锐角还是钝角？",
      referenceApproach: "$(-3)(-1)+(-1)(-3)=6>0$，夹角为锐角。",
    },
  },
  coachScript: {
    openingMessage: "应用题关键在把文字翻译成向量式！“视风 = 真风 + (−船速)”，那真风向量 $\\vec{v}$ 怎么用 $\\vec{a}$ 和 $\\vec{b}$ 表示？最终是几级风？",
    checkpoints: [
      {
        id: "q06-25a-cp-1",
        title: "求真风向量与风力等级",
        prompt: "写出真风向量坐标、大小和对应选项。",
        expectedKeywords: ["(-2,2)", "2√2", "A", "轻风"],
        successFeedback: "完全正确！真风 $=\\vec{a}+\\vec{b}=(-2,2)$，大小为 $2\\sqrt{2}\\approx 2.83$，为 2 级轻风，选 A！",
        diagnostics: {
          missed_condition: "船行风与船速方向相反（$-\\vec{b}$），移项后真风是 $\\vec{a}+\\vec{b}$！",
          wrong_model: "先写 $\\vec{a}=\\vec{v}+(-\\vec{b})$，再移项得 $\\vec{v}=\\vec{a}+\\vec{b}$。",
          tool_conversion_stuck: "计算 $(-3,-1)+(1,3)$ 得 $(-2,2)$，再算模长 $\\sqrt{4+4}$？",
          calculation_slip: "$2\\sqrt{2}\\approx 2.83$ 在 $1.1\\sim 3.3$ 内，选 A（轻风）。",
        },
      },
    ],
    closingSummary: [
      "文字应用题先把每句话写成严格向量等式，再移项求解防符号反转。",
      "真风 $=$ 视风 $+$ 船速是物理相对速度的核心结论。",
      "估算根式落在哪个区间时，直接平方比较（$1.21<8<10.89$）零误差。",
    ],
    variantQuestion: "沿用本题数据，请口述视风 $\\vec{a}$ 与船行风 $-\\vec{b}$ 的数量积是多少？",
  },
};
