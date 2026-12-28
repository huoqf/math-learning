/**
 * @file src/data/gaokaoFinale/2026-qg1-math-10.ts
 * @description 2026 年全国一卷数学第 10 题（6 分，多选题 · 空间二面角与垂直距离关系）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_10: FinaleProblem = {
  id: "2026-qg1-math-10",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 10,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "定二面角与定距动点的空间距离及垂直关系判定",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 二面角与空间向量",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册 & 必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 4–5 页",
  stem: [
    "在空间中，$A,B$ 为两个定点，动点 $C$ 到直线 $AB$ 的距离为 $2$，动点 $D$ 到直线 $AB$ 的距离为 $1$。若二面角 $C-AB-D$ 为 $60^\\circ$，则（ ）",
    "A. $\\angle CAD\\ge 60^\\circ$　　B. $CD\\ge\\sqrt{3}$　　C. 当 $AB\\perp CD$ 时，$CD\\perp$ 平面 $ABD$　　D. 当 $AB\\perp$ 平面 $ACD$ 时，$AC\\perp AD$",
  ].join("\n"),
  officialAnswer: "BC。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过《核心卷》原页与本地 PDF 交叉核对并独立验算：空间直角坐标系下 $C(m,1,\\sqrt{3}),\\,D(n,1,0)$，逐项核实 A 错（反例 $m=n=3$ 得 $\\cos\\angle CAD=\\frac{10}{\\sqrt{130}}>\\frac{1}{2}$）、B 对、C 对、D 错，选 BC。",
  deconstruction: {
    primaryMethodLabel: "空间直角坐标系向量法",
    visualLinks: [
      {
        route: "/solid-angle",
        label: "空间角 3D 实验室",
        usageTip: "旋转视角观察二面角 $C-AB-D=60^\\circ$ 与线线角 $\\angle CAD$ 随动点滑动的差异。",
      },
      {
        route: "/solid-section",
        label: "立体几何截面 3D 实验室",
        usageTip: "理解沿垂直于棱 $AB$ 的方向作截面将空间关系降维为平面图形的思路。",
      },
      {
        route: "/vector3d-basis",
        label: "空间向量基底 3D 实验室",
        usageTip: "将动点坐标化为 $(m,1,\\sqrt{3})$ 与 $(n,1,0)$ 后用数量积判定垂直。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "二面角平面角与垂直截面降维",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "到直线 $AB$ 距离为 $2$ 和 $1$ 且二面角为 $60^\\circ$ 的两条动点轨迹直线，均平行于 $AB$；作垂直于 $AB$ 的截面即可得到边长 $1,\\sqrt{3},2$ 的直角三角形。",
          relatedRoute: "/solid-angle",
          relatedRouteLabel: "打开空间角 3D 实验室",
        },
        {
          name: "空间直角坐标系与向量判定垂直/距离",
          textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
          coreIdea:
            "建系参数化动点坐标 $C(m,1,\\sqrt{3}),\\,D(n,1,0)$，把角度、距离、垂直全部翻译成数量积与坐标差。",
          relatedRoute: "/vector3d-basis",
          relatedRouteLabel: "打开空间向量基底 3D 实验室",
        },
        {
          name: "异面直线距离与线面垂直判定",
          textbookModule: "必修第二册 · 第八章 空间点线面位置关系",
          coreIdea:
            "两平行轨迹直线之间的公垂线段长恰好等于截面直角边 $\\sqrt{3}$。",
          relatedRoute: "/solid-distance",
          relatedRouteLabel: "打开空间距离 3D 实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（定距动点 → 平行轨道）：动点 $C,D$ 的轨迹是与 $AB$ 平行的两条直线（可放进长方体的两条平行棱上）。",
        "接口 2（二面角 $60^\\circ$ + 边长 $2,1$ → 直角特征）：$1^2+(\\sqrt{3})^2=2^2$ 且 $\\cos 60^\\circ=\\frac{1}{2}$，所以截面里恰好藏着一个 $30^\\circ$-$60^\\circ$-$90^\\circ$ 直角三角形！",
      ],
      disguises: [
        "直觉错觉（选项 A）：很多同学把二面角 $C-AB-D=60^\\circ$ 误当成空间角 $\\angle CAD$ 的下界；事实上当 $C,D$ 同时沿各自轨道远离 $A$ 时，$AC$ 与 $AD$ 都贴近直线 $AB$，夹角可以无限接近 $0^\\circ$！",
      ],
    },
    conditionTable: [
      {
        signal: "动点 $C,D$ 到直线 $AB$ 距离为 $2,1$，二面角为 $60^\\circ$",
        triggeredModel: "双参数坐标化 + 垂直截面直角三角形",
        hiddenTrap: "动点 $C,D$ 可以在直线方向上自由滑动（横坐标 $m,n\\in\\mathbb{R}$ 独立变化），并非固定在同一个垂直面内。",
        firstAction: "以 $A$ 为原点、$AB$ 为 $x$ 轴、平面 $ABD$ 为 $xOy$ 面，写 $C(m,1,\\sqrt{3}),\\,D(n,1,0)$。",
      },
      {
        signal: "选项 A：$\\angle CAD\\ge 60^\\circ$",
        triggeredModel: "向量夹角余弦与反例验证",
        hiddenTrap: "只要找到一对具体 $(m,n)$ 使 $\\cos\\angle CAD>\\frac{1}{2}$ 就足以否定 A。",
        firstAction: "取同向大坐标（如 $m=n=3$）计算 $\\overrightarrow{AC}\\cdot\\overrightarrow{AD}$ 与模长积。",
      },
      {
        signal: "选项 B、C、D：最值与垂直条件",
        triggeredModel: "距离公式 + 数量积为 $0$",
        hiddenTrap: "注意 $B$ 与 $A$ 不同，所以 $AB=|AB|=s>0$，由 $\\overrightarrow{AB}\\cdot\\overrightarrow{CD}=0$ 立得 $m=n$。",
        firstAction: "写出 $\\overrightarrow{CD}=(n-m,0,-\\sqrt{3})$ 逐项代入验证。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "建立空间直角坐标系并参数化动点 $C,D$",
        scorePoint: "建系建模",
        isDecisiveMove: true,
        motivation:
          "题干只给定了到直线 $AB$ 的距离和二面角，未限制 $C,D$ 沿 $AB$ 方向的位置；一旦建系把 $C(m,1,\\sqrt{3}),\\,D(n,1,0)$ 写出来，四个选项全部变成一行代数运算！",
        derivation:
          "以 $A$ 为原点，直线 $AB$ 为 $x$ 轴（设 $B(s,0,0),\\,s>0$），平面 $ABD$ 为 $xOy$ 面，使 $D$ 在 $y>0$ 一侧、$C$ 在 $z>0$ 一侧建立空间直角坐标系。因为 $D$ 到 $x$ 轴距离为 $1$，可设 $D(n,1,0)$；因为二面角 $C-AB-D$ 为 $60^\\circ$ 且 $C$ 到 $x$ 轴距离为 $2$，其 $y$ 坐标为 $2\\cos 60^\\circ=1$，$z$ 坐标为 $2\\sin 60^\\circ=\\sqrt{3}$，故设 $C(m,1,\\sqrt{3})$（其中 $m,n\\in\\mathbb{R}$）。",
      },
      {
        id: "step-2",
        title: "利用坐标与数量积逐项检验 A、B、C、D",
        scorePoint: "严谨判定",
        derivation:
          "可得 $\\overrightarrow{AC}=(m,1,\\sqrt{3}),\\,\\overrightarrow{AD}=(n,1,0),\\,\\overrightarrow{CD}=(n-m,0,-\\sqrt{3})$。\n- **选项 A**：取 $m=n=3$，则 $\\overrightarrow{AC}\\cdot\\overrightarrow{AD}=9+1=10$，$|\\overrightarrow{AC}|=\\sqrt{13},\\,|\\overrightarrow{AD}|=\\sqrt{10}$，故 $\\cos\\angle CAD=\\frac{10}{\\sqrt{130}}>\\frac{1}{2}$，即 $\\angle CAD<60^\\circ$，故 A 错误。\n- **选项 B**：$|CD|=\\sqrt{(n-m)^2+0^2+(-\\sqrt{3})^2}=\\sqrt{(n-m)^2+3}\\ge\\sqrt{3}$（当且仅当 $m=n$ 时取等号），故 B 正确。\n- **选项 C**：当 $AB\\perp CD$ 时，$\\overrightarrow{AB}\\cdot\\overrightarrow{CD}=s(n-m)=0$。因 $s>0$ 得 $m=n$，此时 $\\overrightarrow{CD}=(0,0,-\\sqrt{3})$，恰好是平面 $ABD$（即 $xOy$ 面）的法向量，故 $CD\\perp$ 平面 $ABD$，故 C 正确。\n- **选项 D**：当 $AB\\perp$ 平面 $ACD$ 时，$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=sm=0$ 且 $\\overrightarrow{AB}\\cdot\\overrightarrow{AD}=sn=0$，得 $m=n=0$。此时 $\\overrightarrow{AC}\\cdot\\overrightarrow{AD}=0+1+0=1\\neq 0$，故 $AC$ 与 $AD$ 不垂直，故 D 错误。\n综上选 BC。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "垂直截面 $30^\\circ$-$60^\\circ$-$90^\\circ$ 直角三角形几何直观法",
        perspective: "降维截面几何直观",
        suitableFor: "objective-fast",
        timeSavingNote: "约 30 秒免建系全破四项，直觉极强。",
        keyIdea: "把所有点正投影到垂直于 $AB$ 的平面上，瞬间现形边长 $1,\\sqrt{3},2$ 的直角三角形。",
        derivation:
          "在垂直于 $AB$ 的截面内，设垂足为 $O$，$C,D$ 在截面内的投影分别为 $C',D'$，则 $OC'=2,\\,OD'=1,\\,\\angle C'OD'=60^\\circ$。由余弦定理得 $C'D'=\\sqrt{2^2+1^2-2\\cdot 2\\cdot 1\\cdot\\frac{1}{2}}=\\sqrt{3}$，且 $OD'^2+C'D'^2=1+3=4=OC'^2$，故 $\\angle OD'C'=90^\\circ$！\n- **B 项**：空间线段长度不小于其在截面上的投影长度，故 $CD\\ge C'D'=\\sqrt{3}$（对）；\n- **C 项**：当 $AB\\perp CD$ 时，向量 $\\overrightarrow{CD}$ 与截面平行，即等于投影向量 $\\overrightarrow{C'D'}$；又 $C'D'\\perp OD'$ 且 $C'D'\\perp AB$，由线面垂直判定知 $CD\\perp$ 平面 $ABD$（对）；\n- **D 项**：当 $AB\\perp$ 平面 $ACD$ 时，$\\angle CAD$ 恰为二面角平面角 $60^\\circ\\neq 90^\\circ$（错）；\n- **A 项**：将 $C,D$ 沿平行于 $AB$ 的轨道同时推向极远处，射线 $AC,AD$ 都贴近射线 $AB$，夹角可以远小于 $60^\\circ$（错）。\n综上选 BC。",
        prosAndCons:
          "优势是无需建系设未知数、几何洞察深刻，考场节省 1–2 分钟；边界是选项 A 若想彻底放心，仍宜代一组具体数值（如 $m=n=3$）核实一次。",
        onion: {
          baseModels: [
            {
              name: "垂直截面投影与解直角三角形",
              textbookModule: "必修第二册 · 第八章 立体几何初步",
              coreIdea: "平行于直线 $AB$ 的两条动点轨迹正投影到垂直截面内，化为两定点 $C',D'$。",
              relatedRoute: "/solid-section",
              relatedRouteLabel: "打开立体几何截面 3D 实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（边长 $2,1$ + 夹角 $60^\\circ$ → 隐藏直角）：余弦定理算出 $C'D'=\\sqrt{3}$，正好满足 $1^2+(\\sqrt{3})^2=2^2$！",
          ],
          disguises: [
            "立体图形复杂感：其实三个维度里有一个维度是沿 $AB$ 自由平行的，投影降维后只是初中直角三角形。",
          ],
        },
        conditionTable: [
          {
            signal: "到 $AB$ 距离为 $2$ 和 $1$，二面角 $60^\\circ$",
            triggeredModel: "垂直截面 $\\triangle OC'D'$ 含 $90^\\circ$ 角",
            hiddenTrap: "动点 $C,D$ 仍可沿平行于 $AB$ 的方向前后滑动。",
            firstAction: "在截面中标出 $OC'=2,\\,OD'=1,\\,C'D'=\\sqrt{3}$ 且 $\\angle OD'C'=90^\\circ$。",
          },
          {
            signal: "四项分别问角下界、距离下界、线面垂直、线线垂直",
            triggeredModel: "投影不变性与极端位置直观",
            hiddenTrap: "当 $C,D$ 同向远离 $A$ 时，空间角 $\\angle CAD$ 会不断变小。",
            firstAction: "先由直角边锁定 B、C 正确，再用极端位置与平面角否定 A、D。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "作垂直于 $AB$ 的截面识别 $30^\\circ$-$60^\\circ$-$90^\\circ$ 直角三角形",
            scorePoint: "降维洞察",
            isDecisiveMove: true,
            motivation: "不建系就能看穿 $C'D'\\perp OD'$ 这个隐藏直角，一次性打通 B、C、D 三项。",
            derivation:
              "作垂直于 $AB$ 的截面交 $AB$ 于 $O$，动点 $C,D$ 的投影为 $C',D'$，满足 $OC'=2,\\,OD'=1,\\,\\angle C'OD'=60^\\circ$。由余弦定理得 $C'D'=\\sqrt{3}$，又 $OD'^2+C'D'^2=OC'^2$，故 $\\angle OD'C'=90^\\circ$。",
          },
          {
            id: "alt1-step-2",
            title: "免建系逐项秒判 B、C 对，A、D 错",
            scorePoint: "直观判定",
            derivation:
              "B 项：空间距离不小于截面投影长 $C'D'=\\sqrt{3}$（对）。C 项：$AB\\perp CD$ 时 $C,D$ 共截面，故 $CD\\perp OD'$ 且 $CD\\perp AB$，得 $CD\\perp$ 平面 $ABD$（对）。D 项：$AB\\perp$ 平面 $ACD$ 时 $\\angle CAD$ 即二面角 $60^\\circ\\neq 90^\\circ$（错）。A 项：将 $C,D$ 同向推至极远，两射线均贴近 $AB$，夹角小于 $60^\\circ$（错）。选 BC。",
          },
        ],
        visualLinks: [
          {
            route: "/solid-section",
            label: "立体几何截面 3D 实验室",
            usageTip: "体会用垂直于棱的截面把空间位置关系降维成平面图形的方法。",
          },
          {
            route: "/solid-angle",
            label: "空间角 3D 实验室",
            usageTip: "对比二面角平面角与一般斜线夹角的区别，避免误把 $60^\\circ$ 当成 $\\angle CAD$ 的下界。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "轨迹识别",
        prompt: "在空间里，所有到直线 $AB$ 距离为 $2$ 且在给定半平面内的点，组成一条怎样的几何图形？",
      },
      {
        level: 2,
        stage: "截面降维",
        prompt: "在垂直于 $AB$ 的截面里，两条边是 $2$ 和 $1$，夹角是 $60^\\circ$，第三边 $C'D'$ 是多少？这是一个什么特殊三角形？",
      },
      {
        level: 3,
        stage: "破除 A 误区",
        prompt: "如果把 $C,D$ 沿轨道往同一个方向拉得很远（比如 $m=n=3$），$\\angle CAD$ 会比 $60^\\circ$ 大还是小？",
      },
      {
        level: 4,
        stage: "坐标验证",
        prompt: "用坐标 $C(m,1,\\sqrt{3}),\\,D(n,1,0)$ 算一遍 $AB\\perp CD$ 时的 $\\overrightarrow{CD}$，确认是否垂直平面 $ABD$？",
      },
    ],
    microVariant: {
      title: "将二面角 $60^\\circ$ 改为 $90^\\circ$",
      statement: "其余条件不变，若二面角 $C-AB-D$ 改为 $90^\\circ$。",
      oralRequirement: "只需口述：此时选项 B 中 $CD$ 的最小值和选项 C 的真假会怎么变？",
      referenceApproach:
        "此时 $C(m,0,2),\\,D(n,1,0)$，故 $CD\\ge\\sqrt{2^2+1^2}=\\sqrt{5}$；且当 $m=n$ 时 $\\overrightarrow{CD}=(0,1,-2)$，与平面 $ABD$ 的法向量 $(0,0,1)$ 不平行，选项 C 变为错误！",
    },
  },
  coachScript: {
    openingMessage:
      "遇到“到直线距离为定值 + 二面角为定值”，第一时间作垂直于 $AB$ 的截面（或者放进长方体建系）！设 $C(m,1,\\sqrt{3}),\\,D(n,1,0)$，先判断选项 B 的 $CD$ 最小值是多少？",
    checkpoints: [
      {
        id: "q10-26a-cp-1",
        title: "截面直角与 B、C 判定",
        prompt: "利用 $C(m,1,\\sqrt{3}),\\,D(n,1,0)$ 写出 $\\overrightarrow{CD}$，为什么 B 正确且当 $AB\\perp CD$ 时 $CD\\perp$ 平面 $ABD$？",
        expectedKeywords: ["√3", "m=n", "法向量", "BC"],
        successFeedback: "抓住了灵魂！$m=n$ 时 $\\overrightarrow{CD}=(0,0,-\\sqrt{3})$ 垂直于 $xOy$ 面，所以 B 和 C 都对！",
        diagnostics: {
          missed_condition: "二面角 $60^\\circ$ 配合距离 $2$ 和 $1$，正好让 $C$ 和 $D$ 的 $y$ 坐标都是 $1$！",
          wrong_model: "把两个动点写成 $C(m,1,\\sqrt{3})$ 与 $D(n,1,0)$，不要默认它们在同一垂面。",
          tool_conversion_stuck: "算 $|CD|=\\sqrt{(n-m)^2+0^2+3}$，最小值显然在 $m=n$ 时取到？",
          calculation_slip: "$2\\cos 60^\\circ=1$，$2\\sin 60^\\circ=\\sqrt{3}$，所以两者 $y$ 坐标相减刚好是 $0$。",
        },
      },
      {
        id: "q10-26a-cp-2",
        title: "反例否定 A 与 D",
        prompt: "为什么 $\\angle CAD\\ge 60^\\circ$ 和 $AB\\perp$ 平面 $ACD\\implies AC\\perp AD$ 都是错的？",
        expectedKeywords: ["小于", "60", "反例", "1", "BC"],
        successFeedback: "满分通关！取 $m=n=3$ 得 $\\angle CAD<60^\\circ$，取 $m=n=0$ 时 $\\angle CAD=60^\\circ\\neq 90^\\circ$，答案 BC！",
        diagnostics: {
          missed_condition: "D 项中 $AB\\perp$ 平面 $ACD$ 时，$\\angle CAD$ 就是二面角平面角。",
          wrong_model: "二面角是 $60^\\circ$ 并不代表空间任意两连线夹角都大于等于 $60^\\circ$。",
          tool_conversion_stuck: "试试代 $m=n=3$ 计算 $\\cos\\angle CAD=\\frac{10}{\\sqrt{130}}$，和 $\\frac{1}{2}$ 比大小？",
          calculation_slip: "在 $m=n=0$ 时 $\\overrightarrow{AC}=(0,1,\\sqrt{3}),\\overrightarrow{AD}=(0,1,0)$，数量积是 $1\\neq 0$。",
        },
      },
    ],
    closingSummary: [
      "“到直线距离 + 二面角”模型直接翻译成两条平行轨道，建系写坐标一招通吃。",
      "恰好 $2\\cos 60^\\circ=1$ 让截面成为 $30^\\circ$-$60^\\circ$-$90^\\circ$ 直角三角形，这正是 B 和 C 成立的几何根源。",
      "否定“恒成立”命题最省事的方法是挑一对大坐标反例，不要凭直觉猜下界。",
    ],
    variantQuestion:
      "如果把二面角 $60^\\circ$ 改成 $90^\\circ$，请口述选项 C“当 $AB\\perp CD$ 时，$CD\\perp$ 平面 $ABD$”还成立吗？",
  },
};
