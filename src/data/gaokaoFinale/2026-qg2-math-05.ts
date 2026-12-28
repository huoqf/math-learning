/**
 * @file src/data/gaokaoFinale/2026-qg2-math-05.ts
 * @description 2026 年全国二卷数学第 5 题（5 分，单选题 · 棱台体积计算）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_05: FinaleProblem = {
  id: "2026-qg2-math-05",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 5,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "菱形底面棱台的体积公式与补台为锥双重求解",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 棱台体积",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "一个棱台的上、下底面均为有一个内角是 $60^\\circ$ 的菱形，且上、下底面边长分别为 $2$ 和 $3$，该棱台的高为 $\\sqrt{3}$，则该棱台的体积为（ ）",
    "A. $\\frac{19}{12}$　　B. $\\frac{19}{6}$　　C. $\\frac{19}{4}$　　D. $\\frac{19}{2}$",
  ].join("\n"),
  officialAnswer: "D. $\\frac{19}{2}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页及网传 PDF 第 2 页交叉核对：$S_{\\text{上}}=2\\sqrt{3}$，$S_{\\text{下}}=\\frac{9\\sqrt{3}}{2}$，$\\sqrt{S_{\\text{上}}S_{\\text{下}}}=3\\sqrt{3}$，$V=\\frac{1}{3}(2+\\frac{9}{2}+3)\\sqrt{3}\\cdot\\sqrt{3}=\\frac{19}{2}$，选 D。",
  deconstruction: {
    primaryMethodLabel: "棱台体积公式直接代算",
    visualLinks: [
      {
        label: "多面体几何体实验室",
        route: "/solid-polyhedron",
        usageTip: "3D 观察棱台上下底面相似结构与高的位置。",
        isDedicatedAnimation: false,
      },
      {
        label: "棱锥体积推导实验室",
        route: "/solid-pyramid-derivation",
        usageTip: "复习棱锥及棱台体积公式 $\\frac{1}{3}(S+S'+\\sqrt{SS'})h$ 的由来。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "菱形面积与棱台体积公式",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "边长为 $a$、内角为 $60^\\circ$ 的菱形面积为 $S=a^2\\sin 60^\\circ=\\frac{\\sqrt{3}}{2}a^2$；棱台体积 $V=\\frac{1}{3}(S_1+S_2+\\sqrt{S_1S_2})h$。",
          relatedRoute: "/solid-polyhedron",
          relatedRouteLabel: "打开多面体实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（底面面积 → 几何平均项）：$S_1:S_2=2^2:3^2=4:9$，故 $\\sqrt{S_1S_2}=2\\times 3\\times\\frac{\\sqrt{3}}{2}=3\\sqrt{3}$。",
        "接口 2（高含 $\\sqrt{3}$ → 消根号）：$\\frac{\\sqrt{3}}{2}\\cdot\\sqrt{3}=\\frac{3}{2}$，刚好与前面的 $\\frac{1}{3}$ 约掉 $3$！",
      ],
      disguises: [
        "系数易错：不要漏掉棱台体积里的交叉项 $\\sqrt{S_1S_2}$，也不要忘记菱形面积是**两个**等边三角形之和（系数 $\\frac{\\sqrt{3}}{2}$ 而非 $\\frac{\\sqrt{3}}{4}$）。",
      ],
    },
    conditionTable: [
      {
        signal: "上下底面均为含 $60^\\circ$ 内角的菱形，边长 $2$ 与 $3$",
        triggeredModel: "菱形面积 $S=a^2\\sin 60^\\circ$",
        hiddenTrap: "菱形可拆成 $2$ 个等边三角形，故 $S=\\frac{\\sqrt{3}}{2}a^2$，别误用三角形的 $\\frac{\\sqrt{3}}{4}a^2$。",
        firstAction: "算出 $S_1=2\\sqrt{3}$，$S_2=\\frac{9\\sqrt{3}}{2}$。",
      },
      {
        signal: "已知高 $h=\\sqrt{3}$，求棱台体积",
        triggeredModel: "棱台体积公式 $V=\\frac{1}{3}(S_1+S_2+\\sqrt{S_1S_2})h$",
        hiddenTrap: "把公因子 $\\frac{\\sqrt{3}}{2}$ 提到外面再乘 $h=\\sqrt{3}$ 可大幅简化心算。",
        firstAction: "计算 $\\frac{1}{3}\\cdot\\frac{\\sqrt{3}}{2}(2^2+3^2+2\\times 3)\\cdot\\sqrt{3}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求上、下底面菱形面积",
        scorePoint: "第一步",
        derivation:
          "由菱形面积公式 $S=a^2\\sin 60^\\circ=\\frac{\\sqrt{3}}{2}a^2$ 得：\n$S_1=\\frac{\\sqrt{3}}{2}\\times 2^2=2\\sqrt{3},\\qquad S_2=\\frac{\\sqrt{3}}{2}\\times 3^2=\\frac{9\\sqrt{3}}{2}.$\n交叉项为 $\\sqrt{S_1S_2}=\\sqrt{2\\sqrt{3}\\times\\frac{9\\sqrt{3}}{2}}=3\\sqrt{3}$。",
      },
      {
        id: "step-2",
        title: "代入棱台体积公式并约分化简",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "提取公共因子 $\\frac{\\sqrt{3}}{2}$ 后括号内是纯整数 $4+9+6=19$，再与高 $\\sqrt{3}$ 和 $\\frac{1}{3}$ 瞬间约分！",
        derivation:
          "$V=\\frac{1}{3}(S_1+S_2+\\sqrt{S_1S_2})h=\\frac{1}{3}\\cdot\\frac{\\sqrt{3}}{2}(4+9+6)\\cdot\\sqrt{3}=\\frac{1}{3}\\cdot\\frac{3}{2}\\cdot 19=\\frac{19}{2}.$\n故选 D。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-extend-pyramid",
        title: "补台为锥相似比扣减法",
        perspective: "几何转化 · 相似体积比",
        suitableFor: "all",
        keyIdea:
          "把棱台还原成大、小两个相似棱锥，相似比 $2:3$，体积比 $2^3:3^3=8:27$，直接用大锥减掉小锥！",
        derivation:
          "设小棱锥高为 $h_1$，则大棱锥高为 $h_1+\\sqrt{3}$。由相似比得 $\\frac{h_1}{h_1+\\sqrt{3}}=\\frac{2}{3}$，解得 $h_1=2\\sqrt{3}$，故大锥高 $H=3\\sqrt{3}$。大棱锥体积：\n$V_{\\text{大}}=\\frac{1}{3}S_2 H=\\frac{1}{3}\\cdot\\frac{9\\sqrt{3}}{2}\\cdot 3\\sqrt{3}=\\frac{27}{2}.$\n因此棱台体积 $V=V_{\\text{大}}\\left(1-\\frac{2^3}{3^3}\\right)=\\frac{27}{2}\\cdot\\frac{19}{27}=\\frac{19}{2}$，选 D！",
        prosAndCons: "完全不用背棱台体积公式，直接用相似比 $1-\\frac{8}{27}$ 约分，干净防错！",
        visualLinks: [
          {
            label: "棱锥体积推导实验室",
            route: "/solid-pyramid-derivation",
            usageTip: "直观理解棱锥截得棱台时的相似体积比关系。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "棱台还原棱锥与相似比",
              textbookModule: "必修第二册 · 第八章 立体几何初步",
              coreIdea: "棱台由平行于底面的平面截棱锥所得，上下截锥体积比等于边长立方比。",
              relatedRoute: "/solid-pyramid-derivation",
              relatedRouteLabel: "打开棱锥推导实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（边长比 $2:3$ → 体积比 $8:27$）：棱台体积占大棱锥的 $\\frac{27-8}{27}=\\frac{19}{27}$。",
          ],
          disguises: [
            "若忘记补台为锥，只记不清棱台公式系数就会丢分。",
          ],
        },
        conditionTable: [
          {
            signal: "棱台上下底相似比 $2:3$",
            triggeredModel: "相似棱锥高之比 $2:3$",
            hiddenTrap: "高之差为棱台高 $\\sqrt{3}$，恰对应 $1$ 份。",
            firstAction: "立刻写出小锥高 $2\\sqrt{3}$、大锥高 $3\\sqrt{3}$。",
          },
          {
            signal: "由大锥体积扣减得棱台体积",
            triggeredModel: "体积比等于相似比立方",
            hiddenTrap: "比例是 $\\frac{2^3}{3^3}=\\frac{8}{27}$ 而非 $\\frac{4}{9}$。",
            firstAction: "计算 $V_{\\text{大}}\\cdot\\frac{19}{27}$ 约去 $27$ 得 $\\frac{19}{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "由相似比还原大棱锥的高与体积",
            scorePoint: "几何补形",
            isDecisiveMove: true,
            motivation: "边长 $2$ 与 $3$ 相差 $1$ 份刚好对应台高 $\\sqrt{3}$，瞬间口算出大锥高 $3\\sqrt{3}$。",
            derivation:
              "由相似比 $\\frac{2}{3}$ 知大棱锥高 $H=3\\sqrt{3}$，底面积 $S_2=\\frac{9\\sqrt{3}}{2}$，故 $V_{\\text{大}}=\\frac{1}{3}\\cdot\\frac{9\\sqrt{3}}{2}\\cdot 3\\sqrt{3}=\\frac{27}{2}$。",
          },
          {
            id: "alt-step-2",
            title: "用立方比扣减小棱锥",
            scorePoint: "约分秒出",
            derivation:
              "$V=\\left(1-\\frac{8}{27}\\right)V_{\\text{大}}=\\frac{19}{27}\\times\\frac{27}{2}=\\frac{19}{2}$，选 D。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "算底面积",
        prompt: "内角为 $60^\\circ$、边长为 $a$ 的菱形等于两个等边三角形，面积公式是什么？",
      },
      {
        level: 2,
        stage: "补台验算",
        prompt: "也可以补成大棱锥：大锥高 $3\\sqrt{3}$，再乘以 $1-(\\frac{2}{3})^3=\\frac{19}{27}$ 验算！",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "将棱台高翻倍为 $2\\sqrt{3}$",
      statement: "保持上下底面不变，将棱台高改为 $2\\sqrt{3}$。",
      oralRequirement: "只需口述：体积变成多少？",
      referenceApproach: "体积与高成正比，变为原来的 $2$ 倍，即 $19$。",
    },
  },
  coachScript: {
    openingMessage: "棱台体积既能代公式也能“补台为锥”。先算一下：边长为 $a$、内角 $60^\\circ$ 的菱形面积公式是什么？由此算出上、下底面积和最终体积？",
    checkpoints: [
      {
        id: "q05-26b-cp-1",
        title: "算菱形底面积与体积",
        prompt: "写出棱台体积及对应选项。",
        expectedKeywords: ["19/2", "9.5", "D"],
        successFeedback: "漂亮！$\\frac{1}{3}\\cdot\\frac{\\sqrt{3}}{2}(4+9+6)\\cdot\\sqrt{3}=\\frac{19}{2}$，选 D！",
        diagnostics: {
          missed_condition: "菱形面积是两个等边三角形之和，系数是 $\\frac{\\sqrt{3}}{2}$ 而非 $\\frac{\\sqrt{3}}{4}$。",
          wrong_model: "记得棱台公式是 $V=\\frac{1}{3}(S_1+S_2+\\sqrt{S_1S_2})h$，别漏交叉项。",
          tool_conversion_stuck: "也可以补台为锥：大锥体积 $\\frac{27}{2}$ 乘以 $1-\\frac{8}{27}$？",
          calculation_slip: "$4+9+6=19$，再乘 $\\frac{1}{3}\\cdot\\frac{\\sqrt{3}}{2}\\cdot\\sqrt{3}=\\frac{1}{2}$，得 $\\frac{19}{2}$。",
        },
      },
    ],
    closingSummary: [
      "内角 $60^\\circ$ 的菱形面积为 $\\frac{\\sqrt{3}}{2}a^2$，不要误除以 $4$。",
      "棱台公式中 $a^2+b^2+ab$ 配平方根提取常能大幅简算。",
      "补台为锥用 $1-(r_1/r_2)^3$ 是免背公式的绝佳复核手段。",
    ],
    variantQuestion: "若保持底面不变而将高翻倍为 $2\\sqrt{3}$，请口述体积变成多少？",
  },
};
