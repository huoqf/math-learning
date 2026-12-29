/**
 * @file src/data/gaokaoFinale/2025-qg2-math-14.ts
 * @description 2025 年全国二卷数学第 14 题（5 分，填空小压轴 · 圆柱内双球切接）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_14: FinaleProblem = {
  id: "2025-qg2-math-14",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 14,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "fill-blank",
  title: "封闭圆柱容器内双等球最大半径轴截面建模",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 圆柱内双球切接",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 14 页",
  stem: "一个底面半径为 $4\\,\\text{cm}$、高为 $9\\,\\text{cm}$ 的封闭圆柱形容器（容器壁厚度忽略不计）内有两个半径相等的铁球，则铁球半径的最大值为 $\\underline{\\qquad}\\,\\text{cm}$。",
  officialAnswer: "$2.5$（或 $\\frac{5}{2}$）。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 14 页的题号顺排笔误：原 PDF 误标为“第 19 题”，实际为 2025 年全国二卷填空小压轴第 14 题。",
  deconstruction: {
    primaryMethodLabel: "轴截面矩形对角斜切 + 直径换元法",
    visualLinks: [
      {
        label: "立体几何截面实验室",
        route: "/solid-section",
        usageTip: "体会用过两球心的轴截面将三维切接问题降维成平面矩形双圆。",
        isDedicatedAnimation: false,
      },
      {
        label: "球体与多面体切接实验室",
        route: "/solid-ball",
        usageTip: "回顾两球外切球心距等于半径之和 $r_1+r_2$ 的核心规律。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "圆柱旋转体轴截面降维法",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "作过两个球心 $O_1,O_2$ 的圆柱轴截面，立体相切问题瞬间降维成“宽 $8$、高 $9$ 的矩形内放两个等大圆”。",
          relatedRoute: "/solid-section",
          relatedRouteLabel: "打开立体几何截面实验室",
        },
        {
          name: "两球外切直角三角形勾股定理",
          textbookModule: "必修第二册 · 第八章 球体与多面体切接",
          coreIdea:
            "两等球外切时球心距 $|O_1O_2|=2r$，到侧壁与上下底均相切给出两直角边 $8-2r$ 与 $9-2r$。",
          relatedRoute: "/solid-ball",
          relatedRouteLabel: "打开球体与截面实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（立体双球 → 轴截面双圆）：两球同时挤进圆柱，最大半径必在上下错开并同时与侧壁、底面和彼此相切时取得。",
        "接口 2（直径换元 $d=2r$ → 十字相乘）：用 $d=2r$ 代替 $r$，方程直接变成整系数二次方程 $(8-d)^2+(9-d)^2=d^2\\iff (d-5)(d-29)=0$！",
      ],
      disguises: [
        "直觉误区：容易以为两球只能上下竖叠（得 $4r\\le 9\\implies r\\le 2.25$）或并排横放（得 $4r\\le 8\\implies r\\le 2$），忘了上下错开“斜放”可以塞进更大的球（$r=2.5$）！",
      ],
    },
    conditionTable: [
      {
        signal: "底面半径 $4$、高 $9$ 的封闭圆柱内放两个等球",
        triggeredModel: "轴截面矩形 $(8\\times 9)$ + 双圆斜切",
        hiddenTrap:
          "不要忘了检验物理约束 $d=2r\\le 8$（必须小于容器内径），从而舍掉 $d=29$。",
        firstAction:
          "设直径 $d=2r$，画出 $8\\times 9$ 矩形内对角相切的两个等圆，列 $(8-d)^2+(9-d)^2=d^2$。",
      },
      {
        signal: "求封闭圆柱内两等球半径的最大值",
        triggeredModel: "对角斜切构型 + 直径换元 $d=2r$",
        hiddenTrap:
          "切勿误认为只能并排横放（$r\\le 2$）或上下竖叠（$r\\le 2.25$），斜切才能取到最大值 $2.5$。",
        firstAction:
          "在 $8\\times 9$ 轴截面内把两圆心置于 $(r,r)$ 与 $(8-r,9-r)$，列 $(8-d)^2+(9-d)^2=d^2$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "作过两球心的轴截面降维为矩形双圆",
        scorePoint: "降维建模",
        derivation:
          "当两球半径最大时，两球彼此相外切，且一球与下底及左侧壁相切，另一球与上底及右侧壁相切。过两球心 $O_1,O_2$ 与圆柱轴线的截面是一个宽 $2\\times 4=8$、高 $9$ 的矩形。",
      },
      {
        id: "step-2",
        title: "设直径 $d=2r$ 列勾股方程并检验边界",
        scorePoint: "胜负手收尾",
        isDecisiveMove: true,
        motivation:
          "直接设直径 $d=2r$ 能让方程里全部是一倍的 $d$，化简后是极漂亮的 $(d-5)(d-29)=0$！",
        derivation:
          "设铁球半径为 $r$、直径为 $d=2r$。由相切几何关系，两球心在水平方向的距离为 $8-2r=8-d$，竖直方向的距离为 $9-2r=9-d$，斜边球心距为 $2r=d$。由勾股定理得：\n$(8-d)^2+(9-d)^2=d^2.$\n展开整理：$d^2-34d+145=0$，即 $(d-5)(d-29)=0$。因球需装入容器内，$0<d\\le 8$，故舍去 $d=29$，得 $d=5$。因此铁球半径的最大值为 $r=\\frac{5}{2}=2.5$（满足 $2.5<4$）。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-coord-distance",
        title: "轴截面建系圆心距离不等式法",
        perspective: "解析不等式 · 严密上界证明",
        suitableFor: "all",
        keyIdea:
          "直接对轴截面矩形 $[0,8]\\times[0,9]$ 建立平面直角坐标系，用“两圆不重叠”的不等式 $|O_1O_2|\\ge 2r$ 严密证出 $r\\le\\frac{5}{2}$，避免只算临界等式漏证最大值。",
        derivation:
          "在宽 $8$、高 $9$ 的轴截面矩形 $[0,8]\\times[0,9]$ 中建立坐标系。为使两球心距离尽量大，两球心 $O_1,O_2$ 必满足 $r\\le x_i\\le 8-r$、$r\\le y_i\\le 9-r$（且 $0<r<4$）。\n两球心最大可能距离在置于对角 $(r,r)$ 与 $(8-r,9-r)$ 时取到，故两球能同时装入圆柱的充要条件为：\n$(8-2r)^2+(9-2r)^2\\ge (2r)^2.$\n展开化简得 $4r^2-68r+145\\ge 0$，即 $(2r-5)(2r-29)\\ge 0$。\n结合 $0<r<4$（即 $2r<8$），舍去 $2r\\ge 29$，严格得 $r\\le\\frac{5}{2}$。等号当两球同时与圆柱侧壁、上下底及彼此相切时取到，故最大值为 $\\frac{5}{2}$。",
        prosAndCons:
          "用不等式严格闭合“必要性（最大不超过 $2.5$）+ 充分性（$2.5$ 可以装下）”逻辑链条。",
        visualLinks: [
          {
            label: "球体与多面体切接实验室",
            route: "/solid-ball",
            usageTip: "直观验证两球外切且分别卡在左下与右上角落时距离最大。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "轴截面建系与两圆不相交不等式",
              textbookModule: "必修第二册 · 第八章 + 必修第一册 · 二次不等式",
              coreIdea:
                "$|O_1O_2|^2\\le (8-2r)^2+(9-2r)^2$ 且 $|O_1O_2|\\ge 2r$。",
              relatedRoute: "/solid-section",
              relatedRouteLabel: "打开立体几何截面实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（可行域夹逼）：最大距离 $\\ge$ 最小允许球心距，一步导出二次不等式。",
          ],
          disguises: [
            "直接按半径列式时因式分解是 $(2r-5)(2r-29)\\ge 0$，需细心核对系数。",
          ],
        },
        conditionTable: [
          {
            signal: "两球装在半径 $4$、高 $9$ 的圆柱内",
            triggeredModel: "球心可行域 $[r,8-r]\\times[r,9-r]$",
            hiddenTrap: "必有 $0<r<4$（否则单球就放不进去）。",
            firstAction: "列 $(8-2r)^2+(9-2r)^2\\ge(2r)^2$。",
          },
          {
            signal: "解二次不等式 $(2r-5)(2r-29)\\ge 0$",
            triggeredModel: "结合 $r<4$ 取交集",
            hiddenTrap: "不能把大于根 $\\frac{29}{2}$ 的区间算进去。",
            firstAction:
              "锁定 $0<r\\le\\frac{5}{2}$，最大值为 $\\frac{5}{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "建立轴截面可行域并列距离不等式",
            scorePoint: "严密建模",
            isDecisiveMove: true,
            motivation:
              "用不等式严格论证对角放置就是球心距的上限，完整闭环最值证明。",
            derivation:
              "球心落在矩形 $[r,8-r]\\times[r,9-r]$ 内，故 $(2r)^2\\le|O_1O_2|^2\\le(8-2r)^2+(9-2r)^2$。",
          },
          {
            id: "alt-step-2",
            title: "解二次不等式并结合 $r<4$ 锁最大值",
            scorePoint: "求解收尾",
            derivation:
              "化简得 $(2r-5)(2r-29)\\ge 0$，结合 $0<r<4$ 得 $r\\le\\frac{5}{2}$，故最大值为 $\\frac{5}{2}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破除误区",
        prompt:
          "并排横放最大半径是 $2$，上下竖叠最大半径是 $2.25$。把两球“一左下、一右上”错开挤在角落里，球心距还是 $2r$ 吗？",
      },
      {
        level: 2,
        stage: "轴截面建模",
        prompt:
          "在宽 $8$、高 $9$ 的矩形里，左下圆心坐标是 $(r,r)$，右上圆心坐标是 $(8-r,9-r)$。写出两点距离等于 $2r$ 的方程！",
      },
      {
        level: 3,
        stage: "换元求解",
        prompt:
          "令 $d=2r$，把方程化简成 $d^2-34d+145=0$，因式分解后舍掉哪个不合理的根？",
      },
    ],
    microVariant: {
      title: "验证“3-4-5”勾股数组特征",
      statement: "算出 $d=5$ 后回代两条直角边 $8-d$ 与 $9-d$。",
      oralRequirement: "只需口述：此时构成的直角三角形三边长分别是多少？",
      referenceApproach:
        "水平边 $8-5=3$，竖直边 $9-5=4$，斜边 $5$，正好是最经典的 $3$-$4$-$5$ 勾股三角形！",
    },
  },
  coachScript: {
    openingMessage:
      "别被“并排放 $r=2$”或“竖叠放 $r=2.25$”骗了！把两球一左下、一右上斜着挤进 $8\\times 9$ 的轴截面矩形里，设直径 $d=2r$，你能写出勾股方程吗？",
    checkpoints: [
      {
        id: "q14-25b-cp-1",
        title: "轴截面列勾股方程",
        prompt:
          "在宽 $8$、高 $9$ 的矩形内两圆斜切，用直径 $d=2r$ 写出的勾股方程是什么？",
        expectedKeywords: ["(8-d)^2", "(9-d)^2", "d^2", "8-2r", "9-2r"],
        successFeedback: "完全正确！$(8-d)^2+(9-d)^2=d^2$。",
        diagnostics: {
          missed_condition:
            "记住底面半径是 $4$，所以轴截面矩形的**宽度（直径）**是 $8$ 不是 $4$！",
          wrong_model:
            "把两球心放在矩形左下 $(r,r)$ 与右上 $(8-r,9-r)$，它们相切的距离是 $2r$。",
          tool_conversion_stuck:
            "水平差是 $(8-r)-r=8-2r=8-d$，竖直差是 $9-2r=9-d$，套勾股定理？",
          calculation_slip: "斜边是球心距 $2r=d$，不是 $r$。",
        },
      },
      {
        id: "q14-25b-cp-2",
        title: "解方程并求最大半径",
        prompt: "解出 $d$ 并舍去不合理根后，铁球半径 $r$ 的最大值是多少？",
        expectedKeywords: ["2.5", "5/2", "d=5"],
        successFeedback:
          "通关！$d^2-34d+145=(d-5)(d-29)=0$，舍去 $29$ 得 $d=5$，半径最大为 $2.5$（刚好是 $3$-$4$-$5$ 三角形）！",
        diagnostics: {
          missed_condition:
            "注意最后问的是球**半径** $r=\\frac{d}{2}$，不是直径 $d=5$！",
          wrong_model:
            "展开合并成 $d^2-34d+145=0$，用十字相乘 $145=5\\times 29$。",
          tool_conversion_stuck:
            "检查 $(8-d)^2+(9-d)^2=64-16d+d^2+81-18d+d^2=2d^2-34d+145=d^2$，解出 $d$？",
          calculation_slip:
            "$d=5$ 时半径是 $r=\\frac{5}{2}=2.5$，满足 $2.5<4$。",
        },
      },
    ],
    closingSummary: [
      "圆柱内双球切接问题永远先作过两球心的轴截面，立体秒变矩形内双圆。",
      "最大半径常发生在“一左下、一右上”斜切构型，而非并排或竖叠。",
      "设直径 $d=2r$ 列方程计算最清爽，最后务必记得除以 $2$ 写回半径。",
    ],
    variantQuestion:
      "把 $d=5$ 回代两条直角边 $8-d$ 和 $9-d$，请口述构成的是哪组经典勾股数？",
  },
};
