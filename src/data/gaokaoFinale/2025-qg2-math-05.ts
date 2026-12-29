/**
 * @file src/data/gaokaoFinale/2025-qg2-math-05.ts
 * @description 2025 年全国二卷数学第 5 题（5 分，单选题 · 余弦定理求角）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_05: FinaleProblem = {
  id: "2025-qg2-math-05",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 5,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "已知三边余弦定理求角与大边对大角速判",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 解三角形",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "在 $\\triangle ABC$ 中，$BC=2$，$AC=1+\\sqrt{3}$，$AB=\\sqrt{6}$，则 $A=$（ ）",
    "A. $45^\\circ$　　B. $60^\\circ$　　C. $120^\\circ$　　D. $135^\\circ$",
  ].join("\n"),
  officialAnswer: "A. $45^\\circ$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》及本地 PDF 双源核对：$\\cos A=\\frac{\\sqrt{2}}{2}$，因 $A\\in(0^\\circ,180^\\circ)$ 得 $A=45^\\circ$，选 A。",
  deconstruction: {
    primaryMethodLabel: "余弦定理直接求角通法",
    visualLinks: [
      {
        label: "解三角形实验室",
        route: "/triangle-solve",
        usageTip:
          "输入三边 $2,\\,1+\\sqrt{3},\\,\\sqrt{6}$ 动态核对三个内角 $45^\\circ,\\,60^\\circ,\\,75^\\circ$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "余弦定理推论（已知三边求角）",
          textbookModule: "必修第二册 · 第六章 平面向量及其应用（解三角形）",
          coreIdea:
            "$\\cos A=\\frac{b^2+c^2-a^2}{2bc}$，代入三边后注意提取公因式约掉 $(1+\\sqrt{3})$。",
          relatedRoute: "/triangle-solve",
          relatedRouteLabel: "打开解三角形实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（分子提取公因式 → 约分）：$6+2\\sqrt{3}=2\\sqrt{3}(\\sqrt{3}+1)$，恰好约掉分母的 $(1+\\sqrt{3})$！",
      ],
      disguises: [
        "根式分母不要急着有理化展开，先看分子能不能提公因式直接约掉 $(1+\\sqrt{3})$。",
      ],
    },
    conditionTable: [
      {
        signal: "已知三边 $a=2,\\,b=1+\\sqrt{3},\\,c=\\sqrt{6}$",
        triggeredModel: "余弦定理求 $\\cos A$",
        hiddenTrap:
          "展开 $(1+\\sqrt{3})^2=4+2\\sqrt{3}$ 别漏交叉项 $2\\sqrt{3}$。",
        firstAction:
          "写 $\\cos A=\\frac{AB^2+AC^2-BC^2}{2\\cdot AB\\cdot AC}$。",
      },
      {
        signal: "得出 $\\cos A=\\frac{\\sqrt{2}}{2}$",
        triggeredModel: "三角形内角范围 $A\\in(0^\\circ,180^\\circ)$",
        hiddenTrap:
          "余弦在 $(0^\\circ,180^\\circ)$ 内单调递减，一值唯一对应一角。",
        firstAction: "唯一锁定 $A=45^\\circ$，选 A。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "代入余弦定理展开分子",
        scorePoint: "第一步",
        derivation:
          "$\\cos A=\\frac{AB^2+AC^2-BC^2}{2\\cdot AB\\cdot AC}=\\frac{6+(1+\\sqrt{3})^2-4}{2\\sqrt{6}(1+\\sqrt{3})}=\\frac{6+1+2\\sqrt{3}+3-4}{2\\sqrt{6}(1+\\sqrt{3})}=\\frac{6+2\\sqrt{3}}{2\\sqrt{6}(1+\\sqrt{3})}.$",
      },
      {
        id: "step-2",
        title: "提取公因式约分并确定内角 $A$",
        scorePoint: "核心化简",
        isDecisiveMove: true,
        motivation:
          "直接把 $6+2\\sqrt{3}$ 提成 $2\\sqrt{3}(1+\\sqrt{3})$，瞬间抵消复杂的根式分母。",
        derivation:
          "$\\cos A=\\frac{2\\sqrt{3}(\\sqrt{3}+1)}{2\\sqrt{6}(1+\\sqrt{3})}=\\frac{\\sqrt{3}}{\\sqrt{6}}=\\frac{\\sqrt{2}}{2}$. 又因 $0^\\circ<A<180^\\circ$，故 $A=45^\\circ$，选 A。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-shortest-side-height",
        title: "大边对大角单调排除 + 构造高线验证法",
        perspective: "几何直觉 · 特殊三角形拼合",
        suitableFor: "objective-fast",
        timeSavingNote: "零根式展开，3 秒排除 B、C、D。",
        keyIdea:
          "比较三边大小发现 $BC$ 最短，故 $A$ 是最小内角必严格小于 $60^\\circ$；只有 $45^\\circ$ 合规！再用高线拆成 $45^\\circ$ 与 $60^\\circ$ 两个直角三角形精确核验。",
        derivation:
          "因为 $BC=2=\\sqrt{4}<\\sqrt{6}=AB$，且 $1+\\sqrt{3}\\approx 2.732>\\sqrt{6}\\approx 2.449$（平方验证：$(1+\\sqrt{3})^2=4+2\\sqrt{3}>4+2=6$），所以 $BC<AB<AC$。\n因此 $A$ 是 $\\triangle ABC$ 的最小内角。由于三角形三内角之和为 $180^\\circ$ 且三边不等，最小内角必严格小于 $60^\\circ$。选项中唯有 $45^\\circ<60^\\circ$，立选 A！\n（精确验证：若 $A=45^\\circ$，作 $BD\\perp AC$，则 $AD=BD=\\sqrt{6}\\cdot\\frac{\\sqrt{2}}{2}=\\sqrt{3}$，余下 $DC=AC-AD=1$，于是 $BC=\\sqrt{BD^2+DC^2}=\\sqrt{3+1}=2$，完美吻合！）",
        prosAndCons:
          "零计算量完成选填秒杀，并且把“$45^\\circ$-$60^\\circ$-$75^\\circ$ 经典拼合三角形”记得刻骨铭心。",
        visualLinks: [
          {
            label: "解三角形实验室",
            route: "/triangle-solve",
            usageTip: "观察最短边 $BC=2$ 所对的最小角 $A=45^\\circ$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "三角形大边对大角与最小角上界",
              textbookModule: "必修第二册 · 解三角形",
              coreIdea:
                "三边不等的三角形中，最短边所对的角严格小于 $60^\\circ$。",
              relatedRoute: "/triangle-solve",
              relatedRouteLabel: "打开解三角形实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（最小边平方比较 → 排除 $\\ge 60^\\circ$）：确认 $BC=2$ 最短后直接划掉 $60^\\circ,120^\\circ,135^\\circ$。",
          ],
          disguises: [
            "考题正是用 $45^\\circ$-$60^\\circ$-$75^\\circ$ 三角形拼出来的经典边长比 $2:\\sqrt{6}:(1+\\sqrt{3})$。",
          ],
        },
        conditionTable: [
          {
            signal: "三边 $2,\\,\\sqrt{6},\\,1+\\sqrt{3}$",
            triggeredModel: "平方比较三边大小",
            hiddenTrap: "用平方比 $4<6<4+2\\sqrt{3}$ 比小数估算更严密。",
            firstAction: "判定 $BC$ 为最短边，推出 $A<60^\\circ$。",
          },
          {
            signal: "选项仅 A 满足 $A<60^\\circ$",
            triggeredModel: "作高拼合双直角三角形互验",
            hiddenTrap: "验证 $AD=BD=\\sqrt{3}$ 后 $DC=1$。",
            firstAction: "核对 $\\sqrt{(\\sqrt{3})^2+1^2}=2=BC$，锁 A。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "平方比较三边锁死 $A$ 为最小角",
            scorePoint: "几何秒杀",
            isDecisiveMove: true,
            motivation:
              "不等边三角形的最小角必严格小于 $60^\\circ$，观察选项只有 A 小于 $60^\\circ$。",
            derivation:
              "因 $BC^2=4<AB^2=6<AC^2=4+2\\sqrt{3}$，故 $BC$ 最短，最小角 $A<60^\\circ$，排除 B、C、D。",
          },
          {
            id: "alt-step-2",
            title: "作高验证 $A=45^\\circ$ 精确吻合三边",
            scorePoint: "精确互验",
            derivation:
              "作 $BD\\perp AC$，由 $A=45^\\circ$ 得 $AD=BD=\\sqrt{3}$，$DC=1$，从而 $BC=\\sqrt{3+1}=2$，与题设一致，选 A。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "选定公式",
        prompt: "已知三边求角 $A$，应选用正弦定理还是余弦定理？",
      },
      {
        level: 2,
        stage: "约分技巧",
        prompt:
          "算出分子是 $6+2\\sqrt{3}$ 后，别展开分母，试着把分子提取公因式 $2\\sqrt{3}$！",
      },
      {
        level: 3,
        stage: "秒杀思考",
        prompt: "其实比一下哪条边最短，最小内角必然小于多少度？",
      },
    ],
    microVariant: {
      title: "改为求角 $B$",
      statement: "沿用本题三边 $BC=2,\\,AC=1+\\sqrt{3},\\,AB=\\sqrt{6}$。",
      oralRequirement: "只需口述：角 $B$ 是多少度？角 $C$ 呢？",
      referenceApproach:
        "由作高时 $BD=\\sqrt{3},DC=1$ 知 $\\angle C=60^\\circ$，故 $B=180^\\circ-45^\\circ-60^\\circ=75^\\circ$。",
    },
  },
  coachScript: {
    openingMessage:
      "已知三边求角 $A$！可以直接套余弦定理，也可以先比哪条边最短。你算出的 $A$ 是多少度？",
    checkpoints: [
      {
        id: "q05-25b-cp-1",
        title: "求内角 $A$",
        prompt: "报出 $\\cos A$（或最短边判断）及对应选项。",
        expectedKeywords: ["45", "A", "√2/2"],
        successFeedback:
          "漂亮！$\\cos A=\\frac{\\sqrt{2}}{2}$，故 $A=45^\\circ$，选 A！",
        diagnostics: {
          missed_condition:
            "注意 $BC=2$ 是最短边，所以角 $A$ 一定是最小内角（必小于 $60^\\circ$）。",
          wrong_model:
            "已知三边求角用余弦定理 $\\cos A=\\frac{AB^2+AC^2-BC^2}{2\\cdot AB\\cdot AC}$。",
          tool_conversion_stuck:
            "分子 $6+2\\sqrt{3}$ 提成 $2\\sqrt{3}(1+\\sqrt{3})$，就能约掉分母里的 $(1+\\sqrt{3})$。",
          calculation_slip:
            "检查 $(1+\\sqrt{3})^2=4+2\\sqrt{3}$，别漏中间项 $2\\sqrt{3}$。",
        },
      },
    ],
    closingSummary: [
      "已知三边求角首选余弦定理，分子先提公因式再考虑有理化。",
      "不等边三角形最小边所对内角严格小于 $60^\\circ$，是绝佳秒杀判据。",
      "记住经典拼合比 $2:\\sqrt{6}:(1+\\sqrt{3})$ 对应 $45^\\circ$-$60^\\circ$-$75^\\circ$。",
    ],
    variantQuestion: "还是这三条边，请口述另外两个内角 $B$ 和 $C$ 各是多少度？",
  },
};
