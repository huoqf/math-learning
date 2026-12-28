/**
 * @file src/data/gaokaoFinale/2026-qg2-math-09.ts
 * @description 2026 年全国二卷数学第 9 题（6 分，多选题 · 两圆位置关系与公共弦）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_09: FinaleProblem = {
  id: "2026-qg2-math-09",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 9,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "两圆标准式配方、相切判别与公共弦方程",
  topic: "conic-section",
  topicLabel: "解析几何 · 圆与圆的位置关系",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 4 页",
  stem: [
    "已知 $\\odot O:x^2+y^2=1$，$\\odot A:x^2+y^2-6x-8y+k=0$，则（ ）",
    "A. 点 $A$ 的坐标为 $(-3,-4)$",
    "B. 当 $k=9$ 时，$\\odot A$ 与 $x$ 轴相切",
    "C. 当 $k=-11$ 时，$\\odot A$ 与 $\\odot O$ 相切",
    "D. 当 $\\odot O$ 与 $\\odot A$ 相交时，两交点所在直线的方程是 $6x+8y-k-2=0$",
  ].join("\n"),
  officialAnswer: "BC。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页及网传 PDF 第 4 页交叉核对：配方得 $(x-3)^2+(y-4)^2=25-k$，故 $A(3,4)$（A 错）；$k=9$ 时 $r_2=4=|y_A|$ 切 $x$ 轴（B 对）；$k=-11$ 时 $r_2=6$，$|OA|=5=r_2-r_1$ 内切（C 对）；两圆相减得公共弦 $6x+8y-k-1=0$（D 错），选 BC。",
  deconstruction: {
    primaryMethodLabel: "配方标准式逐项核验法",
    visualLinks: [
      {
        label: "圆与圆位置关系实验室",
        route: "/circle-circle",
        usageTip: "调节两圆半径观察外切、内切、相交与公共弦方程。",
        isDedicatedAnimation: false,
      },
      {
        label: "圆的方程实验室",
        route: "/circle-equation",
        usageTip: "巩固一般式配方为标准方程的圆心与半径公式。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "圆的一般式配方与标准式",
          textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
          coreIdea:
            "$x^2+y^2+Dx+Ey+F=0$ 的圆心为 $\\left(-\\frac{D}{2},-\\frac{E}{2}\\right)$，半径 $r=\\sqrt{\\frac{D^2+E^2-4F}{4}}$。",
          relatedRoute: "/circle-equation",
          relatedRouteLabel: "打开圆的方程实验室",
        },
        {
          name: "两圆位置关系与公共弦方程",
          textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
          coreIdea:
            "相切分外切 $d=r_1+r_2$ 与内切 $d=|r_1-r_2|$；两圆相交时方程相减消去二次项即得公共弦直线。",
          relatedRoute: "/circle-circle",
          relatedRouteLabel: "打开两圆位置关系实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（配方 → 四项全通）：先写出 $(x-3)^2+(y-4)^2=25-k$，A/B/C/D 全部迎刃而解。",
      ],
      disguises: [
        "常数项陷阱（D）：$\\odot O$ 的方程是 $x^2+y^2-1=0$，与 $\\odot A$ 相减后常数项是 $-k-1$ 而非 $-k-2$！",
      ],
    },
    conditionTable: [
      {
        signal: "$\\odot A:x^2+y^2-6x-8y+k=0$",
        triggeredModel: "配方求圆心与半径",
        hiddenTrap: "圆心符号取一次项系数的一半的**相反数**：$A(3,4)$，半径 $r_2=\\sqrt{25-k}$。",
        firstAction: "配方为 $(x-3)^2+(y-4)^2=25-k$，立即排掉 A。",
      },
      {
        signal: "选项 C（相切）与选项 D（公共弦）",
        triggeredModel: "圆心距 $d=|OA|=5$ 与两圆方程相减",
        hiddenTrap: "别漏判**内切** $d=|r_2-r_1|$！$|6-1|=5$ 正好内切。",
        firstAction: "分别检验 $r_2=6$ 时 $|r_2-1|=5$，以及两圆相减所得公共弦常数项。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "配方锁定圆心 $A(3,4)$ 并核验 A、B",
        scorePoint: "选项 A/B",
        derivation:
          "将 $\\odot A$ 配方得 $(x-3)^2+(y-4)^2=25-k$，需 $k<25$，圆心 $A(3,4)$，半径 $r_2=\\sqrt{25-k}$。\n- **A 错误**：圆心是 $(3,4)$ 而非 $(-3,-4)$；\n- **B 正确**：当 $k=9$ 时，$r_2=\\sqrt{16}=4=|y_A|$，恰与 $x$ 轴相切。",
      },
      {
        id: "step-2",
        title: "计算圆心距 $|OA|=5$ 并核验 C、D",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "利用 $3,4,5$ 勾股数秒得圆心距 $|OA|=5$，同时留意相切包含外切与内切两种情形。",
        derivation:
          "$\\odot O$ 圆心 $O(0,0)$、半径 $r_1=1$，圆心距 $|OA|=\\sqrt{3^2+4^2}=5$。\n- **C 正确**：当 $k=-11$ 时，$r_2=\\sqrt{25-(-11)}=6$，满足 $|OA|=5=r_2-r_1$，两圆**内切**；\n- **D 错误**：两圆相交时，方程 $(x^2+y^2-1)-(x^2+y^2-6x-8y+k)=0$ 整理得公共弦直线为 $6x+8y-k-1=0\\neq 6x+8y-k-2=0$。\n综上选 BC。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-geom-radius",
        title: "几何作图与切点坐标直接验证法",
        perspective: "数形结合 · 切点检验",
        suitableFor: "objective-fast",
        keyIdea:
          "不用记公式，直接在直角坐标系里画出圆心 $A(3,4)$ 与单位圆，沿射线 $OA$ 找出内切点 $(-\\frac{3}{5},-\\frac{4}{5})$ 与外切点 $(\\frac{3}{5},\\frac{4}{5})$！",
        derivation:
          "由 $A(3,4)$ 到 $x$ 轴距离为 $4$，令 $r_2=4$ 得 $k=25-16=9$（B 对）。\n过 $A$ 与 $O$ 的直线交单位圆于两切点，到 $A$ 距离分别为 $5-1=4$（外切，$k=9$）与 $5+1=6$（内切，$k=25-36=-11$），故 C 对。\n检验 D：若两圆过某交点 $(x,y)$，必同时满足 $x^2+y^2=1$，代入 $\\odot A$ 得 $1-6x-8y+k=0\\iff 6x+8y-k-1=0$，与 D 选项常数项相差 $1$，故 D 错！选 BC。",
        prosAndCons: "用 $x^2+y^2=1$ 整体代换到 $\\odot A$ 求公共弦，几乎不可能算错常数项。",
        visualLinks: [
          {
            label: "圆与圆位置关系实验室",
            route: "/circle-circle",
            usageTip: "直观切换内切（$r_2=6$）与外切（$r_2=4$）临界状态。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "整体代换消二次项求公共弦",
              textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
              coreIdea: "将 $x^2+y^2=1$ 直接代入第二圆方程，一秒得出公共弦方程 $6x+8y-k-1=0$。",
              relatedRoute: "/circle-circle",
              relatedRouteLabel: "打开两圆位置关系实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（切点距离 $d\\pm r_1$）：外切半径 $4$、内切半径 $6$ 恰好对应 $k=9$ 与 $k=-11$。",
          ],
          disguises: [
            "D 选项故意把常数 $-1$ 改成 $-2$ 考查细心程度。",
          ],
        },
        conditionTable: [
          {
            signal: "已知 $d=|OA|=5$，$r_1=1$",
            triggeredModel: "双切半径 $r_2=d\\pm r_1$",
            hiddenTrap: "外切时 $r_2=4$（同时与 $x$ 轴相切），内切时 $r_2=6$。",
            firstAction: "由 $25-k=16$ 和 $25-k=36$ 一次锁定 $k=9$ 与 $k=-11$。",
          },
          {
            signal: "公共弦直线方程检验",
            triggeredModel: "整体代换 $x^2+y^2=1$",
            hiddenTrap: "不要心算减法漏变号，直接把 $x^2+y^2$ 换成 $1$。",
            firstAction: "写出 $1-6x-8y+k=0$，整理对比选项 D。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "几何连心线定出外切与内切半径",
            scorePoint: "数形秒判",
            isDecisiveMove: true,
            motivation: "沿着圆心连线 $OA$ 直观看出外切半径 $4$、内切半径 $6$，一次性验完 B、C。",
            derivation:
              "圆心 $A(3,4)$（A 错），$|OA|=5$。$r_2=4$（$k=9$）时既与 $x$ 轴相切又与 $\\odot O$ 外切（B 对）；$r_2=6$（$k=-11$）时与 $\\odot O$ 内切（C 对）。",
          },
          {
            id: "alt-step-2",
            title: "整体代换 $x^2+y^2=1$ 速判 D 错",
            scorePoint: "防错核验",
            derivation:
              "将 $x^2+y^2=1$ 代入 $x^2+y^2-6x-8y+k=0$ 得 $6x+8y-k-1=0$，故 D 错误，选 BC。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "配方读圆",
        prompt: "将 $\\odot A$ 配方为 $(x-3)^2+(y-4)^2=25-k$，立刻核对 A 和 B！",
      },
      {
        level: 2,
        stage: "别漏内切",
        prompt: "当 $k=-11$ 时 $r_2=6$，比较 $|OA|=5$ 和 $r_2-r_1$，这属于什么位置关系？",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "两圆外切时 k 的取值",
      statement: "沿用本题 $\\odot O$ 与 $\\odot A$。",
      oralRequirement: "只需口述：两圆外切时 $k$ 等于多少？",
      referenceApproach: "外切时 $r_2=|OA|-r_1=4$，故 $25-k=16\\implies k=9$（恰好与 B 选项同一临界态！）。",
    },
  },
  coachScript: {
    openingMessage: "先把 $\\odot A:x^2+y^2-6x-8y+k=0$ 配方成标准式！它的圆心坐标和半径各是多少？",
    checkpoints: [
      {
        id: "q09-26b-cp-1",
        title: "配方并逐项判定",
        prompt: "写出标准式后，判断 A、B、C、D 哪几个正确？",
        expectedKeywords: ["BC", "(3,4)", "3,4", "内切"],
        successFeedback: "全对！$A(3,4)$，$k=9$ 切 $x$ 轴，$k=-11$ 时 $r_2=6$ 内切，公共弦常数是 $-k-1$，选 BC！",
        diagnostics: {
          missed_condition: "两圆相切既包含外切也包含内切（$|r_2-r_1|=|OA|$）。",
          wrong_model: "求公共弦直接把 $x^2+y^2=1$ 代进 $\\odot A$ 方程最稳。",
          tool_conversion_stuck: "配方得 $(x-3)^2+(y-4)^2=25-k$，分别代 $k=9$ 与 $k=-11$ 算半径？",
          calculation_slip: "两圆相减是 $6x+8y-k-1=0$，D 选项多减了一个 $1$。",
        },
      },
    ],
    closingSummary: [
      "圆的一般式配方后务必核对圆心符号与 $r^2>0$ 约束。",
      "判断“两圆相切”永远同时检验外切 $d=r_1+r_2$ 与内切 $d=|r_1-r_2|$。",
      "求公共弦用 $x^2+y^2=r^2$ 整体代换可有效防止常数项符号错误。",
    ],
    variantQuestion: "若两圆改为外切，请口述参数 $k$ 等于多少？",
  },
};
